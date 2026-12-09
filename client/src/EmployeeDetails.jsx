 import React, { useState } from 'react';
import axios from 'axios';
 import './EmployeeDetails.css';

 function EmployeeDetails() {
    const [userDetails, setUserDetails] = useState({
        username: '',
        password: ''
    });
    axios.get('http://localhost:3001/EmployeeDetails').then((response) => {
        if (response.data.length > 0) {
            setUserDetails({
                username: response.data[0].username,
                password: response.data[0].password
            });
        }
    }).catch((error) => {
        console.error('Error fetching employee details:', error);
    }) 
  return (
    <main className="employee-page">
      <header className="employee-topbar">
        <a className="employee-brand" href="/" aria-label="Pulse home">
          <span className="employee-brand-mark" aria-hidden="true">P</span>
          <span>pulse</span>
        </a>
        <span className="employee-portal-label">
          <span className="employee-online-dot" aria-hidden="true" />
          Employee portal
        </span>
      </header>

      <section className="employee-content" aria-labelledby="employee-title">
        <div className="employee-heading">
          <span className="employee-eyebrow">YOUR ACCOUNT</span>
          <h1 id="employee-title">Employee details</h1>
          <p>View your profile and account information.</p>
        </div>

        <article className="employee-card">
          <div className="employee-card-heading">
            <div className="employee-avatar" aria-hidden="true">
              {userDetails.username ? userDetails.username.charAt(0).toUpperCase() : 'E'}
            </div>
            <div>
              <span className="employee-card-kicker">PROFILE OVERVIEW</span>
              <h2>Account information</h2>
            </div>
            <span className="employee-account-status">Active</span>
          </div>

          <div className="employee-fields">
            <div className="employee-field">
              <span>Username</span>
              <strong>{userDetails.username || 'Not available'}</strong>
            </div>
            <div className="employee-field">
              <span>Password</span>
              <strong className="employee-protected-value">Hidden for security</strong>
            </div>
          </div>

          <p className="employee-card-note">
            Keep your sign-in details private and secure.
          </p>
        </article>
        <p className="employee-footer">© 2025 Pulse. Built for better work.</p>
      </section>
    </main>
  );
}

export default EmployeeDetails;