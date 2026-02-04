import axios from "axios";
import { useEffect, useState } from "react";

export default function Records() {
  const [records, setRecords] = useState([]);

  const loadRecords = () => {
    axios
      .get("https://backend-1-zam2.onrender.com/api/records")
      .then(res => setRecords(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const markMatched = async (id) => {
    await axios.put(
      `https://backend-1-zam2.onrender.com/api/records/${id}`,
      { status: "MATCHED" }
    );
    loadRecords();
  };

  return (
    <>
      <h3>Reconciliation View</h3>

      {records.length === 0 && <p>No records found</p>}

      {records.map(r => (
        <div
          key={r._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            marginBottom: "8px",
            background: "#f9fafb",
            borderLeft: "5px solid #f59e0b",
            borderRadius: "4px"
          }}
        >
          <span>
            {r.transactionId} — {r.amount}
          </span>

          <span>
            <strong>{r.status}</strong>
            {r.status === "UNMATCHED" && (
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => markMatched(r._id)}
              >
                Mark Matched
              </button>
            )}
          </span>
        </div>
      ))}
    </>
  );
}
