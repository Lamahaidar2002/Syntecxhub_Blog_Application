function Login() {
  return (
    <main>
      <div className="auth-card">
        <h2>Login</h2>
        <p>Welcome back to BlogSpace.</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />

          <button type="submit">Login</button>
        </form>
      </div>
    </main>
  );
}

export default Login;