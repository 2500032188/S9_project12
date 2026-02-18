import { useState } from "react";
import "./App.css";

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState("");

  const handleSubmit = (type) => {
    setUserType(type);
    setIsLoggedIn(true);
    setActiveModal(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType("");
  };

  return (
    <>
      {!isLoggedIn ? (
        <>
          <div className="home">
            <button onClick={() => setActiveModal("login")}>Login</button>
            <button onClick={() => setActiveModal("register")}>Register</button>
          </div>

          {activeModal === "login" && (
            <div className="overlay">
              <div className="modal">
                <h2>Login</h2>
                <input type="text" placeholder="Username" />
                <input type="password" placeholder="Password" />
                <div className="actions">
                  <button onClick={() => setActiveModal(null)}>Cancel</button>
                  <button onClick={() => handleSubmit("Login User")}>
                    Login
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeModal === "register" && (
            <div className="overlay">
              <div className="modal">
                <h2>Register</h2>
                <input type="text" placeholder="Username" />
                <input type="email" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <div className="actions">
                  <button onClick={() => setActiveModal(null)}>Cancel</button>
                  <button onClick={() => handleSubmit("Registered User")}>
                    Register
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="dashboard">
          <h1>Welcome to Dashboard 🎉</h1>
          <p>
            You are logged in as: <strong>{userType}</strong>
          </p>

          <div className="dashboard-cards">
            <div className="card">📊 Analytics</div>
            <div className="card">📁 Projects</div>
            <div className="card">⚙ Settings</div>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </>
  );
}

export default App;
