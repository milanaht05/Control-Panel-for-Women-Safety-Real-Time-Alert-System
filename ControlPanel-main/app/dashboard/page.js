'use client';

import { useAnalytics, useFirestoreAlerts } from '../lib/hooks/useFirestore';
import LoadingSpinner from '../components/LoadingSpinner';
import GenderChart from '../components/GenderChart';
import BloodGroupChart from '../components/BloodGroupChart';
import AgeChart from '../components/AgeChart';
import IncidentTimeChart from '../components/IncidentTimeChart';
import { Users, UserCheck, UserX, AlertTriangle, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function Dashboard() {
  const { analytics, loading, error } = useAnalytics();
  const { alerts, loading: alertsLoading, error: alertsError } = useFirestoreAlerts();

  if (loading || alertsLoading) return <LoadingSpinner />;

  if (error || alertsError) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');
          .dash-error {
            font-family: 'Bricolage Grotesque', sans-serif;
            background: #fff1f2;
            border: 1px solid #fecdd3;
            color: #be123c;
            padding: 16px 20px;
            border-radius: 12px;
          }
          .dash-error-title { font-weight: 700; font-size: 14px; margin: 0 0 4px; }
          .dash-error-msg   { font-size: 13px; margin: 0; opacity: 0.85; }
        `}</style>
        <div className="dash-error">
          <p className="dash-error-title">Error loading data</p>
          <p className="dash-error-msg">{error || alertsError}</p>
        </div>
      </>
    );
  }

  const totalIncidents    = alerts.length;
  const activeIncidents   = alerts.filter(a => a.status?.toLowerCase() === 'active').length;
  const resolvedIncidents = alerts.filter(a => a.status?.toLowerCase() === 'resolved').length;

  const userCards = [
    {
      label: 'Total Users',
      value: analytics.totalUsers,
      icon: Users,
      accent: '#4f6ef7',
      accentBg: 'rgba(79,110,247,0.08)',
      sub: null,
    },
    {
      label: 'Male Users',
      value: analytics.maleCount,
      icon: UserCheck,
      accent: '#4f6ef7',
      accentBg: 'rgba(79,110,247,0.08)',
      sub: analytics.totalUsers > 0
        ? `${((analytics.maleCount / analytics.totalUsers) * 100).toFixed(1)}% of total`
        : '0% of total',
    },
    {
      label: 'Female Users',
      value: analytics.femaleCount,
      icon: UserX,
      accent: '#22d3ee',
      accentBg: 'rgba(34,211,238,0.08)',
      sub: analytics.totalUsers > 0
        ? `${((analytics.femaleCount / analytics.totalUsers) * 100).toFixed(1)}% of total`
        : '0% of total',
    },
  ];

  const incidentCards = [
    {
      label: 'Total Incidents',
      value: totalIncidents,
      icon: AlertTriangle,
      accent: '#818cf8',
      accentBg: 'rgba(129,140,248,0.08)',
      sub: null,
    },
    {
      label: 'Active Issues',
      value: activeIncidents,
      icon: ShieldAlert,
      accent: '#f87171',
      accentBg: 'rgba(248,113,113,0.08)',
      sub: totalIncidents > 0
        ? `${((activeIncidents / totalIncidents) * 100).toFixed(1)}% of total`
        : '0% of total',
    },
    {
      label: 'Resolved Issues',
      value: resolvedIncidents,
      icon: ShieldCheck,
      accent: '#34d399',
      accentBg: 'rgba(52,211,153,0.08)',
      sub: totalIncidents > 0
        ? `${((resolvedIncidents / totalIncidents) * 100).toFixed(1)}% of total`
        : '0% of total',
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .dash-root {
          font-family: 'Bricolage Grotesque', sans-serif;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* ── Page header ── */
        .dash-heading {
          font-size: 28px;
          font-weight: 800;
          color: #1a1f36;
          letter-spacing: -0.6px;
          margin: 0 0 4px;
        }
        .dash-sub {
          font-size: 13.5px;
          color: #a0a8c0;
          margin: 0;
          font-weight: 450;
        }

        /* ── Stat cards grid ── */
        .dash-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        @media (max-width: 768px) {
          .dash-cards { grid-template-columns: 1fr; }
        }

        .dash-card {
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #eef0f6;
          padding: 20px 20px 18px;
          box-shadow: 0 1px 4px rgba(79,110,247,0.06), 0 4px 16px rgba(30,35,64,0.05);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .dash-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .dash-card-label {
          font-size: 12px;
          font-weight: 600;
          color: #a0a8c0;
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }

        .dash-card-icon {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .dash-card-icon svg {
          width: 16px;
          height: 16px;
        }

        .dash-card-value {
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1px;
          line-height: 1;
          margin: 0;
        }

        .dash-card-sub {
          font-size: 11.5px;
          color: #a0a8c0;
          font-weight: 450;
          margin: 0;
        }

        /* ── Section divider label ── */
        .dash-section-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #5a6380;
          margin: 0;
        }

        /* ── Charts grids ── */
        .dash-charts-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .dash-charts-1 {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        @media (max-width: 1024px) {
          .dash-charts-2 { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="dash-root">

        {/* Page Header */}
        <div>
          <h1 className="dash-heading">Dashboard</h1>
          <p className="dash-sub">Analytics overview from Firestore database</p>
        </div>

        {/* User Stats */}
        <p className="dash-section-label">User Statistics</p>
        <div className="dash-cards">
          {userCards.map(({ label, value, icon: Icon, accent, accentBg, sub }) => (
            <div className="dash-card" key={label}>
              <div className="dash-card-top">
                <span className="dash-card-label">{label}</span>
                <div className="dash-card-icon" style={{ background: accentBg }}>
                  <Icon style={{ color: accent }} />
                </div>
              </div>
              <p className="dash-card-value" style={{ color: accent }}>{value}</p>
              {sub && <p className="dash-card-sub">{sub}</p>}
            </div>
          ))}
        </div>

        {/* Incident Stats */}
        <p className="dash-section-label">Incident Statistics</p>
        <div className="dash-cards">
          {incidentCards.map(({ label, value, icon: Icon, accent, accentBg, sub }) => (
            <div className="dash-card" key={label}>
              <div className="dash-card-top">
                <span className="dash-card-label">{label}</span>
                <div className="dash-card-icon" style={{ background: accentBg }}>
                  <Icon style={{ color: accent }} />
                </div>
              </div>
              <p className="dash-card-value" style={{ color: accent }}>{value}</p>
              {sub && <p className="dash-card-sub">{sub}</p>}
            </div>
          ))}
        </div>

        {/* Charts */}
        <p className="dash-section-label">Analytics</p>
        <div className="dash-charts-2">
          <GenderChart genderRatio={analytics.genderRatio} totalUsers={analytics.totalUsers} />
          <BloodGroupChart
            bloodGroupDistribution={analytics.bloodGroupDistribution}
            totalUsers={analytics.totalUsers}
          />
        </div>
        <div className="dash-charts-2">
          <AgeChart ageRanges={analytics.ageRanges} totalUsers={analytics.totalUsers} />
          <IncidentTimeChart alerts={alerts} />
        </div>

      </div>
    </>
  );
}