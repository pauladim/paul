import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
        return (
            <div className="navbar-outer">
                <nav className="navbar app-container">
                    <div className="logo">
                        {/* Vite serves files from /public at root, so use /Love.png */}
                        <img src="/Love.png" alt="Burna Farm logo" />
                    </div>

                    <div className="links">
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/about">About</NavLink>
                        <NavLink to="/contact">Contact</NavLink>
                    </div>
                    <button onClick={() => navigate(-1)} aria-label="Go back">
                        Go back
                    </button>
                </nav>
            </div>
        );
}

export default Navbar;