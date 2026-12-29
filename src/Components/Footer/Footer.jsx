import React from "react";
import "./Footer.css";
import Orb from "../Orb/Orb";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Esfera pequena com a assinatura orbitando; clicar volta ao topo */}
        <a href="#intro" className="footer-orb" aria-label="Back to top">
          <Orb size="72px" ringText="Designed & Built by Marcelo Amaral · " />
          <span className="footer-sr">Designed &amp; Built by Marcelo Amaral</span>
        </a>
        <p className="footer-copyright">© 2027 Marcelo Amaral. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
