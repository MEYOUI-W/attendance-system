import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");

  // ไม่มี token → กลับไปหน้า Login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // มี token → อนุญาตให้เข้าไปยังหน้าที่อยู่ข้างใน
  return <Outlet />;
};

export default ProtectedRoute;