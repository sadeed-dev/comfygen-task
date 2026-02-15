import Container from "../components/Container";
import Card from "../components/Card";
import { useAuth } from "../auth/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <Container>
      <Card>
        <div className="p-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="mt-2 text-slate-400 text-sm">
            Logged in as <span className="text-white">{user?.mobile}</span> •{" "}
            <span className="text-indigo-400">{user?.role}</span>
          </p>
        </div>
      </Card>
    </Container>
  );
}
