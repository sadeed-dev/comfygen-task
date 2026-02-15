import { NavLink, Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import RoleGate from "../auth/RoleGate";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="border-b border-slate-200 bg-white backdrop-blur">
      <Container>
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="text-lg font-bold tracking-tight">
            Acess<span className="text-indigo-500"> Flow</span>
          </Link>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <NavLink
                  to="/tasks"
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? "bg-blue-200 text-blue-800"
                        : "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700"
                    }`
                  }
                >
                  Tasks
                </NavLink>

                <RoleGate allow={["ADMIN"]} fallback={null}>
                  <NavLink
                    to="/admin/users"
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200
                      ${
                        isActive
                          ? "bg-blue-200 text-blue-800"
                          : "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700"
                      }`
                    }
                  >
                    Admin
                  </NavLink>
                </RoleGate>

            <div className="hidden sm:flex items-center gap-2 
                rounded-full border border-slate-200 
                bg-slate-50 px-3 py-1.5 
                text-xs font-medium text-slate-600">
  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
  {user.mobile}
  <span className="text-slate-400">•</span>
  {user.role}
</div>

                <button
                  onClick={() => {
                    logout();
                    nav("/login");
                  }}
                  className="rounded-lg cursor-pointer border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-800"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="rounded-lg cursor-pointer bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
