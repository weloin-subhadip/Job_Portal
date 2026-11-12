const Navbar = () => {
  return (
    <nav className="navbar">
      <div>
        <h2>JOB PORTAL</h2>
      </div>

      <div className="navbar-links">
        <a href="/">HOME</a>
        <a href="/jobs">FIND JOBS</a>
        <a href="/login">LOGIN</a>
        <a href="/register">REGISTER</a>
      </div>
    </nav>
  );
};

export default Navbar;
