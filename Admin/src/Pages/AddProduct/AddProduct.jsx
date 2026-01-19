import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import "./AddProduct.css";
import api from "../../Appcontext/api.js";
import FakeProgressBar from "./Fackprogress/Progressbar.jsx";
import { toast } from "react-toastify";
import { assets } from "../../assets/index.js";

export default function AddProduct() {
    const [uploadingpercentage, setUploadingpercentage] = useState(0);
    const {
        control,
        register,
        setError,
        clearErrors,
        handleSubmit,
        formState: { errors, isSubmitting, isSubmitSuccessful },
        reset
    } = useForm({
        defaultValues: {
            images: [{ file: null }]
        }
    });


    const { fields, append, remove } = useFieldArray({
        control,
        name: "images"
    })

    const onSubmit = async (data) => {

        if (data.images.length !== 4) {
            setError("images", { message: "Please enter exit number of images" })
            return;
        }


        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("brand", data.brand);
        formData.append("originalPrice", data.originalPrice);
        formData.append("price", data.price);
        formData.append("stock", data.stock);
        formData.append("category", data.category);
        formData.append("description", data.description);

        data.images.forEach(image => {
            formData.append("images", image.file[0])
        });



        try {
            const res = await api.post("/Adminroutes/Productadd", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
            })

            if (res.data.success) {
                toast.success(res.data.message);
                reset();
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error.message);
            toast.error(error.message);
        }

    }


    return (

        <div className="add-product-page">
            {isSubmitting && <FakeProgressBar isActive={isSubmitting} done={isSubmitSuccessful} />}
            <header className="add-product-header">
                <div className="add-product-header-left">
                    <h1>Add Product</h1>
                    <p>This product will be show on you site to cutomer</p>
                </div>
                <div className="add-product-header-right">
                    <div className="add-product-profile">
                        <img src={assets.Tayyab} alt="" />
                    </div>
                    <h2>Mr Tayyab</h2>
                </div>
            </header>


            <main className="add-product-main">
                <form className="add-product-form" onSubmit={handleSubmit(onSubmit)}>

                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            {...register("name", { required: "Product name is required" })}
                        />
                        {errors.name && <span>{errors.name.message}</span>}
                    </div>

                    <div className="form-group">
                        <label>Brand</label>
                        <input
                            type="text"
                            {...register("brand", { required: "Brand is required" })}
                        />
                        {errors.brand && <span>{errors.brand.message}</span>}
                    </div>

                    <div className="form-group">
                        <label>Original Price</label>
                        <input
                            type="number"
                            {...register("originalPrice", { required: "Original price is required" })}
                        />
                        {errors.originalPrice && <span>{errors.originalPrice.message}</span>}
                    </div>

                    <div className="form-group">
                        <label>Selling Price</label>
                        <input
                            type="number"
                            {...register("price", { required: "Price is required" })}
                        />
                        {errors.price && <span>{errors.price.message}</span>}
                    </div>

                    <div className="form-group">
                        <label>Stock</label>
                        <input
                            type="number"
                            {...register("stock", { required: "Stock is required" })}
                        />
                        {errors.stock && <span>{errors.stock.message}</span>}
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select {...register("category", { required: "Category is required" })}>
                            <option value="">Select Category</option>
                            <option value="Power Tools">Power Tools</option>
                            <option value="Hand Tools">Hand Tools</option>
                            <option value="Electrical">Electrical</option>
                            <option value="Plumbing">Plumbing</option>
                        </select>
                        {errors.category && <span>{errors.category.message}</span>}
                    </div>


                    <div className="form-group full-width">
                        <label>Product Description</label>
                        <textarea
                            rows="5"
                            placeholder="Enter detailed product description..."
                            {...register("description", {
                                required: "Description is required",
                                minLength: {
                                    value: 20,
                                    message: "Description must be at least 20 characters"
                                }
                            })}
                        />
                        {errors.description && <span>{errors.description.message}</span>}
                    </div>



                    <div className="form-group full-width">
                        <label>Product Images</label>

                        {fields.map((item, index) => (
                            <div key={item.id} className="image-input-row">

                                <input
                                    type="file"
                                    accept="image/*"
                                    {...register(`images.${index}.file`, { required: true, onChange: () => clearErrors() })}
                                />

                                {item.file?.[0] && (
                                    <img
                                        src={URL.createObjectURL(item.file[0])}
                                        alt="preview"
                                        className="image-preview"
                                    />
                                )}

                                {fields.length > 1 && (
                                    <button
                                        type="button"
                                        className="remove-btn"
                                        onClick={() => {
                                            remove(index);
                                            clearErrors();
                                        }}
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}



                        <button
                            type="button"
                            className="add-btn"
                            onClick={() => {append({ file: null }); clearErrors()}}
                        >
                            + Add Another Image
                        </button>

                        {errors.images && <span className="error-text">{errors.images.message}</span>}
                    </div>
                    <button type="submit" className="submit-btn">Add Product</button>
                </form>
            </main>
        </div>
    );
}
