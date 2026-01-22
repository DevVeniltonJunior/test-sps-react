import React, { useEffect, useState } from "react";
import UserService from "../services/UserService";
import { authService } from '../services';
import { useNavigate } from 'react-router-dom';

import UserFormModal from "../components/UserFormModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import Pagination from "../components/Pagination";

const userService = new UserService();

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [confirmDeleteUser, setConfirmDeleteUser] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [pagination, setPagination] = useState({
    totalRows: 0,
    totalPages: 1,
    currentPage: 1,
    rowsPerPage: 10,
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAuthenticated || !authService.isAuthenticated()) {
      navigate('/login', { replace: true });
      return;
    }
    // eslint-disable-next-line
  }, []);

  const fetchUsers = async (page = pagination.currentPage, rowsPerPage = pagination.rowsPerPage) => {
    setLoading(true);
    setError(null);
    try {
      const resp = await userService.list(null, null, rowsPerPage, page);
      const payload = resp?.data ?? resp;
      // Esperado: { data: [...], total: number, page: number, limit: number, totalPages: number }
      setUsers(Array.isArray(payload.data) ? payload.data : []);
      // Suporte a campos string vindos do backend
      // Suporte a payload.pagination do backend
      const pag = payload.pagination || {};
      setPagination({
        totalRows: Number(
          payload.total ||
          payload.totalRows ||
          payload.total_rows ||
          pag.totalRows ||
          pag.total_rows ||
          pag.total ||
          0
        ),
        totalPages: Number(
          payload.totalPages ||
          payload.total_pages ||
          pag.totalPages ||
          pag.total_pages ||
          pag.total ||
          1
        ),
        currentPage: Number(
          payload.page ||
          payload.currentPage ||
          payload.current_page ||
          pag.currentPage ||
          pag.current_page ||
          1
        ),
        rowsPerPage: Number(
          payload.limit ||
          payload.rowsPerPage ||
          payload.rows_per_page ||
          pag.rowsPerPage ||
          pag.rows_per_page ||
          10
        ),
      });
    } catch (err) {
      console.error("Erro ao buscar usuários:", err);
      setError("Não foi possível carregar usuários.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line
  }, []);
  const handlePageChange = (page) => {
    fetchUsers(page, pagination.rowsPerPage);
  };
  const handleRowsPerPageChange = (rows) => {
    fetchUsers(1, rows);
  };

  const openEdit = (user) => {
    setSelectedUser(user);
    setIsUserModalOpen(true);
  };

  const openAdd = () => {
    setSelectedUser(null);
    setIsUserModalOpen(true);
  };

  const closeEdit = () => {
    setIsUserModalOpen(false);
    setSelectedUser(null);
  };
  const handleSaved = (updated) => {
    const u = updated?.data || updated;
    if (!u) return;

    setUsers((prev) => {
      const exists = prev.some((p) => p.id === u.id);
      if (exists) return prev.map((p) => (p.id === u.id ? u : p));
      return [u, ...prev];
    });
  };

  const openConfirmDelete = (user) => {
    setConfirmDeleteUser(user);
  };

  const closeConfirmDelete = () => setConfirmDeleteUser(null);

  const performDelete = async (id) => {
    try {
      setDeletingId(id);
      await userService.delete(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Erro ao deletar usuário:", err);
      setError("Erro ao deletar usuário.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: 960, margin: "24px auto", padding: 16 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>SPS REACT TEST</h1>
        <div>
          <button onClick={handleLogout} style={{ marginRight: 12 }}>
            Logout
          </button>
          <button onClick={openAdd}>
            Adicionar Usuário
          </button>
        </div>
      </header>

      <section style={{ marginTop: 24 }}>
        {loading ? (
          <div>Carregando usuários...</div>
        ) : error ? (
          <div style={{ color: "red" }}>{error}</div>
        ) : users.length === 0 ? (
          <div>Nenhum usuário encontrado.</div>
        ) : (
          <>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: 8, borderBottom: "1px solid #ddd" }}>ID</th>
                  <th style={{ textAlign: "left", padding: 8, borderBottom: "1px solid #ddd" }}>Nome</th>
                  <th style={{ textAlign: "left", padding: 8, borderBottom: "1px solid #ddd" }}>Email</th>
                  <th style={{ padding: 8, borderBottom: "1px solid #ddd" }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td style={{ padding: 8, borderBottom: "1px solid #f0f0f0" }}>{user.id}</td>
                    <td style={{ padding: 8, borderBottom: "1px solid #f0f0f0" }}>{user.name || user.nome || "-"}</td>
                    <td style={{ padding: 8, borderBottom: "1px solid #f0f0f0" }}>{user.email || "-"}</td>
                    <td style={{ padding: 8, borderBottom: "1px solid #f0f0f0", textAlign: "center" }}>
                      <button onClick={() => openEdit(user)} style={{ marginRight: 8 }}>
                        Editar
                      </button>
                      <button onClick={() => openConfirmDelete(user)} disabled={deletingId === user.id} className="danger">
                        {deletingId === user.id ? "Deletando..." : "Deletar"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Paginação */}
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
            />
          </>
        )}
      </section>

  {/* Edit modal */}
  <UserFormModal user={selectedUser} onClose={closeEdit} onSaved={handleSaved} open={isUserModalOpen} />

      {/* Confirm delete modal */}
      <ConfirmDeleteModal user={confirmDeleteUser} onClose={closeConfirmDelete} onConfirm={performDelete} />
    </div>
  );
}

export default Home;
