import React, { useEffect, useState } from "react";
import "./UserManagment.css";
import api from "../../../../FrontEnd/src/Appcontext/api.js";
import { toast } from "react-toastify";
import { assets } from "../../assets/index.js";

export default function UserManagment() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/Adminroutes/Userlist");

      if (res.data.success) {
        setUsers(res.data.users);
      } else {
        toast.error(res.data.message || "Failed to fetch users");
      }
    } catch (error) {
      console.log(error);
      toast.error("Server error while fetching users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      const res = await api.put(`/AdminRoutes/UpdateUserStatus/${userId}`, {
         CurrentStatus: currentStatus,
      });

      if (res.data.success) {
        toast.success("User status updated");
        fetchUsers();
      } else {
        toast.error(res.data.message || "Failed to update status");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error updating user status");
    }
  };

  if (loading) {
    return <div className="users-page">Loading...</div>;
  }

  return (
    <div className="users-page">
      <div className="users-header">
        <div className="users-header-left">
          <h1>Registered Users</h1>
          <p>List of all users registered on your website</p>
        </div>

        <div className="users-header-right">
          <h2>Mr Tayyab</h2>
          <div className="users-header-profile">
            <img src={assets.Tayyab} alt="" />
          </div>
        </div>
      </div>

      <div className="users-table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                  No users found
                </td>
              </tr>
            )}

            {users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td style={{ textTransform: "capitalize" }}>{user.role}</td>

                <td>
                  <span
                    className={`status ${
                      user.status ? "active" : "blocked"
                    }`}
                  >
                    {user.status ? "Active" : "Blocked"}
                  </span>
                </td>

                <td>{user.createdAt}</td>

                <td className="action-buttons">
                  <button
                    className="block-btn"
                    onClick={() => toggleUserStatus(user._id, user.status)}
                  >
                    {user.status ? "Block" : "Unblock"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
