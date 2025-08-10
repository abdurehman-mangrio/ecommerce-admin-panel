import React, { useState, useEffect } from 'react';
import { Save, ChevronLeft, Package, Upload, Link, XCircle } from 'lucide-react';

/**
 * A custom React hook for managing state with localStorage.
 * It synchronizes the state with localStorage, so data persists across sessions.
 *
 * @param {string} key The key to use for localStorage.
 * @param {*} initialValue The initial value for the state.
 * @returns {[any, Function]} A stateful value and a function to update it.
 */
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log("Error retrieving from localStorage:", error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log("Error writing to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
};

/**
 * The AddProductPage component provides a form for adding new products.
 * This component saves new products to local storage.
 */
function AddProductPage() {
  // Use localStorage to manage the list of products
  const [products, setProducts] = useLocalStorage('products', []);

  // State for the form fields
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    image: '',
  });

  // State for image input method and preview
  const [imageMethod, setImageMethod] = useState('url'); // 'url' or 'upload'
  const [imagePreview, setImagePreview] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Handles changes to the form input fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  // Handles image changes, either from a URL or an uploaded file
  const handleImageChange = (e) => {
    if (imageMethod === 'url') {
      const { value } = e.target;
      setNewProduct(prev => ({ ...prev, image: value }));
      setImagePreview(value);
    } else {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewProduct(prev => ({ ...prev, image: reader.result }));
          setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setNewProduct(prev => ({ ...prev, image: '' }));
        setImagePreview(null);
      }
    }
  };

  const handleClearImage = () => {
    setNewProduct(prev => ({ ...prev, image: '' }));
    setImagePreview(null);
    // Reset file input if it exists
    const fileInput = document.getElementById('image-upload');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Handles form submission to add a new product
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.image) {
      // Use a custom modal instead of alert for better UX
      console.error("Please provide an image URL or upload a file.");
      return;
    }
    // Create a new product with a unique ID
    const productToAdd = { ...newProduct, id: crypto.randomUUID() };
    setProducts([...products, productToAdd]);

    // Reset the form fields after submission
    setNewProduct({
      name: '',
      category: '',
      price: '',
      stock: '',
      image: '',
    });
    setImagePreview(null);
    setImageMethod('url');
    // Reset file input
    const fileInput = document.getElementById('image-upload');
    if (fileInput) {
      fileInput.value = '';
    }

    // Show the success message and hide it after a few seconds
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // This function would be used to navigate back in a real application with a router
  const handleGoBack = () => {
    console.log("Navigating back to products list...");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <button onClick={handleGoBack} className="p-2 mr-2 text-gray-700 hover:text-gray-900 rounded-md hover:bg-gray-200 transition-colors duration-200">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <h2 className="text-3xl font-extrabold text-gray-900 flex items-center">
            <Package className="h-8 w-8 mr-2 text-indigo-600" />
            Add New Product
          </h2>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="mb-4 p-4 rounded-md bg-green-50 text-green-700 font-medium border border-green-200 transition-opacity duration-300">
          Product added successfully!
        </div>
      )}

      {/* Product Form Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Name Input */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Product Name
            </label>
            <div className="mt-1">
              <input
                type="text"
                id="name"
                name="name"
                value={newProduct.name}
                onChange={handleInputChange}
                required
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
              />
            </div>
          </div>

          {/* Category Input (Dropdown) */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <div className="mt-1">
              <select
                id="category"
                name="category"
                value={newProduct.category}
                onChange={handleInputChange}
                required
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
              >
                <option value="">Select a category</option>
                <option value="Electronics">Electronics</option>
                <option value="Apparel">Apparel</option>
                <option value="Home Goods">Home Goods</option>
                <option value="Books">Books</option>
                <option value="Toys">Toys</option>
              </select>
            </div>
          </div>

          {/* Price Input */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Price ($)
            </label>
            <div className="mt-1">
              <input
                type="number"
                id="price"
                name="price"
                value={newProduct.price}
                onChange={handleInputChange}
                required
                step="0.01"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
              />
            </div>
          </div>

          {/* Stock Input */}
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700">
              Stock
            </label>
            <div className="mt-1">
              <input
                type="number"
                id="stock"
                name="stock"
                value={newProduct.stock}
                onChange={handleInputChange}
                required
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
              />
            </div>
          </div>

          {/* Image Input Section */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
              Product Image
            </label>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => setImageMethod('url')}
                className={`flex-1 flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  imageMethod === 'url' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Link className="h-4 w-4 mr-2" />
                Use URL
              </button>
              <button
                type="button"
                onClick={() => setImageMethod('upload')}
                className={`flex-1 flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  imageMethod === 'upload' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload File
              </button>
            </div>
            {imageMethod === 'url' ? (
              <div className="mt-1 relative">
                <input
                  type="url"
                  id="image-url"
                  name="image"
                  value={newProduct.image}
                  onChange={handleImageChange}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 pr-10"
                />
                {newProduct.image && (
                  <button type="button" onClick={handleClearImage} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                    <XCircle className="h-5 w-5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-1 relative">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-indigo-50 file:text-indigo-700
                    hover:file:bg-indigo-100 cursor-pointer"
                />
                {newProduct.image && (
                  <button type="button" onClick={handleClearImage} className="absolute right-0 top-1/2 -translate-y-1/2 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                    <XCircle className="h-5 w-5" />
                  </button>
                )}
              </div>
            )}
            {imagePreview && (
              <div className="mt-4">
                <p className="block text-sm font-medium text-gray-700 mb-2">Image Preview:</p>
                <img
                  src={imagePreview}
                  alt="Product preview"
                  className="w-32 h-32 object-cover rounded-lg shadow-md border border-gray-200"
                  onError={(e) => { e.target.src = 'https://placehold.co/128x128/e2e8f0/64748b?text=Image+Load+Error'; }}
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
            >
              <Save className="h-5 w-5 mr-2" />
              Save Product
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddProductPage;
