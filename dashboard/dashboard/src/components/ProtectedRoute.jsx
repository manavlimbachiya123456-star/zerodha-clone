import React from "react";

const ProtectedRoute = ({ children }) => {

  // Step 1 — check if token came in URL
  const urlParams = new URLSearchParams(window.location.search);
  const urlToken  = urlParams.get("token");

  if (urlToken) {
    // Save token to dashboard's localStorage
    localStorage.setItem("token", urlToken);
    // Clean the URL (remove ?token=... from address bar)
    window.history.replaceState({}, document.title, "/");
  }

  // Step 2 — check localStorage
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "http://localhost:5173/login";
    return null;
  }

  return children;
};

export default ProtectedRoute;