import { useAuth } from "./AuthContext";

export default function RoleGate({ allow = [], children, fallback = null }) {
  const { user } = useAuth();
  if (!user) return fallback;
  if (!allow.includes(user.role)) return fallback;
  return children;
}
