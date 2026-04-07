import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

export default function ChartComponent({ title, subtitle, labels, values, type = "bar" }) {
  const chartData = {
    labels,
    datasets: [
      {
        label: subtitle,
        data: values,
        borderColor: "rgba(56, 189, 248, 0.9)",
        backgroundColor: "rgba(56, 189, 248, 0.32)",
        pointBackgroundColor: "rgba(245, 158, 11, 0.95)",
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#d7e7ff",
        },
      },
      title: {
        display: true,
        text: title,
        color: "#f6f8ff",
        font: { size: 16, weight: "bold" },
      },
    },
    scales: {
      x: {
        ticks: { color: "#bfd1f4" },
        grid: { color: "rgba(255, 255, 255, 0.08)" },
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#bfd1f4" },
        grid: { color: "rgba(255, 255, 255, 0.08)" },
      },
    },
  };

  return (
    <article className="chart-card">
      <div className="chart-frame">
        {type === "line" ? <Line data={chartData} options={options} /> : <Bar data={chartData} options={options} />}
      </div>
    </article>
  );
}