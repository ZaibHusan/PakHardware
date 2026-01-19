import React from 'react';
import "./Footer.css";

export default function DashboardFooter({ dashboard }) {

  if (!dashboard) {
    return null;
  }

  const stats = [
    { label: "Pending", value: dashboard.pendingOrders, type: "pending", trend: "up" },
    { label: "Processing", value: dashboard.processingOrders || 0, type: "processing", trend: "up" },
    { label: "Shipped", value: dashboard.shippedOrders || 0, type: "shipped", trend: "up" },
    { label: "Delivered", value: dashboard.deliveredOrders, type: "delivered", trend: "up" },
    { label: "Cancelled", value: dashboard.cancelledOrders, type: "cancelled", trend: "down" },
  ];

  return (
    <footer className="dashboard-footer">
      {stats.map((item, index) => (
        <div key={index} className={`footer-card ${item.type}`}>

          <div className="footer-left">
            <p className="footer-label">{item.label}</p>
            <h3 className="footer-value">{item.value}</h3>
          </div>

          <div className={`footer-trend ${item.trend}`}>
            <span className="material-symbols-outlined">
              {item.trend === "up" ? "arrow_upward" : "arrow_downward"}
            </span>
          </div>

        </div>
      ))}
    </footer>
  );
}
