import { useEffect, useState } from "react";
import "./Admin.css";

const API_URL = "http://localhost:3000/api";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  quantity: "",
  category: "",
  farmer_id: "",
  image: "",
};

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);

  /* =========================================
     LOAD PRODUCTS + FARMERS
  ========================================= */

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const [productsResponse, farmersResponse] =
          await Promise.all([
            fetch(`${API_URL}/admin/products`),
            fetch(`${API_URL}/admin/farmers`),
          ]);

        const productsData = await productsResponse.json();
        const farmersData = await farmersResponse.json();

        if (!productsResponse.ok) {
          throw new Error(
            productsData.message || "Failed to load products"
          );
        }

        if (!farmersResponse.ok) {
          throw new Error(
            farmersData.message || "Failed to load farmers"
          );
        }

        if (active) {
          setProducts(
            Array.isArray(productsData) ? productsData : []
          );

          setFarmers(
            Array.isArray(farmersData) ? farmersData : []
          );
        }
      } catch (err) {
        console.error("Admin products error:", err);

        if (active) {
          setError(
            err.message || "Failed to load products"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      active = false;
    };
  }, []);

  /* =========================================
     FORM CHANGE
  ========================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =========================================
     ADD PRODUCT
  ========================================= */

  const openAddModal = () => {
    setEditingProduct("new");
    setForm(emptyForm);
  };

  /* =========================================
     EDIT PRODUCT
  ========================================= */

  const handleEdit = (product) => {
    setEditingProduct(product);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      quantity: product.quantity || "",
      category: product.category || "",
      farmer_id: product.farmer_id || "",
      image: product.image || "",
    });
  };

  /* =========================================
     CANCEL
  ========================================= */

  const handleCancel = () => {
    setEditingProduct(null);
    setForm(emptyForm);
  };

  /* =========================================
     IMAGE URL
  ========================================= */

  const getImageUrl = (image) => {
    if (!image) {
      return "";
    }

    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    return `http://localhost:3000${image}`;
  };

  /* =========================================
     CATEGORY FALLBACK
  ========================================= */

  const getProductIcon = (category) => {
    switch (category?.toLowerCase()) {
      case "fruits":
        return "🍎";

      case "vegetables":
        return "🥕";

      case "dairy":
        return "🥛";

      case "grains":
        return "🌾";

      default:
        return "🌱";
    }
  };

  /* =========================================
     SAVE PRODUCT
  ========================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const isNewProduct =
        editingProduct === "new";

      const url = isNewProduct
        ? `${API_URL}/products`
        : `${API_URL}/products/${editingProduct.id}`;

      const response = await fetch(url, {
        method: isNewProduct ? "POST" : "PUT",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: Number(form.price),
          quantity: Number(form.quantity),
          category: form.category,

          farmer_id: form.farmer_id
            ? Number(form.farmer_id)
            : null,

          image: form.image.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save product"
        );
      }

      if (isNewProduct) {
        setProducts((previous) => [
          data.product,
          ...previous,
        ]);

        alert("Product added successfully!");
      } else {
        setProducts((previous) =>
          previous.map((product) =>
            product.id === editingProduct.id
              ? data.product
              : product
          )
        );

        alert("Product updated successfully!");
      }

      handleCancel();
    } catch (err) {
      console.error("Save product error:", err);
      alert(err.message);
    }
  };

  /* =========================================
     DELETE PRODUCT
  ========================================= */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/products/${id}`,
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
          data.message || "Failed to delete product"
        );
      }

      setProducts((previous) =>
        previous.filter(
          (product) => product.id !== id
        )
      );

      alert("Product deleted successfully!");
    } catch (err) {
      console.error("Delete product error:", err);
      alert(err.message);
    }
  };

  /* =========================================
     LOADING
  ========================================= */

  if (loading) {
    return (
      <div className="admin-products">
        <div className="products-message">
          Loading products...
        </div>
      </div>
    );
  }

  /* =========================================
     ERROR
  ========================================= */

  if (error) {
    return (
      <div className="admin-products">
        <div className="products-error">
          {error}
        </div>
      </div>
    );
  }

  /* =========================================
     PAGE
  ========================================= */

  return (
    <div className="admin-products">

      {/* HEADER */}

      <div className="products-header">
        <div>
          <h1>Manage Products 🛒</h1>

          <p>
            View, add, edit and manage marketplace
            products and farmers.
          </p>
        </div>

        <div className="products-header-actions">

          <button
            className="add-product-btn"
            onClick={openAddModal}
          >
            + Add Product
          </button>

          <div className="product-count">
            {products.length} Products
          </div>

        </div>
      </div>

      {/* PRODUCT TABLE */}

      <div className="products-admin-card">

        {products.length === 0 ? (
          <div className="empty-products">
            No products found.
          </div>
        ) : (

          <div className="admin-products-table-wrapper">

            <table className="admin-products-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product</th>
                  <th>Farmer</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {products.map((product) => (

                  <tr key={product.id}>

                    {/* ID */}

                    <td>
                      #{product.id}
                    </td>

                    {/* PRODUCT */}

                    <td>

                      <div className="admin-product-name">

                        <div className="product-placeholder">

                          {product.image ? (

                            <img
                              src={getImageUrl(
                                product.image
                              )}
                              alt={product.name}
                              onError={(event) => {
                                event.currentTarget.style.display =
                                  "none";

                                if (
                                  event.currentTarget
                                    .nextElementSibling
                                ) {
                                  event.currentTarget
                                    .nextElementSibling
                                    .style.display =
                                    "flex";
                                }
                              }}
                            />

                          ) : null}

                          <span
                            style={{
                              display: product.image
                                ? "none"
                                : "flex",
                            }}
                          >
                            {getProductIcon(
                              product.category
                            )}
                          </span>

                        </div>

                        <div>

                          <strong>
                            {product.name}
                          </strong>

                          <span>
                            {product.description ||
                              "No description"}
                          </span>

                        </div>

                      </div>

                    </td>

                    {/* FARMER */}

                    <td>

                      <strong className="farmer-name-cell">
                        {product.farmer_name ||
                          "Not assigned"}
                      </strong>

                    </td>

                    {/* CATEGORY */}

                    <td>

                      <span className="category-badge">
                        {product.category ||
                          "Other"}
                      </span>

                    </td>

                    {/* PRICE */}

                    <td>

                      <strong>
                        ₹
                        {Number(
                          product.price || 0
                        ).toFixed(2)}
                      </strong>

                    </td>

                    {/* QUANTITY */}

                    <td>
                      {product.quantity}
                    </td>

                    {/* ACTIONS */}

                    <td>

                      <div className="product-actions">

                        <button
                          className="edit-btn"
                          onClick={() =>
                            handleEdit(product)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(
                              product.id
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

      {/* =========================================
          ADD / EDIT MODAL
      ========================================= */}

      {editingProduct && (

        <div className="edit-overlay">

          <div className="edit-modal">

            {/* MODAL HEADER */}

            <div className="edit-modal-header">

              <div>

                <h2>
                  {editingProduct === "new"
                    ? "Add Product"
                    : "Edit Product"}
                </h2>

                <p>
                  {editingProduct === "new"
                    ? "Add a new marketplace product"
                    : "Update product information"}
                </p>

              </div>

              <button
                className="close-btn"
                onClick={handleCancel}
                type="button"
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit}>

              {/* PRODUCT NAME */}

              <label>
                Product Name

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Fresh Tomatoes"
                  required
                />

              </label>

              {/* DESCRIPTION */}

              <label>
                Description

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the product"
                  rows="3"
                  required
                />

              </label>

              {/* IMAGE URL */}

              <label>
                Product Image URL

                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                />

              </label>

              {/* IMAGE PREVIEW */}

              {form.image && (

                <div className="image-preview">

                  <p>Image Preview</p>

                  <img
                    src={getImageUrl(form.image)}
                    alt="Product preview"
                    onError={(event) => {
                      event.currentTarget.style.display =
                        "none";
                    }}
                  />

                </div>

              )}

              {/* PRICE + QUANTITY */}

              <div className="form-row">

                <label>
                  Price

                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    placeholder="40"
                    required
                  />

                </label>

                <label>
                  Quantity

                  <input
                    type="number"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    min="0"
                    placeholder="50"
                    required
                  />

                </label>

              </div>

              {/* CATEGORY */}

              <label>
                Category

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select category
                  </option>

                  <option value="Vegetables">
                    Vegetables
                  </option>

                  <option value="Fruits">
                    Fruits
                  </option>

                  <option value="Grains">
                    Grains
                  </option>

                  <option value="Dairy">
                    Dairy
                  </option>

                </select>

              </label>

              {/* FARMER */}

              <label>
                Farmer

                <select
                  name="farmer_id"
                  value={form.farmer_id}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select farmer
                  </option>

                  {farmers.map((farmer) => (

                    <option
                      key={farmer.id}
                      value={farmer.id}
                    >
                      {farmer.name}
                    </option>

                  ))}

                </select>

              </label>

              {/* BUTTONS */}

              <div className="edit-form-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  {editingProduct === "new"
                    ? "Add Product"
                    : "Save Changes"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminProducts;