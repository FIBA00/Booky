import ProtectedRoute from "./protectedRoute.jsx";

export default function Workspace({ children, tenant = false }) {
    return (
      <ProtectedRoute>
        {tenant ? (
          <TenantRoute>
            <AppShell>{children}</AppShell>
          </TenantRoute>
        ) : (
          <AppShell>{children}</AppShell>
        )}
      </ProtectedRoute>
    );
  }
  