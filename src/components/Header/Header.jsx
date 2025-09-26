import React from 'react';


const Header = () => {
  return (
    <header className="py-3">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold fs-4" href="#home">Foodieland</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
            <ul className="navbar-nav gap-3">
              <li className="nav-item"><a className="nav-link active fw-semibold text-dark" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#menu">Menu</a></li>
              <li className="nav-item"><a className="nav-link" href="#blog">Blog</a></li>
              <li className="nav-item"><a className="nav-link" href="#pages">Pages</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#shop">Shop</a></li>
            </ul>
          </div>
          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-lg-flex gap-3 ms-3 text-secondary">
              <a href="#facebook" className="text-secondary">FB</a>
              <a href="#instagram" className="text-secondary">IG</a>
              <a href="#twitter" className="text-secondary">TW</a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;