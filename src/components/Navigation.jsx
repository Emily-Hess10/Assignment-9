import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useArticles } from "../context/ArticlesContext";

function Navigation() {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { getUserSavedArticles } = useArticles();

  const savedArticles = getUserSavedArticles();

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/search">Search</Link> |{" "}
      <Link to="/saved">
        Saved ({savedArticles.length})
      </Link>{" "}

      {isAdmin() && (
        <>
          | <Link to="/admin">Admin</Link>
        </>
      )}

      <div style={{ float: "right" }}>
        {isAuthenticated() ? (
          <>
            <span>Welcome, {user.username} </span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navigation; 