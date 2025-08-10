import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit, Trash2, Save, X, Package } from 'lucide-react';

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
 * The ProductsPage component displays a list of products in a table.
 * It provides functionality to add, edit, and delete products, with data
 * persisting via localStorage.
 */
function ProductsPage() {
  // Pre-defined categories for the dropdown menu
  const productCategories = [
    'Electronics',
    'Apparel',
    'Home & Kitchen',
    'Books',
    'Toys',
    'Sports',
    'Beauty',
  ];

  const initialProducts = [
    {
      id: "product-1",
      name: 'Wireless Bluetooth Headphones',
      category: 'Electronics',
      price: '99.99',
      stock: 150,
      image: 'https://placehold.co/80x80/f0f9ff/0f172a?text=Product+1',
    },
    {
      id: "product-2",
      name: 'Organic Cotton T-Shirt',
      category: 'Apparel',
      price: '25.00',
      stock: 500,
      image: 'https://placehold.co/80x80/f0f9ff/0f172a?text=Product+2',
    },
    {
      id: "product-3",
      name: 'Stainless Steel Water Bottle',
      category: 'Home & Kitchen',
      price: '19.50',
      stock: 75,
      image: 'https://placehold.co/80x80/f0f9ff/0f172a?text=Product+3',
    },
    {
      id: "product-4",
      name: 'Fitness Tracker Smartwatch',
      category: 'Electronics',
      price: '199.99',
      stock: 20,
      image: 'https://placehold.co/80x80/f0f9ff/0f172a?text=Product+4',
    },
  ];

  // State management using the custom useLocalStorage hook
  const [products, setProducts] = useLocalStorage('products', initialProducts);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    image: '',
  });
  const [editingProductId, setEditingProductId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Handles input changes for the form fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  // Handles form submission to add a new product or update an existing one
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProductId) {
      // Update an existing product
      setProducts(products.map(p => p.id === editingProductId ? { ...newProduct, id: editingProductId } : p));
    } else {
      // Add a new product with a unique ID
      setProducts([...products, { ...newProduct, id: crypto.randomUUID() }]);
    }
    // Reset the form and editing state
    setNewProduct({
      name: '',
      category: '',
      price: '',
      stock: '',
      image: '',
    });
    setEditingProductId(null);
    setShowFormModal(false); // Close the modal
  };

  // Pre-fills the form with the data of the product being edited and opens the modal
  const handleEdit = (product) => {
    setEditingProductId(product.id);
    setNewProduct({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      image: product.image,
    });
    setShowFormModal(true); // Open the modal
  };

  // Cancels the edit operation, clears the form, and closes the modal
  const handleCancelEdit = () => {
    setEditingProductId(null);
    setNewProduct({
      name: '',
      category: '',
      price: '',
      stock: '',
      image: '',
    });
    setShowFormModal(false); // Close the modal
  };

  // Opens the delete confirmation modal
  const confirmDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  // Deletes the confirmed product from the list
  const handleDelete = () => {
    if (productToDelete) {
      setProducts(products.filter(p => p.id !== productToDelete.id));
    }
    setShowDeleteModal(false);
    setProductToDelete(null);
  };

  // Opens the form modal for adding a new product
  const handleAddProduct = () => {
    setEditingProductId(null);
    setNewProduct({
      name: '',
      category: '',
      price: '',
      stock: '',
      image: '',
    });
    setShowFormModal(true);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-extrabold text-gray-900 flex items-center">
          <Package className="h-8 w-8 mr-2 text-indigo-600" />
          Products
        </h2>
        <button
          onClick={handleAddProduct}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
        >
          <PlusCircle className="h-5 w-5 mr-2" />
          Add New Product
        </button>
      </div>

      {/* Products Table Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Product
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Category
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Price
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Stock
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-14 w-14">
                          <img
                            className="h-14 w-14 rounded-md"
                            src={product.image}
                            alt={product.name}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/80x80/f0f9ff/0f172a?text=No+Image';
                            }}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${product.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        product.stock > 100 ? 'bg-green-100 text-green-800' :
                        product.stock > 0 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                      <button onClick={() => handleEdit(product)} className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors duration-200">
                        <Edit className="h-5 w-5" />
                      </button>
                      <button onClick={() => confirmDelete(product)} className="text-red-600 hover:text-red-900 transition-colors duration-200">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                    No products found. Add a new one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add/Edit Product Form Modal */}
      {showFormModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
          <div className="relative p-8 w-full max-w-lg mx-auto rounded-lg shadow-xl bg-white">
            <button onClick={handleCancelEdit} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{editingProductId ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
                  <input type="text" id="name" name="name" value={newProduct.name} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
                </div>
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                  {/* Category Dropdown List */}
                  <select
                    id="category"
                    name="category"
                    value={newProduct.category}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                  >
                    <option value="" disabled>Select a category</option>
                    {productCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price ($)</label>
                  <input type="number" id="price" name="price" value={newProduct.price} onChange={handleInputChange} required step="0.01" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
                </div>
                <div>
                  <label htmlFor="stock" className="block text-sm font-medium text-gray-700">Stock</label>
                  <input type="number" id="stock" name="stock" value={newProduct.stock} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="image" className="block text-sm font-medium text-gray-700">Image URL</label>
                  <input type="url" id="image" name="image" value={newProduct.image} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={handleCancelEdit} className="flex items-center px-4 py-2 text-gray-700 rounded-lg shadow-sm border border-gray-300 hover:bg-gray-100 transition-colors duration-200">
                  <X className="h-5 w-5 mr-2" />
                  Cancel
                </button>
                <button type="submit" className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200">
                  <Save className="h-5 w-5 mr-2" />
                  {editingProductId ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
          <div className="relative p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 mt-2">Confirm Delete</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete the product "{productToDelete?.name}"? This action cannot be undone.
                </p>
              </div>
              <div className="items-center px-4 py-3 flex justify-end space-x-2">
                <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200">
                  Delete
                </button>
                <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 bg-white text-base font-medium text-gray-700 rounded-md shadow-sm border border-gray-300 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductsPage;
