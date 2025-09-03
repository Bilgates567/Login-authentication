export default function Main() {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="container py-5">
      <nav className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="m-0">fakebook</h3>
        <button className="btn btn-outline-secondary" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <div className="text-center">
        <h4 className="mb-3">Welcome 🎉</h4>
        <p className="text-muted">
          You are logged in. This page is protected by your JWT token.
        </p>
      </div>
    </div>
  );
}
