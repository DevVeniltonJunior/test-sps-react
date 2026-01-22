import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authService } from "../services/index.js";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      if (authService && authService.isAuthenticated && authService.isAuthenticated()) {
        navigate("/home");
      }
    } catch (err) {
      console.error('Erro ao verificar autenticação:', err);
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Preencha email e senha.");
      return;
    }

    setLoading(true);
    try {
      const data = await authService.login(email, password);
      authService.saveAuth(data);
      
      navigate("/home");
    } catch (err) {
      console.error("Erro no login:", err);
      const msg = err?.response?.data?.message || "Erro ao efetuar login.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '48px auto', padding: 24 }}>
      <h1>Entrar</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            autoComplete="username"
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            autoComplete="current-password"
          />
        </div>

        {error && (
          <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>
        )}

        <div>
          <button type="submit" disabled={loading} style={{ padding: '8px 16px' }}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </div>
      </form>

      <div style={{ marginTop: 16 }}>
        <Link to="/home">Ir para Home</Link>
      </div>
    </div>
  );
}

export default SignIn;
