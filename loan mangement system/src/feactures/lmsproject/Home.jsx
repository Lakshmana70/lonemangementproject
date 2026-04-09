// import React, { useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'

// export default function Home() {

//   var navigate=useNavigate()
//   useEffect(()=>{
//     console.log(window.localStorage.getItem("token"))
//     var role= window.localStorage.getItem("role")
//     if(window.localStorage.getItem("token")){
//       if(role==="admin"){
//         navigate("/manegerdashbord")
//       }
      
//       if(role==="manager"){
//         navigate("/agentdashbord")
//       }
//       if(role==="user"){
//         navigate("/userdashbord")
//       }
    
    
//   }
//   else{
//    navigate("/login")
//   }

//   })
//   return (
//     <div>

      
//     </div>
//   )
// }
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Homepage.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const token = window.localStorage.getItem("token");

  // If user is already logged in, redirect them to their dashboard
  React.useEffect(() => {
    if (token) {
      const role = window.localStorage.getItem("role");
      if (role === "admin") navigate("/manegerdashbord");
      if (role === "manager") navigate("/agentdashbord");
      if (role === "user") navigate("/userdashbord");
    }
  }, [navigate, token]);

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-transparent position-absolute w-100 py-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="/">LMS Portal</a>
          <div className="d-flex gap-3">
            <button onClick={() => navigate('/login')} className="btn btn-outline-light px-4">Login</button>
            <button onClick={() => navigate('/sign')} className="btn btn-light px-4">Register</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section text-white d-flex align-items-center">
        <div className="container text-center">
          <h1 className="display-3 fw-bold mb-4 animate-up">Smart Loans for Your Future</h1>
          <p className="lead mb-5 opacity-75 animate-up delay-1">
            Fast approvals, competitive interest rates, and a hassle-free digital experience.
            <br />Get the financial support you need today.
          </p>
          <div className="animate-up delay-2">
            <button onClick={() => navigate('/sign')} className="btn btn-light btn-lg px-5 py-3 fw-bold rounded-pill shadow-lg me-3">
              Apply Now <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-5 bg-white">
        <div className="container py-5">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="feature-card p-4 h-100">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-lightning-charge-fill text-primary fs-1"></i>
                </div>
                <h3>Fast Approval</h3>
                <p className="text-muted">Get your loan sanctioned in less than 24 hours with our paperless process.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card p-4 h-100">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-percent text-primary fs-1"></i>
                </div>
                <h3>Low Interest</h3>
                <p className="text-muted">Competitive interest rates starting from just 8.5% p.a. tailored for you.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card p-4 h-100">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-shield-check-fill text-primary fs-1"></i>
                </div>
                <h3>Secure & Safe</h3>
                <p className="text-muted">Your data is protected with enterprise-grade encryption and security.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 text-center">
        <div className="container">
          <p className="mb-0">© 2024 LMS Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}