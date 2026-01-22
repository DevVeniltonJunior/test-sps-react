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
          <button onClick={handleConfirm} disabled={loading} style={{ background: "#d9534f", color: "#fff" }}>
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
  background: "#fff",
  padding: 20,
  borderRadius: 6,
  width: 420,
  maxWidth: "90%",
  boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
};

export default ConfirmDeleteModal;
