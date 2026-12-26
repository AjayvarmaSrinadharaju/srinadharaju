
import React, { useState } from 'react';
import businesslogo from '../images/BUSINESS_LOGO.png';
import { ERROR_MESSAGES } from '../constants/errors';
import { signupApi } from '../services/authService';

function CreateAccount() {

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [signupErrors, setSignupErrors] = useState({
    nameError: false,
    emailError: false,
    passwordError: false
  });

  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  // Update form data
  const updateName = (e) => {
    setSignupData(prev => ({
      ...prev,
      name: e.target.value
    }));
  };

  const updateEmail = (e) => {
    setSignupData(prev => ({
      ...prev,
      email: e.target.value
    }));
  };

  const updatePassword = (e) => {
    setSignupData(prev => ({
      ...prev,
      password: e.target.value
    }));
  };

  // Form validation
  const handleSignup = async (e) => {

    e.preventDefault();
    setApiError("");

    const tempErrors = {
      nameError: signupData.name.trim().length < 8,
      emailError: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupData.email),
      passwordError: signupData.password.length < 8
    };

    setSignupErrors(tempErrors);

    const hasErrors = Object.values(tempErrors).some(error => error);

    if (hasErrors) {
      return;
    }

    try {

      setLoading(true);

      const apiResponse = await signupApi(signupData);

      console.log("Signup response:", apiResponse.data);

      alert("Account created successfully!");

      // Handle navigation after successful signup here

    } catch (error) {

      console.error("Signup API Error:", error);

      if (error.response) {
        setApiError(
          error.response.data?.message || 
          `Server error: ${error.response.status}`
        );
      } 
      else if (error.request) {
        setApiError("Server not responding. Please try again.");
      } 
      else {
        setApiError(error.message);
      }

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="container">

      <div className="row justify-content-center">
        <div className="col-4">

          <div className="text-center">
            <img
              src={businesslogo}
              className="logo-img"
              alt="Business Logo"
            />
          </div>

          <div className="card">
            <div className="card-body">

              <h3>Create Account</h3>

              <form onSubmit={handleSignup}>

                {/* Name */}
                <div className="mb-3">
                  <strong>Your name</strong>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    value={signupData.name}
                    onChange={updateName}
                  />

                  <div className="text-danger">
                    {signupErrors.nameError &&
                      ERROR_MESSAGES.SIGNUP.NAME}
                  </div>
                </div>

                {/* Email */}
                <div className="mb-3">
                  <strong>Email</strong>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={signupData.email}
                    onChange={updateEmail}
                  />

                  <div className="text-danger">
                    {signupErrors.emailError &&
                      ERROR_MESSAGES.SIGNUP.EMAIL}
                  </div>
                </div>

                {/* Password */}
                <div className="mb-3">
                  <strong>Password</strong>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={signupData.password}
                    onChange={updatePassword}
                  />

                  <div className="text-danger">
                    {signupErrors.passwordError &&
                      ERROR_MESSAGES.SIGNUP.PASSWORD}
                  </div>
                </div>

                <div>
                  <i className="bi bi-info-circle"></i>
                  Password must be at least 8 characters.
                </div>

                {apiError && (
                  <div className="text-danger mt-3">
                    {apiError}
                  </div>
                )}

                <div className="mt-4">
                  <p>
                    To verify your number, we will send you
                    a text message with a temporary code.
                  </p>
                </div>

                <div className="d-grid mt-4">

                  <button
                    type="submit"
                    className="btn btn-warning"
                    disabled={loading}
                  >
                    {loading ? "Creating Account..." : "Create Account"}
                  </button>

                </div>

              </form>

            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="row justify-content-center mt-5">
        <div className="col-4 text-center">

          <div className="row">
            <div className="col-4">
              <a href="/conditions">Conditions of use</a>
            </div>

            <div className="col-4">
              <a href="/privacy">Privacy policy</a>
            </div>

            <div className="col-4">
              <a href="/help">Help</a>
            </div>
          </div>

          <div className="mt-3">
            &copy; 2026, srinadharaju.com, Inc.
          </div>

        </div>
      </div>

    </div>
  );
}

export default CreateAccount;
