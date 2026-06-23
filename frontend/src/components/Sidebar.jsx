import { Link, useLocation } from "react-router-dom";

function Sidebar() {

    const location = useLocation();

    return (

        <div
            className="bg-dark text-white p-4"
            style={{
                width: "250px",
                minHeight: "100vh",
            }}
        >

            <h4 className="mb-4">

                Menu

            </h4>

            <Link
                to="/dashboard"
                className={`d-block p-2 mb-2 text-decoration-none ${
                    location.pathname === "/dashboard"
                        ? "bg-primary text-white"
                        : "text-white"
                }`}
            >
                📊 Dashboard
            </Link>

            <Link
                to="/vendor"
                className={`d-block p-2 mb-2 text-decoration-none ${
                    location.pathname === "/vendor"
                        ? "bg-primary text-white"
                        : "text-white"
                }`}
            >
                👤 Vendor Profile
            </Link>

            <Link
                to="/inquiries"
                className={`d-block p-2 text-decoration-none ${
                    location.pathname === "/inquiries"
                        ? "bg-primary text-white"
                        : "text-white"
                }`}
            >
                📅 Inquiries
            </Link>

        </div>

    );

}

export default Sidebar;