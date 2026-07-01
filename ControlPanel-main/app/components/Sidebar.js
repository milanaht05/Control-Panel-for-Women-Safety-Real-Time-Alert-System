'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (path) => pathname === path;

  const navSections = [
    {
      label: 'GENERAL',
      items: [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/users',     label: 'Users',     icon: Users },
        { href: '/incidents', label: 'Incidents', icon: AlertTriangle },
      ],
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        :root {
          --sb-bg:          #ffffff;
          --sb-border:      #eef0f6;
          --sb-label:       #a0a8c0;
          --sb-text:        #5a6380;
          --sb-text-hover:  #1e2340;
          --sb-active-bg:   #4f6ef7;
          --sb-active-text: #ffffff;
          --sb-hover-bg:    #f4f5fb;
          --sb-logo-text:   #1a1f36;
          --sb-footer-text: #a0a8c0;
        }

        .sb {
          font-family: 'Bricolage Grotesque', sans-serif;
          width: 232px;
          background: var(--sb-bg);
          display: flex;
          flex-direction: column;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          border-right: 1px solid var(--sb-border);
        }

        /* ── Header ── */
        .sb-header {
          padding: 22px 20px 18px;
          display: flex;
          align-items: center;
          gap: 9px;
          border-bottom: 1px solid var(--sb-border);
        }

        .sb-logo-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: linear-gradient(135deg, #4f6ef7 0%, #22d3ee 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sb-logo-icon svg {
          width: 15px;
          height: 15px;
          stroke: #fff;
          stroke-width: 2.5;
        }

        .sb-logo-name {
          font-size: 17px;
          font-weight: 750;
          letter-spacing: -0.4px;
          color: var(--sb-logo-text);
          margin: 0;
        }

        /* ── Nav ── */
        .sb-nav {
          flex: 1;
          padding: 14px 12px;
          overflow-y: auto;
        }

        .sb-section-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.09em;
          color: var(--sb-label);
          padding: 10px 8px 6px;
          text-transform: uppercase;
        }

        .sb-link {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 9px 10px;
          border-radius: 8px;
          font-size: 13.5px;
          font-weight: 500;
          color: var(--sb-text);
          text-decoration: none;
          transition: background 0.15s, color 0.15s;
          margin-bottom: 2px;
        }

        .sb-link:hover {
          background: var(--sb-hover-bg);
          color: var(--sb-text-hover);
        }

        .sb-link.active {
          background: var(--sb-active-bg);
          color: var(--sb-active-text);
          font-weight: 600;
        }

        .sb-link svg {
          width: 15px;
          height: 15px;
          flex-shrink: 0;
          opacity: 0.7;
        }

        .sb-link.active svg {
          opacity: 1;
        }

        /* ── Footer team card ── */
        .sb-footer {
          padding: 14px 12px 16px;
          border-top: 1px solid var(--sb-border);
        }

        .sb-team-card {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 9px 10px;
          border-radius: 8px;
          background: var(--sb-hover-bg);
          margin-bottom: 8px;
          cursor: pointer;
        }

        .sb-team-avatar {
          width: 28px;
          height: 28px;
          border-radius: 7px;
          background: linear-gradient(135deg, #4f6ef7, #22d3ee);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 11px;
          font-weight: 700;
          color: #fff;
        }

        .sb-team-info {
          flex: 1;
          min-width: 0;
        }

        .sb-team-label {
          font-size: 9.5px;
          font-weight: 600;
          color: var(--sb-label);
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .sb-team-name {
          font-size: 13px;
          font-weight: 650;
          color: var(--sb-logo-text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sb-team-card svg {
          width: 14px;
          height: 14px;
          color: var(--sb-label);
          flex-shrink: 0;
        }

        .sb-copyright {
          font-size: 11px;
          color: var(--sb-footer-text);
          text-align: center;
          margin-top: 6px;
        }
      `}</style>

      <div className="sb">
        {/* Header */}
        <div className="sb-header">
          <div className="sb-logo-icon">
            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 2L14 14M14 2L2 14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="sb-logo-name">Control Panel</h1>
        </div>

        {/* Nav */}
        <nav className="sb-nav">
          <p className="sb-section-label">General</p>

          <Link href="/dashboard" className={`sb-link${isActive('/dashboard') ? ' active' : ''}`}>
            <LayoutDashboard /> Dashboard
          </Link>
          <Link href="/users" className={`sb-link${isActive('/users') ? ' active' : ''}`}>
            <Users /> Users
          </Link>
          <Link href="/incidents" className={`sb-link${isActive('/incidents') ? ' active' : ''}`}>
            <ShieldCheck /> Incidents
          </Link>
          <Link href="/map" className={`sb-link${isActive('/map') ? ' active' : ''}`}>
            <ShieldCheck /> Map
          </Link>
        </nav>

        {/* Footer */}
        <div className="sb-footer">
          <p className="sb-copyright">© 2024 Control Panel</p>
        </div>
      </div>
    </>
  );
}