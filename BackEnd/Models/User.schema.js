import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50
    },

    avatar: {
      public_id: String,
      secure_url: String,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"]
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    verificationOTP: {
      type: String
    },

    verificationOTPExpiry: {
      type: Date
    },

    resetPasswordOTP: {
      type: String
    },

    resetPasswordExpiry: {
      type: Date
    },

    isBlocked: {
      type: Boolean,
      default: false
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    }
  },

  {
    timestamps: true
  }
);


const User = mongoose.model.User || mongoose.model("User", userSchema);

export default User