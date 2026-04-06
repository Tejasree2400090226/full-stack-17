import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Folder,
  Briefcase,
  CalendarDays,
  MessageSquare,
  BarChart3,
  LogOut,
  ClipboardList,
  User
} from "lucide-react";

function Sidebar({ role = "student" }) {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {
    name: role === "teacher" ? "Teacher" : "Student",
    email: "user@email.com"
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/");
  };

  // STUDENT MENU
  const studentMenu = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18}/> },
    { name: "Projects", path: "/projects", icon: <Folder size={18}/> },
    { name: "Portfolio", path: "/portfolio", icon: <Briefcase size={18}/> },
    { name: "Deadlines", path: "/deadlines", icon: <CalendarDays size={18}/> },
    { name: "Profile", path: "/profile", icon: <User size={18}/> }
  ];

  // TEACHER MENU
  const teacherMenu = [
    { name: "Overview", path: "/teacher", icon: <LayoutDashboard size={18}/> },
    { name: "Submissions", path: "/teacher/submissions", icon: <ClipboardList size={18}/> },
    { name: "Deadlines", path: "/teacher/deadlines", icon: <CalendarDays size={18}/> },
    { name: "Profile", path: "/teacher/profile", icon: <User size={18}/> } // ✅ FIX
  ];

  const menu = role === "teacher" ? teacherMenu : studentMenu;

  return (
    <div className="sidebar">

      <div className="sidebar-top">

        <div className="sidebar-header">
          <div className="logo-box">🎓</div>
          <p>{role === "teacher" ? "Teacher Panel" : "Student Portal"}</p>
        </div>

        <ul className="menu">
          {menu.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "menu-link active" : "menu-link"
                }
              >
                {item.icon} {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

      </div>

      <div className="sidebar-bottom">

        <div className="sidebar-profile">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <p>{user?.name}</p>
            <span>{user?.email}</span>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={16} style={{ marginRight: "6px" }} />
          Sign Out
        </button>

      </div>

    </div>
  );
}

export default Sidebar;