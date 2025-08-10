import React, { useState, useEffect } from 'react';
import { Users, Edit, Trash2, Save, X } from 'lucide-react';

// This custom hook handles all the logic for reading and writing to localStorage.
// It keeps the component code clean and focused on the UI and user interactions.
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  }, [key, value]);

  return [value, setValue];
};

export default function UsersPage() {
  // Use the custom hook to manage the users state, which automatically
  // syncs with localStorage under the 'users' key.
  const [users, setUsers] = useLocalStorage('users', []);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'customer',
  });
  const [editingUserId, setEditingUserId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  // Handles input changes for the form fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({ ...prev, [name]: value }));
  };

  // Handles form submission for adding or updating a user
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUserId) {
      // If editing, update the existing user
      setUsers(users.map(u => u.id === editingUserId ? { ...newUser, id: editingUserId } : u));
    } else {
      // Otherwise, add a new user with a unique ID
      setUsers([...users, { ...newUser, id: crypto.randomUUID() }]);
    }
    // Reset the form and editing state
    setNewUser({ name: '', email: '', role: 'customer' });
    setEditingUserId(null);
  };

  // Handles the final delete action after confirmation
  const handleDelete = () => {
    if (userToDelete) {
      setUsers(users.filter(u => u.id !== userToDelete.id));
    }
    setShowModal(false);
    setUserToDelete(null);
  };

  // Sets up the form for editing an existing user
  const handleEdit = (user) => {
    setEditingUserId(user.id);
    setNewUser({
      name: user.name,
      email: user.email,
      role: user.role,
    });
  };

  // Cancels the edit operation and resets the form
  const handleCancelEdit = () => {
    setEditingUserId(null);
    setNewUser({ name: '', email: '', role: 'customer' });
  };

  // Opens the confirmation modal for deleting a user
  const confirmDelete = (user) => {
    setUserToDelete(user);
    setShowModal(true);
  };

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-3xl font-extrabold text-gray-900">User Management</h2>
      <section className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">{editingUserId ? 'Edit User' : 'Add New User'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">User Name</label>
              <input type="text" id="name" name="name" value={newUser.name} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" name="email" value={newUser.email} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
            </div>
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
              <select id="role" name="role" value={newUser.role} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2">
                <option>customer</option>
                <option>admin</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            {editingUserId && (
              <button type="button" onClick={handleCancelEdit} className="flex items-center px-4 py-2 text-gray-700 rounded-lg shadow-sm border border-gray-300 hover:bg-gray-100 transition-colors duration-200">
                <X className="h-5 w-5 mr-2" />
                Cancel
              </button>
            )}
            <button type="submit" className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200">
              <Save className="h-5 w-5 mr-2" />
              {editingUserId ? 'Update User' : 'Add User'}
            </button>
          </div>
        </form>
      </section>
      <section className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Current Users</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                      <button onClick={() => handleEdit(user)} className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors duration-200">
                        <Edit className="h-5 w-5" />
                      </button>
                      <button onClick={() => confirmDelete(user)} className="text-red-600 hover:text-red-900 transition-colors duration-200">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-500">
                    No users found. Add a new one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg leading-6 font-medium text-gray-900">Confirm Delete</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete the user "{userToDelete?.name}"? This action cannot be undone.
                </p>
              </div>
              <div className="items-center px-4 py-3">
                <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200 sm:ml-3 sm:w-auto">
                  Delete
                </button>
                <button onClick={() => setShowModal(false)} className="mt-3 px-4 py-2 bg-white text-base font-medium text-gray-700 rounded-md w-full shadow-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200 sm:mt-0 sm:w-auto">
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
