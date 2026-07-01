import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "../index.css";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutUser = async () => {
      try {
        // If your backend has a logout route
        await api.post("/auth/logout");
      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        // Clear stored authentication data
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
      }
    };

    logoutUser();
  }, [navigate]);

  return (
    <div className="logout-container">
      <div className="logout-card">
        <div className="logout-spinner"></div>

        <h2>Logging Out</h2>

        <p>
          Please wait while we securely sign you out of the Library Management
          System.
        </p>
      </div>
    </div>
  );
};

export default Logout;