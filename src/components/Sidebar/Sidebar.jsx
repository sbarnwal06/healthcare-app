import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

import "./Sidebar.css";

const Sidebar = () => {

    const { logout } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <aside className="sidebar">
            <h2 className="sidebar-title">
                Healthcare
            </h2>
            <nav>
                <ul>
                    <li>
                        <NavLink
                            to="/dashboard"
                        >
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/doctors"
                        >
                            Doctors
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/appointments/"
                        >
                            Appointments
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/profile"
                        >
                            Profile
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <button
                className="logout-btn"
                onClick={handleLogout}
            >
                Logout
            </button>
        </aside>
    );
};

export default Sidebar;