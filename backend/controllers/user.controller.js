import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

export async function listUsersController(req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
}

export async function promoteToAdminController(req, res, next) {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: "ADMIN" },
      { new: true }
    );

    if (!user) throw new ApiError(404, "User not found");

    res.json({ success: true, message: "User promoted to ADMIN", data: user });
  } catch (err) {
    next(err);
  }
}
