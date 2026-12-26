export default function ExpenseForm({
  form,
  setForm,
  categories,
  editingId,
  onSubmit,
  onCancel,
}) {
  return (
    <section className="card">
      <h2>{editingId ? "Edit Expense" : "Add Expense"}</h2>
      <form onSubmit={onSubmit} className="auth-form">
        <label>
          Note
          <input
            type="text"
            placeholder="e.g. Coffee"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
        </label>

        <label>
          Amount (MAD)
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
        </label>

        <label>
          Category
          <select
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            required
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Update" : "Add Expense"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
