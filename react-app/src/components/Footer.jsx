import React from 'react';

function Footer({ text = 'Web Programming Practical • Built with React' }) {
  return (
    <footer className="footer">
      <div className="container">
        <p>{text} • {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

export default Footer;
