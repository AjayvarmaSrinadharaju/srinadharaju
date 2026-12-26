
import React from 'react';
import Login from './login';
import Contactus from './contactus';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container">

        {/* Website Brand */}
        <h3 className="navbar-brand mb-0">
          SRINADHARAJU ENTERPRISES
        </h3>

        {/* Navigation Items */}
        <div className="d-flex align-items-center gap-3">

          <ul className="navbar-nav flex-row gap-3">
            <li className="nav-item">
              <a className="nav-link" href="#Home">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#Price">
                Price
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#Section">
                Section
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contactUs">
                Contact Us
              </a>
            </li>
          </ul>

          {/* React Components */}
          <Login />
          <Contactus />

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
