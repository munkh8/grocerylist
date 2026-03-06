import ProductTable from "./ProductTable";
import SearchBar from "./SearchBar";

const FilterableProductTable = ({
  data,
  checked,
  setChecked,
  filterText,
  setFilterText,
  onDelete,
}) => {
  return (
    <div
      style={{
        width: "400px",
        backgroundColor: "white",
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 8px 16px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ marginTop: 0, textAlign: "center", color: "#333" }}>
        Grocery List
      </h2>
      <SearchBar
        setChecked={setChecked}
        filterText={filterText}
        setFilterText={setFilterText}
      />
      <ProductTable
        info={data}
        checked={checked}
        filterText={filterText}
        onDelete={onDelete}
      />
    </div>
  );
};

export default FilterableProductTable;
