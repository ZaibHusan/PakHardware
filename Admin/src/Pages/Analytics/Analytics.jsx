import React, { useContext } from "react";
import "./Analytics.css";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import CountUp from "react-countup";
import { Appcontext } from "../../Appcontext/Appcontext";

const COLORS = ["#1f5eff", "#00c49f", "#ffbb28", "#ff8042"];

export default function Analytics() {

  const { dashboard, loading } = useContext(Appcontext);

  if (loading) {
    return (
      <div className="analytics-page">
        <div className="analytics-loading">
          <div className="spinner"></div>
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="analytics-page">
        <p style={{ padding: "40px", color: "#777" }}>No analytics data available</p>
      </div>
    );
  }

  // =========================
  // Data from API
  // =========================
  const salesData = dashboard.weeklySales?.map(item => ({
    day: item.name,
    sales: item.sales
  })) || [];

  const totalRevenue = dashboard.totalRevenue || 0;
  const totalOrders = dashboard.totalOrders || 0;
  const totalUsers = dashboard.totalUsers || 0;
  const totalProducts = dashboard.totalProducts || 0;

  // =========================
  // Dummy region data (until backend provides real)
  // =========================
  const regionData = [
    { name: "Pakistan", value: 65 },
    { name: "UAE", value: 15 },
    { name: "UK", value: 10 },
    { name: "Others", value: 10 }
  ];

  return (
    <div className="analytics-page">

      {/* LEFT SIDE */}
      <div className="analytics-left">

        {/* Top Stats */}
        <div className="analytics-stats">
          <div className="stat-box">
            <p>Total Revenue</p>
            <h2>Rs <CountUp end={totalRevenue} separator="," /></h2>
          </div>
          <div className="stat-box">
            <p>Total Orders</p>
            <h2><CountUp end={totalOrders} separator="," /></h2>
          </div>
          <div className="stat-box">
            <p>Customers</p>
            <h2><CountUp end={totalUsers} separator="," /></h2>
          </div>
          <div className="stat-box">
            <p>Products</p>
            <h2><CountUp end={totalProducts} separator="," /></h2>
          </div>
        </div>

        {/* Sales Chart */}
        <div className="analytics-chart-card">
          <h3>Weekly Sales</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#1f5eff"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="analytics-right">
        <h3>Sales by Region</h3>

        <div className="region-chart-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={regionData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                {regionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="region-center-text">
            <h2>{regionData[0].name}</h2>
            <p>{regionData[0].value}% Sales</p>
          </div>
        </div>

        <div className="region-legend">
          {regionData.map((item, index) => (
            <div className="legend-item" key={index}>
              <span
                className="legend-color"
                style={{ background: COLORS[index] }}
              ></span>
              <p>{item.name}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
