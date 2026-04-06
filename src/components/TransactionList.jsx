
import { useContext, useState } from "react";
import { AppContext } from "../../src/context/AppContext";

export default function TransactionList() {
  const { data } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const filtered = data.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mt-6">
      <input
        className="border p-2 mb-3"
        placeholder="Search category"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map(t => (
        <div key={t.id} className="p-3 border mb-2 flex justify-between">
          <span>{t.date}</span>
          <span>{t.category}</span>
          <span>₹{t.amount}</span>
          <span>{t.type}</span>
        </div>
      ))}
    </div>
  );
}