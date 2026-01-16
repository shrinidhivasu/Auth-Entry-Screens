import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function WelcomePage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans px-4">
      <div className="bg-white max-w-md w-full p-8 rounded-xl shadow-md text-center">

        {/* Heading */}
        <h1 className="text-2xl font-[700] text-[#1A1A1A] mb-4">
          Welcome to Reply
          <span style={{ color: "#3CD68E" }}>Mint</span>
        </h1>

        {/* Subtitle */}
        <p className="text-[#4A4A4A] mb-6 font-[400]">
          Never miss a message that could turn into revenue.
        </p>

        {/* Features */}
        <ul className="text-left text-[#4A4A4A] mb-8 space-y-2 font-[400]">
          <li>• See all Instagram & Facebook messages in one place</li>
          <li>• Reply faster with saved replies</li>
          <li>• Track conversations that actually close</li>
        </ul>

        {/* Connect Inbox */}
        <button
          onClick={() => navigate("/connect")}
          className="w-full py-3 rounded-lg font-[600] transition"
          style={{ backgroundColor: "#007BFF", color: "#FFFFFF" }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "#0069D9")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "#007BFF")
          }
        >
          Connect Inbox
        </button>

        {/* 🔒 FORCED GAP */}
        <div style={{ height: "20px" }} />

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="text-sm font-[400] hover:underline"
          style={{ color: "#6B7280" }}
        >
          Logout
        </button>

      </div>
    </div>
  );
}
