
function RegisterForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful!");
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>

      <label>Full Name</label>
      <input
        type="text"
        placeholder="Enter your name"
        required
      />

      <label>Email Address</label>
      <input
        type="email"
        placeholder="Enter your email"
        required
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Create password"
        required
      />

      <label>Confirm Password</label>
      <input
        type="password"
        placeholder="Confirm password"
        required
      />

      <button type="submit">Register</button>

    </form>
  );
}

export default RegisterForm;
