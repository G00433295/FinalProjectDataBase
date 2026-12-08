import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [signup, setSignup] = useState(false);
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    navigate("/home");
  }

  return (
    <div className="login-page">
      <h1>GAA Jersey Finder</h1>

      <h2>{signup ? "Create Account" : "Login"}</h2>

      <form onSubmit={handleLogin}>
        {signup && (
          <input type="text" placeholder="Full Name" required />
        )}

        <input type="email" placeholder="Email Address" required />

        <input type="password" placeholder="Password" required />

        <button type="submit">
          {signup ? "Sign Up" : "Login"}
        </button>
      </form>

      <p>
        {signup ? "Already have an account?" : "Don't have an account?"}
      </p>

      <button onClick={() => setSignup(!signup)}>
        {signup ? "Login" : "Sign Up"}
      </button>
    </div>
  );
}

export default Login;