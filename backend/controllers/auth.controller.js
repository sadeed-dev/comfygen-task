import { sendOtp, verifyOtpAndLogin } from "../services/auth.service.js";

export async function sendOtpController(req, res, next) {
  try {
    const result = await sendOtp(req.body.mobile);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
}

export async function verifyOtpController(req, res, next) {
  try {
    const result = await verifyOtpAndLogin(req.body);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
}
