import React, { useState } from 'react';

// Import all the page components
import Dashboard from './pages/Dashboard.jsx';
import UsersPage from './users/UsersPage.jsx';
import ProductsPage from './products/ProductsPage.jsx';
import AddProductPage from './products/AddProductPage.jsx';
import CategoriesPage from './categories/CategoriesPage.jsx';
import OrdersPage from './orders/OrdersPage.jsx';
import SettingsPage from './settings/SettingsPage.jsx';

// Import all the common components
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';

/**
 * The main application component that handles routing and layout.
 * We are simulating routing using a state variable and a switch statement.
 * In a real-world app, you might use a library like react-router-dom.
 */
function App() {
  // State to keep track of the current page
  // The default page is 'Dashboard'
  const [currentPage, setCurrentPage] = useState('Dashboard');

  // Function to render the correct page component based on the current page state
  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Users':
        return <UsersPage />;
      case 'Products':
        return <ProductsPage />;
      case 'AddProduct':
        return <AddProductPage />;
      case 'Categories':
        return <CategoriesPage />;
      case 'Orders':
        return <OrdersPage />;
      case 'Settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans antialiased">
      {/* Header component */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar component */}
        {/* We pass a function to the Sidebar to allow it to change the current page */}
        <Sidebar onPageChange={setCurrentPage} currentPage={currentPage} />

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto p-4 transition-all duration-300 ease-in-out">
          <div className="max-w-7xl mx-auto py-6">
            {/* Render the current page */}
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}

// Export the App component as the default export
export default App;
