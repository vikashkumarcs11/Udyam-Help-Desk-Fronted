import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const AdminProtectedRoute = ({ children }) => {
  const { token, user } = useAuth();

  // ❌ Not logged in
  if (!token || !user) {
    return <Navigate to="/admin/sign-in" replace />;
  }

 
  
  return children;
};

export default AdminProtectedRoute;
