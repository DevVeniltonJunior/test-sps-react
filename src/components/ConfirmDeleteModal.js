import React, { useState } from "react";

function ConfirmDeleteModal({ user, onClose, onConfirm }) {
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm(user.id);
      onClose();
    } catch (err) {
      console.error("Erro ao deletar:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={overlay}>
      <div style={modal} role="dialog" aria-modal="true">
        <h3>Confirmar exclusão</h3>
        <p>Tem certeza que deseja deletar o usuário <strong>{user.name || user.email}</strong>?</p>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button onClick={handleConfirm} disabled={loading} className="danger">
            {loading ? "Deletando..." : "Deletar"}
          </button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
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

const modal = {
  background: "var(--color-background)",
  color: "var(--color-text)",
  padding: 28,
  borderRadius: 10,
  width: 420,
  maxWidth: "95vw",
  boxShadow: "0 8px 32px 0 rgba(10,98,208,0.18)",
  border: "1.5px solid var(--color-surface)",
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
};

export default ConfirmDeleteModal;
