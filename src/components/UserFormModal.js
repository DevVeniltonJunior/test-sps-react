import React, { useEffect, useState } from "react";
import UserService from "../services/UserService";

const userService = new UserService();

function UserFormModal({ user, onClose, onSaved, open = false }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open) return;
    if (user) {
      setName(user.name || user.nome || "");
      setEmail(user.email || "");
      setType(user.type || "");
    } else {
      // criação: limpa campos
      setName("");
      setEmail("");
      setType("");
    }
    setPassword("");
    setError(null);
  }, [user, open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const payload = { name, email };
      if (type) payload.type = type;
      if (password) payload.password = password;

      let resp;
      if (user && user.id) {
        resp = await userService.update(user.id, payload);
      } else {
        resp = await userService.create(payload);
      }

      const result = resp?.data || resp;
      if (onSaved) onSaved(result);
      onClose();
    } catch (err) {
      console.error("Erro ao salvar usuário:", err);
      setError(err?.response?.data?.message || "Erro ao salvar usuário.");
    } finally {
      setSaving(false);
    }
  };

  const title = user && user.id ? "Editar usuário" : "Adicionar usuário";

  return (
    <div style={overlayStyle}>
      <div style={modalStyle} role="dialog" aria-modal="true">
        <h3>{title}</h3>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 8 }}>
            <label>Nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: 8 }}
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: 8 }}
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label>Tipo</label>
            <select
              value={type}
              onChange={e => setType(e.target.value)}
              style={{ width: "100%", padding: 8 }}
            >
              <option value="">Selecione...</option>
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>

          <div style={{ marginBottom: 8 }}>
            <label>{user && user.id ? "Senha (deixe em branco para não alterar)" : "Senha"}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", padding: 8 }}
            />
          </div>

          {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button type="button" onClick={onClose} disabled={saving}>
              Cancelar
            </button>
            <button type="submit" disabled={saving}>
              {saving ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const modalStyle = {
  background: "var(--color-background)",
  color: "var(--color-text)",
  padding: 28,
  borderRadius: 10,
  width: 420,
  maxWidth: "95%",
  boxShadow: "0 8px 32px 0 rgba(10,98,208,0.18)",
  border: "1.5px solid var(--color-surface)",
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
};

export default UserFormModal;
