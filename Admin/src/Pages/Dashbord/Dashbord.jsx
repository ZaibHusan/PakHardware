import React, { useContext } from 'react';
import Hero from '../../Components/Hero/Hero';
import "./Dashbord.css";
import DashboardFooter from '../../Components/Footer/Footer';
import SalesChart from '../../Components/Chart/Chart';
import RecentOrders from '../../Components/Recentorder/Recentorder';
import { Appcontext } from '../../Appcontext/Appcontext';
import { assets } from '../../assets';

export default function Dashbord() {
  const { dashboard, loading } = useContext(Appcontext);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="dashboard-loading">
        <p>Failed to load dashboard data</p>
      </div>
    );
  }

  return (
    <div className="Dashbord">
      <header>
        <div className="header-left">
          <h1>Welcome Back, Admin</h1>
          <p>Here's what's happening with your store today</p>
        </div>
        <div className="header-right">
          <div className="header-profile">
            <img
              src={assets.Tayyab}
              alt="User Profile"
              className="profile-img"
            />
          </div>
          <h2>Mr Tayyab</h2>
        </div>
      </header>

      <div className="dashbord-hero">
        <Hero title="Total Orders" value={dashboard.totalOrders} icon="shopping_cart_checkout" />
        <Hero title="Total Users" value={dashboard.totalUsers} icon="group" />
        <Hero title="Total Sales" unit="Rs" value={dashboard.totalRevenue} icon="payments" />
        <Hero title="Products" value={dashboard.totalProducts} icon="inventory_2" />
      </div>

      <main>
        <div className="sales-graph">
          <SalesChart data={dashboard.weeklySales} />
        </div>

        <div className="recent-order">
          <RecentOrders orders={dashboard.latestOrders} />
        </div>
      </main>

      <DashboardFooter  dashboard={dashboard} />
    </div>
  );
}
