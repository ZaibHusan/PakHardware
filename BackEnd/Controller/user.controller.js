import validator from "validator";
import User from "../Models/User.schema.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import transporter from "../Config/mailer.js";
import fs from "fs";
import path from "path";
import cloudinary from "../Config/Cloudinay.js";


export const signIn = async (req, res) => {
    const { email, password, username } = req.body;

    if (!email || !password || !username) {
        return res.send({
            success: false,
            message: "please enter all fields"
        })
    }
    if (!validator.isEmail(email)) {
        return res.send({
            success: false,
            message: "Enter correct email"
        })
    }

    try {

        const checkuser = await User.findOne({ email });

        if (checkuser) {
            return res.send({
                success: false,
                message: "user already exist"
            })
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const user = await new User({
            name: username,
            email,
            password: hashpassword
        })

        await user.save();


        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: "1d" });



        // {------- Sending welcome email to user ---------}

        const filePath = path.join(process.cwd(), "emails", "Templet", "welcome.html");
        let html = fs.readFileSync(filePath, "utf-8");

        // simple replace
        html = html.replace(/{{name}}/g, username);
        html = html.replace(/{{loginLink}}/g, "http://localhost:3000/login");
        html = html.replace(/{{year}}/g, new Date().getFullYear());

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Welcome to Pakistan Hardware",
            html
        });



        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "Production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 24 * 60 * 60 * 1000
        })

        res.send({
            success: true,
            message: "user register successfully"
        })

    } catch (error) {
        console.log(error)
        return res.send({
            success: false,
            message: error.message || "something went wrong it registeriation"
        })
    }
}


export const logIn = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.send({
            success: false,
            message: "please enter all the details"
        })
    }

    try {

        const user = await User.findOne({ email });

        if (!user) {
            return res.send({
                success: false,
                message: "user not found"
            })
        }

        console.log(user.password);
        const ckeckpassword = await bcrypt.compare(password, user.password);

        if (!ckeckpassword) {
            return res.send({
                success: false,
                message: "password is incorrect"
            })
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: "1d" });



        const filePath = path.join(process.cwd(), "emails", "login-alert.html");

        let html = fs.readFileSync(filePath, "utf-8");

        html = html.replace(/{{name}}/g, user.name);
        html = html.replace(/{{device}}/g, "Chrome on Windows");
        html = html.replace(/{{location}}/g, "Peshawar, Pakistan");
        html = html.replace(/{{time}}/g, new Date().toLocaleString());
        html = html.replace(/{{securityLink}}/g, "http://localhost:3000/reset-password");
        html = html.replace(/{{year}}/g, new Date().getFullYear());

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "New Login Detected - Pakistan Hardware",
            html
        });



        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "prodcution" ? "none" : "strict",
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.send({
            success: true,
            message: "Login successfully"
        })


    } catch (error) {
        console.log(error)
        return res.send({
            success: false,
            message: "something went wrong in login"
        })
    }
}


export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        })

        return res.send({
            success: true,
            message: "logout successfully"
        })
    } catch (error) {
        return res.send({
            success: false,
            message: "something went wrong during logout"
        })
    }
}

export const isUserlogin = (req, res) => {
    const user = req.user;


    const userDetails = {
        name: user.name,
        email: user.email,
        avatar: user.avatar.secure_url,
        _id: user._id
    }

    if (user) {
        console.log(user)
        return res.send({
            success: true,
            userDetails,
            message: "user is already login"
        })
    }
    return res.send({
        success: false,
        message: "user is not login"
    })
}



export const profileEdit = async (req, res) => {
    try {
        const userId = req.user._id;

        if (!userId) {
            return res.send({
                success: false,
                message: "Invalid user",
            })
        }
        const user = await User.findById(userId);

        if (!user) {
            return res.send({
                success: false,
                message: "user not found"
            })
        }

        if (!req.file && !req.body.name) {
            return res.send({
                success: false,
                message: "Please enter all fields"
            })
        }

        if (req.file) {
            if (user.avatar?.public_id) {
                await cloudinary.uploader.destroy(user.avatar.public_id);
            }

            user.avatar = {
                public_id: req.file.filename,
                secure_url: req.file.path
            }

        }

        if (req.body.name) {
            user.name = req.body.name;
            console.log(user.name)
        }


        await user.save();
        return res.send({
            success: true,
            message: "Profile updated successfully"
        })

    } catch (error) {
        console.log(error)
        return res.send({
            success: false,
            message: error.message || "Something going wrong it profile section"
        })
    }
}




export const UserContact = async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        // ================= VALIDATION =================
        if (!name || !email || !phone || !message) {
            return res.status(400).json({
                success: false,
                message: "Please enter all the details"
            });
        }

        const year = new Date().getFullYear();

        // ================= USER AUTO REPLY =================
        const userTemplatePath = path.join(
            process.cwd(),
            "emails",
            "Templet",
            "contact-user.html"
        );

        let userHtml = fs.readFileSync(userTemplatePath, "utf-8");

        userHtml = userHtml.replace(/{{name}}/g, name);
        userHtml = userHtml.replace(/{{message}}/g, message);
        userHtml = userHtml.replace(/{{year}}/g, year);

        // ================= ADMIN EMAIL =================
        const adminTemplatePath = path.join(
            process.cwd(),
            "emails",
            "Templet",
            "contact-admin.html"
        );

        let adminHtml = fs.readFileSync(adminTemplatePath, "utf-8");

        adminHtml = adminHtml.replace(/{{name}}/g, name);
        adminHtml = adminHtml.replace(/{{email}}/g, email);
        adminHtml = adminHtml.replace(/{{phone}}/g, phone);
        adminHtml = adminHtml.replace(/{{message}}/g, message);
        adminHtml = adminHtml.replace(/{{year}}/g, year);

        // ================= SEND TO ADMIN =================
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: "New Contact Message - Pak Hardware",
            html: adminHtml
        });

        // ================= SEND TO USER =================
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "We Received Your Message - Pak Hardware",
            html: userHtml
        });

        // ================= RESPONSE =================
        return res.status(200).json({
            success: true,
            message: "Message sent successfully"
        });

    } catch (error) {
        console.error("Contact API Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send message. Please try again later."
        });
    }
};
