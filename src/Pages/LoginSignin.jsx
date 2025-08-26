import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/LoginSignin.css'

const LoginSignin = () => {
  const [isSignup, setIsSignup] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = () => {
    const name = document.querySelector('#name')?.value;
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;

    if (isSignup) {
      if (name && email && password) {
        localStorage.setItem('user', JSON.stringify({ name, email, password }));
        alert('Signup successful!');
        setIsSignup(false);
      } else {
        alert('Please fill all fields');
      }
    } else {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (storedUser?.email === email && storedUser?.password === password) {
        alert(`Welcome back, ${storedUser.name}!`);
        navigate('/'); 
      } else {
        alert('Invalid credentials');
      }
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{isSignup ? 'Sign Up' : 'Login'}</h1>
        <div className="loginsignup-fields">
          {isSignup && <input type="text" id="name" placeholder="Your Name" />}
          <input type="email" id="email" placeholder="Email Address" />
          <input type="password" id="password" placeholder="Password" />
          <button onClick={handleSubmit}>{isSignup ? 'Sign Up' : 'Login'}</button>
        </div>
        <p className="loginsignup-login">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <span onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? 'Login here' : 'Sign up here'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignin;