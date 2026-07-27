import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">

        {/* Logo */}
        <NavLink className="navbar-brand fw-bold fs-4" to="/">
          ⚛️ ReactPrep
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar */}
        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <NavLink className="nav-link" to="/cycles">
                Lifecycle
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/javascript">
                JavaScript
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/react">
                React
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/redux">
                Redux
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/projects">
                Projects
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/interview">
                Interview Q&A
              </NavLink>
            </li>

          </ul>

          <button className="btn btn-warning fw-semibold">
            Start Practice
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;