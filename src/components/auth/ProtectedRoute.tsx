import React, { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { fetchUserProfile } from "../../store/slices/profileSlice";

const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading, error } = useSelector((state: RootState) => state.profile);
  const token = localStorage.getItem("ecomToken");

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchUserProfile());
    }
  }, [token, user, dispatch]);

  if (!token) {
    return <Navigate to="/signin" replace />;
  }

  if (error === "UNAUTHORIZED") {
    localStorage.removeItem("ecomToken");
    return <Navigate to="/signin" replace />;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
