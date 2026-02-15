import * as taskService from "../services/task.service.js";

export async function createTaskController(req, res, next) {
  try {
    const task = await taskService.createTask(req.body, req.user._id);
    res.status(201).json({ success: true, message: "Task created", data: task });
  } catch (err) {
    next(err);
  }
}

export async function getMyTasksController(req, res, next) {
  try {
    const tasks = await taskService.getMyTasks(req.user._id);
    res.json({ success: true, message: "Tasks fetched", data: tasks });
  } catch (err) {
    next(err);
  }
}

export async function updateTaskController(req, res, next) {
  try {
    const task = await taskService.updateTask(
  req.params.id,
  req.body,
  req.user._id,
  req.user.role
);
    res.json({ success: true, message: "Task updated", data: task });
  } catch (err) {
    next(err);
  }
}

export async function deleteTaskController(req, res, next) {
  try {
    await taskService.deleteTask(req.params.id, req.user._id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
}

// ADMIN
export async function getAllTasksAdminController(req, res, next) {
  try {
    const tasks = await taskService.getAllTasksForAdmin();
    res.json({ success: true, message: "All tasks fetched", data: tasks });
  } catch (err) {
    next(err);
  }
}
