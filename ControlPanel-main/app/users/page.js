'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useFirestoreUsers } from '../lib/hooks/useFirestore';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';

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
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch (error) {
    console.error('Error formatting timestamp:', error);
    return '—';
  }
};

export default function Users() {
  const { users, loading, error } = useFirestoreUsers();
  const [searchTerm, setSearchTerm]     = useState('');
  const [filterGender, setFilterGender] = useState('');
  const [imageErrors, setImageErrors]   = useState({});

  const handleImageError = (userId) => {
    setImageErrors((prev) => ({ ...prev, [userId]: true }));
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');
          .u-error {
            font-family: 'Bricolage Grotesque', sans-serif;
            background: #fff1f2; border: 1px solid #fecdd3;
            color: #be123c; padding: 16px 20px; border-radius: 12px;
          }
          .u-error-title { font-weight: 700; font-size: 14px; margin: 0 0 4px; }
          .u-error-msg   { font-size: 13px; margin: 0; opacity: 0.85; }
        `}</style>
        <div className="u-error">
          <p className="u-error-title">Error loading users</p>
          <p className="u-error-msg">{error}</p>
        </div>
      </>
    );
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      (user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (user.email?.toLowerCase().includes(searchTerm.toLowerCase()) || false) ||
      (user.accountId?.toLowerCase().includes(searchTerm.toLowerCase()) || false);
    const matchesGender = filterGender === '' || user.gender === filterGender;
    return matchesSearch && matchesGender;
  });

  const genders = [...new Set(users.map((u) => u.gender).filter(Boolean))];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .u-root {
          font-family: 'Bricolage Grotesque', sans-serif;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        /* Header */
        .u-heading {
          font-size: 28px; font-weight: 800;
          color: #1a1f36; letter-spacing: -0.6px; margin: 0 0 4px;
        }
        .u-sub {
          font-size: 13.5px; color: #a0a8c0; margin: 0; font-weight: 450;
        }

        /* Filter bar */
        .u-filters {
          display: flex; gap: 12px; flex-wrap: wrap;
        }

        .u-search-wrap {
          flex: 1; min-width: 220px;
          position: relative; display: flex; align-items: center;
        }
        .u-search-icon {
          position: absolute; left: 13px;
          width: 15px; height: 15px; color: #a0a8c0; pointer-events: none;
        }
        .u-search {
          width: 100%;
          padding: 10px 14px 10px 36px;
          border-radius: 10px;
          border: 1px solid #eef0f6;
          background: #ffffff;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 13.5px;
          color: #1a1f36;
          outline: none;
          box-shadow: 0 1px 4px rgba(79,110,247,0.05);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .u-search::placeholder { color: #c0c8dc; }
        .u-search:focus {
          border-color: #4f6ef7;
          box-shadow: 0 0 0 3px rgba(79,110,247,0.1);
        }

        .u-select-wrap {
          position: relative; display: flex; align-items: center; min-width: 180px;
        }
        .u-select-icon {
          position: absolute; left: 12px;
          width: 14px; height: 14px; color: #a0a8c0; pointer-events: none;
        }
        .u-select-chevron {
          position: absolute; right: 12px;
          width: 14px; height: 14px; color: #a0a8c0; pointer-events: none;
        }
        .u-select {
          width: 100%;
          padding: 10px 34px 10px 34px;
          border-radius: 10px;
          border: 1px solid #eef0f6;
          background: #ffffff;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 13.5px; font-weight: 500;
          color: #1a1f36;
          outline: none;
          appearance: none; cursor: pointer;
          box-shadow: 0 1px 4px rgba(79,110,247,0.05);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .u-select:focus {
          border-color: #4f6ef7;
          box-shadow: 0 0 0 3px rgba(79,110,247,0.1);
        }

        /* Table card */
        .u-table-card {
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #eef0f6;
          box-shadow: 0 1px 4px rgba(79,110,247,0.06), 0 4px 16px rgba(30,35,64,0.05);
          overflow: hidden;
        }

        .u-table { width: 100%; border-collapse: collapse; }

        /* Head */
        .u-thead { background: #f8f9fd; }
        .u-th {
          padding: 13px 20px;
          text-align: left;
          font-size: 11px;
          font-weight: 700;
          color: #a0a8c0;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          border-bottom: 1px solid #eef0f6;
          white-space: nowrap;
        }

        /* Body rows */
        .u-tr {
          border-bottom: 1px solid #f3f4f8;
          transition: background 0.13s;
        }
        .u-tr:last-child { border-bottom: none; }
        .u-tr:hover { background: #f8f9fd; }

        .u-td {
          padding: 13px 20px;
          font-size: 13px;
          color: #5a6380;
          vertical-align: middle;
          white-space: nowrap;
        }

        /* Avatar + name cell */
        .u-profile {
          display: flex; align-items: center; gap: 11px;
        }
        .u-avatar {
          width: 36px; height: 36px; border-radius: 10px;
          object-fit: cover; flex-shrink: 0;
        }
        .u-avatar-fallback {
          width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
          background: linear-gradient(135deg, #4f6ef7, #22d3ee);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700; color: #fff;
        }
        .u-name {
          font-size: 13.5px; font-weight: 650; color: #1a1f36;
          margin: 0 0 2px; line-height: 1.2;
        }
        .u-account-id {
          font-size: 11px; color: #c0c8dc; margin: 0;
        }

        /* Badges */
        .u-badge-blood {
          display: inline-flex; align-items: center;
          padding: 3px 9px; border-radius: 20px;
          font-size: 11px; font-weight: 650;
          background: rgba(248,113,113,0.1);
          color: #ef4444;
        }
        .u-badge-contact {
          display: inline-flex; align-items: center;
          padding: 3px 9px; border-radius: 20px;
          font-size: 11px; font-weight: 600;
          background: rgba(79,110,247,0.09);
          color: #4f6ef7;
        }

        /* Empty state */
        .u-empty {
          padding: 48px 20px; text-align: center;
          font-size: 13.5px; color: #c0c8dc;
        }

        /* Footer count */
        .u-count {
          font-size: 12px; color: #c0c8dc; font-weight: 500;
        }
      `}</style>

      <div className="u-root">

        {/* Header */}
        <div>
          <h1 className="u-heading">Users</h1>
          <p className="u-sub">Manage and view all {users.length} users from Firestore</p>
        </div>

        {/* Filters */}
        <div className="u-filters">
          <div className="u-search-wrap">
            <Search className="u-search-icon" />
            <input
              type="text"
              placeholder="Search by name, email, or account ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="u-search"
            />
          </div>
          <div className="u-select-wrap">
            <SlidersHorizontal className="u-select-icon" />
            <select
              value={filterGender}
              onChange={(e) => setFilterGender(e.target.value)}
              className="u-select"
            >
              <option value="">All Genders</option>
              {genders.map((gender) => (
                <option key={gender} value={gender}>{gender}</option>
              ))}
            </select>
            <ChevronDown className="u-select-chevron" />
          </div>
        </div>

        {/* Table */}
        <div className="u-table-card">
          <table className="u-table">
            <thead className="u-thead">
              <tr>
                {['Profile','Email','Gender','Blood Group','Age','Phone','Emergency Contacts','Last Updated'].map((h) => (
                  <th key={h} className="u-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="u-tr">
                    {/* Profile */}
                    <td className="u-td">
                      <div className="u-profile">
                        {user.image && !imageErrors[user.id] ? (
                          <Image
                            src={user.image} alt={user.name}
                            width={36} height={36}
                            onError={() => handleImageError(user.id)}
                            className="u-avatar"
                          />
                        ) : (
                          <div className="u-avatar-fallback">
                            {user.name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                          </div>
                        )}
                        <div>
                          <p className="u-name">{user.name}</p>
                          <p className="u-account-id">{user.accountId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="u-td">{user.email}</td>
                    <td className="u-td">{user.gender}</td>
                    {/* Blood group badge */}
                    <td className="u-td">
                      <span className="u-badge-blood">{user.bloodGroup}</span>
                    </td>
                    <td className="u-td">{user.age}</td>
                    <td className="u-td">{user.phone}</td>
                    {/* Emergency contacts */}
                    <td className="u-td">
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {user.emergencyContact && (
                          <span className="u-badge-contact">{user.emergencyContact}</span>
                        )}
                        {user.emergencyContact2 && (
                          <span className="u-badge-contact">{user.emergencyContact2}</span>
                        )}
                        {!user.emergencyContact && !user.emergencyContact2 && (
                          <span style={{ color: '#d1d5e0' }}>—</span>
                        )}
                      </div>
                    </td>
                    <td className="u-td">{formatTimestamp(user.updatedAt)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="u-empty">
                    No users found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="u-count">Showing {filteredUsers.length} of {users.length} users</p>
      </div>
    </>
  );
}