import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function SalesChart({ data }) {

  if (!data || data.length === 0) {
    return (
      <div className="sales-graph">
        <p style={{ color: "#64748b" }}>No sales data available</p>
      </div>
    );
  }

  return (
    <div className="sales-graph">
      <div style={{ marginBottom: "12px" }}>
        <h3 style={{ fontWeight: 600, color: "#0f172a" }}>Sales Overview</h3>
        <p style={{ fontSize: "13px", color: "#64748b" }}>
          Last 7 days performance
        </p>
      </div>

      <div style={{ flex: 1, width: "100%" }}>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff6a00" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#ff6a00" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#ff6a00"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
