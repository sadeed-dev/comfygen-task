import { Router } from "express";
import auth from "../middleware/auth.middleware.js";
import requireRole from "../middleware/role.middleware.js";
import { listUsersController, promoteToAdminController } from "../controllers/user.controller.js";

const router = Router();

router.get("/", auth, requireRole("ADMIN"), listUsersController);
router.patch("/:id/make-admin", auth, requireRole("ADMIN"), promoteToAdminController);

export default router;
