import React from "react";

/**
 * Reusable loading spinner component (Bootstrap).
 * Props:
 *  - size: "sm" | "md" | "lg" (affects padding/scale)
 *  - message: optional string shown below spinner
 */
export default function LoadingSpinner({ size = "md", message = "Loading..." }) {
  const sizeClass = size === "sm" ? "spinner-border-sm" : "";
  const wrapperStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: size === "lg" ? "2rem" : "1rem"
  };

  return (
    <div role="status" aria-live="polite" aria-busy="true" style={wrapperStyle}>
      <div className={`spinner-border ${sizeClass}`} role="status" aria-hidden="true">
        <span className="visually-hidden">Loading...</span>
      </div>
      {message && <div className="mt-2 small text-muted">{message}</div>}
    </div>
  );
}
