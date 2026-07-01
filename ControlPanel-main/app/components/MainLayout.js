'use client';

import Sidebar from './Sidebar';

export default function MainLayout({ children }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .layout-root {
          display: flex;
          min-height: 100vh;
          font-family: 'Bricolage Grotesque', sans-serif;
          background: #f4f5fb;
        }

        .layout-main {
          flex: 1;
          margin-left: 232px;
          min-height: 100vh;
          background: #f4f5fb;
        }

        .layout-inner {
          padding: 36px 32px;
          max-width: 1400px;
        }
      `}</style>

      <div className="layout-root">
        <Sidebar />
        <main className="layout-main">
          <div className="layout-inner">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}