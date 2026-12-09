import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  BarController,
  LineController,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  BarController,
  LineController,
  Tooltip,
  Legend
);

const COLOR_PALETTE = [
  "#FF6384",
  "#36A2EB",
  "#FFCE56",
  "#4BC0C0",
  "#9966FF",
  "#FF9F40",
  "#C9CBCF",
  "#2ECC71",
];

export default function Charts({ cat = [], exp = [], bdg = [] }) {
  const categories = cat;
  const expenses = exp.map((v) => Number(v));
  const budgets = bdg.map((v) => Number(v));

  const mixedData = {
    labels: categories,
    datasets: [
      {
        type: "bar",
        label: "Expenses",
        data: expenses,
        backgroundColor: "rgba(255, 99, 132, 0.75)",
        borderColor: "rgb(255, 99, 132)",
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: "bottom",
        hoverBackgroundColor: "rgba(255, 99, 132, 0.9)",
      },
      {
        type: "line",
        label: "Budgets",
        data: budgets,
        fill: false,
        borderColor: "rgb(54, 162, 235)",
        borderWidth: 3,
        tension: 0.3,
        pointBackgroundColor: "#fff",
        pointBorderColor: "rgb(54, 162, 235)",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const doughnutData = {
    labels: categories,
    datasets: [
      {
        label: "Expenses",
        data: expenses,
        backgroundColor: categories.map(
          (_, index) => COLOR_PALETTE[index % COLOR_PALETTE.length]
        ),
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 8,
        borderRadius: 2,
      },
    ],
  };

  const doughnutOptions = {
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  const overBudgetCategories = categories
    .map((category, i) => ({
      category,
      budget: budgets[i] ?? 0,
      expense: expenses[i] ?? 0,
    }))
    .filter((item) => item.budget > 0 && item.expense > item.budget);

  return (
    <div>
      <div id="alerts">
        {overBudgetCategories.map((item) => (
          <div key={item.category} className="alert alert-danger">
            Over budget on <strong>{item.category}</strong>: spent $
            {item.expense} / ${item.budget}
          </div>
        ))}
      </div>

      <div style={{ maxWidth: "700px", marginBottom: "32px" }}>
        <Chart type="bar" data={mixedData} />
      </div>

      <div style={{ maxWidth: "400px" }}>
        <Doughnut data={doughnutData} options={doughnutOptions} />
      </div>
    </div>
  );
}