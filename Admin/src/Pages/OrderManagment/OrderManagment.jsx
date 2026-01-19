import React, { useState } from 'react'
import "./OrderManagment.css"
import api from '../../../../FrontEnd/src/Appcontext/api.js'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import ProgressLoader from '../../Components/ProgressLoader/ProgressLoader.jsx'
import { assets } from '../../assets/index.js'

export default function OrderManagment() {
  const [orderpage, setorderpage] = useState("all")
  const [orders, setorders] = useState([])
  const [loading, setloading] = useState(true)
  const [statusUpdateLoading, setstatusUpdateLoading] = useState(false)

  const statusTabs = ["all", "pending", "processing", "shipped", "delivered", "cancelled"];



  const filteredOrders =
    orderpage === "all"
      ? orders
      : orders.filter((order) => order.status === orderpage)


  const fetchingorders = async () => {
    try {
      setloading(true);

      const res = await api.get("/Adminroutes/getOrderlist");

      if (res.data.success) {

        const formattedOrders = res.data.orderlist.map(order => ({
          id: order.id,
          _id: order._id, // use your custom orderNumber if you added it
          customer: order.shippingAddress.fullName,
          date: new Date(order.createdAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          }),
          amount: `Rs ${order.totalAmount}`,
          status: order.orderStatus
        }));

        setorders(formattedOrders);
      }

      setloading(false);

    } catch (error) {
      console.log(error);
      setloading(false);
    }
  };

  useEffect(() => {
    fetchingorders();
  }, []);



  const handleStatusChange = async (orderId, newStatus) => {
    if (!orderId || !newStatus) {
      return;
    }

    try {
      setstatusUpdateLoading(true)
      const res = await api.patch(`/Adminroutes/updateOrder/${orderId}`, {
        orderStatus: newStatus
      });
      setstatusUpdateLoading(false)
      if (res.data.success) {
        fetchingorders();
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error)
    }
  };


  if (statusUpdateLoading) {
    return <ProgressLoader isActive={true} />
  }


  return (
    <div className="order-page">

      {/* HEADER */}
      <div className="order-header">
        <div className="order-header-left">
          <h1>Order Management</h1>
          <p>{filteredOrders.length} Orders found</p>
        </div>

        <div className="order-header-right">
          <img
            src={assets.Tayyab}
            alt="User"
            className="order-profile-img"
          />
          <h2>Mr Tayyab</h2>
        </div>
      </div>

      {/* NAV TABS */}

      <div className="order-tabs">
        {statusTabs.map(status => (
          <button
            key={status}
            className={orderpage === status ? "active" : ""}
            onClick={() => setorderpage(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>


      {/* TABLE */}
      <div className="order-table-wrapper">
        <div className="order-table">
          <div className="order-row order-head">
            <span>Order ID</span>
            <span>Customer</span>
            <span>Date</span>
            <span>Amount</span>
            <span>Invoice</span>
            <span>Status</span>
          </div>

          {filteredOrders.map((order, index) => (
            <div className="order-row" key={index}>
              <span className="order-id">{order.id}</span>
              <span>{order.customer}</span>
              <span>{order.date}</span>
              <span className="order-amount">{order.amount}</span>

              <span className="order-invoice">
                <a
                  href={`${import.meta.env.VITE_BASE_URL}/Adminroutes/downloadInvoice/${order._id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="order-download-btn"
                >
                  Download
                </a>

              </span>
              <select
                className={`order-status-select ${order.status}`}
                value={order.status}
                onChange={(e) => handleStatusChange(order._id, e.target.value)}
              >
                {statusTabs.slice(1).map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>

            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
