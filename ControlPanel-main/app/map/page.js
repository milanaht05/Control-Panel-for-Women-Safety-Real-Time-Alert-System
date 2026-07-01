'use client';

import { useFirestoreAlerts } from '../lib/hooks/useFirestore';
import LoadingSpinner from '../components/LoadingSpinner';
import { AlertTriangle, MapPin, TrendingUp } from 'lucide-react';

const getAreaLabel = (alert) => {
  return (
    alert.address?.formattedAddress ||
    alert.address?.displayName ||
    alert.address?.district ||
    alert.address?.state ||
    alert.name ||
    alert.accountId ||
    'Unknown area'
  );
};

const getRiskTier = (count) => {
  if (count >= 10) return 'Critical';
  if (count >= 5) return 'High';
  return 'Medium';
};

const getTierStyle = (tier) => {
  const styles = {
    Critical: { bg: 'rgba(248,113,113,0.10)', color: '#ef4444', dot: '#f87171' },
    High: { bg: 'rgba(249,115,22,0.10)', color: '#ea580c', dot: '#fb923c' },
    Medium: { bg: 'rgba(234,179,8,0.10)', color: '#b45309', dot: '#eab308' },
  };

  return styles[tier] || styles.Medium;
};

export default function MapPage() {
  const { alerts, loading, error } = useFirestoreAlerts();

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');
          .map-error {
            font-family: 'Bricolage Grotesque', sans-serif;
            background: #fff1f2;
            border: 1px solid #fecdd3;
            color: #be123c;
            padding: 16px 20px;
            border-radius: 12px;
          }
          .map-error-title { font-weight: 700; font-size: 14px; margin: 0 0 4px; }
          .map-error-msg   { font-size: 13px; margin: 0; opacity: 0.85; }
        `}</style>
        <div className="map-error">
          <p className="map-error-title">Error loading data</p>
          <p className="map-error-msg">{error}</p>
        </div>
      </>
    );
  }

  const activeCount = alerts.filter((alert) => alert.status?.toLowerCase() === 'active').length;

  const areaGroups = alerts.reduce((groups, alert) => {
    const label = getAreaLabel(alert);
    if (!groups[label]) {
      groups[label] = {
        label,
        count: 0,
        activeCount: 0,
        recentStatuses: new Set(),
      };
    }

    groups[label].count += 1;

    if (alert.status?.toLowerCase() === 'active') {
      groups[label].activeCount += 1;
    }

    if (alert.status) {
      groups[label].recentStatuses.add(alert.status.toLowerCase());
    }

    return groups;
  }, {});

  const sortedAreas = Object.values(areaGroups).sort((a, b) => b.count - a.count);

  const tierGroups = sortedAreas.reduce((groups, area) => {
    const tier = getRiskTier(area.count);

    if (!groups[tier]) {
      groups[tier] = [];
    }

    groups[tier].push({ ...area, tier });
    return groups;
  }, { Critical: [], High: [], Medium: [] });

  const stats = [
    {
      label: 'Total Incidents',
      value: alerts.length,
      icon: AlertTriangle,
      accent: '#818cf8',
      accentBg: 'rgba(129,140,248,0.08)',
    },
    {
      label: 'Active Incidents',
      value: activeCount,
      icon: TrendingUp,
      accent: '#f87171',
      accentBg: 'rgba(248,113,113,0.08)',
    },
    {
      label: 'Risk Areas',
      value: sortedAreas.length,
      icon: AlertTriangle,
      accent: '#34d399',
      accentBg: 'rgba(52,211,153,0.08)',
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .map-root {
          font-family: 'Bricolage Grotesque', sans-serif;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .map-heading {
          font-size: 28px;
          font-weight: 800;
          color: #1a1f36;
          letter-spacing: -0.6px;
          margin: 0 0 4px;
        }

        .map-sub {
          font-size: 13.5px;
          color: #a0a8c0;
          margin: 0;
          font-weight: 450;
        }

        .map-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        @media (max-width: 768px) {
          .map-stats { grid-template-columns: 1fr; }
        }

        .map-stat-card {
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #eef0f6;
          padding: 20px 20px 18px;
          box-shadow: 0 1px 4px rgba(79,110,247,0.06), 0 4px 16px rgba(30,35,64,0.05);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .map-stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .map-stat-label {
          font-size: 12px;
          font-weight: 600;
          color: #a0a8c0;
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }

        .map-stat-icon {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .map-stat-icon svg {
          width: 16px;
          height: 16px;
        }

        .map-stat-value {
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1px;
          line-height: 1;
          margin: 0;
        }

        .map-section-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #5a6380;
          margin: 0;
        }

        .tier-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        @media (max-width: 900px) {
          .tier-grid { grid-template-columns: 1fr; }
        }

        .tier-card {
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #eef0f6;
          padding: 18px;
          box-shadow: 0 1px 4px rgba(79,110,247,0.06), 0 4px 16px rgba(30,35,64,0.05);
        }

        .tier-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .tier-title {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #1a1f36;
        }

        .tier-pill {
          padding: 4px 9px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 650;
        }

        .area-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .area-item {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: flex-start;
          padding: 12px 13px;
          border-radius: 12px;
          background: #f8f9fd;
          border: 1px solid #eef0f6;
        }

        .area-name {
          font-size: 13px;
          font-weight: 650;
          color: #1a1f36;
          margin: 0 0 4px;
        }

        .area-sub {
          font-size: 11.5px;
          color: #5a6380;
          margin: 0;
          line-height: 1.4;
        }

        .area-count {
          text-align: right;
          flex-shrink: 0;
        }

        .area-count-value {
          font-size: 22px;
          font-weight: 800;
          line-height: 1;
          margin: 0;
        }

        .area-count-label {
          margin-top: 3px;
          font-size: 10px;
          color: #a0a8c0;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .empty-tier {
          border: 1px dashed #dbe0ee;
          border-radius: 12px;
          padding: 16px;
          text-align: center;
          color: #a0a8c0;
          font-size: 12.5px;
        }
      `}</style>

      <div className="map-root">
        {/* Header */}
        <div>
          <h1 className="map-heading">Risk Map</h1>
          <p className="map-sub">Geographic visualization of incident hotspots</p>
        </div>

        {/* Stats */}
        <div className="map-stats">
          {stats.map(({ label, value, icon: Icon, accent, accentBg }) => (
            <div className="map-stat-card" key={label}>
              <div className="map-stat-top">
                <span className="map-stat-label">{label}</span>
                <div className="map-stat-icon" style={{ background: accentBg }}>
                  <Icon style={{ color: accent }} />
                </div>
              </div>
              <p className="map-stat-value" style={{ color: accent }}>{value}</p>
            </div>
          ))}
        </div>

        <p className="map-section-label">Area Tiers</p>
        <div className="tier-grid">
          {['Critical', 'High', 'Medium'].map((tier) => {
            const style = getTierStyle(tier);
            const areas = tierGroups[tier] || [];

            return (
              <div className="tier-card" key={tier}>
                <div className="tier-head">
                  <h3 className="tier-title">
                    <MapPin style={{ width: 16, height: 16, color: style.color }} />
                    {tier}
                  </h3>
                  <span className="tier-pill" style={{ background: style.bg, color: style.color }}>
                    {areas.length} areas
                  </span>
                </div>

                <div className="area-list">
                  {areas.length > 0 ? areas.map((area) => (
                    <div className="area-item" key={`${tier}-${area.label}`}>
                      <div>
                        <p className="area-name">{area.label}</p>
                        <p className="area-sub">
                          {area.activeCount > 0 ? `${area.activeCount} active` : 'No active incidents'}
                        </p>
                      </div>
                      <div className="area-count">
                        <p className="area-count-value" style={{ color: style.color }}>{area.count}</p>
                        <p className="area-count-label">Incidents</p>
                      </div>
                    </div>
                  )) : (
                    <div className="empty-tier">No areas in this tier</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}