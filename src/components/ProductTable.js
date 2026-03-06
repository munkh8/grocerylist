const ProductTable = ({ info, checked, filterText, onDelete }) => {
  let data = checked ? info.filter((item) => item.stocked) : info;

  if (filterText) {
    data = data.filter((item) =>
      item.name.toLowerCase().includes(filterText.toLowerCase()),
    );
  }

  const produceData = data.filter(
    (item) => item.category === "Fruits" || item.category === "Vegetables",
  );
  const dairyData = data.filter((item) => item.category === "Dairy");
  const meatData = data.filter((item) => item.category === "Meat");
  const snacksData = data.filter((item) => item.category === "Snacks");

  const renderRows = (items) => {
    return items.map((rowData) => (
      <tr key={rowData.id}>
        <td
          style={{ ...cellStyle, color: rowData.stocked ? "black" : "#ff4d4d" }}
        >
          {rowData.name}
        </td>
        <td style={{ ...cellStyle, textAlign: "right" }}>{rowData.price}</td>
        <td style={{ ...cellStyle, textAlign: "center" }}>
          <button
            style={deleteButtonStyle}
            onClick={() => onDelete(rowData.id)}
          >
            Delete
          </button>
        </td>
      </tr>
    ));
  };

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ backgroundColor: "#f0f0f0" }}>
          <th style={{ padding: 12, textAlign: "left", color: "#333" }}>
            Name
          </th>
          <th style={{ padding: 12, textAlign: "right", color: "#333" }}>
            Price
          </th>
          <th style={{ padding: 12 }}></th>
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td
              colSpan="3"
              style={{ textAlign: "center", padding: "40px", color: "#888" }}
            >
              No Items Available
            </td>
          </tr>
        ) : (
          <>
            {produceData.length > 0 && (
              <>
                <tr>
                  <th colSpan="3" style={categoryHeaderStyle}>
                    Fruits & Vegetables
                  </th>
                </tr>
                {renderRows(produceData)}
              </>
            )}

            {dairyData.length > 0 && (
              <>
                <tr>
                  <th colSpan="3" style={categoryHeaderStyle}>
                    Dairy
                  </th>
                </tr>
                {renderRows(dairyData)}
              </>
            )}

            {meatData.length > 0 && (
              <>
                <tr>
                  <th colSpan="3" style={categoryHeaderStyle}>
                    Meat
                  </th>
                </tr>
                {renderRows(meatData)}
              </>
            )}

            {snacksData.length > 0 && (
              <>
                <tr>
                  <th colSpan="3" style={categoryHeaderStyle}>
                    Snacks
                  </th>
                </tr>
                {renderRows(snacksData)}
              </>
            )}
          </>
        )}
      </tbody>
    </table>
  );
};

const cellStyle = { padding: 12, borderBottom: "1px solid #eee" };
const deleteButtonStyle = {
  backgroundColor: "#ff4d4d",
  color: "white",
  border: "none",
  borderRadius: "6px",
  padding: "5px 10px",
  fontSize: "12px",
  cursor: "pointer",
  width: "70px",
};
const categoryHeaderStyle = {
  textAlign: "left",
  padding: "20px 12px 10px 12px",
  backgroundColor: "#f5f7fa",
  textDecoration: "underline",
  fontSize: "16px",
  color: "#333",
};

export default ProductTable;
