import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API_URL = "http://localhost:3000/api";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  location: "",
  description: "",
};

function AdminFarmers() {
  const navigate = useNavigate();

  const [farmers, setFarmers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadFarmers = async () => {
      try {
        const response = await fetch(
          `${API_URL}/admin/farmers`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load farmers"
          );
        }

        if (active) {
          setFarmers(data);
        }
      } catch (error) {
        console.error("Farmers error:", error);
        alert(error.message);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadFarmers();

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (farmer) => {
    setEditingId(farmer.id);

    setForm({
      name: farmer.name || "",
      phone: farmer.phone || "",
      email: farmer.email || "",
      location: farmer.location || "",
      description: farmer.description || "",
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const isEditing = editingId !== null;

      const url = isEditing
        ? `${API_URL}/admin/farmers/${editingId}`
        : `${API_URL}/admin/farmers`;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save farmer"
        );
      }

      if (isEditing) {
        setFarmers((previous) =>
          previous.map((farmer) =>
            farmer.id === editingId
              ? data.farmer
              : farmer
          )
        );

        alert("Farmer updated successfully!");
      } else {
        setFarmers((previous) => [
          data.farmer,
          ...previous,
        ]);

        alert("Farmer added successfully!");
      }

      closeForm();
    } catch (error) {
      console.error("Save farmer error:", error);
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this farmer?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/admin/farmers/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete farmer"
        );
      }

      setFarmers((previous) =>
        previous.filter((farmer) => farmer.id !== id)
      );

      alert("Farmer deleted successfully!");
    } catch (error) {
      console.error("Delete farmer error:", error);
      alert(error.message);
    }
  };

  const viewProducts = (id) => {
    navigate(`/admin/farmers/${id}/products`);
  };

  if (loading) {
    return (
      <div className="admin-farmers">
        <div className="farmers-message">
          Loading farmers...
        </div>
      </div>
    );
  }

  return (
    <div className="admin-farmers">

      {/* HEADER */}

      <div className="farmers-header">
        <div>
          <h1>Manage Farmers 👨‍🌾</h1>

          <p>
            View farmers and manage their marketplace
            products.
          </p>
        </div>

        <button
          className="add-farmer-btn"
          onClick={openAdd}
        >
          + Add Farmer
        </button>
      </div>

      {/* COUNT */}

      <div className="farmer-count">
        {farmers.length} Farmers
      </div>

      {/* FARMERS TABLE */}

      <div className="farmers-card">
        {farmers.length === 0 ? (
          <div className="empty-farmers">
            No farmers found.
          </div>
        ) : (
          <div className="farmers-table-wrapper">
            <table className="farmers-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Farmer</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {farmers.map((farmer) => (
                  <tr key={farmer.id}>

                    <td>
                      #{farmer.id}
                    </td>

                    <td>
                      <div className="farmer-name">
                        <span className="farmer-avatar">
                          👨‍🌾
                        </span>

                        <strong>
                          {farmer.name}
                        </strong>
                      </div>
                    </td>

                    <td>
                      {farmer.phone || "-"}
                    </td>

                    <td>
                      {farmer.email || "-"}
                    </td>

                    <td>
                      {farmer.location || "-"}
                    </td>

                    <td>
                      <div className="farmer-actions">

                        <button
                          className="view-products-btn"
                          onClick={() =>
                            viewProducts(farmer.id)
                          }
                        >
                          Products
                        </button>

                        <button
                          className="edit-farmer-btn"
                          onClick={() =>
                            openEdit(farmer)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-farmer-btn"
                          onClick={() =>
                            handleDelete(farmer.id)
                          }
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

      {/* ADD / EDIT MODAL */}

      {showForm && (
        <div className="farmer-overlay">

          <div className="farmer-modal">

            <div className="farmer-modal-header">

              <div>
                <h2>
                  {editingId
                    ? "Edit Farmer"
                    : "Add Farmer"}
                </h2>

                <p>
                  Enter farmer information
                </p>
              </div>

              <button
                className="close-farmer-btn"
                onClick={closeForm}
                type="button"
              >
                ×
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              {/* NAME */}

              <label>
                Farmer Name

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ravi Kumar"
                  required
                />
              </label>

              {/* PHONE */}

              <label>
                Phone

                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                />
              </label>

              {/* EMAIL */}

              <label>
                Email

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="farmer@gmail.com"
                />
              </label>

              {/* LOCATION */}

              <label>
                Location

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Village / City"
                />
              </label>

              {/* DESCRIPTION */}

              <label>
                Description

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="About the farmer"
                  rows="3"
                />
              </label>

              {/* BUTTONS */}

              <div className="farmer-form-actions">

                <button
                  type="button"
                  className="cancel-farmer-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-farmer-btn"
                >
                  {editingId
                    ? "Save Changes"
                    : "Add Farmer"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default AdminFarmers;
