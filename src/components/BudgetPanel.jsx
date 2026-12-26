import { useState } from "react";

export default function BudgetPanel({
  categories,
  budgets,
  onSaveBudget,
  onDeleteBudget,
}) {
  const [categoryId, setCategoryId] = useState("");
  const [amount, setAmount] = useState("");

  const selectedCat = categoryId || (categories[0] ? String(categories[0].id) : "");

  async function handleSubmit(e) {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!selectedCat || isNaN(num) || num <= 0) return;
    await onSaveBudget({ category_id: Number(selectedCat), amount: num });
    setAmount("");
  }

  return (
    <section className="card" style={{ marginTop: "1.5rem" }}>
      <h2>Monthly Budgets</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}
      >
        <select
          value={selectedCat}
          onChange={(e) => setCategoryId(e.target.value)}
          style={{ flex: 1, minWidth: "140px" }}
        >
          {categories.map((cat) => (
            <option key={cat.id} value={String(cat.id)}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Budget (MAD)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          style={{ width: "130px" }}
        />

        <button type="submit" className="btn btn-primary" style={{ flex: "0 0 auto" }}>
          Set Budget
        </button>
      </form>

      {budgets.length === 0 ? (
        <p className="empty-state" style={{ padding: "1rem 0" }}>
          No budgets set for this month.
        </p>
      ) : (
        <ul className="expense-list">
          {budgets.map((b) => (
            <li key={b.id} className="expense-item">
              <span className="expense-title">{b.category_name}</span>
              <div className="expense-right">
                <span className="expense-amount">{Number(b.amount).toFixed(2)} MAD</span>
                <button
                  type="button"
                  className="btn-icon btn-danger"
                  onClick={() => onDeleteBudget(b.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
