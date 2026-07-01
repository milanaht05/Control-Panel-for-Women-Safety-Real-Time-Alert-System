'use client';

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AgeChart({ ageRanges, totalUsers }) {
  const labels = Object.keys(ageRanges);
  const data = Object.values(ageRanges);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Age Range Count',
        data,
        backgroundColor: [
          'rgba(79, 110, 247, 0.85)',
          'rgba(99, 179, 237, 0.85)',
          'rgba(34, 211, 238, 0.85)',
          'rgba(129, 140, 248, 0.85)',
          'rgba(56, 189, 248, 0.85)',
          'rgba(99, 102, 241, 0.85)',
        ],
        borderColor: [
          '#4f6ef7',
          '#63b3ed',
          '#22d3ee',
          '#818cf8',
          '#38bdf8',
          '#6366f1',
        ],
        borderWidth: 1.5,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          font: {
            family: "'Bricolage Grotesque', sans-serif",
            size: 12,
            weight: '500',
          },
          color: '#7c86a2',
          boxWidth: 10,
          boxHeight: 10,
          borderRadius: 3,
          useBorderRadius: true,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#1a1f36',
        bodyColor: '#5a6380',
        borderColor: '#eef0f6',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
        titleFont: {
          family: "'Bricolage Grotesque', sans-serif",
          size: 13,
          weight: '650',
        },
        bodyFont: {
          family: "'Bricolage Grotesque', sans-serif",
          size: 12,
        },
        callbacks: {
          label: (context) => {
            const percentage = ((context.parsed.y / totalUsers) * 100).toFixed(1);
            return `${context.parsed.y} users (${percentage}%)`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          color: '#a0a8c0',
          font: {
            family: "'Bricolage Grotesque', sans-serif",
            size: 11,
          },
        },
        grid: {
          color: 'rgba(160, 168, 192, 0.12)',
          drawBorder: false,
        },
        border: {
          display: false,
        },
      },
      x: {
        ticks: {
          color: '#a0a8c0',
          font: {
            family: "'Bricolage Grotesque', sans-serif",
            size: 11,
          },
        },
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .age-chart-card {
          font-family: 'Bricolage Grotesque', sans-serif;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #eef0f6;
          padding: 20px 20px 16px;
          box-shadow: 0 1px 4px rgba(79, 110, 247, 0.06), 0 4px 16px rgba(30, 35, 64, 0.05);
        }

        .age-chart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .age-chart-title {
          font-size: 14px;
          font-weight: 650;
          color: #1a1f36;
          margin: 0;
          letter-spacing: -0.2px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .age-chart-title-icon {
          width: 18px;
          height: 18px;
          color: #4f6ef7;
        }

        .age-chart-body {
          height: 256px;
        }
      `}</style>

      <div className="age-chart-card">
        <div className="age-chart-header">
          <h3 className="age-chart-title">
            <svg className="age-chart-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Age Demographics
          </h3>
        </div>
        <div className="age-chart-body">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </>
  );
}