import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    axios.get("https://backend-1-zam2.onrender.com/api/records")
      .then(res => setRecords(res.data));
  }, []);

  return (
    <>
      <h3>Dashboard</h3>
      <p>Total Records: {records.length}</p>
    </>
  );
}
