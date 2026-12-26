import {Link } from 'react-router-dom';
import React, { useState } from 'react';


function Navbar() {

  const loggedInUserId = localStorage.getItem("user_id");
  let [showserach,setShowsearch] =useState(false)

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

        {/* Website Brand */}
        <h3 className="navbar-brand mb-0">
          SRINADHARAJU ENTERPRISES
        </h3>
        <div class="input-group">
            <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">All</button>
              <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Action before</a></li>
              <li><a className="dropdown-item" href="#">Another action before</a></li>
              <li><a className="dropdown-item" href="#">Something else here</a></li>
              <li><hr className="dropdown-divider"/></li>
              <li><a className="dropdown-item" href="#">Separated link</a></li>
            </ul>
            <input type="text" class="form-control" aria-label="Text input with 2 dropdown buttons"/>
            <button className="btn btn-outline-secondary" type="button" ><i className="bi bi-search"></i></button>
            <div className='search-down shadow'>
                { 
                showserach==true &&
                <div className='search-down shadow'>
                  <div>iphone13</div>
                  <div>ihone 14</div>
                </div>
                }
            </div>

          </div>
        {/* Navigation Items */}
        <div className="d-flex align-items-center gap-3">

          <ul className="navbar-nav flex-row gap-3">

            <li className="nav-item">
              <Link to="/" className="nav-link" >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/price" className="nav-link" >
                Price
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/section" className="nav-link" >
                Section</Link>
            </li>

            <li className="nav-item">
              <Link to="/contactUs" className="nav-link" >Contact Us</Link>
            </li>

            {/* Login Dropdown */}
            {!loggedInUserId && (
              <li className="nav-item">
                <div className="dropdown">

                  <button
                    className="btn btn-secondary dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Login
                  </button>

                  <ul className="dropdown-menu">
                    <li>
                      <Link to="/login" className="dropdown-item" >
                        LOgin
                      </Link>
                    </li>

                    <li>
                      <Link to="/admin" className="dropdown-item" >
                      New customer? <span className='text-primary'>start here</span>
                      </Link>
                    </li>

                  </ul>
                </div>
              </li>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
