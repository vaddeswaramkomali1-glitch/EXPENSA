
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div style={{ minHeight: "100vh", background: "#F4F5EF" }}>
      <header style={{
        background: "#12392F",
        color: "white",
        padding: "20px 30px"
      }}>
        <h2>EXPENSA | Admin Panel</h2>
        <p>Manage your expense tracking platform</p>
      </header>

      <main style={{ padding: "30px" }}>
        <Outlet />
      </main>
    </div>
  );
}
