import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access_token");
  const location = useLocation();

  console.log("ProtectedRoute token:", token); // 🔴 DEBUG

  if (!token || token === "undefined" || token === "null") {
    return <Navigate to="/Login" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;
