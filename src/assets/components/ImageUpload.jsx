// src/components/ImageUpload.jsx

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
    formData.append('image', file);

    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/classify', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResult(`Defect Detected: ${response.data.defect}`);
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Steel Surface Defect Classifier</h2>

      <input type="file" onChange={handleFileChange} accept="image/*" />
      <br /><br />
      <button onClick={handleSubmit} style={styles.button}>
        Upload & Detect
      </button>

      {loading && <p>🔄 Analyzing image...</p>}
      {result && <h3 style={{ color: 'green' }}>{result}</h3>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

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
  );
}

const styles = {
  container: {
    textAlign: 'center',
    paddingTop: '50px',
    fontFamily: 'Arial, sans-serif',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#0077cc',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default ImageUpload;
