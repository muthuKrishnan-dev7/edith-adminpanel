import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import PageLoader from "../components/PageLoader";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn, checking } = useContext(AuthContext);

  if (checking) return <PageLoader />; // idhu illana refresh-la login page-ku thookidum
  if (!isLoggedIn) return <Navigate to="/admin/login" replace={true} />;
  return children;
}
