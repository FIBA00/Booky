/* Booky — Modern Library Atelier router: public discovery sits beside protected reader and tenant workspaces. */
import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/cartContext";
import AppShell from "./components/layout/AppShell";
import Home from "./pages/Home";
import { Brand, EmptyState } from "./components/common/UI";

const LoginPage = lazy(() =>
  import("./pages/AuthPages").then(m => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import("./pages/AuthPages").then(m => ({ default: m.RegisterPage }))
);
const ForgotPasswordPage = lazy(() =>
  import("./pages/AuthPages").then(m => ({ default: m.ForgotPasswordPage }))
);
const ResetPasswordPage = lazy(() =>
  import("./pages/AuthPages").then(m => ({ default: m.ResetPasswordPage }))
);
const DashboardPage = lazy(() =>
  import("./pages/UserPages").then(m => ({ default: m.DashboardPage }))
);
const BooksPage = lazy(() =>
  import("./pages/UserPages").then(m => ({ default: m.BooksPage }))
);
const BookDetailsPage = lazy(() =>
  import("./pages/UserPages").then(m => ({ default: m.BookDetailsPage }))
);
const CartPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.CartPage }))
);
const CheckoutPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.CheckoutPage }))
);
const DiscussionsPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.DiscussionsPage }))
);
const LibraryPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.LibraryPage }))
);
const NotificationsPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.NotificationsPage }))
);
const OrderDetailsPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.OrderDetailsPage }))
);
const OrdersPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.OrdersPage }))
);
const ProfilePage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.ProfilePage }))
);
const RentalsPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.RentalsPage }))
);
const ReviewsPage = lazy(() =>
  import("./pages/UserExtras").then(m => ({ default: m.ReviewsPage }))
);
const DiscussionPage = lazy(() => import("./pages/DiscussionPage"));
const AnalyticsPage = lazy(() =>
  import("./pages/TenantPages").then(m => ({ default: m.AnalyticsPage }))
);
const FinancePage = lazy(() =>
  import("./pages/TenantPages").then(m => ({ default: m.FinancePage }))
);
const InventoryPage = lazy(() =>
  import("./pages/TenantPages").then(m => ({ default: m.InventoryPage }))
);
const TenantBookEditorPage = lazy(() =>
  import("./pages/TenantPages").then(m => ({ default: m.TenantBookEditorPage }))
);
const TenantBooksPage = lazy(() =>
  import("./pages/TenantPages").then(m => ({ default: m.TenantBooksPage }))
);
const TenantDashboardPage = lazy(() =>
  import("./pages/TenantPages").then(m => ({ default: m.TenantDashboardPage }))
);
const TenantSettingsPage = lazy(() =>
  import("./pages/TenantPages").then(m => ({ default: m.TenantSettingsPage }))
);

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
function TenantRoute({ children }) {
  const { user } = useAuth();
  return ["tenant_admin", "platform_admin", "staff"].includes(user?.role) ? (
    children
  ) : (
    <Navigate to="/dashboard" replace />
  );
}
function Workspace({ children, tenant = false }) {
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
function NotFound() {
  return (
    <div className="min-h-screen bg-paper p-8">
      <Brand />
      <main className="mx-auto flex max-w-lg items-center pt-28">
        <EmptyState
          title="This page is not on the shelf"
          text="The route may have moved, or it may need to be created in the connected Booky service."
          action={
            <a
              className="rounded-xl bg-library px-4 py-3 text-sm font-extrabold text-white"
              href="/dashboard"
            >
              Return to your desk
            </a>
          }
        />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-paper text-sm font-extrabold text-library">
          Opening your Booky workspace…
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route
          path="/dashboard"
          element={
            <Workspace>
              <DashboardPage />
            </Workspace>
          }
        />
        <Route
          path="/books"
          element={
            <Workspace>
              <BooksPage />
            </Workspace>
          }
        />
        <Route
          path="/books/:id"
          element={
            <Workspace>
              <BookDetailsPage />
            </Workspace>
          }
        />
        <Route
          path="/books/:id/reviews"
          element={
            <Workspace>
              <ReviewsPage />
            </Workspace>
          }
        />
        <Route
          path="/books/:bookId/discussion"
          element={
            <Workspace>
              <DiscussionPage />
            </Workspace>
          }
        />
        <Route
          path="/reviews"
          element={
            <Workspace>
              <ReviewsPage />
            </Workspace>
          }
        />
        <Route
          path="/library"
          element={
            <Workspace>
              <LibraryPage />
            </Workspace>
          }
        />
        <Route
          path="/rentals"
          element={
            <Workspace>
              <RentalsPage />
            </Workspace>
          }
        />
        <Route
          path="/rentals/:id"
          element={
            <Workspace>
              <RentalsPage />
            </Workspace>
          }
        />
        <Route
          path="/orders"
          element={
            <Workspace>
              <OrdersPage />
            </Workspace>
          }
        />
        <Route
          path="/orders/:id"
          element={
            <Workspace>
              <OrderDetailsPage />
            </Workspace>
          }
        />
        <Route
          path="/cart"
          element={
            <Workspace>
              <CartPage />
            </Workspace>
          }
        />
        <Route
          path="/checkout"
          element={
            <Workspace>
              <CheckoutPage />
            </Workspace>
          }
        />
        <Route
          path="/discussions"
          element={
            <Workspace>
              <DiscussionsPage />
            </Workspace>
          }
        />
        <Route
          path="/discussions/:roomId"
          element={
            <Workspace>
              <DiscussionPage />
            </Workspace>
          }
        />
        <Route
          path="/notifications"
          element={
            <Workspace>
              <NotificationsPage />
            </Workspace>
          }
        />
        <Route
          path="/profile/:username"
          element={
            <Workspace>
              <ProfilePage />
            </Workspace>
          }
        />
        <Route
          path="/tenant/dashboard"
          element={
            <Workspace tenant>
              <TenantDashboardPage />
            </Workspace>
          }
        />
        <Route
          path="/admin"
          element={<Navigate to="/tenant/dashboard" replace />}
        />
        <Route
          path="/tenant/books"
          element={
            <Workspace tenant>
              <TenantBooksPage />
            </Workspace>
          }
        />
        <Route
          path="/tenant/books/new"
          element={
            <Workspace tenant>
              <TenantBookEditorPage />
            </Workspace>
          }
        />
        <Route
          path="/tenant/books/:id/edit"
          element={
            <Workspace tenant>
              <TenantBookEditorPage />
            </Workspace>
          }
        />
        <Route
          path="/tenant/inventory"
          element={
            <Workspace tenant>
              <InventoryPage />
            </Workspace>
          }
        />
        <Route
          path="/tenant/analytics"
          element={
            <Workspace tenant>
              <AnalyticsPage />
            </Workspace>
          }
        />
        <Route
          path="/tenant/finance"
          element={
            <Workspace tenant>
              <FinancePage />
            </Workspace>
          }
        />
        <Route
          path="/tenant/settings"
          element={
            <Workspace tenant>
              <TenantSettingsPage />
            </Workspace>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
