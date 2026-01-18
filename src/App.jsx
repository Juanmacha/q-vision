import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './componentes/navbar.jsx'
import Footer from './componentes/footer.jsx'
import Home from './pages/home.jsx'

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const toggleLogin = () => setShowLogin(!showLogin);

  const handleLogin = (name) => {
    setUser(name);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <>
      <Navbar onLoginClick={toggleLogin} user={user} onLogout={handleLogout} />
      <Home showLogin={showLogin} closeLogin={() => setShowLogin(false)} onLogin={handleLogin} user={user} />
      <Footer />
    </>
  )
}

export default App
