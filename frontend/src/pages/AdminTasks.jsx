import { useEffect, useState } from "react";
import http from "../api/http";
import Container from "../components/Container";
import toast from "react-hot-toast";

export default function AdminTasks() {
  const [tasks, setTasks] = useState([]);

  const fetchAllTasks = async () => {
    try {
      const { data } = await http.get("/tasks/admin/all");
      setTasks(data.data || []);
    } catch (e) {
      toast.error("Admin access only");
    }
  };

  useEffect(() => {
 +
    fetchAllTasks();
  }, []);

  return (
    ""
    // <Container>
    //   <h1 className="text-3xl font-semibold text-gray-800">
    //     Admin • All Tasks
    //   </h1>

    //   <div className="mt-6 space-y-4">
    //     {tasks.map((task) => (
    //       <div
    //         key={task._id}
    //         className="rounded-2xl border border-gray-200 bg-white px-6 py-5 shadow-sm"
    //       >
    //         <h3 className="text-lg font-semibold">{task.title}</h3>
    //         <p className="text-sm text-gray-500">
    //           User: {task.userId?.mobile || "N/A"}
    //         </p>
    //       </div>
    //     ))}
    //   </div>
    // </Container>
  );
}
