// Admin page (sirf admin ke liye): saare users ki list, role badalna aur user delete karna.

import { useEffect, useState } from "react";
import { getAllUsers, changeUserRole, deleteUserById, getErrorMessage } from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { formatDate } from "../utils/helpers.js";

function Admin() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllUsers()
      .then((data) => setUsers(data.users))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  async function handleRoleChange(user, newRole) {
    setError("");
    try {
      await changeUserRole(user._id, newRole);
      setUsers(users.map((item) => (item._id === user._id ? { ...item, role: newRole } : item)));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleDelete(user) {
    if (!window.confirm(`${user.name} aur unke saare tasks delete karne hain?`)) return;
    setError("");
    try {
      await deleteUserById(user._id);
      setUsers(users.filter((item) => item._id !== user._id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  if (loading) return <Loader text="Users load ho rahe hain..." />;

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>Admin Panel</h1>
          <p className="muted">Kul {users.length} users</p>
        </div>
      </div>

      <ErrorMessage message={error} />

      {users.length === 0 ? (
        <div className="empty"><p>Koi user nahi mila.</p></div>
      ) : (
        <div className="card table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Naam</th>
                <th>Email</th>
                <th>Tasks</th>
                <th>Joined</th>
                <th>Role</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isMe = user._id === me._id;
                return (
                  <tr key={user._id}>
                    <td data-label="Naam">{user.name} {isMe && <span className="muted">(aap)</span>}</td>
                    <td data-label="Email">{user.email}</td>
                    <td data-label="Tasks">{user.taskCount}</td>
                    <td data-label="Joined">{formatDate(user.createdAt)}</td>
                    <td data-label="Role">
                      <select value={user.role} disabled={isMe} onChange={(e) => handleRoleChange(user, e.target.value)}>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <button className="btn btn-danger btn-small" disabled={isMe} onClick={() => handleDelete(user)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Admin;
