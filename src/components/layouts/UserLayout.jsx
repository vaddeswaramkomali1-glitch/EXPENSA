
import { Outlet } from "react-router-dom";

export default function UserLayout() {
  return (
    <div style={{ minHeight: "100vh", background: "#F4F5EF" }}>
      <header style={{
        background: "#12392F",
        color: "white",
        padding: "20px 30px"
      }}>
        <h2>EXPENSA</h2>
        <p>Your Personal Finance Dashboard</p>
      </header>

      <main style={{ padding: "30px" }}>
        <Outlet />
      </main>
    </div>
  );
}
