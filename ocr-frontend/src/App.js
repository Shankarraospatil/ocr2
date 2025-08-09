import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post("http://localhost:8000/upload/", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setResults(response.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>OCR PDF Extractor</h2>
      <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload} style={{ marginTop: "10px" }}>
        Upload and Extract
      </button>

      {results && (
        <div style={{ marginTop: "20px" }}>
          <h3>Extracted from: {results.filename}</h3>
          {results.pages.map((page) => (
            <div key={page.page} style={{ marginBottom: "20px" }}>
              <strong>Page {page.page}</strong>
              <pre>{page.text}</pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
