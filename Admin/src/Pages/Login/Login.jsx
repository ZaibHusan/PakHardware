import { useForm } from "react-hook-form";

import "./Login.css"
import { useContext } from "react";
import { Appcontext } from "../../Appcontext/Appcontext";
import { toast, ToastContainer } from "react-toastify";
import api from "../../Appcontext/Api.js";

export default function Login() {
    const { isLogin, setisLogin } = useContext(Appcontext);
    const {
        setError,
        clearErrors,
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    const onSubmit = async (data) => {
        const { email, password } = data;


        const delay = async () => {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve()
                }, 5000);
            })
        }

        await delay();

        try {
            const res = await api.post("/Adminroutes/login", {
                email,
                password
            });

            if (res.data.success) {
                setError();
                toast.success(res.data.message);
                setisLogin(true);

            } else {
                setisLogin(false);
                setError("server", {
                    type: "server",
                    message: res.data.message
                });
                toast.error(res.data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };


    return (
        <div className="Login">
            <ToastContainer />
            <div className="login-form">
                <h1>Pak Hardware – Admin Login</h1>


                <form onSubmit={handleSubmit(onSubmit)}>
                    <input placeholder="Enter eamil address" {...register('email', {
                        required: "Email is required",
                        onChange: () => clearErrors()
                    })} />
                    {errors.email && <p>{errors.email.message}</p>}



                    <input placeholder="Enter password" {...register('password',
                        {
                            required: "Password is required",
                            onChange: () => clearErrors()
                        })} />
                    {errors.password && <p>{errors.password.message}</p>}


                    <button disabled={isSubmitting} style={{
                        backgroundColor: isSubmitting ? "#94a3b89f" : "#ff6a00",
                        color: "#fff",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        opacity: isSubmitting ? 0.7 : 1,
                        padding: "10px 16px",
                        border: "none",
                        borderRadius: "6px",
                        transition: "0.3s"
                    }} type="submit">{isSubmitting ? "Logging in..." : "Login"}</button>
                    {errors.server && <p className="error-text">{errors.server.message}</p>}
                </form>
                {errors.loginError && <p>{errors.loginError.message}</p>}
            </div>
        </div>
    )
}
