import React from "react";

export default function ErrorAlert({ message }) {
  if (!message) return null; // don't render if no message

  return (
    <div className="alert alert-danger d-flex align-items-center" role="alert">
      <i className="bi bi-exclamation-triangle-fill me-2"></i>
      {message}
    </div>
  );
}
