import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const FALLBACK_COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#9333ea",
  "#0891b2",
];

export default function ExpenseChart({ expenses, budgets = [] }) {
  if (expenses.length === 0 && budgets.length === 0) return null;

  const byCategory = {};
  for (const exp of expenses) {
    const name = exp.category || "Other";
    if (!byCategory[name]) {
      byCategory[name] = {
        total: 0,
        color: exp.category_color || null,
      };
    }
    byCategory[name].total += Number(exp.amount);
  }

  const labels = Object.keys(byCategory);
  const doughnutData = {
    labels,
    datasets: [
      {
        data: labels.map((l) => byCategory[l].total),
        backgroundColor: labels.map(
          (l, i) => byCategory[l].color || FALLBACK_COLORS[i % FALLBACK_COLORS.length]
        ),
        borderWidth: 0,
      },
    ],
  };

  const budgetMap = {};
  for (const b of budgets) {
    budgetMap[b.category_name] = Number(b.amount);
  }
  const barLabels = Array.from(new Set([...labels, ...Object.keys(budgetMap)]));

  const barData = {
    labels: barLabels,
    datasets: [
      {
        label: "Budget (MAD)",
        data: barLabels.map((l) => budgetMap[l] || 0),
        backgroundColor: "rgba(37, 99, 235, 0.75)",
        borderRadius: 6,
      },
      {
        label: "Spent (MAD)",
        data: barLabels.map((l) => byCategory[l]?.total || 0),
        backgroundColor: "rgba(239, 68, 68, 0.75)",
        borderRadius: 6,
      },
    ],
  };

  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1.5rem",
        marginBottom: "1.5rem",
      }}
    >
      {expenses.length > 0 && (
        <div className="card">
          <h2>Spending by Category</h2>
          <div style={{ maxWidth: "260px", margin: "0 auto" }}>
            <Doughnut data={doughnutData} />
          </div>
        </div>
      )}

      <div className="card">
        <h2>Budget vs Expense</h2>
        <Bar
          data={barData}
          options={{
            responsive: true,
            plugins: { legend: { position: "bottom" } },
          }}
        />
      </div>
    </section>
  );
}
