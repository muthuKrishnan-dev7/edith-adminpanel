export default function PageLoader() {
  return (
    <div className="boot-wrap">
      <style>{`
        .boot-wrap {
          position: fixed;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          background: #fff;
        }
        .boot-spinner {
          box-sizing: border-box;
          width: 56px;
          height: 56px;
          border: 4px solid #e5e7eb;
          border-top-color: #000;
          border-radius: 50%;
          animation: boot-spin 0.8s linear infinite;
        }
        .boot-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .boot-text {
          font-family: system-ui, sans-serif;
          font-size: 14px;
          color: #000;
        }
        .loader {
          width: 24px;
          aspect-ratio: 4;
          background: radial-gradient(circle closest-side, #000 90%, #0000) 0 / calc(100% / 3) 100% space;
          clip-path: inset(0 100% 0 0);
          animation: l1 1s steps(4) infinite;
        }
        @keyframes boot-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes l1 {
          to { clip-path: inset(0 -34% 0 0); }
        }
      `}</style>

      <div className="boot-spinner" />
      <div className="boot-row">
        <span className="boot-text">Loading</span>
        <div className="loader" />
      </div>
    </div>
  );
}
