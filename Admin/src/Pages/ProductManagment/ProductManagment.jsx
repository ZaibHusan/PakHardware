import React, { use, useEffect, useState } from "react";
import "./ProductManagment.css";
import { FaEdit, FaTrash, FaToggleOn, FaToggleOff } from "react-icons/fa";
import ProductManagementSkeleton from "./ProductSkeleton/ProductSkeleton";
import api from "../../Appcontext/Api.js";
import ProgressLoader from "../../Components/ProgressLoader/ProgressLoader.jsx";
import { toast } from "react-toastify";
import EditProductToggle from "./EditProductToggle/EditProductToggle.jsx";
import { assets } from "../../assets/index.js";

export default function ProductManagment() {
  const [loading, setloading] = useState(true)
  const [products, setProducts] = useState([]);
  const [Updatingloading, setUpdatingloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [Text, setText] = useState("")
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);


  const toggleStatus = async ({ id, status }) => {
    try {
      setText("Updating status...")
      setUpdatingloading(true);
      setProgress(30)

      const res = await api.patch(`http://localhost:3000/Adminroutes/toggleStatus/${id}`, {
        CurrentStatus: status
      })
      setProgress(80)
      if (res.data.success) {
        toast.success(res.data.message)
        Productfetching();
        setProgress(100)
      } else {
        toast.error(res.data.message)
        ProgressLoader({ isActive: false })

      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
      ProgressLoader({ isActive: false })
    } finally {
      setTimeout(() => {
        setUpdatingloading(false);   // loader OFF
        setProgress(0);
      }, 400);
    }
  }

  const deleteProduct = async (id) => {
    try {
      setText("Deleting product...")
      setUpdatingloading(true);
      setProgress(30)
      const res = await api.delete(`/Adminroutes/Productdelete/${id}`);
      setProgress(80)
      if (res.data.success) {
        toast.success(res.data.message)
        Productfetching();
        setProgress(100)
      } else {
        toast.error(res.data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    } finally {
      setTimeout(() => {
        setUpdatingloading(false);   // loader OFF
        setProgress(0);
      }, 400);

    }
  }


  const Productfetching = async () => {
    try {
      const res = await api.get("/Adminroutes/Productget");


      if (res.data.success) {
        setProducts(res.data.products)
        console.log(res.data.products)
        setloading(false)
      } else {
        console.log(res.data.message)
        toast.error(res.data.message)
        setloading(false)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    Productfetching()
  }, [])


  const UpdateProduct = async (data, id) => {

    try {
      const formData = new FormData();

      const res = await api.patch(`/Adminroutes/Productupdate/${id}`,{
        name: data.name,
        brand: data.brand,
        originalPrice: data.originalPrice,
        price: data.price,
        stock: data.stock,
        category: data.category,
        description: data.description
      });

      if (res.data.success) {
        toast.success(res.data.message)
        Productfetching();
        setIsEditOpen(false)
      } else {
        toast.error(res.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }

  }



  if (loading) {
    return (
      <ProductManagementSkeleton />
    )
  }

  return (
    <div className="ProductManagment">
      <EditProductToggle
        isOpen={isEditOpen}
        product={selectedProduct}
        onClose={() => setIsEditOpen(false)}
        onSubmit={UpdateProduct}
      />

      <ProgressLoader
        isActive={Updatingloading}
        progress={progress}
        text={Text}
      />
      <header className="product-header">
        <div className="product-header-left">
          <h1>Product Management</h1>
          <p>{products.length} Products Found</p>
          <div className="product-loading">
            <button onClick={() => Productfetching()}>Refresh</button>
          </div>
        </div>

        <div className="product-header-right">
          <img
            src={assets.Tayyab}
            alt="User"
            className="product-profile-img"
          />
          <h2>Mr Tayyab</h2>
        </div>
      </header>

      <main className="product-main">
        <div className="product-table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price (Rs)</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr key={item._id}>
                  <td>
                    <img src={item.image[0].url} alt={item.name} className="product-img" />
                  </td>
                  <td>{item.name.slice(0, 20).toUpperCase().concat("...")}</td>
                  <td>{item.category}</td>
                  <td>{item.price}</td>
                  <td>
                    {item.stock > 0 ? (
                      <span className="in-stock">In Stock</span>
                    ) : (
                      <span className="out-stock">Out of Stock</span>
                    )}
                  </td>
                  <td>
                    <button
                      className={`status-btn ${item.status ? "active" : "inactive"}`}
                      onClick={() => toggleStatus({
                        id: item._id,
                        status: item.status
                      })}
                    >
                      {item.status ? <FaToggleOn /> : <FaToggleOff />}
                      {item.status ? " Active" : " Inactive"}
                    </button>
                  </td>
                  <td className="action-btns">
                    <button
                      onClick={() => {
                        setSelectedProduct(item);
                        setIsEditOpen(true);
                      }}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteProduct(item._id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
