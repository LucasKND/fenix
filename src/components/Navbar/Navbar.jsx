import { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <div className="logo-icon">
            <img src={logo} alt="Fênix Concursos Logo" />
          </div>
          <span>Fênix Concursos</span>
        </div>
        
        <ul className="navbar-links">
          <li><a href="#cursos">Cursos</a></li>
          <li><a href="#materiais">Materiais</a></li>
          <li><a href="#precos">Preços</a></li>
          <li><a href="#aprovados">Aprovados</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>

        <div className="navbar-actions">
          <a href="#login" className="login-link">Entrar</a>
          <button className="signup-btn">Cadastrar</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
