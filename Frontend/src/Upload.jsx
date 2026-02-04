import axios from "axios";
import { useState } from "react";

export default function Upload() {
  const [file, setFile] = useState(null);

  const upload = async () => {
    const form = new FormData();
    form.append("file", file);
    await axios.post("https://backend-1-zam2.onrender.com/api/upload", form);
    alert("Upload started");
  };

  return (
    <>
      <h3>Upload CSV</h3>
      <input className="choose" type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={upload}>Upload</button>
    </>
  );
}
