import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Header() {
  const { user, token, logout } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header style={{ display: "flex", justifyContent: "space-between" }}>
      <div>
        {token ? `Привет, ${user?.email}` : "Гость"}
      </div>

      <div>
        {!token ? (
          <Link to="/login">Вход</Link>
        ) : (
          <button onClick={() => {
            logout();
            navigate("/login");
          }}>
            Выход
          </button>
        )}

        {token && <Link to="/create">Создать пост</Link>}
      </div>
    </header>
  );
}