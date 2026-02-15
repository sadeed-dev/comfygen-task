import { Router } from "express";
import auth from "../middleware/auth.middleware.js";
import requireRole from "../middleware/role.middleware.js";
import {
  createTaskController,
  getMyTasksController,
  updateTaskController,
  deleteTaskController,
  getAllTasksAdminController
} from "../controllers/task.controller.js";

const router = Router();

router.post("/", auth, createTaskController);
router.get("/", auth, getMyTasksController);
router.put("/:id", auth, updateTaskController);
router.delete("/:id", auth, deleteTaskController);

// ADMIN  route
router.get("/admin/all", auth, requireRole("ADMIN"), getAllTasksAdminController);

export default router;
