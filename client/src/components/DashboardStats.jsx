import React from "react";
import "./DashboardStats.css";

export default function DashboardStats({ tickets }) {
  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "Open").length;
  const inProgress = tickets.filter((t) => t.status === "In Progress").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  return (
    <section className="stats-container">
      <div className="stat-card">
        <h3>Total</h3>
        <p>{total}</p>
      </div>
      <div className="stat-card">
        <h3>Open</h3>
        <p>{open}</p>
      </div>
      <div className="stat-card">
        <h3>In Progress</h3>
        <p>{inProgress}</p>
      </div>
      <div className="stat-card">
        <h3>Resolved</h3>
        <p>{resolved}</p>
      </div>
    </section>
  );
}