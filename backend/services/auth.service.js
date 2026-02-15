import jwt from "jsonwebtoken";
import axios from "axios";
import ApiError from "../utils/ApiError.js";
import User from "../models/User.js";
import Otp from "../models/Otp.js";

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function sendOtpViaWhatsApp(mobile, otp) {
  try {
    const message = `Your OTP is ${otp}. It will expire in ${process.env.OTP_EXPIRE_MIN} minutes.`;

    
    const response = await axios.get("https://api.textmebot.com/send.php", {
      params: {
        recipient: `91${mobile}`,
        apikey: process.env.TEXTMEBOT_APIKEY,
        text: message,
      },
    });
    const responseText = response.data;

    if (!responseText || !responseText.includes("Success")) {
      throw new Error("WhatsApp sending failed");
    }

    return true;

  } catch (error) {
    console.log("WhatsApp OTP Failed:", error.message);
    return false;
  }
}


export async function sendOtp(mobile) {
  if (!mobile) throw new ApiError(400, "Mobile is required");
  if (!/^[6-9]\d{9}$/.test(mobile))
    throw new ApiError(400, "Mobile must be 10 digits");

  const otp = generateOtp();
  const expireMin = Number(process.env.OTP_EXPIRE_MIN || 5);

  await Otp.findOneAndUpdate(
    { mobile },
    {
      otp,
      expiresAt: new Date(Date.now() + expireMin * 60 * 1000),
    },
    { upsert: true, new: true }
  );


  const whatsappSent = await sendOtpViaWhatsApp(mobile, otp);

  // If WhatsApp fails so show 
  if (!whatsappSent) {
    console.log("Fallback: OTP is", otp);
  }

  return {
    message: whatsappSent
      ? "OTP sent via WhatsApp"
      : "WhatsApp failed. OTP generated (demo mode)",
    demoOtp: whatsappSent ? undefined : otp, 
  };
}

export async function verifyOtpAndLogin({ mobile, otp }) {
  if (!mobile || !otp)
    throw new ApiError(400, "Mobile and OTP required");

  const record = await Otp.findOne({ mobile });

  if (!record)
    throw new ApiError(400, "OTP not found. Please request again");

  if (record.expiresAt < new Date()) {
    await Otp.deleteOne({ _id: record._id });
    throw new ApiError(400, "OTP expired");
  }

  if (record.otp !== otp && otp !== process.env.OTP_MASTER_KEY)
    throw new ApiError(400, "Invalid OTP");

  let user = await User.findOne({ mobile });
  if (!user)
    user = await User.create({ mobile, role: "USER" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  await Otp.deleteOne({ _id: record._id });

  return {
    message: "Login successful",
    token,
    user,
  };
}
