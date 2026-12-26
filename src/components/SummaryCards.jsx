export default function SummaryCards({ expenses }) {
  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <section className="summary-grid">
      <div className="card summary-card">
        <span className="summary-label">Total Spent</span>
        <strong className="summary-value">{totalSpent.toFixed(2)} MAD</strong>
      </div>
      <div className="card summary-card">
        <span className="summary-label">Transactions</span>
        <strong className="summary-value">{expenses.length}</strong>
      </div>
    </section>
  );
}
