import { useGetUser } from "@/hooks/useAuth";
import { Outlet, useNavigate } from "react-router-dom";

const ProtectedRoute = () => {
  const navigate = useNavigate();

  const { isLoading, data: user } = useGetUser();
  const isAuthenticated = user?.role === "authenticated";

  if (!isAuthenticated && !isLoading) navigate("/login");

  if (isLoading) return <div>Loading...</div>;

  if (isAuthenticated)
    return (
      <>
        <Outlet />
      </>
    );
};

export default ProtectedRoute;
