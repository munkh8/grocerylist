import { useState } from "react";

const AddItemForm = ({ onAddItem }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [isStocked, setIsStocked] = useState(false);

  const handleSubmit = () => {
    if (!name || !category || !price) {
      alert("Please fill out all fields!");
      return;
    }

    onAddItem({
      category,
      price: price.startsWith("$") ? price : `$${price}`,
      stocked: isStocked,
      name,
    });

    setName("");
    setPrice("");
    setCategory("");
    setIsStocked(false);
  };

  const inputStyle = {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    boxSizing: "border-box",
  };

  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>Add New Item</h2>
      <div style={rowStyle}>
        <label style={labelStyle}>Category:</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Category</option>
          <option value="Fruits">Fruits and Vegetables</option>
          <option value="Dairy">Dairy</option>
          <option value="Meat">Meat</option>
          <option value="Snacks">Snacks</option>
        </select>
      </div>
      <div style={rowStyle}>
        <label style={labelStyle}>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter item name"
          style={inputStyle}
        />
      </div>
      <div style={rowStyle}>
        <label style={labelStyle}>Price:</label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="$0"
          style={inputStyle}
        />
      </div>
      <div style={rowStyle}>
        <label style={labelStyle}>In Stock:</label>
        <input
          type="checkbox"
          checked={isStocked}
          onChange={(e) => setIsStocked(e.target.checked)}
        />
      </div>
      <button onClick={handleSubmit} style={addButtonStyle}>
        Add Item
      </button>
    </div>
  );
};

// style
const cardStyle = {
  width: "400px",
  backgroundColor: "white",
  border: "1px solid #e0e0e0",
  borderRadius: "12px",
  padding: "25px",
  boxShadow: "0 8px 16px rgba(0,0,0,0.08)",
};
const titleStyle = {
  marginTop: 0,
  textAlign: "center",
  color: "#333",
  marginBottom: "25px",
};
const rowStyle = {
  display: "flex",
  alignItems: "center",
  marginBottom: "15px",
};
const labelStyle = { width: "90px", color: "#333" };
const addButtonStyle = {
  backgroundColor: "blue",
  color: "white",
  border: "none",
  borderRadius: "6px",
  padding: "10px",
  cursor: "pointer",
  width: "100%",
};

export default AddItemForm;
