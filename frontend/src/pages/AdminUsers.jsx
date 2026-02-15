import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import http from "../api/http";
import Container from "../components/Container";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await http.get("/users");
      setUsers(data.data || []);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Admin only route");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Container>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">
            Created Admin and Users
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage application users
          </p>
        </div>

        <button
          onClick={fetchUsers}
          disabled={loading}
          className="rounded-xl cursor-pointer bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500 disabled:opacity-60"
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {loading ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-gray-500 shadow-sm">
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-gray-500 shadow-sm">
            No users found.
          </div>
        ) : (
          users.map((u) => (
            <div
              key={u._id}
              className="rounded-2xl border border-gray-200 bg-white px-6 py-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold text-gray-800">
                    {u.mobile}
                  </div>
                  <div
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      u.role === "ADMIN"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {u.role}
                  </div>
                </div>

                <div className="text-sm text-gray-400">
                  {new Date(u.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Container>
  );
}
