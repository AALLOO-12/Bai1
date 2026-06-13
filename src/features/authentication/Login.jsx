import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Tên người dùng & mật khẩu không được để trống.");
      return;
    }

    setError("");
    alert("Đã đăng nhập.");
  };

  return (
    <div className="container">
      <h2>Trang đăng nhập</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Đăng nhập</button>
      </form>

      <p>
        <Link to="/register">Đăng ký</Link> nếu bạn chưa có tài khoản
      </p>
    </div>
  );
}

export default Login;