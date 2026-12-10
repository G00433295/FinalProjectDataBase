import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  function login(e) {
    e.preventDefault();
    navigate("/home");
  }

  return (
    <div className="login-background">
      <div className="login-page">
        <h1>GAA Jersey Finder</h1>
        <h2>Welcome</h2>
        <p>Wear Your County Colours</p>

        <form onSubmit={login}>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button>Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;