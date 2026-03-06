import FilterableProductTable from "./components/FilterableProductTable";
import AddItemForm from "./components/AddItemForm";
import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const App = () => {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("groceryList");
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const [checked, setChecked] = useState(false);
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    localStorage.setItem("groceryList", JSON.stringify(products));
  }, [products]);

  const handleAddItem = (newItem) => {
    setProducts([...products, { ...newItem, id: uuidv4() }]);
  };

  const handleDeleteItem = (idToDelete) => {
    setProducts(products.filter((item) => item.id !== idToDelete));
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "40px",
        padding: "50px",
        minHeight: "100vh",
        backgroundColor: "#f4f7f6",
        boxSizing: "border-box",
      }}
    >
      <AddItemForm onAddItem={handleAddItem} />

      <FilterableProductTable
        data={products}
        checked={checked}
        setChecked={setChecked}
        filterText={filterText}
        setFilterText={setFilterText}
        onDelete={handleDeleteItem}
      />
    </div>
  );
};

export default App;
