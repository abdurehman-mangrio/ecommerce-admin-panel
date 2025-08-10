import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit2, Trash2, Save, X } from 'lucide-react';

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


function CategoriesPage() {
  // Initial mock data for categories
  const initialCategories = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Apparel' },
    { id: 3, name: 'Home & Kitchen' },
    { id: 4, name: 'Books' },
    { id: 5, name: 'Beauty' },
  ];

  // State management for categories, using the custom hook for persistence
  const [categories, setCategories] = useLocalStorage('categories', initialCategories);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  // Handles input changes for the category name form field
  const handleInputChange = (e) => {
    setNewCategoryName(e.target.value);
  };

  // Opens the form modal for adding a new category
  const handleAddCategory = () => {
    setEditingCategoryId(null);
    setNewCategoryName('');
    setShowFormModal(true);
  };

  // Pre-fills the form with the category being edited and opens the modal
  const handleEdit = (category) => {
    setEditingCategoryId(category.id);
    setNewCategoryName(category.name);
    setShowFormModal(true);
  };

  // Closes the form modal and resets the form state
  const handleCancel = () => {
    setEditingCategoryId(null);
    setNewCategoryName('');
    setShowFormModal(false);
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return; 

    if (editingCategoryId) {
      setCategories(categories.map(cat => (
        cat.id === editingCategoryId ? { ...cat, name: newCategoryName } : cat
      )));
    } else {
      const newId = categories.length > 0 ? Math.max(...categories.map(cat => cat.id)) + 1 : 1;
      setCategories([...categories, { id: newId, name: newCategoryName }]);
    }
    handleCancel();
  };

  // Opens the delete confirmation modal
  const confirmDelete = (category) => {
    setCategoryToDelete(category);
    setShowDeleteModal(true);
  };

  // Deletes the confirmed category from the list
  const handleDelete = () => {
    if (categoryToDelete) {
      setCategories(categories.filter(cat => cat.id !== categoryToDelete.id));
    }
    setShowDeleteModal(false);
    setCategoryToDelete(null);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-extrabold text-gray-900">Categories</h2>
        <button
          onClick={handleAddCategory}
          className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
        >
          <PlusCircle className="h-5 w-5 mr-2" />
          Add New Category
        </button>
      </div>

      {/* Categories Table Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Category Name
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
              {categories.length > 0 ? (
                categories.map((category) => (
                  <tr key={category.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {category.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {category.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                      <button
                        onClick={() => handleEdit(category)}
                        className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors duration-200"
                      >
                        <Edit2 className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => confirmDelete(category)}
                        className="text-red-600 hover:text-red-900 transition-colors duration-200"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-6 py-4 text-center text-sm text-gray-500">
                    No categories found. Add a new one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add/Edit Category Form Modal */}
      {showFormModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
          <div className="relative p-8 w-full max-w-lg mx-auto rounded-lg shadow-xl bg-white">
            <button onClick={handleCancel} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{editingCategoryId ? 'Edit Category' : 'Add New Category'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Category Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={newCategoryName}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center px-4 py-2 text-gray-700 rounded-lg shadow-sm border border-gray-300 hover:bg-gray-100 transition-colors duration-200"
                >
                  <X className="h-5 w-5 mr-2" />
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
                >
                  <Save className="h-5 w-5 mr-2" />
                  {editingCategoryId ? 'Update Category' : 'Add Category'}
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
                  Are you sure you want to delete the category "{categoryToDelete?.name}"? This action cannot be undone.
                </p>
              </div>
              <div className="items-center px-4 py-3 flex justify-end space-x-2">
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 bg-white text-base font-medium text-gray-700 rounded-md shadow-sm border border-gray-300 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
                >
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

export default CategoriesPage;
