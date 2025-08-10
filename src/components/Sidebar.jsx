import React, { useState } from 'react';
import {
  LayoutDashboard,
  User,
  Package,
  PlusCircle,
  Folder,
  ShoppingCart,
  Settings,
  ChevronLeft,
  Menu,
} from 'lucide-react';

/**
 * The Sidebar component provides navigation for the admin dashboard.
 * It is a responsive, collapsible navigation menu.
 */
function Sidebar({ onPageChange, currentPage }) {
  const [isOpen, setIsOpen] = useState(true);

  // A list of navigation items
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, page: 'Dashboard' },
    { name: 'Users', icon: User, page: 'Users' },
    { name: 'Products', icon: Package, page: 'Products' },
    { name: 'Add Product', icon: PlusCircle, page: 'AddProduct' },
    { name: 'Categories', icon: Folder, page: 'Categories' },
    { name: 'Orders', icon: ShoppingCart, page: 'Orders' },
    { name: 'Settings', icon: Settings, page: 'Settings' },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden p-4">
        <button onClick={() => setIsOpen(!isOpen)}>
          <Menu className="h-6 w-6 text-gray-600" />
        </button>
      </div>

      {/* Sidebar Container */}
      <div
        className={`bg-gray-800 text-white flex flex-col transition-all duration-300 ease-in-out z-20 ${
          isOpen ? 'w-64' : 'w-20'
        } ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 bg-gray-900">
          {isOpen && (
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold tracking-wider">Admin Panel</span>
            </div>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-full hover:bg-gray-700 transition-colors duration-200 ${
              !isOpen && 'transform rotate-180'
            }`}
          >
            <ChevronLeft className={`h-6 w-6 text-gray-400 ${!isOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul>
            {navItems.map((item) => (
              <li key={item.name} className="mb-2">
                <button
                  onClick={() => onPageChange(item.page)}
                  className={`flex items-center w-full p-3 rounded-lg hover:bg-gray-700 transition-colors duration-200 ${
                    currentPage === item.page ? 'bg-indigo-600 text-white' : 'text-gray-400'
                  }`}
                >
                  <item.icon className={`h-6 w-6 ${isOpen ? 'mr-3' : 'mx-auto'}`} />
                  <span className={`${!isOpen && 'hidden'}`}>{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

export default Sidebar;
