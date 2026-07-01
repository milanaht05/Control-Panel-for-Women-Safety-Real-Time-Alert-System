'use client';

import { useState } from 'react';
import { useFirestoreAlerts } from '../lib/hooks/useFirestore';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, SlidersHorizontal, ChevronDown, MapPin, Navigation } from 'lucide-react';

const formatTimestamp = (timestamp) => {
  if (!timestamp) return '—';
  try {
    let date = timestamp;
    if (timestamp.toDate && typeof timestamp.toDate === 'function') {
      date = timestamp.toDate();
    } else if (typeof timestamp === 'string') {
      date = new Date(timestamp);
    } else if (!(timestamp instanceof Date)) {
      return '—';
    }
    return date.toLocaleString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true,
    });
  } catch (error) {
    console.error('Error formatting timestamp:', error);
    return '—';
  }
};

const getStatusStyle = (status) => {
  const map = {
    resolved: { bg: 'rgba(52,211,153,0.1)',  color: '#059669', dot: '#34d399' },
    pending:  { bg: 'rgba(251,191,36,0.1)',  color: '#d97706', dot: '#fbbf24' },
    active:   { bg: 'rgba(248,113,113,0.1)', color: '#ef4444', dot: '#f87171' },
    inactive: { bg: 'rgba(160,168,192,0.1)', color: '#7c86a2', dot: '#a0a8c0' },
  };
  return map[status?.toLowerCase()] || map.inactive;
};

