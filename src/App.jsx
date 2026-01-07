import { useState } from "react";

import penIcon from "./assets/ink_pen.svg";
import flatwareIcon from "./assets/flatware.svg";
import electricIcon from "./assets/electrical_services.svg";
import deleteIcon from "./assets/delete.svg";

function App() {
  // ===== STATES =====
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [nextId, setNextId] = useState(1);

  // ===== ADD ITEM =====
  const handleAdd = () => {
    // 1. Name empty
    if (name.trim() === "") {
      setError("Item name must not be empty");
      return;
    }

    // 2. Duplicate name (case insensitive)
    const duplicate = items.some(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) {
      setError("Item must not be duplicated");
      return;
    }

    // 3. Category not selected
    if (category === "") {
      setError("Please select a category");
      return;
    }

    // 4. Price < 0
    if (Number(price) < 0) {
      setError("Price must not be less than 0");
      return;
    }

    // ADD ITEM
    const newItem = {
      id: nextId,
      name,
      category,
      price: Number(price),
    };

    setItems([...items, newItem]);
    setNextId(nextId + 1);

    // RESET
    setName("");
    setCategory("");
    setPrice("");
    setError("");
  };

  // ===== DELETE ITEM =====
  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // ===== CATEGORY ICON =====
  const getCategoryIcon = (cat) => {
    if (cat === "Stationary") return penIcon;
    if (cat === "Kitchenware") return flatwareIcon;
    if (cat === "Appliance") return electricIcon;
    return "";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Item Management App</h2>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Item Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {/* FORM ROW */}
          <tr>
            <td>-</td>

            <td>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </td>

            <td>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select</option>
                <option value="Stationary">Stationary</option>
                <option value="Kitchenware">Kitchenware</option>
                <option value="Appliance">Appliance</option>
              </select>
            </td>

            <td>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </td>

            <td>
              <button onClick={handleAdd}>Add Item</button>
            </td>
          </tr>

          {/* DATA ROWS */}
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>
                <img
                  src={getCategoryIcon(item.category)}
                  alt={item.category}
                  width="24"
                />
              </td>
              <td>{item.price}</td>
              <td>
                <img
                  src={deleteIcon}
                  alt="delete"
                  width="20"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDelete(item.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ERROR MESSAGE */}
      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default App;
