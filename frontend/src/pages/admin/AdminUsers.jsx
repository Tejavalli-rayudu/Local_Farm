import { useEffect, useState } from "react";
import "./Admin.css";
const API_URL = "http://localhost:3000/api";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadUsers = async () => {
      try {
        const response = await fetch(
          `${API_URL}/admin/users`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load users"
          );
        }

        if (active) {
          setUsers(
            Array.isArray(data)
              ? data
              : data.users || []
          );
        }
      } catch (err) {
        console.error("Users error:", err);

        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="admin-users">
        <div className="users-message">
          Loading users...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-users">
        <div className="users-error">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="admin-users">

      <div className="users-header">
        <div>
          <h1>Manage Users 👥</h1>
          <p>
            View all registered LocalFarm users.
          </p>
        </div>

        <div className="users-count">
          {users.length} Users
        </div>
      </div>

      <div className="users-card">

        {users.length === 0 ? (
          <div className="users-message">
            No users found.
          </div>
        ) : (
          <div className="users-table-wrapper">

            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Registered</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>

                    <td>
                      <strong>
                        {user.name}
                      </strong>
                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>
                      <span
                        className={`user-role ${
                          user.role === "admin"
                            ? "admin-role"
                            : "customer-role"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td>
                      {user.created_at
                        ? new Date(
                            user.created_at
                          ).toLocaleDateString()
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default AdminUsers;
