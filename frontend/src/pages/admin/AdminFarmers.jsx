import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminFarmers.css";

const API_URL = "http://localhost:3000/api";

function AdminFarmers() {
  const navigate = useNavigate();

  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingFarmer, setEditingFarmer] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    description: "",
    image: "",
  });

  // =====================================================
  // LOAD FARMERS
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const fetchFarmers = async () => {
      try {
        const response = await fetch(`${API_URL}/admin/farmers`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load farmers"
          );
        }

        if (!cancelled) {
          setFarmers(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      } catch (err) {
        console.error("Load farmers error:", err);

        if (!cancelled) {
          setError(
            err.message || "Failed to load farmers"
          );
          setLoading(false);
        }
      }
    };

    fetchFarmers();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // FORM INPUT
  // =====================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // OPEN ADD FARMER
  // =====================================================

  const handleAdd = () => {
    setEditingFarmer(null);

    setFormData({
      name: "",
      phone: "",
      email: "",
      location: "",
      description: "",
      image: "",
    });

    setShowModal(true);
  };

  // =====================================================
  // OPEN EDIT FARMER
  // =====================================================

  const handleEdit = async (id) => {
    try {
      const response = await fetch(
        `${API_URL}/admin/farmers/${id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load farmer"
        );
      }

      setEditingFarmer(data);

      setFormData({
        name: data.name || "",
        phone: data.phone || "",
        email: data.email || "",
        location: data.location || "",
        description: data.description || "",
        image: data.image || "",
      });

      setShowModal(true);
    } catch (err) {
      console.error("Edit farmer error:", err);
      alert(err.message || "Failed to load farmer");
    }
  };

  // =====================================================
  // CLOSE MODAL
  // =====================================================

  const handleClose = () => {
    if (saving) return;

    setShowModal(false);
    setEditingFarmer(null);

    setFormData({
      name: "",
      phone: "",
      email: "",
      location: "",
      description: "",
      image: "",
    });
  };

  // =====================================================
  // SAVE FARMER
  // =====================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      alert("Farmer name is required");
      return;
    }

    try {
      setSaving(true);

      const url = editingFarmer
        ? `${API_URL}/admin/farmers/${editingFarmer.id}`
        : `${API_URL}/admin/farmers`;

      const method = editingFarmer ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          location: formData.location.trim(),
          description: formData.description.trim(),
          image: formData.image.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save farmer"
        );
      }

      if (editingFarmer) {
        setFarmers((previous) =>
          previous.map((farmer) =>
            farmer.id === editingFarmer.id
              ? data.farmer
              : farmer
          )
        );
      } else {
        setFarmers((previous) => [
          data.farmer,
          ...previous,
        ]);
      }

      handleClose();

      alert(
        editingFarmer
          ? "Farmer updated successfully"
          : "Farmer added successfully"
      );
    } catch (err) {
      console.error("Save farmer error:", err);
      alert(err.message || "Failed to save farmer");
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // DELETE FARMER
  // =====================================================

  const handleDelete = async (id) => {
    const farmer = farmers.find(
      (item) => item.id === id
    );

    const confirmed = window.confirm(
      `Are you sure you want to delete ${
        farmer?.name || "this farmer"
      }?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/admin/farmers/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete farmer"
        );
      }

      setFarmers((previous) =>
        previous.filter((item) => item.id !== id)
      );

      alert("Farmer deleted successfully");
    } catch (err) {
      console.error("Delete farmer error:", err);
      alert(
        err.message || "Failed to delete farmer"
      );
    }
  };

  // =====================================================
  // VIEW FARMER PRODUCTS
  // =====================================================

  const handleProducts = (id) => {
    navigate(`/admin/farmers/${id}/products`);
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="admin-farmers-page">
        <div className="admin-farmers-loading">
          <div className="admin-spinner"></div>
          <h2>Loading Farmers...</h2>
          <p>
            Please wait while we load the farmer
            information.
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="admin-farmers-page">
        <div className="admin-farmers-error">
          <div className="error-icon">⚠️</div>

          <h2>Unable to Load Farmers</h2>

          <p>{error}</p>

          <button
            type="button"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN
  // =====================================================

  return (
    <div className="admin-farmers-page">
      <div className="admin-farmers-container">

        {/* HEADER */}

        <div className="admin-farmers-header">
          <div>
            <span className="admin-page-label">
              🌱 LOCALFARM ADMIN
            </span>

            <h1>Manage Farmers 👨‍🌾</h1>

            <p>
              View farmers and manage their
              marketplace products.
            </p>
          </div>

          <button
            type="button"
            className="add-farmer-btn"
            onClick={handleAdd}
          >
            + Add Farmer
          </button>
        </div>

        {/* SUMMARY */}

        <div className="farmer-summary">
          <div className="summary-icon">
            👨‍🌾
          </div>

          <div>
            <strong>{farmers.length}</strong>
            <span>Farmers</span>
          </div>
        </div>

        {/* TABLE */}

        <div className="farmers-table-card">
          {farmers.length === 0 ? (
            <div className="empty-farmers">
              <div>👨‍🌾</div>

              <h2>No Farmers Found</h2>

              <p>
                Add your first farmer to the
                marketplace.
              </p>

              <button
                type="button"
                onClick={handleAdd}
              >
                + Add Farmer
              </button>
            </div>
          ) : (
            <div className="table-wrapper">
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

                      {/* ID */}

                      <td>
                        <span className="farmer-id">
                          #{farmer.id}
                        </span>
                      </td>

                      {/* FARMER */}

                      <td>
                        <div className="farmer-name-cell">

                          {farmer.image ? (
                            <img
                              src={farmer.image}
                              alt={farmer.name}
                              className="farmer-table-image"
                              onError={(event) => {
                                event.currentTarget.style.display =
                                  "none";
                              }}
                            />
                          ) : (
                            <div className="farmer-avatar">
                              👨‍🌾
                            </div>
                          )}

                          <strong>
                            {farmer.name}
                          </strong>
                        </div>
                      </td>

                      {/* PHONE */}

                      <td>
                        {farmer.phone || "—"}
                      </td>

                      {/* EMAIL */}

                      <td>
                        {farmer.email || "—"}
                      </td>

                      {/* LOCATION */}

                      <td>
                        <span className="location-text">
                          📍{" "}
                          {farmer.location || "—"}
                        </span>
                      </td>

                      {/* ACTIONS */}

                      <td>
                        <div className="farmer-actions">

                          <button
                            type="button"
                            className="products-btn"
                            onClick={() =>
                              handleProducts(
                                farmer.id
                              )
                            }
                          >
                            Products
                          </button>

                          <button
                            type="button"
                            className="edit-btn"
                            onClick={() =>
                              handleEdit(
                                farmer.id
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-btn"
                            onClick={() =>
                              handleDelete(
                                farmer.id
                              )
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

      </div>

      {/* =================================================
          ADD / EDIT MODAL
      ================================================= */}

      {showModal && (
        <div className="farmer-modal-overlay">
          <div className="farmer-modal">

            {/* MODAL HEADER */}

            <div className="farmer-modal-header">
              <div>
                <span className="modal-label">
                  👨‍🌾 FARMER DETAILS
                </span>

                <h2>
                  {editingFarmer
                    ? "Edit Farmer"
                    : "Add Farmer"}
                </h2>

                <p>
                  Enter farmer information
                </p>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={handleClose}
                disabled={saving}
              >
                ×
              </button>
            </div>

            {/* FORM */}

            <form
              className="farmer-form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}

              <div className="form-group">
                <label htmlFor="name">
                  Farmer Name *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter farmer name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PHONE */}

              <div className="form-group">
                <label htmlFor="phone">
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="text"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              {/* EMAIL */}

              <div className="form-group">
                <label htmlFor="email">
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* LOCATION */}

              <div className="form-group">
                <label htmlFor="location">
                  Location
                </label>

                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="Example: Guntur, Andhra Pradesh"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              {/* IMAGE URL */}

              <div className="form-group">
                <label htmlFor="image">
                  Image URL
                </label>

                <input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="https://example.com/farmer.jpg"
                  value={formData.image}
                  onChange={handleChange}
                />

                <small className="field-help">
                  Paste a direct URL of the farmer or
                  farm image.
                </small>
              </div>

              {/* IMAGE PREVIEW */}

              {formData.image && (
                <div className="image-preview-box">
                  <span>Image Preview</span>

                  <img
                    src={formData.image}
                    alt="Farmer preview"
                    onError={(event) => {
                      event.currentTarget.style.display =
                        "none";
                    }}
                  />
                </div>
              )}

              {/* DESCRIPTION */}

              <div className="form-group">
                <label htmlFor="description">
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="Enter farmer description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              {/* BUTTONS */}

              <div className="farmer-form-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleClose}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-farmer-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingFarmer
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