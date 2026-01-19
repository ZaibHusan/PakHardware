import React, { useEffect, useState } from "react";
import "./Setting.css";
import axios from "axios";
import api from "../../../../FrontEnd/src/Appcontext/api.js";
import { toast } from "react-toastify";

export default function StoreSettings() {
  const [deliveryFee, setDeliveryFee] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [storeStatus, setStoreStatus] = useState(true);
  const [loading, setLoading] = useState(false);

  // =========================
  // Fetch settings on load
  // =========================
  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await api.get("/Storeroutes/getsettings");

      if (res.data.success) {
        const data = res.data;
        setDeliveryFee(data.deliveryFee);
        setSupportEmail(data.supportEmail);
        setStoreStatus(data.storeStatus);
      }
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
      toast.error("Error while fetching settings");
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // =========================
  // Save settings
  // =========================
  const handleSave = async () => {
    try {
      setLoading(true);

      const res = await api.put("/Storeroutes/updateSettings", {
        deliveryFee,
        supportEmail,
        storeStatus
      });

      if (res.data.success) {
       toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }

      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
      toast.error("Error while saving settings");
    }
  };

  const handleLogout = async () => {
    try {
      const res = await api.post("/Adminroutes/logout");

      if (res.data.success) {
        toast.success(res.data.message);
        window.location.reload();
      }else{
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="store-settings-page">
      <div className="settings-card">

        <h1>Store Settings</h1>
        <p className="subtitle">Manage your store preferences and basic configuration</p>

        {loading && <p style={{ color: "#888" }}>Loading...</p>}

        <div className="settings-group">
          <label>Support Email</label>
          <input
            type="email"
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
          />
        </div>

        <div className="settings-group">
          <label>Delivery Fee (Rs)</label>
          <input
            type="number"
            value={deliveryFee}
            onChange={(e) => setDeliveryFee(e.target.value)}
          />
        </div>

        <div className="settings-group switch-group">
          <label>Store Status</label>
          <div className="switch-wrapper">
            <span>{storeStatus ? "Open" : "Closed"}</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={storeStatus}
                onChange={() => setStoreStatus(!storeStatus)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-actions">
          <button className="save-btn" onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}
