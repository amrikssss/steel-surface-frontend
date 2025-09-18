import React, { useState } from 'react';
import axios from 'axios';

function ImageUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult('');
    setError('');
  };

  const handleSubmit = async () => {
    if (!file) {
      setError('Please upload an image first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:8000/predict', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(response.data);
      setResult(`Defect Detected: ${response.data.predicted_class}`);
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="content-box">
        <h2>Steel Surface Defect Classifier</h2>

        <input type="file" onChange={handleFileChange} accept="image/*" />
        <br /><br />
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Analyzing..." : "Upload & Detect"}
        </button>

        {loading && <p className="loading">🔄 Analyzing image...</p>}
        {result && <h3 className="defect-name">{result}</h3>}
        {error && <p className="error">{error}</p>}

        {file && (
          <div style={{ marginTop: '20px' }}>
            <p>Preview:</p>
            <img
              src={URL.createObjectURL(file)}
              alt="Preview"
              style={{ width: '300px', border: '1px solid #ccc', borderRadius: '8px' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageUpload;
