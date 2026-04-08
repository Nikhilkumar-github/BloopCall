import { Link } from "react-router-dom";
import { Bell, LogOut, Users } from "lucide-react";
import { axiosInstance } from "../lib/axios";

const Layout = ({ children, showSidebar }) => {

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-base-100">

      {/* SIDEBAR */}
      {showSidebar && (
        <div className="w-64 bg-base-200 p-5 flex flex-col justify-between">

          {/* TOP */}
          <div>
            <h2 className="text-2xl font-bold mb-6">🫧BloopCall</h2>

            <Link to="/" className="block mb-3">🏠 Home</Link>

            <Link to="/" className="block mb-3">👥 Friends</Link>

            <Link to="/requests" className="block mb-3">
              📩 Friend Requests
            </Link>

            <Link to="/notifications" className="block">
              🔔 Notifications
            </Link>
          </div>

          {/* BOTTOM */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="https://api.dicebear.com/7.x/adventurer/png?seed=user"
                className="w-8 h-8 rounded-full"
              />
              <span>User</span>
            </div>

            <button onClick={handleLogout}>
              <LogOut size={20} />
            </button>
          </div>

        </div>
      )}

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* TOP BAR */}
        <div className="flex justify-end p-4 border-b border-base-300">
          <Link to="/notifications">
            <Bell />
          </Link>
        </div>

        {/* CONTENT */}
        <div className="p-6 overflow-y-auto">
          {children}
        </div>

      </div>
    </div>
  );
};

export default Layout;