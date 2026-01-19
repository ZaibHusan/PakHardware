import React from "react";
import "./Recentorder.css";
import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";
export default function RecentOrders({ orders = [] }) {

  // show only first 5 orders
  const displayOrders = orders.slice(0, 5);
const navigate = useNavigate();
  return (
    <div className="recent-order">
      <div className="recent-header">
        <h3>Recent Orders</h3>
        <span onClick={() => navigate("/Ordermanagment")}>View All</span>
      </div>

      <div className="recent-table">
        <div className="recent-row head">
          <span>Customer</span>
          <span className="amount">Amount</span>
          <span>Status</span>
        </div>

        {displayOrders.length === 0 ? (
          <div className="recent-row">
            <span style={{ color: "#777" }}>No recent orders</span>
          </div>
        ) : (
          displayOrders.map((order, index) => (
            <div className="recent-row" key={order._id || index}>
              <span className="customer">
                {order.customer || order.user?.name || "Guest"}
              </span>

              <span className="amount">
                <p>Rs</p>
                <CountUp end={order.totalAmount || order.totalPrice || 0} separator="," />
              </span>

              <span
                className={`status ${
                  order.status === "Completed" || order.orderStatus === "delivered"
                    ? "completed"
                    : order.status === "Pending" || order.orderStatus === "pending"
                    ? "pending"
                    : "cancelled"
                }`}
              >
                {order.status || order.orderStatus}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
