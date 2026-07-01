'use client';

import { Bar } from 'react-chartjs-2';
import { Clock } from 'lucide-react';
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

export default function IncidentTimeChart({ alerts }) {
  // Initialize hour distribution
  const hourDistribution = Array(24).fill(0);

  alerts.forEach((alert) => {
    let d = null;
    
    if (alert.timestamp && alert.timestamp.toDate) {
      d = alert.timestamp.toDate();
    } else if (alert.createdAt && alert.createdAt.toDate) {
      d = alert.createdAt.toDate();
    } else if (alert.timestamp) {
      d = new Date(alert.timestamp);
    } else if (alert.createdAt) {
      d = new Date(alert.createdAt);
    } else if (alert.date) {
      d = new Date(alert.date);
    }

    if (d && !isNaN(d.getTime())) {
      const hour = d.getHours();
      if (hour >= 0 && hour < 24) {
        hourDistribution[hour] += 1;
      }
    }
  });

  const labels = Array.from({ length: 24 }, (_, i) => {
    const ampm = i >= 12 ? 'PM' : 'AM';
    const hour12 = i % 12 || 12;
    return `${hour12}:00 ${ampm}`;
  });

  const data = hourDistribution;

  const backgroundColors = Array.from({ length: 24 }, (_, i) => {
    const colors = ['#5347CE', '#887CFD', '#4896FE', '#16C8C7'];
    return colors[i % 4];
  });

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Incidents Occurrences',
        data,
        backgroundColor: backgroundColors,
        borderColor: backgroundColors,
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
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: 'Number of Incidents',
          color: '#5a6380',
          font: {
            family: "'Bricolage Grotesque', sans-serif",
            size: 12,
            weight: '600',
          },
        },
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          color: '#a0a8c0',
          font: {
            family: "'Bricolage Grotesque', sans-serif",
            size: 11,
            weight: '500',
          },
        },
        grid: {
          color: '#f4f5fb',
          drawBorder: false,
        },
      },
      x: {
        title: {
          display: true,
          text: 'Time of Day',
          color: '#5a6380',
          font: {
            family: "'Bricolage Grotesque', sans-serif",
            size: 12,
            weight: '600',
          },
        },
        ticks: {
          color: '#a0a8c0',
          maxRotation: 45,
          minRotation: 45,
          font: {
            family: "'Bricolage Grotesque', sans-serif",
            size: 11,
            weight: '500',
          },
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div style={{
      background: '#fff',
      padding: '20px 20px 16px',
      borderRadius: '14px',
      border: '1px solid #eef0f6',
      boxShadow: '0 1px 4px rgba(79, 110, 247, 0.06), 0 4px 16px rgba(30, 35, 64, 0.05)',
      fontFamily: "'Bricolage Grotesque', sans-serif"
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{
          marginTop: 0,
          marginBottom: 0,
          fontSize: '14px',
          fontWeight: '650',
          color: '#1a1f36',
          letterSpacing: '-0.2px',
          display: 'flex',
          alignItems: 'center',
          gap: '7px'
        }}>
          <Clock style={{ width: '18px', height: '18px', color: '#f87171' }} />
          Incidents by Time of Day
        </h3>
      </div>
      <div style={{ height: '256px' }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}