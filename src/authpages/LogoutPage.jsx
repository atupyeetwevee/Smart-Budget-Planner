import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";

const LogoutPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    // Clear authentication data
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");

    // Clear cached user information
    queryClient.clear();

    // Redirect to login
    navigate("/login", { replace: true });
  };

  return (
    <button onClick={handleLogout}>
      <LogOut size={20} />
      {/* <span>Logout</span> */}
    </button>
  );
};

export default LogoutPage;
