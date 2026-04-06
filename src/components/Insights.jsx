import { useContext } from "react";
import { AppContext } from "../../src/context/AppContext";

export default function Insights() {
  const { data } = useContext(AppContext);

  const expenses = data.filter(t => t.type === "expense");

  const categoryMap = {};
  expenses.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const highest = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="mt-6 p-4 bg-yellow-100 rounded">
      <p>Highest Spending: {highest?.[0]}</p>
    </div>
  );
}