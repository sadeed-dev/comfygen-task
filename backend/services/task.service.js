import ApiError from "../utils/ApiError.js";
import Task from "../models/Task.js";

export async function createTask(data, userId) {
  if (!data?.title) throw new ApiError(400, "Title is required");
  if (data.title.trim().length < 3) throw new ApiError(400, "Title must be at least 3 charactrs");

  return await Task.create({
    title: data.title.trim(),
    description: data.description?.trim() || "",
    userId
  });
}

export async function getMyTasks(userId) {
  return await Task.find({ userId }).sort({ createdAt: -1 });
}
export async function updateTask(taskId, data, userId, role) {
  if (data.title && data.title.trim().length < 3) {
    throw new ApiError(400, "Title must be at least 3 characters");
  }

  const query =
    role === "ADMIN"
      ? { _id: taskId }
      : { _id: taskId, userId }; 

  const updated = await Task.findOneAndUpdate(
    query,
    {
      ...(data.title ? { title: data.title.trim() } : {}),
      ...(data.description !== undefined
        ? { description: data.description.trim() }
        : {})
    },
    { new: true }
  );

  if (!updated) {
    throw new ApiError(404, "Task not found or unauthorized");
  }

  return updated;
}

export async function deleteTask(taskId, userId) {
  const deleted = await Task.findOneAndDelete({ _id: taskId, userId });

  if (!deleted) {
    throw new ApiError(404, "Task not found or unauthorized");
  }

  return true;
}

export async function getAllTasksForAdmin() {
  return await Task.find().sort({ createdAt: -1 });
}
