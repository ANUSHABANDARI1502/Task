import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import UploadWidget from '../components/UploadWidget';

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [uploadedImage, setUploadedImage] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleUpload = (url) => {
    setUploadedImage(url);
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{product.name}</h1>

      {/* 👕 Shirt Mockup with Design Printed on It */}
      <div className="relative w-64 h-64 mx-auto">
        <img
          src={product.image}
          alt="Shirt"
          className="w-full h-full object-cover rounded-md shadow-md"
        />
        {uploadedImage && (
          <img
            src={uploadedImage}
            alt="Design"
            className="absolute top-20 left-16 w-28 h-28 object-contain opacity-90"
            style={{
              filter: 'contrast(110%) brightness(95%)',
              mixBlendMode: 'multiply', // makes it look printed
            }}
          />
        )}
      </div>

      <p className="mt-4">{product.description}</p>
      <p className="text-lg font-semibold mb-2">₹{product.price}</p>

      <UploadWidget onUpload={handleUpload} />

      <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow-md">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductPage;
