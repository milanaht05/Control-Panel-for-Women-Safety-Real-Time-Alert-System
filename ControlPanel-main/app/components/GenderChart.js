'use client';

import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function GenderChart({ genderRatio, totalUsers }) {
  const labels = Object.keys(genderRatio);
  const data = Object.values(genderRatio);

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          'rgba(79, 110, 247, 0.88)',
          'rgba(34, 211, 238, 0.88)',
          'rgba(129, 140, 248, 0.88)',
        ],
        borderColor: ['#4f6ef7', '#22d3ee', '#818cf8'],
        borderWidth: 2,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 18,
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
            const percentage = ((context.parsed / totalUsers) * 100).toFixed(1);
            return `${context.label}: ${context.parsed} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .gender-chart-card {
          font-family: 'Bricolage Grotesque', sans-serif;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #eef0f6;
          padding: 20px 20px 16px;
          box-shadow: 0 1px 4px rgba(79, 110, 247, 0.06), 0 4px 16px rgba(30, 35, 64, 0.05);
          position: relative;
        }

        .gender-chart-header {
          display: flex;
          align-items: center;
          margin-bottom: 16px;
        }

        .gender-chart-title {
          font-size: 14px;
          font-weight: 650;
          color: #1a1f36;
          margin: 0;
          letter-spacing: -0.2px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .gender-chart-title-icon {
          width: 17px;
          height: 17px;
          color: #4f6ef7;
        }

        .gender-chart-body {
          height: 256px;
          position: relative;
        }

        /* Centre label inside the doughnut hole */
        .gender-chart-centre {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -58%);
          text-align: center;
          pointer-events: none;
        }

        .gender-chart-centre-value {
          font-size: 22px;
          font-weight: 750;
          color: #1a1f36;
          line-height: 1;
          letter-spacing: -0.5px;
        }

        .gender-chart-centre-label {
          font-size: 10.5px;
          font-weight: 500;
          color: #a0a8c0;
          margin-top: 3px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
      `}</style>

      <div className="gender-chart-card">
        <div className="gender-chart-header">
          <h3 className="gender-chart-title">
            {/* Lucide "Users" icon */}
            <svg className="gender-chart-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Gender Distribution
          </h3>
        </div>

        <div className="gender-chart-body">
          {/* Centre total label inside doughnut hole */}
          <div className="gender-chart-centre">
            <div className="gender-chart-centre-value">{totalUsers}</div>
            <div className="gender-chart-centre-label">Total</div>
          </div>
          <Doughnut data={chartData} options={options} />
        </div>
      </div>
    </>
  );
}