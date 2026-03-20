import { signOut } from "firebase/auth";
import { NavLink, Outlet } from "react-router-dom";
import { auth } from "../services/firebase";
import { requestPermissionAndNotify } from "../services/notifications";
import { useAppSelector } from "../hooks";

export function AppLayout() {
  const email = useAppSelector((state) => state.auth.email);

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>CareOps</h2>
        <nav>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/analytics">Analytics</NavLink>
          <NavLink to="/patients">Patient Details</NavLink>
        </nav>
      </aside>
      <div className="content-shell">
        <header className="topbar">
          <div>
            <strong>{email ?? "Unknown user"}</strong>
          </div>
          <div className="topbar-actions">
            <button onClick={() => requestPermissionAndNotify()}>
              Test Notification
            </button>
            <button
              onClick={async () => {
                if (auth) {
                  await signOut(auth);
                }
              }}
            >
              Logout
            </button>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
