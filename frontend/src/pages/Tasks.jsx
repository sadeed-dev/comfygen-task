import { useEffect, useState } from "react";
import http from "../api/http";
import Container from "../components/Container";
import Card from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";
import Modal from "../components/Modal";
import toast from "react-hot-toast";
import { useAuth } from "../auth/AuthContext";

export default function Tasks() {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const endpoint =
        user?.role === "ADMIN"
          ? "/tasks/admin/all"
          : "/tasks";

      const { data } = await http.get(endpoint);
      setTasks(data.data || []);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    }
  };

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user]);

  const openCreate = () => {
    setEditId(null);
    setTitle("");
    setDescription("");
    setOpen(true);
  };

  const openEdit = (task) => {
    setEditId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
    setOpen(true);
  };

  
  const saveTask = async () => {
    if (!title || title.length < 3) {
      return toast.error("Title must be at least 3 characters");
    }

    try {
      setLoading(true);

      if (editId) {
        await http.put(`/tasks/${editId}`, { title, description });
        toast.success("Task updated successfully");
      } else {
        await http.post("/tasks", { title, description });
        toast.success("Task created successfully");
      }

      setOpen(false);
      fetchTasks();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await http.delete(`/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <Container>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">
            Tasks Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {user?.role === "ADMIN"
              ? "Admin view: Managing all users' tasks"
              : "Create and manage your tasks easily"}
          </p>
        </div>

        <button
          onClick={openCreate}
          className="rounded-xl cursor-pointer bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500"
        >
          + New Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="mt-6 space-y-4">
        {tasks.length === 0 ? (
          <Card>
            <div className="p-6 text-center text-gray-500">
              No tasks available. Create your first task.
            </div>
          </Card>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="rounded-2xl border border-gray-200 bg-white px-6 py-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {task.title}
                  </h3>

                  {task.description && (
                    <p className="mt-1 text-sm text-gray-500">
                      {task.description}
                    </p>
                  )}

                  <div className="mt-2 text-sm text-gray-400">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </div>

                  {user?.role === "ADMIN" && task.userId?.mobile && (
                    <div className="mt-1 text-xs text-blue-600">
                      Owner: {task.userId.mobile}
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(task)}
                    className="cursor-pointer rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task._id)}
                    className="cursor-pointer rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal
        open={open}
        title={editId ? "Edit Task" : "Create Task"}
        onClose={() => setOpen(false)}
      >
        <div className="space-y-4">
          <Input
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <Input
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <Button
            onClick={saveTask}
            disabled={loading}
            className="w-full cursor-pointer"
          >
            {loading
              ? "Saving..."
              : editId
              ? "Update Task"
              : "Create Task"}
          </Button>
        </div>
      </Modal>
    </Container>
  );
}
