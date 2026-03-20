import type { ReactElement } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks";

export function ProtectedRoute({ children }: { children: ReactElement }) {
  const { uid, initializing } = useAppSelector((state) => state.auth);

  if (initializing) {
    return <div className="centered">Checking session...</div>;
  }

  if (!uid) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
