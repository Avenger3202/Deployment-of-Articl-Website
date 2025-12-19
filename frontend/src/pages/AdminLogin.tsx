import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GoogleSignIn from "@/components/admin/GoogleSignIn";
import { useAdmin } from "@/contexts/AdminContext";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { isSignedIn, isAdmin } = useAdmin();

  useEffect(() => {
    // If already signed in and is admin, redirect to dashboard
    if (isSignedIn && isAdmin) {
      navigate("/admin/dashboard");
    }
  }, [isSignedIn, isAdmin, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center gradient-hero p-4">
      <GoogleSignIn />
    </div>
  );
};

export default AdminLogin;