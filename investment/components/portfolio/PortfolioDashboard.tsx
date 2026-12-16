"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import SiteHeader from "@/app/site-header";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import {
  createPortfolioRecord,
  deletePortfolioRecord,
  subscribeToPortfolio,
  updatePortfolioRecord,
  type PortfolioInput,
  type PortfolioRecord,
  type PortfolioType,
} from "@/lib/portfolio";

const investmentTypes: PortfolioType[] = [
  "Stocks",
  "Mutual funds",
  "ETFs",
  "Fixed deposits",
  "PPF / NPS",
  "Other",
];

const emptyForm: PortfolioInput = {
  name: "",
  type: "Stocks",
  amount: 0,
  purchaseDate: new Date().toISOString().slice(0, 10),
  notes: "",
};

function PortfolioContent() {
  const { user } = useAuth();
  const [records, setRecords] = useState<PortfolioRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState<PortfolioInput>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    try {
      return subscribeToPortfolio(
        user.uid,
        (nextRecords) => {
          setRecords(nextRecords);
          setLoading(false);
          setError("");
        },
        (subscriptionError) => {
          setError(subscriptionError.message);
          setLoading(false);
        },
      );
    } catch (subscriptionError) {
      setError(
        subscriptionError instanceof Error
          ? subscriptionError.message
          : "Could not connect to your portfolio.",
      );
      setLoading(false);
    }
  }, [user]);

  const setField = useCallback(
    <K extends keyof PortfolioInput,>(key: K, value: PortfolioInput[K]) => {
      setForm((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  const resetForm = () => {
    setForm({ ...emptyForm, purchaseDate: new Date().toISOString().slice(0, 10) });
    setEditingId(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const data = { ...form, name: form.name.trim(), notes: form.notes.trim() };
      if (!data.name || !Number.isFinite(data.amount) || data.amount <= 0) {
        throw new Error("Enter an investment name and an amount greater than zero.");
      }
      if (editingId) {
        await updatePortfolioRecord(user.uid, editingId, data);
        setNotice("Investment updated.");
      } else {
        await createPortfolioRecord(user.uid, data);
        setNotice("Investment added to your portfolio.");
      }
      resetForm();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save this investment.");
    } finally {
      setBusy(false);
    }
  };

  const editRecord = (record: PortfolioRecord) => {
    setForm({
      name: record.name,
      type: record.type,
      amount: record.amount,
      purchaseDate: record.purchaseDate,
      notes: record.notes,
    });
    setEditingId(record.id);
    setNotice("");
    setError("");
  };

  const removeRecord = async (recordId: string) => {
    if (!user) return;
    setError("");
    setNotice("");
    try {
      await deletePortfolioRecord(user.uid, recordId);
      setNotice("Investment removed from your portfolio.");
      if (editingId === recordId) resetForm();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete this investment.");
    }
  };

  return (
    <main className="page-shell">
      <div className="site-surface">
        <SiteHeader />
        <section className="section-wrap">
          <div className="container">
            <span className="eyebrow">Your private portfolio</span>
            <h1>Investment records</h1>
            <p className="page-intro">
              These records are private to your signed-in account. Add investments, keep notes, and update them as your plans change.
            </p>

            {(error || notice) && (
              <p className={error ? "auth-message error" : "auth-message success"} role={error ? "alert" : "status"}>
                {error || notice}
              </p>
            )}

            <form className="auth-card portfolio-form" onSubmit={handleSubmit}>
              <h2>{editingId ? "Edit investment" : "Add an investment"}</h2>
              <div className="portfolio-fields">
                <label className="calculator-field">
                  <span>Investment name</span>
                  <input required maxLength={100} value={form.name} onChange={(event) => setField("name", event.target.value)} />
                </label>
                <label className="calculator-field">
                  <span>Type</span>
                  <select value={form.type} onChange={(event) => setField("type", event.target.value as PortfolioType)}>
                    {investmentTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                </label>
                <label className="calculator-field">
                  <span>Amount (₹)</span>
                  <input type="number" min="0.01" step="0.01" required value={form.amount || ""} onChange={(event) => setField("amount", Number(event.target.value))} />
                </label>
                <label className="calculator-field">
                  <span>Purchase date</span>
                  <input type="date" required value={form.purchaseDate} onChange={(event) => setField("purchaseDate", event.target.value)} />
                </label>
                <label className="calculator-field portfolio-notes-field">
                  <span>Notes (optional)</span>
                  <textarea maxLength={500} rows={3} value={form.notes} onChange={(event) => setField("notes", event.target.value)} />
                </label>
              </div>
              <div className="portfolio-actions">
                <button className="primary-button" disabled={busy} type="submit">
                  {busy ? "Saving…" : editingId ? "Save changes" : "Add to portfolio"}
                </button>
                {editingId && <button className="secondary-button" type="button" onClick={resetForm}>Cancel edit</button>}
              </div>
            </form>

            <div className="portfolio-list-heading">
              <h2>Saved investments</h2>
              <span>{records.length} {records.length === 1 ? "record" : "records"}</span>
            </div>
            {loading ? (
              <p className="portfolio-empty" role="status">Loading your portfolio…</p>
            ) : records.length === 0 ? (
              <div className="empty-schemes-card">
                <h3>Your portfolio is ready</h3>
                <p>Add your first investment above. Saved records are only accessible to your account.</p>
              </div>
            ) : (
              <div className="portfolio-list">
                {records.map((record) => (
                  <article className="investment-card portfolio-record" key={record.id}>
                    <div className="card-topline">
                      <h3>{record.name}</h3>
                      <span className="tag">{record.type}</span>
                    </div>
                    <p className="portfolio-amount">
                      {record.amount.toLocaleString("en-IN", { style: "currency", currency: "INR" })}
                    </p>
                    <p className="muted">Added {new Date(`${record.purchaseDate}T00:00:00`).toLocaleDateString()}</p>
                    {record.notes && <p>{record.notes}</p>}
                    <div className="portfolio-actions">
                      <button className="secondary-button" type="button" onClick={() => editRecord(record)}>Edit</button>
                      <button className="portfolio-delete" type="button" onClick={() => void removeRecord(record.id)}>Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function PortfolioDashboard() {
  return <ProtectedRoute><PortfolioContent /></ProtectedRoute>;
}
