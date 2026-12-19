
import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import Loader from "../common/Loader";

export default function PublicRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <Loader fullScreen />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
