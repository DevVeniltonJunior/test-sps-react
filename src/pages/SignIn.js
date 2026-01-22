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
    <div className="login-container">
      <div style={{
        maxWidth: 400,
        width: '100%',
        background: 'rgba(25, 23, 24, 0.92)',
        borderRadius: 12,
        boxShadow: '0 4px 24px 0 rgba(10,98,208,0.10)',
        padding: 32,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <h1 style={{ marginBottom: 24 }}>Entrar</h1>
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%' }}
              autoComplete="username"
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%' }}
              autoComplete="current-password"
            />
          </div>
          {error && (
            <div style={{ color: 'var(--color-secondary)', marginBottom: 16, textAlign: 'center' }}>{error}</div>
          )}
          <button type="submit" disabled={loading} style={{ width: '100%', marginTop: 8 }}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <div style={{ marginTop: 20 }}>
          <Link to="/home">Ir para Home</Link>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
