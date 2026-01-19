import React, { useContext, useEffect } from 'react'
import { Appcontext } from './Appcontext/Appcontext';
import Login from './Pages/Login/Login';
import Sidebar from './Components/Sidebar/Sidebar';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Dashbord from './Pages/Dashbord/Dashbord';
import OrderManagment from './Pages/OrderManagment/OrderManagment';
import UserManagment from './Pages/UserManagment/UserManagment';
import { ToastContainer } from 'react-toastify';
import "./App.css"
import AddProduct from './Pages/AddProduct/AddProduct';
import ProducManagment from './Pages/ProductManagment/ProductManagment';
import Analytics from './Pages/Analytics/Analytics';
import StoreSettings from './Pages/Setting/Setting';

export default function App() {
  const { isLogin } = useContext(Appcontext);

  const navigate = useNavigate();


  useEffect(() => {
    navigate("/")
  }, [])

  return isLogin ? (
    <div className="App">
      <ToastContainer />
      <div className="app-left">
        <Sidebar />
      </div>
      <div className="app-right">
        <Routes>
          <Route path='/' element={<Dashbord />} />
          <Route path='/Ordermanagment' element={<OrderManagment />} />
          <Route path='AddProduct' element={<AddProduct />} />
          <Route path='/Usermanagment' element={<UserManagment />} />
          <Route path='/Productmanagment' element={<ProducManagment />} />
          <Route path='/Analytics' element={<Analytics />} />
          <Route path='/Setting' element={<StoreSettings />} />
        </Routes>
      </div>
    </div>
  ) : (
    <Login />
  )

}
