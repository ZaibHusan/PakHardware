import jwt from "jsonwebtoken"
import User from "../Models/User.schema.js";


export const userMiddlewar = async (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.send({
            success: false,
            message: "Please login first"
        })
    }
    try {

        const tokendecode = jwt.verify(token, process.env.JWT_SECRET_KEY);

        if (!tokendecode.id) {
            return res.send({
                success: false,
                message: "User login required"
            })
        }

        const user = await User.findById(tokendecode.id);
        req.user = user;
        next();

    } catch (error) {
        console.log(error)
        return res.send({
            success: false,
            message: "some thing went wrong in user middle wear"
        })
    }
}