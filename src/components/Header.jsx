import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Header() {
  const { user, token, logout } = useAuthStore();
  const location = useLocation();

  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  return (
    <header style={{ display: "flex", justifyContent: "space-between" }}>
      <div>
        {token ? `Привет, ${user?.email}` : "Гость"}
      </div>

      <div>
        {!token ? (
          <Link to="/login">Вход</Link>
        ) : (
          <>
            <button onClick={logout}>Выход</button>
            <Link to="/create">Создать пост</Link>
          </>
        )}
      </div>
    </header>
  );
}