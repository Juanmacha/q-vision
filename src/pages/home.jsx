import React, { useState, useEffect } from "react";
import './home.css';
import Swal from 'sweetalert2';
import { Eye, EyeOff } from 'lucide-react';

const Home = ({ showLogin, closeLogin, onLogin, user }) => {
  // Registration State
  const [regData, setRegData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  // Password Visibility States
  const [showRegPass, setShowRegPass] = useState(false);
  const [showRegConfPass, setShowRegConfPass] = useState(false);
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Login State
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Validations
  const validateName = (name) => /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/.test(name);
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Real-time validation effect
  useEffect(() => {
    const newErrors = {};

    if (regData.nombre && !validateName(regData.nombre)) {
      newErrors.nombre = 'El nombre no debe contener números o caracteres especiales.';
    }

    if (regData.apellidos && !validateName(regData.apellidos)) {
      newErrors.apellidos = 'Los apellidos no deben contener números.';
    }

    if (regData.email && !validateEmail(regData.email)) {
      newErrors.email = 'Formato de correo electrónico inválido.';
    }

    if (regData.password && regData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres.';
    }

    if (regData.confirmPassword && regData.password !== regData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden.';
    }

    setErrors(newErrors);
  }, [regData]);

  const isRegFormValid =
    regData.nombre && regData.apellidos && regData.email &&
    regData.password.length >= 6 &&
    regData.password === regData.confirmPassword &&
    termsAccepted &&
    privacyAccepted &&
    Object.keys(errors).length === 0;

  const handleRegSubmit = async (e) => {
    e.preventDefault();

    if (isRegFormValid) {
      try {
        const response = await fetch('http://localhost:5000/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(regData)
        });

        const data = await response.json();

        if (response.ok) {
          Swal.fire({
            icon: 'success',
            title: '¡Registro exitoso!',
            text: 'Bienvenido a IzyAcademy',
            confirmButtonColor: '#1D3A6C'
          });
          onLogin(data.user.nombre);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error en el registro',
            text: data.message || 'Ocurrió un error inesperado',
            confirmButtonColor: '#1D3A6C'
          });
        }
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error de conexión',
          text: 'No se pudo conectar con el servidor',
          confirmButtonColor: '#1D3A6C'
        });
      }
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: '¡Bienvenido de nuevo!',
          text: `Hola, ${data.user.nombre}`,
          timer: 2000,
          showConfirmButton: false
        });
        onLogin(data.user.nombre);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error de acceso',
          text: data.message || 'Credenciales incorrectas',
          confirmButtonColor: '#1D3A6C'
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error de conexión',
        text: 'No se pudo conectar con el servidor',
        confirmButtonColor: '#1D3A6C'
      });
    }
  };

  return (
    <div className="home-container">
      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay" onClick={closeLogin}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeLogin}>×</button>
            <h2>Inicie sesión en su cuenta</h2>
            <form className="login-form" onSubmit={handleLoginSubmit}>
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  required
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                />
              </div>
              <div className="input-group password-group">
                <input
                  type={showLoginPass ? "text" : "password"}
                  placeholder="Contraseña"
                  required
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowLoginPass(!showLoginPass)}
                >
                  {showLoginPass ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <button type="submit" className="login-submit">Acceder</button>
            </form>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <header className="hero">
        <h1>Continúa tu formación con IzyAcademy</h1>
        <p>Te ofrecemos una experiencia de aprendizaje basada en la formación por proyectos, apoyada en el uso de recursos interactivos para que tu aprendizaje sea efectivo.</p>
      </header>

      {/* Novedades Section */}
      <section className="novedades">
        <h2 className="section-title">Novedades</h2>
        <div className="novedades-layout">
          <div className="news-main-card">
            <img src="/images/rb_1762.webp" alt="Main News" />
            <div className="news-card-content">
              <h3>Bienvenidos a IzyAcademy</h3>
              <p>Nos complace darte la bienvenida a este innovador espacio educativo donde la excelencia académica se encuentra con la comodidad y flexibilidad. Aquí, tu aprendizaje es nuestra prioridad y nuestro campus virtual está diseñado para ofrecerte una experiencia educativa enriquecedora desde la comodidad de tu hogar.</p>
            </div>
          </div>
          <div className="news-grid">
            <div className="news-sub-card">
              <img src="/images/rb_2149247155.webp" alt="News 1" />
              <h4>Generacion de comunidad</h4>
              <p>Nos complace generar vínculos sociales entre personas que comparten un mismo interés, incentivar la construcción de un sentido de pertenencia y colaboración dentro de la comunidad.</p>
            </div>
            <div className="news-sub-card">
              <img src="/images/rb_2149392284.webp" alt="News 2" />
              <h4>Transferencia de conocimiento</h4>
              <p>Nos apasiona compartir información, habilidades y experiencias con el objetivo de aplicar y aprovechar esta información para el desarrollo de las habilidades.</p>
            </div>
            <div className="news-sub-card">
              <img src="/images/cloud.webp" alt="News 3" />
              <h4>Certificación e insignias</h4>
              <p>IzyAcademy te brinda certificaciones e insignias digitales para que compartas y valides los conocimientos adquiridos junto a nosotros.</p>
            </div>
            <div className="news-sub-card">
              <img src="/images/f5a2bf1085d40c8ece40aec882fd8303.jpg" alt="News 4" />
              <h4>Apropiación del conocimiento</h4>
              <p>Desde IzyAcademy nos importa que adquieras, comprendas y asimiles el conocimiento, habilidades e ideas que creamos para ti y para la comunidad.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Aliados Section */}
      <section className="aliados">
        <h2 className="section-title">Aliados</h2>
        <p>Nuestros entrenamientos, procesos formativos y certificaciones cuentan con el respaldo de empresas que confían en nosotros.</p>
        <div className="aliados-logos">
          <img src="/images/08f4ec17a4354d7f61dbbcac9863912d.jpg" alt="CertiProf" />
          <img src="/images/2ece06acaf4854ebcd7c203ebe68b71d.png" alt="Arcitura" />
          <img src="/images/3f224e684f64ab2595dff1b0a6b08ee8.jpg" alt="Formarte" />
          <img src="/images/49dc4d30262b6767f432c44ee62681a7.png" alt="Credly" />
          <img src="/images/afa52e9b0ac2c82f657ebb5649838767 (1).png" alt="SCRUMStudy" />
          <img src="/images/b06ceb5fd9e9bb2c519f66f0a75c7762 (1).jpg" alt="InterSoftware" />
          <img src="/images/cfe4593a81d29fb4690e126c7178842d.png" alt="Brightest" />
          <img src="/images/logo_actualizado.png" alt="Sena" style={{ height: '30px' }} />
        </div>
      </section>

      {/* Registro Section */}
      {!user && (
        <section className="registro-section">
          <div className="registro-image">
            <img src="/images/rb_2149392284.webp" alt="Registro" />
          </div>
          <div className="registro-form-container">
            <h2 className="section-title">Regístrate</h2>
            <form className="registro-form" onSubmit={handleRegSubmit}>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Nombre"
                  value={regData.nombre}
                  onChange={(e) => setRegData({ ...regData, nombre: e.target.value })}
                  required
                  className={errors.nombre ? 'input-error' : ''}
                />
                {errors.nombre && <span className="field-error">{errors.nombre}</span>}
              </div>

              <div className="input-group">
                <input
                  type="text"
                  placeholder="Apellidos"
                  value={regData.apellidos}
                  onChange={(e) => setRegData({ ...regData, apellidos: e.target.value })}
                  required
                  className={errors.apellidos ? 'input-error' : ''}
                />
                {errors.apellidos && <span className="field-error">{errors.apellidos}</span>}
              </div>

              <div className="input-group">
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  value={regData.email}
                  onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                  required
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="input-group password-group">
                <input
                  type={showRegPass ? "text" : "password"}
                  placeholder="Contraseña"
                  value={regData.password}
                  onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                  required
                  className={errors.password ? 'input-error' : ''}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowRegPass(!showRegPass)}
                >
                  {showRegPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className="input-group password-group">
                <input
                  type={showRegConfPass ? "text" : "password"}
                  placeholder="Confirmar contraseña"
                  value={regData.confirmPassword}
                  onChange={(e) => setRegData({ ...regData, confirmPassword: e.target.value })}
                  required
                  className={errors.confirmPassword ? 'input-error' : ''}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowRegConfPass(!showRegConfPass)}
                >
                  {showRegConfPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
              </div>

              <div className="form-checkbox">
                <input
                  type="checkbox"
                  id="terms"
                  checked={termsAccepted}
                  onChange={() => setTermsAccepted(!termsAccepted)}
                />
                <label htmlFor="terms">Acepto términos y condiciones</label>
              </div>
              <div className="form-checkbox">
                <input
                  type="checkbox"
                  id="privacy"
                  checked={privacyAccepted}
                  onChange={() => setPrivacyAccepted(!privacyAccepted)}
                />
                <label htmlFor="privacy">Acepto Política de tratamiento de datos</label>
              </div>
              <button type="submit" className="submit-btn" disabled={!isRegFormValid}>Registrarse</button>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
