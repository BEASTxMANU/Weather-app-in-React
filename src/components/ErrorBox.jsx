import React from "react";

export default function ErrorBox({ message }) {
  if (!message) return null;
  return (
    <div className="error-box">
      <span>⚠️</span> {message}
    </div>
  );
}
