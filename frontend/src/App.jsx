import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/emissions/")
      .then((res) => {
        console.log("API DATA:", res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.error("Error:", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      {/* TITLE */}
      <h1>🌱 ESG Emissions Dashboard</h1>

      {/* TOTAL COUNT */}
      <h2>Total Records: {data.length}</h2>

      {/* DATA DISPLAY */}
      {data.length === 0 ? (
        <p>No data available</p>
      ) : (
        data.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "10px",
              backgroundColor: "#f9f9f9"
            }}
          >
            <p><b>Category:</b> {item.category}</p>
            <p><b>Activity:</b> {item.activity}</p>
            <p><b>Quantity:</b> {item.quantity}</p>
            <p><b>Unit:</b> {item.unit}</p>
            <p><b>Status:</b> {item.status}</p>
            <p><b>Scope:</b> {item.scope}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;