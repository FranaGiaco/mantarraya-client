import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [email, setEmail] = useState("fran@test.com");
  const [password, setPassword] = useState("1234");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  async function login(e) {
    e.preventDefault();
    setMsg("Logueando...");
    setUsers([]);

    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg(data?.error || "Error en login");
      return;
    }

    setToken(data.token);
    setMsg("Login OK ✅");
  }

  async function getUsers() {
    setMsg("Consultando /users ...");
    setUsers([]);

    const res = await fetch(`${API_URL}/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg(data?.error || "Error al consultar users");
      return;
    }

    setUsers(data);
    setMsg("Users OK ✅");
  }

  function logout() {
    setToken("");
    setUsers([]);
    setMsg("Sesión cerrada.");
  }

  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h1>Mantarraya Client 🐙</h1>

      <form onSubmit={login} style={{ display: "grid", gap: 10, padding: 16, border: "1px solid #333", borderRadius: 12 }}>
        <label>
          Email
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: 10, marginTop: 6 }}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: 10, marginTop: 6 }}
          />
        </label>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="submit">Login</button>
          <button type="button" onClick={logout}>Logout</button>
          <button type="button" onClick={getUsers} disabled={!token}>
            Traer /users
          </button>
        </div>
      </form>

      {msg && <p><b>Estado:</b> {msg}</p>}

      <pre style={{ background: "#111", color: "#0f0", padding: 16, borderRadius: 12 }}>
        {JSON.stringify(users, null, 2)}
      </pre>
    </div>
  );
}

