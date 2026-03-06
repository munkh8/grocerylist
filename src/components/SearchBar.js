const SearchBar = ({ setChecked, filterText, setFilterText }) => {
  return (
    <div style={{ paddingBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "16px",
          outlineColor: "#007bff",
          boxSizing: "border-box",
        }}
      />
      <div style={{ marginTop: "15px", display: "flex", alignItems: "center" }}>
        <input
          type="checkbox"
          id="stock-checkbox"
          onChange={(e) => setChecked(e.target.checked)}
          style={{ marginRight: "8px", cursor: "pointer" }}
        />
        <label
          htmlFor="stock-checkbox"
          style={{ cursor: "pointer", color: "#555" }}
        >
          Only show products in stock
        </label>
      </div>
    </div>
  );
};

export default SearchBar;
