// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./AdminLogin.css";

// const AdminLogin = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   // Check if already logged in
//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
//     if (isLoggedIn === "true") {
//       navigate("/admin");
//     }
//   }, [navigate]);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setIsLoading(true);

//     // Hardcoded credentials (for demo only)
//     const validUsername = "admin";
//     const validPassword = "radhedispoworld@12345!@#$%";

//     // Fake delay to simulate API
//     await new Promise((resolve) => setTimeout(resolve, 800));

//     if (username === validUsername && password === validPassword) {
//       localStorage.setItem("isAdminLoggedIn", "true");
//       navigate("/admin");
//     } else {
//       setError("Invalid username or password ❌");
//     }

//     setIsLoading(false);
//   };

//   return (
//     <div className="admin-login-container">
//       <form onSubmit={handleLogin} className="admin-login-form">
//         <div className="admin-login-header">
//           <div className="admin-login-icon">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               width="28"
//               height="28"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </div>
//           <h2 className="admin-login-title">Admin Login</h2>
//           <p className="admin-login-subtitle">
//             Enter your credentials to access the admin panel
//           </p>
//         </div>

//         {error && (
//           <div className="admin-error-message">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 20 20"
//               fill="currentColor"
//               width="20"
//               height="20"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             <span>{error}</span>
//           </div>
//         )}

//         <div className="admin-form-group">
//           <label htmlFor="username" className="admin-form-label">
//             Username
//           </label>
//           <input
//             id="username"
//             type="text"
//             placeholder="Enter your username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             className="admin-form-input"
//             required
//             autoComplete="username"
//           />
//         </div>

//         <div className="admin-form-group">
//           <label htmlFor="password" className="admin-form-label">
//             Password
//           </label>
//           <input
//             id="password"
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="admin-form-input"
//             required
//             autoComplete="current-password"
//           />
//         </div>

//         <button type="submit" disabled={isLoading} className="admin-login-button">
//           {isLoading ? (
//             <div className="admin-loading">
//               <svg
//                 className="admin-spinner"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 width="20"
//                 height="20"
//               >
//                 <circle
//                   cx="12"
//                   cy="12"
//                   r="10"
//                   stroke="currentColor"
//                   strokeWidth="4"
//                   opacity="0.25"
//                 ></circle>
//                 <path
//                   fill="currentColor"
//                   d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 
//                   5.291A7.962 7.962 0 014 12H0c0 3.042 
//                   1.135 5.824 3 7.938l3-2.647z"
//                   opacity="0.75"
//                 ></path>
//               </svg>
//               Logging in...
//             </div>
//           ) : (
//             "Login"
//           )}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AdminLogin;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const navigate = useNavigate();

  // Check if already logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (isLoggedIn === "true") {
      navigate("/admin");
    }
    
    // Check if user was locked out
    const lockoutUntil = localStorage.getItem("lockoutUntil");
    if (lockoutUntil && new Date().getTime() < parseInt(lockoutUntil)) {
      const timeLeft = Math.ceil((parseInt(lockoutUntil) - new Date().getTime()) / 1000 / 60);
      setError(`Too many failed attempts. Try again in ${timeLeft} minutes.`);
      setIsLoading(true);
      
      // Enable form after lockout period
      const timer = setTimeout(() => {
        setIsLoading(false);
        setError("");
        localStorage.removeItem("lockoutUntil");
        localStorage.removeItem("loginAttempts");
      }, parseInt(lockoutUntil) - new Date().getTime());
      
      return () => clearTimeout(timer);
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
    
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    // Input validation
    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Please fill in all fields");
      return;
    }
    
    setIsLoading(true);

    // Get credentials from environment variables (more secure)
    const validUsername = process.env.REACT_APP_ADMIN_USERNAME || "admin";
    const validPassword = process.env.REACT_APP_ADMIN_PASSWORD || "radhedispoworld@12345!@#$%";

    // Check login attempts
    const currentAttempts = parseInt(localStorage.getItem("loginAttempts") || "0");
    if (currentAttempts >= 5) {
      // Lock out for 30 minutes
      const lockoutTime = new Date().getTime() + 30 * 60 * 1000;
      localStorage.setItem("lockoutUntil", lockoutTime.toString());
      setError("Too many failed attempts. Try again in 30 minutes.");
      setIsLoading(false);
      return;
    }

    // Simulate API call with delay
    try {
      await new Promise((resolve, reject) => 
        setTimeout(() => {
          if (formData.username === validUsername && formData.password === validPassword) {
            resolve();
          } else {
            reject(new Error("Invalid credentials"));
          }
        }, 800)
      );
      
      // Successful login
      localStorage.setItem("isAdminLoggedIn", "true");
      localStorage.removeItem("loginAttempts");
      localStorage.removeItem("lockoutUntil");
      navigate("/admin");
    } catch (err) {
      // Failed login
      const newAttempts = currentAttempts + 1;
      localStorage.setItem("loginAttempts", newAttempts.toString());
      setAttempts(newAttempts);
      
      if (newAttempts >= 3) {
        setError(`Invalid username or password. ${5 - newAttempts} attempts remaining before lockout.`);
      } else {
        setError("Invalid username or password");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <form onSubmit={handleLogin} className="admin-login-form" noValidate>
        <div className="admin-login-header">
          <div className="admin-login-icon" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              width="28"
              height="28"
            >
              <path
                fillRule="evenodd"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="admin-login-title">Admin Login</h2>
          <p className="admin-login-subtitle">
            Enter your credentials to access the admin panel
          </p>
        </div>

        {error && (
          <div className="admin-error-message" role="alert">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              width="20"
              height="20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className="admin-form-group">
          <label htmlFor="username" className="admin-form-label">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={formData.username}
            onChange={handleInputChange}
            className="admin-form-input"
            required
            autoComplete="username"
            disabled={isLoading}
            aria-describedby={error ? "error-message" : undefined}
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="password" className="admin-form-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleInputChange}
            className="admin-form-input"
            required
            autoComplete="current-password"
            disabled={isLoading}
            aria-describedby={error ? "error-message" : undefined}
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading} 
          className="admin-login-button"
          aria-label={isLoading ? "Logging in" : "Login"}
        >
          {isLoading ? (
            <div className="admin-loading">
              <svg
                className="admin-spinner"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                width="20"
                height="20"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  opacity="0.25"
                ></circle>
                <path
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 
                  5.291A7.962 7.962 0 014 12H0c0 3.042 
                  1.135 5.824 3 7.938l3-2.647z"
                  opacity="0.75"
                ></path>
              </svg>
              Logging in...
            </div>
          ) : (
            "Login"
          )}
        </button>
      
      </form>
    </div>
  );
};

export default AdminLogin;