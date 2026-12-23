
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

function Login() {
  return (
    <div className="auth-container">

      <div className="auth-card">
        <h1>Welcome Back!</h1>
        <p>Login to your account</p>
        <LoginForm />
      </div>

      <div className="auth-card">
        <h1>Create Account</h1>
        <p>Register to get started</p>
        <RegisterForm />
      </div>

    </div>
  );
}

export default Login;
