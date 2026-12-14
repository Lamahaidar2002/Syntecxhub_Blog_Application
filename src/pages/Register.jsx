function Register() {
  return (
    <main>
      <div className="auth-card">
        <h2>Create an Account</h2>
        <p>Join the BlogSpace community.</p>

        <form onSubmit={(e) => e.preventDefault()}>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Create a password" required />

          <button type="submit">Register</button>
        </form>
      </div>
    </main>
  );
}

export default Register;
