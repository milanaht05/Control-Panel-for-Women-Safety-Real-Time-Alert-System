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

export default function BloodGroupChart({ bloodGroupDistribution, totalUsers }) {
  const labels = Object.keys(bloodGroupDistribution).sort();
  const data = labels.map((label) => bloodGroupDistribution[label]);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Blood Group Count',
        data,
        backgroundColor: [
          'rgba(79, 110, 247, 0.85)',
          'rgba(34, 211, 238, 0.85)',
          'rgba(129, 140, 248, 0.85)',
          'rgba(56, 189, 248, 0.85)',
          'rgba(99, 179, 237, 0.85)',
          'rgba(99, 102, 241, 0.85)',
          'rgba(139, 92, 246, 0.85)',
          'rgba(6, 182, 212, 0.85)',
        ],
        borderColor: [
          '#4f6ef7',
          '#22d3ee',
          '#818cf8',
          '#38bdf8',
          '#63b3ed',
          '#6366f1',
          '#8b5cf6',
          '#06b6d4',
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
    indexAxis: 'x',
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
            return `${context.parsed.y} (${percentage}%)`;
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

        .bg-chart-card {
          font-family: 'Bricolage Grotesque', sans-serif;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #eef0f6;
          padding: 20px 20px 16px;
          box-shadow: 0 1px 4px rgba(79, 110, 247, 0.06), 0 4px 16px rgba(30, 35, 64, 0.05);
        }

        .bg-chart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .bg-chart-title {
          font-size: 14px;
          font-weight: 650;
          color: #1a1f36;
          margin: 0;
          letter-spacing: -0.2px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .bg-chart-title-icon {
          width: 17px;
          height: 17px;
          color: #4f6ef7;
        }

        .bg-chart-body {
          height: 256px;
        }
      `}</style>

      <div className="bg-chart-card">
        <div className="bg-chart-header">
          <h3 className="bg-chart-title">
            {/* Lucide "Droplets" icon inline SVG */}
            <svg className="bg-chart-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/>
              <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>
            </svg>
            Blood Group Distribution
          </h3>
        </div>
        <div className="bg-chart-body">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </>
  );
}