import { useContext } from "react";
import { AppContext } from "../../src/context/AppContext";

export default function SummaryCards() {
  const { data } = useContext(AppContext);

  const income = data.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = data.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-green-200 p-4 rounded">Income: ₹{income}</div>
      <div className="bg-red-200 p-4 rounded">Expenses: ₹{expense}</div>
      <div className="bg-blue-200 p-4 rounded">Balance: ₹{income - expense}</div>
    </div>
  );
}