export default function Incidents() {
  const { alerts, loading, error } = useFirestoreAlerts();
  const [searchTerm, setSearchTerm]     = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');
          .inc-error {
            font-family: 'Bricolage Grotesque', sans-serif;
            background: #fff1f2; border: 1px solid #fecdd3;
            color: #be123c; padding: 16px 20px; border-radius: 12px;
          }
          .inc-error-title { font-weight: 700; font-size: 14px; margin: 0 0 4px; }
          .inc-error-msg   { font-size: 13px; margin: 0; opacity: 0.85; }
        `}</style>
        <div className="inc-error">
          <p className="inc-error-title">Error loading incidents</p>
          <p className="inc-error-msg">{error}</p>
        </div>
      </>
    );
  }

  const filteredIncidents = alerts.filter((alert) => {
    const matchesSearch =
      (alert.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (alert.accountId?.toLowerCase().includes(searchTerm.toLowerCase()) || false);
    const matchesStatus = filterStatus === '' || alert.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statuses = [...new Set(alerts.map((a) => a.status).filter(Boolean))];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .inc-root {
          font-family: 'Bricolage Grotesque', sans-serif;
          display: flex; flex-direction: column; gap: 22px;
        }

        /* Header */
        .inc-heading {
          font-size: 28px; font-weight: 800;
          color: #1a1f36; letter-spacing: -0.6px; margin: 0 0 4px;
        }
        .inc-sub {
          font-size: 13.5px; color: #a0a8c0; margin: 0; font-weight: 450;
        }

        /* Filters */
        .inc-filters { display: flex; gap: 12px; flex-wrap: wrap; }

        .inc-search-wrap {
          flex: 1; min-width: 220px;
          position: relative; display: flex; align-items: center;
        }
        .inc-search-icon {
          position: absolute; left: 13px;
          width: 15px; height: 15px; color: #a0a8c0; pointer-events: none;
        }
        .inc-search {
          width: 100%;
          padding: 10px 14px 10px 36px;
          border-radius: 10px; border: 1px solid #eef0f6;
          background: #ffffff;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 13.5px; color: #1a1f36; outline: none;
          box-shadow: 0 1px 4px rgba(79,110,247,0.05);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .inc-search::placeholder { color: #c0c8dc; }
        .inc-search:focus {
          border-color: #4f6ef7;
          box-shadow: 0 0 0 3px rgba(79,110,247,0.1);
        }

        .inc-select-wrap {
          position: relative; display: flex; align-items: center; min-width: 180px;
        }
        .inc-select-icon {
          position: absolute; left: 12px;
          width: 14px; height: 14px; color: #a0a8c0; pointer-events: none;
        }
        .inc-select-chevron {
          position: absolute; right: 12px;
          width: 14px; height: 14px; color: #a0a8c0; pointer-events: none;
        }
        .inc-select {
          width: 100%;
          padding: 10px 34px 10px 34px;
          border-radius: 10px; border: 1px solid #eef0f6;
          background: #ffffff;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 13.5px; font-weight: 500; color: #1a1f36;
          outline: none; appearance: none; cursor: pointer;
          box-shadow: 0 1px 4px rgba(79,110,247,0.05);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .inc-select:focus {
          border-color: #4f6ef7;
          box-shadow: 0 0 0 3px rgba(79,110,247,0.1);
        }

        /* Table card */
        .inc-table-card {
          background: #ffffff; border-radius: 14px;
          border: 1px solid #eef0f6; overflow: hidden;
          box-shadow: 0 1px 4px rgba(79,110,247,0.06), 0 4px 16px rgba(30,35,64,0.05);
        }
        .inc-table { width: 100%; border-collapse: collapse; }

        .inc-thead { background: #f8f9fd; }
        .inc-th {
          padding: 13px 20px; text-align: left;
          font-size: 11px; font-weight: 700;
          color: #a0a8c0; letter-spacing: 0.07em;
          text-transform: uppercase;
          border-bottom: 1px solid #eef0f6;
          white-space: nowrap;
        }

        .inc-tr {
          border-bottom: 1px solid #f3f4f8;
          transition: background 0.13s;
        }
        .inc-tr:last-child { border-bottom: none; }
        .inc-tr:hover { background: #f8f9fd; }

        .inc-td {
          padding: 13px 20px; font-size: 13px;
          color: #5a6380; vertical-align: middle;
        }

        .inc-name {
          font-size: 13.5px; font-weight: 650; color: #1a1f36;
        }

        /* Location details */
        .inc-loc-row {
          display: flex; align-items: center; gap: 5px;
          font-size: 12px; color: #7c86a2; margin-bottom: 3px;
        }
        .inc-loc-row:last-child { margin-bottom: 0; }
        .inc-loc-label {
          font-weight: 650; color: #a0a8c0;
          font-size: 10px; text-transform: uppercase; letter-spacing: 0.05em;
        }

        /* Coordinates chip */
        .inc-coords {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 4px 9px; border-radius: 8px;
          background: rgba(79,110,247,0.07);
          font-size: 11.5px; font-weight: 600; color: #4f6ef7;
          white-space: nowrap;
        }
        .inc-coords svg { width: 11px; height: 11px; }

        /* Status badge with dot */
        .inc-badge {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 4px 10px; border-radius: 20px;
          font-size: 11.5px; font-weight: 650;
          white-space: nowrap;
        }
        .inc-badge-dot {
          width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        }

        /* Empty + count */
        .inc-empty {
          padding: 48px 20px; text-align: center;
          font-size: 13.5px; color: #c0c8dc;
        }
        .inc-count {
          font-size: 12px; color: #c0c8dc; font-weight: 500;
        }
      `}</style>

      <div className="inc-root">

        {/* Header */}
        <div>
          <h1 className="inc-heading">Incidents</h1>
          <p className="inc-sub">View all {alerts.length} incidents and emergency alerts</p>
        </div>

        {/* Filters */}
        <div className="inc-filters">
          <div className="inc-search-wrap">
            <Search className="inc-search-icon" />
            <input
              type="text"
              placeholder="Search by name or account ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="inc-search"
            />
          </div>
          <div className="inc-select-wrap">
            <SlidersHorizontal className="inc-select-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="inc-select"
            >
              <option value="">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
            <ChevronDown className="inc-select-chevron" />
          </div>
        </div>

        {/* Table */}
        <div className="inc-table-card">
          <table className="inc-table">
            <thead className="inc-thead">
              <tr>
                {['Name','Account ID','Address','Location Details','Coordinates','Status','Created At','Updated At'].map((h) => (
                  <th key={h} className="inc-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredIncidents.length > 0 ? (
                filteredIncidents.map((alert) => {
                  const s = getStatusStyle(alert.status);
                  return (
                    <tr key={alert.id} className="inc-tr">
                      {/* Name */}
                      <td className="inc-td">
                        <span className="inc-name">{alert.name || '—'}</span>
                      </td>

                      {/* Account ID */}
                      <td className="inc-td" style={{ color: '#a0a8c0', fontSize: '12px', fontWeight: 500 }}>
                        {alert.accountId || '—'}
                      </td>

                      {/* Address */}
                      <td className="inc-td">
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                          <MapPin style={{ width: 13, height: 13, color: '#4f6ef7', marginTop: 2, flexShrink: 0 }} />
                          <span style={{ fontSize: 12, color: '#5a6380', lineHeight: 1.4 }}>
                            {alert.address?.formattedAddress || alert.address?.displayName || '—'}
                          </span>
                        </div>
                      </td>

                      {/* Location details */}
                      <td className="inc-td">
                        {alert.address?.state || alert.address?.district || alert.address?.postalCode ? (
                          <div>
                            {alert.address?.state && (
                              <div className="inc-loc-row">
                                <span className="inc-loc-label">State</span>
                                <span>{alert.address.state}</span>
                              </div>
                            )}
                            {alert.address?.district && (
                              <div className="inc-loc-row">
                                <span className="inc-loc-label">District</span>
                                <span>{alert.address.district}</span>
                              </div>
                            )}
                            {alert.address?.postalCode && (
                              <div className="inc-loc-row">
                                <span className="inc-loc-label">Postal</span>
                                <span>{alert.address.postalCode}</span>
                              </div>
                            )}
                          </div>
                        ) : <span style={{ color: '#d1d5e0' }}>—</span>}
                      </td>

                      {/* Coordinates */}
                      <td className="inc-td">
                        {alert.location?.lat && alert.location?.lng ? (
                          <span className="inc-coords">
                            <Navigation />
                            {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}
                          </span>
                        ) : <span style={{ color: '#d1d5e0' }}>—</span>}
                      </td>

                      {/* Status */}
                      <td className="inc-td">
                        <span
                          className="inc-badge"
                          style={{ background: s.bg, color: s.color }}
                        >
                          <span className="inc-badge-dot" style={{ background: s.dot }} />
                          {alert.status?.charAt(0).toUpperCase() + alert.status?.slice(1) || '—'}
                        </span>
                      </td>

                      <td className="inc-td">{formatTimestamp(alert.createdAt)}</td>
                      <td className="inc-td">{formatTimestamp(alert.updatedAt)}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className="inc-empty">
                    No incidents found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="inc-count">Showing {filteredIncidents.length} of {alerts.length} incidents</p>
      </div>
    </>
  );
}