import React, { useState, useEffect } from 'react';

import { Edit, Trash2, Save, X } from 'lucide-react';

/**
 * The OrdersPage component is a full CRUD (Create, Read, Update, Delete) application
 * for managing a list of customer orders using localStorage for persistence.
 */
function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [newOrder, setNewOrder] = useState({
    customerName: '',
    productName: '',
    quantity: '',
    status: 'Pending',
  });
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [error, setError] = useState(null);

  // Load orders from localStorage on initial component mount
  useEffect(() => {
    try {
      const storedOrders = localStorage.getItem('orders');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      }
    } catch (e) {
      console.error("Failed to load orders from localStorage:", e);
      setError("Failed to load orders. Your browser might be in private mode or storage is disabled.");
    }
  }, []);

  // Save orders to localStorage whenever the orders state changes
  useEffect(() => {
    try {
      localStorage.setItem('orders', JSON.stringify(orders));
    } catch (e) {
      console.error("Failed to save orders to localStorage:", e);
      setError("Failed to save data. Please check your browser's storage settings.");
    }
  }, [orders]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewOrder(prev => ({ ...prev, [name]: value }));
  };

  // Handle Create/Update operation
  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (editingOrderId) {
        // Update product
        const updatedOrders = orders.map(order =>
          order.id === editingOrderId ? { ...newOrder, id: editingOrderId } : order
        );
        setOrders(updatedOrders);
        setEditingOrderId(null);
      } else {
        // Create new product
        const newId = Date.now().toString();
        const newOrderWithId = {
          ...newOrder,
          id: newId,
          orderDate: new Date().toLocaleString()
        };
        setOrders([...orders, newOrderWithId]);
      }
      setNewOrder({
        customerName: '',
        productName: '',
        quantity: '',
        status: 'Pending',
      });
      setError(null); // Clear any previous errors on successful operation
    } catch (e) {
      console.error("Error performing CRUD operation:", e);
      setError("An error occurred. Please check the console for details.");
    }
  };

  // Handle delete operation
  const handleDelete = () => {
    try {
      const updatedOrders = orders.filter(order => order.id !== orderToDelete.id);
      setOrders(updatedOrders);
      setShowModal(false);
      setOrderToDelete(null);
      setError(null);
    } catch (e) {
      console.error("Error deleting order:", e);
      setError("Failed to delete the order.");
    }
  };

  // Set order for editing
  const handleEdit = (order) => {
    setEditingOrderId(order.id);
    setNewOrder({
      customerName: order.customerName,
      productName: order.productName,
      quantity: order.quantity,
      status: order.status,
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingOrderId(null);
    setNewOrder({
      customerName: '',
      productName: '',
      quantity: '',
      status: 'Pending',
    });
  };

  // Show delete confirmation modal
  const confirmDelete = (order) => {
    setOrderToDelete(order);
    setShowModal(true);
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <h2 className="text-3xl font-extrabold text-gray-900">Orders Management</h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline ml-2">{error}</span>
        </div>
      )}

      {/* Order Form Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">{editingOrderId ? 'Edit Order' : 'Add New Order'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">Customer Name</label>
              <input type="text" id="customerName" name="customerName" value={newOrder.customerName} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
            </div>
            <div>
              <label htmlFor="productName" className="block text-sm font-medium text-gray-700">Product Name</label>
              <input type="text" id="productName" name="productName" value={newOrder.productName} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
            </div>
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
              <input type="number" id="quantity" name="quantity" value={newOrder.quantity} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
              <select id="status" name="status" value={newOrder.status} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2">
                <option>Pending</option>
                <option>Shipped</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            {editingOrderId && (
              <button type="button" onClick={handleCancelEdit} className="flex items-center px-4 py-2 text-gray-700 rounded-lg shadow-sm border border-gray-300 hover:bg-gray-100 transition-colors duration-200">
                <X className="h-5 w-5 mr-2" />
                Cancel
              </button>
            )}
            <button type="submit" className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200">
              <Save className="h-5 w-5 mr-2" />
              {editingOrderId ? 'Update Order' : 'Add Order'}
            </button>
          </div>
        </form>
      </section>

      {/* Orders Table Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Current Orders</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Date</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.customerName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.productName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.quantity}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.orderDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                      <button onClick={() => handleEdit(order)} className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors duration-200">
                        <Edit className="h-5 w-5" />
                      </button>
                      <button onClick={() => confirmDelete(order)} className="text-red-600 hover:text-red-900 transition-colors duration-200">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                    No orders found. Add a new one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Delete Confirmation Modal */}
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
                  Are you sure you want to delete the order for "{orderToDelete?.customerName}"? This action cannot be undone.
                </p>
              </div>
              <div className="items-center px-4 py-3">
                <button
                  onClick={() => handleDelete()}
                  className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200 sm:ml-3 sm:w-auto"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="mt-3 px-4 py-2 bg-white text-base font-medium text-gray-700 rounded-md w-full shadow-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200 sm:mt-0 sm:w-auto"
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

export default OrdersPage;
