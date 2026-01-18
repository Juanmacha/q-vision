import React from "react";
import './navbar.css';

const Navbar = ({ onLoginClick, user, onLogout }) => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <img src="/images/logo_actualizado.png" alt="IzyAcademy Logo" />
            </div>
            <ul className="navbar-links">
                <li><a href="#inicio">Inicio</a></li>
                <li className="has-submenu">
                    <a href="#rutas">Rutas de Formación <span className="caret">▼</span></a>
                    <ul className="submenu">
                        <li><a href="#cientifico">Científico De Datos</a></li>
                        <li><a href="/rutas-dot-net">Ruta de Formación En .NET</a></li>
                        <li><a href="#automatizacion">Ruta de Formación en Automatización</a></li>
                    </ul>
                </li>
                <li className="has-submenu">
                    <a href="#cursos">Cursos <span className="caret">▼</span></a>
                </li>
                <li><a href="#nosotros">Quiénes somos</a></li>
            </ul>
            <div className="navbar-actions">
                {user ? (
                    <div className="user-menu">
                        <span className="user-name">👤 {user}</span>
                        <button onClick={onLogout} className="logout-btn">Cerrar Sesión</button>
                    </div>
                ) : (
                    <button onClick={onLoginClick} className="login-btn-action">
                        <span>👤 Inicio de Sesión</span>
                    </button>
                )}
                <span className="divider">|</span>
                <div className="search-icon">🔍</div>
            </div>
        </nav>
    );
}

export default Navbar;