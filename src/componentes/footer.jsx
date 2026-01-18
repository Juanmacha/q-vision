import React from "react";
import './footer.css';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-top">
                <div className="footer-col">
                    <h5>Contáctanos</h5>
                    <ul>
                        <li>E-mail: comercial@qvision.us</li>
                        <li>WhatsApp: +300 255 02 55</li>
                        <li>Comunícate con nosotros</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h5>Categorías de Cursos</h5>
                    <ul>
                        <li>Desarrollo</li>
                        <li>Metodología de Pruebas</li>
                        <li>Pruebas Funcionales</li>
                        <li>Pruebas No Funcionales</li>
                        <li>DevOps</li>
                        <li>Cloud</li>
                        <li>Automatización</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h5>Certificaciones</h5>
                    <ul>
                        <li>Scrum Master</li>
                        <li>Scrum Product Owner</li>
                        <li>Scrum Developer</li>
                        <li>Agile Coach</li>
                        <li>Design Thinking</li>
                        <li>Kanban</li>
                        <li>OKR</li>
                        <li>DevOps</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h5>Q-Vision Technologies</h5>
                    <ul>
                        <li>Desarrollo de Software</li>
                        <li>Aseguramiento de Calidad</li>
                        <li>Automatización de Procesos con RPA</li>
                        <li>Talento TI</li>
                        <li>Gestión Inteligente de Datos</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h5>Soporte</h5>
                    <ul>
                        <li>Si tienes inconvenientes o dudas, contáctanos al correo izyacademy@qvision.us</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-logo">
                    <img src="/images/logo_actualizado.png" alt="Izy Logo Small" style={{ height: '40px', filter: 'brightness(0) invert(1)' }} />
                </div>
                <div className="footer-info">
                    <a href="#terms" style={{ color: 'inherit', textDecoration: 'none' }}>Términos y Condiciones</a> -
                    <a href="#privacy" style={{ color: 'inherit', textDecoration: 'none', marginLeft: '5px' }}>Política Tratamiento de Datos</a>
                </div>
                <div className="social-icons">
                    <a href="https://facebook.com/izyacademy" target="_blank" rel="noopener noreferrer">FB</a>
                    <a href="https://twitter.com/izyacademy" target="_blank" rel="noopener noreferrer">TW</a>
                    <a href="https://instagram.com/izyacademy" target="_blank" rel="noopener noreferrer">IG</a>
                    <a href="https://linkedin.com/company/izyacademy" target="_blank" rel="noopener noreferrer">LI</a>
                </div>
            </div>

            <div className="copyright-text">
                &copy; 2026 IzyAcademy - Marca Registrada By Q-Vision Technologies
            </div>
        </footer>
    );
};

export default Footer;
