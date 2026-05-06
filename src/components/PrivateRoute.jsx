import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, admin }) {
  const user = JSON.parse(localStorage.getItem("userInfo"));
  if (!user) return <Navigate to="/login" />;
  if (admin && !user.isAdmin) return <Navigate to="/" />;
  return children;
}
