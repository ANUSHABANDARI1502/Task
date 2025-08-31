import React, { useState } from 'react';
import axios from 'axios';

const UploadWidget = ({ onUpload }) => {
  const [preview, setPreview] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.post('http://localhost:5000/api/products/upload', formData);
      setPreview(res.data.imageUrl);
      onUpload(res.data.imageUrl);
    } catch (error) {
      alert('Upload failed');
    }
  };

  return (
    <div className='mb-4'>
      <input type='file' onChange={handleFileChange} accept='image/*' />
      {preview && <img src={preview} alt='Preview' className='w-40 mt-2 border' />}
    </div>
  );
};

export default UploadWidget;
