import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <h1 className="logo">Aplicação de Tarefas</h1>

        <nav className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Home
          </NavLink>

          <NavLink
            to="/add-task"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Adicionar Tarefa
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;