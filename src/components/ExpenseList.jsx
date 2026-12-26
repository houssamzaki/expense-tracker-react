export default function ExpenseList({
  expenses,
  categories,
  filterCat,
  onFilterChange,
  onEdit,
  onDelete,
}) {
  return (
    <section className="card">
      <div className="list-header">
        <h2>Expenses</h2>
        <select
          value={filterCat}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={String(cat.id)}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {expenses.length === 0 ? (
        <p className="empty-state">No expenses found.</p>
      ) : (
        <ul className="expense-list">
          {expenses.map((exp) => (
            <li key={exp.id} className="expense-item">
              <div className="expense-info">
                <span className="expense-title">
                  {exp.note || exp.category}
                </span>
                <span className="expense-meta">
                  {exp.category} &bull; {exp.expense_date}
                </span>
              </div>
              <div className="expense-right">
                <span className="expense-amount">
                  {Number(exp.amount).toFixed(2)} MAD
                </span>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => onEdit(exp)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-icon btn-danger"
                  onClick={() => onDelete(exp.id)}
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
