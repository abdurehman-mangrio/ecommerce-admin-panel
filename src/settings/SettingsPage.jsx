import React, { useState, useEffect } from 'react';
import { Sun, Moon, Bell, User, Lock, Trash2, LogOut, Mail, CreditCard, Shield, Sliders, ChevronRight, X, Info } from 'lucide-react';

/**
 * Custom hook to manage state persistence in localStorage.
 * This simulates a 'C'reate, 'R'ead, 'U'pdate, and 'D'elete operation
 * on the frontend without a backend API.
 * @param {string} key The key under which to store the value in localStorage.
 * @param {*} initialValue The default value to use if no value is found.
 * @returns {[*, function]} A state value and a setter function.
 */
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }, [key, value]);

  return [value, setValue];
};

/**
 * A reusable component for a single setting item in a list.
 */
const SettingItem = ({ icon, title, description, children, onClick }) => (
  <div
    className="flex items-center justify-between py-4 px-4 hover:bg-gray-700 transition-colors duration-200 cursor-pointer border-b border-gray-700 last:border-b-0"
    onClick={onClick}
  >
    <div className="flex items-center space-x-4">
      <div className="p-2 rounded-full bg-indigo-500 text-indigo-100 flex-shrink-0">
        {icon}
      </div>
      <div className="flex-grow">
        <p className="text-sm font-medium text-gray-200">{title}</p>
        {description && <p className="text-xs text-gray-400 mt-1">{description}</p>}
      </div>
    </div>
    <div className="flex items-center space-x-2 flex-shrink-0">
      {children}
      <ChevronRight className="h-5 w-5 text-gray-500" />
    </div>
  </div>
);


/**
 * The SettingsPage component allows the user to configure application settings.
 * This version is styled to mimic a professional mobile phone settings page,
 * with a clean, responsive layout and auto-saving functionality via localStorage.
 */
function SettingsPage() {
  // State for mock settings persisted in localStorage
  const [theme, setTheme] = useLocalStorage('settings_theme', 'dark');
  const [notificationsEnabled, setNotificationsEnabled] = useLocalStorage('settings_notifications', true);
  const [username, setUsername] = useLocalStorage('settings_username', 'Admin User');
  const [email, setEmail] = useLocalStorage('settings_email', 'admin.user@example.com');
  const [password, setPassword] = useState('');

  // State to manage the delete confirmation modal.
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // A function to simulate logging out by clearing the stored data.
  const handleLogout = () => {
    console.log('Logging out and clearing settings from localStorage...');
    window.localStorage.clear();
    setTheme('dark');
    setNotificationsEnabled(true);
    setUsername('Admin User');
    setEmail('admin.user@example.com');
    setPassword('');
  };

  // A function to handle the final account deletion after confirmation.
  const handleDeleteAccount = () => {
    console.log('Deleting account and clearing all data...');
    window.localStorage.clear();
    setTheme('dark');
    setNotificationsEnabled(true);
    setUsername('Admin User');
    setEmail('admin.user@example.com');
    setPassword('');
    setShowDeleteModal(false);
  };

  const handleToggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleToggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-900 min-h-screen font-inter text-gray-200">
      {/* Page Header */}
      <div className="flex items-center justify-center mb-6">
        <h2 className="text-3xl font-extrabold text-white">Settings</h2>
      </div>

      {/* General Settings Section */}
      <section className="bg-gray-800 rounded-2xl shadow-lg mb-6 overflow-hidden">
        <h3 className="text-sm font-semibold text-gray-400 px-4 pt-4 pb-2 uppercase tracking-wide">General</h3>
        <SettingItem
          icon={theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          title="Theme"
          description="Switch between light and dark modes."
          onClick={handleToggleTheme}
        >
          <span className="text-xs text-gray-400">{theme === 'dark' ? 'Dark' : 'Light'}</span>
        </SettingItem>

        <SettingItem
          icon={<Bell className="h-5 w-5" />}
          title="Notifications"
          description="Enable or disable app notifications."
          onClick={handleToggleNotifications}
        >
          <label htmlFor="notifications-toggle" className="flex items-center cursor-pointer">
            <div className="relative">
              <input
                id="notifications-toggle"
                type="checkbox"
                className="sr-only"
                checked={notificationsEnabled}
                onChange={handleToggleNotifications}
              />
              <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
              <div
                className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-all duration-300 ${
                  notificationsEnabled ? 'translate-x-6 bg-indigo-500' : ''
                }`}
              ></div>
            </div>
          </label>
        </SettingItem>
      </section>

      {/* Account Settings Section */}
      <section className="bg-gray-800 rounded-2xl shadow-lg mb-6 overflow-hidden">
        <h3 className="text-sm font-semibold text-gray-400 px-4 pt-4 pb-2 uppercase tracking-wide">Account</h3>
        <SettingItem
          icon={<User className="h-5 w-5" />}
          title="Profile"
          description="Update your username and email."
        />
        <SettingItem
          icon={<Lock className="h-5 w-5" />}
          title="Password"
          description="Change your password."
        />
        <SettingItem
          icon={<LogOut className="h-5 w-5" />}
          title="Logout"
          onClick={handleLogout}
        />
        <SettingItem
          icon={<Trash2 className="h-5 w-5" />}
          title="Delete Account"
          onClick={() => setShowDeleteModal(true)}
        />
      </section>

      {/* Additional Sections */}
      <section className="bg-gray-800 rounded-2xl shadow-lg mb-6 overflow-hidden">
        <h3 className="text-sm font-semibold text-gray-400 px-4 pt-4 pb-2 uppercase tracking-wide">More</h3>
        <SettingItem
          icon={<Info className="h-5 w-5" />}
          title="Help & Support"
        />
        <SettingItem
          icon={<Shield className="h-5 w-5" />}
          title="Privacy Policy"
        />
      </section>


      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div className="relative p-6 border w-full max-w-sm mx-auto shadow-lg rounded-xl bg-gray-800 text-gray-200">
            <div className="flex justify-between items-center pb-3 border-b border-gray-700">
              <h3 className="text-lg leading-6 font-medium text-white">Confirm Deletion</h3>
              <button onClick={() => setShowDeleteModal(false)} className="text-gray-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-400">
                Are you sure you want to delete your account? This action cannot be undone.
              </p>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-700 text-gray-200 text-base font-medium rounded-lg shadow-sm hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-lg shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SettingsPage;
