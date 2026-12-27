"use client";

import { useEffect } from "react";

export function Redirect({ to, label }: { to: string; label: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <main className="page">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <div className="container">
        <p>
          This page has moved. <a href={to}>Continue to {label}</a>
        </p>
      </div>
    </main>
  );
}
