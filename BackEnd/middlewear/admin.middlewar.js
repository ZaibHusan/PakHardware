import jwt from "jsonwebtoken";


export const adminMiddlewar = (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.send({
            success: false,
            message: "Please login first"
        })
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        if (!decoded.id === "Admin" || !decoded.email === process.env.ADMIN_EMAIL) {
            return res.send({
                success: false,
                message: "Admin login required"
            })
        }
        req.user = decoded;
        next();

    } catch (error) {
        return res.send({
            success: false,
            message: error.message  || "something went  wrong in admin middleware"
        })
    }
}