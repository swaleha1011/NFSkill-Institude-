
function Login() {
  return (
    <section className="login-page">
      <h1>Student Login</h1>

      <form className="login-form">
        <div>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit">
          Login
        </button>
      </form>
    </section>
  );
}

export default Login;
