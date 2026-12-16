import {
  onValue,
  push,
  ref,
  remove,
  set,
  update,
  type DatabaseReference,
} from "firebase/database";
import { getFirebaseDatabase } from "@/lib/firebase";

export type PortfolioType =
  | "Stocks"
  | "Mutual funds"
  | "ETFs"
  | "Fixed deposits"
  | "PPF / NPS"
  | "Other";

export interface PortfolioRecord {
  id: string;
  name: string;
  type: PortfolioType;
  amount: number;
  purchaseDate: string;
  notes: string;
  updatedAt: number;
}

export type PortfolioInput = Omit<PortfolioRecord, "id" | "updatedAt">;

function userPortfolioRef(uid: string): DatabaseReference {
  return ref(getFirebaseDatabase(), `users/${uid}/portfolio`);
}

export function subscribeToPortfolio(
  uid: string,
  onRecords: (records: PortfolioRecord[]) => void,
  onError: (error: Error) => void,
) {
  return onValue(
    userPortfolioRef(uid),
    (snapshot) => {
      const saved = snapshot.val() as Record<string, Omit<PortfolioRecord, "id">> | null;
      const records = saved
        ? Object.entries(saved).map(([id, record]) => ({ ...record, id }))
        : [];
      records.sort((a, b) => b.updatedAt - a.updatedAt);
      onRecords(records);
    },
    (error) => onError(error),
  );
}

export async function createPortfolioRecord(
  uid: string,
  input: PortfolioInput,
) {
  const recordRef = push(userPortfolioRef(uid));
  if (!recordRef.key) throw new Error("Could not create a portfolio record.");
  await set(recordRef, { ...input, updatedAt: Date.now() });
}

export async function updatePortfolioRecord(
  uid: string,
  recordId: string,
  input: PortfolioInput,
) {
  await update(ref(getFirebaseDatabase(), `users/${uid}/portfolio/${recordId}`), {
    ...input,
    updatedAt: Date.now(),
  });
}

export async function deletePortfolioRecord(uid: string, recordId: string) {
  await remove(ref(getFirebaseDatabase(), `users/${uid}/portfolio/${recordId}`));
}
