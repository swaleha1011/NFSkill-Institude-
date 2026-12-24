import React from "react";
import { Navigate } from "react-router-dom";

const StudentProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("nfskills_student_token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default StudentProtectedRoute;
