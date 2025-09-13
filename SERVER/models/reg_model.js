// import mongoose from "mongoose";

// const register = mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true, // Good practice
//   },
//   password: {
//     type: String,
//     required: true,
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
//   role: {
//     type: String,
//     enum: ["user", "admin"],
//     default: "user",
//   },
//   otp: String,
//   otpExpiry: Date,
// });

// const reg_data = mongoose.model("reg_data", register);

// export default reg_data;
// import mongoose from "mongoose";

// const register = mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//   },

//   email: {
//     type: String,
//     required: true,
//     unique: true,
//   },

//   password: {
//     type: String,
//     required: true,
//   },

//   phone: {
//     type: String, // optional but needed for profile
//   },

//   address: {
//     type: String, // optional but needed for profile
//   },

//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },

//   role: {
//     type: String,
//     enum: ["user", "admin"],
//     default: "user",
//   },

//   otp: String,
//   otpExpiry: Date,
// });

// const reg_data = mongoose.model("reg_data", register);
// export default reg_data;
import mongoose from "mongoose";

const register = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  createdAt: { type: Date, default: Date.now },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  otp: String,
  otpExpiry: Date,
});

const reg_data = mongoose.model("reg_data", register);
export default reg_data;
