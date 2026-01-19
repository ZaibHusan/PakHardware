import React, { createContext, useEffect, useState } from 'react'
import api from '../Appcontext/Api.js'
import { toast } from "react-toastify"


export const Appcontext = createContext();

export default function Appcontexprovider({ children }) {

    const [isLogin, setisLogin] = useState(false);
    const [dashboard, setDashboard] = useState(null);
    const [loading, setloading] = useState(false);


    const fetchingDashboard = async () => {
        try {
            setloading(true);
            const res = await api.get("/Storeroutes/getDashboardData");
            setloading(false);
            if (res.data.success) {
                setDashboard(res.data.data);
            } else {
                console.log(res.data.message);
            }
        } catch (error) {
            console.log(error);
        }
    }


    const isUserlogin = async () => {
        try {
            const res = await api.get("/Adminroutes/isAdminlogin");
            if (res.data.success) {
                setisLogin(true);
            } else {
                setisLogin(false)
            }
        } catch (error) {
            setisLogin(false)
            toast.error(error.message);
        }
    }

    useEffect(() => {
        isUserlogin();
    }, [isLogin])

    useEffect(() => {
        if (isLogin) {
            fetchingDashboard();
        }
    }, [isLogin])


    const Data = {
        isLogin, setisLogin,
        dashboard, loading
    }


    return (
        <Appcontext.Provider value={Data}>
            {children}
        </Appcontext.Provider>
    )
}
