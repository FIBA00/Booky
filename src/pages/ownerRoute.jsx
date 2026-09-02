import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";

function TenantRoute({ children }) {
  const { user } = useAuth();
  return ["tenant_admin", "platform_admin", "staff"].includes(user?.role) ? (
    children
  ) : (
    <Navigate to="/dashboard" replace />
  );
}
