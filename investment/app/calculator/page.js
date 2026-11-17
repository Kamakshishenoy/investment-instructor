import CalculatorClient from "./calculator-client";

const validCategories = [
  "stocks",
  "mutual-funds",
  "etfs",
  "fixed-deposits",
];

export default async function CalculatorPage({ searchParams }) {
  const params = await searchParams;
  const requestedCategory = params.category;
  const selectedCategory = validCategories.includes(requestedCategory)
    ? requestedCategory
    : "all";

  return <CalculatorClient selectedCategory={selectedCategory} />;
}
