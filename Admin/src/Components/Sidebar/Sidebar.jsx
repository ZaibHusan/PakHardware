import React, { useContext, useState } from 'react';
import './Sidebar.css';
import { NavLink } from 'react-router-dom';
import api from '../../Appcontext/Api.js';
import { toast } from 'react-toastify';
import { Appcontext } from '../../Appcontext/Appcontext';
import { useNavigate } from "react-router-dom";
export default function Sidebar() {
  const navigate = useNavigate();
  const [tougle, setTougle] = useState(true)

  const { setisLogin } = useContext(Appcontext);



  const Handlelogout = async () => {
    try {
      const res =  await api.post("/Adminroutes/logout");
       console.log(res);
      if (res.data.success) {
        setisLogin(false);
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      
      toast.error(error.message);
    }
  }

  return (
    <div className={tougle ? "sidebar open" : "sidebar"}>

      {/* Logo + Toggle */}
      <header className="sidebar-header">
        {tougle && <h1 className="logo" onClick={() => navigate("/")}>
          Pak <span>Hardware</span>
        </h1>}
        <div className="toggle-btn">
          {tougle ? <span onClick={(pre) => setTougle(!tougle)} className="material-symbols-outlined">close</span> : <span onClick={(pre) => setTougle(!tougle)} className="material-symbols-outlined">menu</span>}
        </div>
      </header>

      <hr />

      {/* Navigation */}
      <nav className="sidebar-nav">

        <NavLink to="/" className="nav-item">
          <span className="material-symbols-outlined">dashboard</span>
          {tougle && <span className="nav-text">Dashbord</span>}
        </NavLink >

        <NavLink to="/Ordermanagment" className="nav-item">
          <span className="material-symbols-outlined">receipt_long</span>
          {tougle && <span className="nav-text">Orders</span>}
        </NavLink >

        <NavLink to="/AddProduct" className="nav-item">
          <span className="material-symbols-outlined">add</span>
          {tougle && <span className="nav-text">Add Product</span>}
        </NavLink >

        <NavLink to="/Productmanagment" className="nav-item">
          <span className="material-symbols-outlined">inventory_2</span>
          {tougle && <span className="nav-text">Products</span>}
        </NavLink >


        <NavLink to="/Usermanagment" className="nav-item">
          <span className="material-symbols-outlined">group</span>
          {tougle && <span className="nav-text">Users</span>}
        </NavLink >


        <NavLink to="/Analytics" className="nav-item">
          <span className="material-symbols-outlined">analytics</span>
          {tougle && <span className="nav-text">Analytics</span>}
        </NavLink >


        <NavLink to="/Setting" className="nav-item">
          <span className="material-symbols-outlined">settings</span>
          {tougle && <span className="nav-text">Setting</span>}
        </NavLink >
      </nav>

      {/* Footer */}
      <footer className="sidebar-footer">
        <div onClick={Handlelogout} className="nav-item logout">
          <span className="material-symbols-outlined">logout</span>
          {tougle && <span className="nav-text">Logout</span>}
        </div>
      </footer>

    </div>
  );
}
