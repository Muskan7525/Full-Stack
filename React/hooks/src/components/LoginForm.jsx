function LoginForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful!");
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div>
        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" autoComplete="username" required />
      </div>

      <div>
        <label>Password</label>
        <input type="password" placeholder="Enter your password" autoComplete="current-password" required />
      </div>

      <div className="login-options">
        <label>
          <input type="checkbox" />
          Remember me
        </label>

        <a href="#">Forgot Password?</a>
      </div>
      

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;
