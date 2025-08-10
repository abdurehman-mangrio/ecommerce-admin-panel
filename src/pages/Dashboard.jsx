import React from 'react';
import { Users, Package, Tag, ShoppingCart, BarChart2, TrendingUp } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, LineElement, PointElement } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

// Register the necessary components for Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement
);

/**
 * The main Dashboard page component, implemented as a class component.
 * This component manages its own state and lifecycle without using hooks.
 * It assumes Tailwind CSS is already configured in the project's global stylesheet.
 */
class Dashboard extends React.Component {
  constructor(props) {
    super(props);

    // Initial state with mock data
    this.state = {
      products: [
        { id: 1, name: 'Laptop', category: 'Electronics' },
        { id: 2, name: 'Mouse', category: 'Electronics' },
        { id: 3, name: 'Keyboard', category: 'Accessories' },
        { id: 4, name: 'Monitor', category: 'Electronics' },
        { id: 5, name: 'Desk Chair', category: 'Furniture' },
      ],
      categories: [
        { id: 1, name: 'Electronics' },
        { id: 2, name: 'Accessories' },
        { id: 3, name: 'Furniture' },
      ],
      customers: [
        { id: 1, name: 'John Doe' },
        { id: 2, name: 'Jane Smith' },
        { id: 3, name: 'Peter Jones' },
      ],
      users: [
        { id: 1, name: 'Admin User' },
        { id: 2, name: 'Jane Admin' },
        { id: 3, name: 'Guest User' },
      ],
      orders: [
        { id: 1, customerId: 1, status: 'Completed' },
        { id: 2, customerId: 2, status: 'Pending' },
        { id: 3, customerId: 1, status: 'Completed' },
        { id: 4, customerId: 3, status: 'Shipped' },
      ],
    };
  }

  componentDidMount() {
    console.log("Component mounted. Checking localStorage for data.");
    try {
      const productsFromStorage = window.localStorage.getItem('products');
      const categoriesFromStorage = window.localStorage.getItem('categories');
      const customersFromStorage = window.localStorage.getItem('customers');
      const usersFromStorage = window.localStorage.getItem('users');
      const ordersFromStorage = window.localStorage.getItem('orders');

      if (productsFromStorage && categoriesFromStorage && customersFromStorage && usersFromStorage && ordersFromStorage) {
        // If data exists, parse it and update the component state.
        this.setState({
          products: JSON.parse(productsFromStorage),
          categories: JSON.parse(categoriesFromStorage),
          customers: JSON.parse(customersFromStorage),
          users: JSON.parse(usersFromStorage),
          orders: JSON.parse(ordersFromStorage),
        });
        console.log("Data loaded from localStorage.");
      } else {
        // If no data exists, save the initial default data to localStorage.
        console.log("No data in localStorage. Seeding with initial data.");
        window.localStorage.setItem('products', JSON.stringify(this.state.products));
        window.localStorage.setItem('categories', JSON.stringify(this.state.categories));
        window.localStorage.setItem('customers', JSON.stringify(this.state.customers));
        window.localStorage.setItem('users', JSON.stringify(this.state.users));
        window.localStorage.setItem('orders', JSON.stringify(this.state.orders));
      }
    } catch (error) {
      console.error("Error with localStorage:", error);
    }
  }

  render() {
    // Get data from the component's state
    const { products, categories, users, orders } = this.state;

    // Calculate dynamic metrics
    const totalProducts = products.length;
    const totalCategories = categories.length;
    const totalCustomers = users.length;
    const totalOrders = orders.length; 

    // Define the metrics cards with dynamic values
    const metrics = [
      {
        id: 1,
        title: 'PRODUCTS',
        value: totalProducts,
        icon: Package,
        color: 'bg-[#293a89]', // A dark blue color similar to the image
      },
      {
        id: 2,
        title: 'CATEGORIES',
        value: totalCategories,
        icon: Tag,
        color: 'bg-orange-600',
      },
      {
        id: 3,
        title: 'CUSTOMERS',
        value: totalCustomers,
        icon: Users,
        color: 'bg-green-600',
      },
      {
        id: 4,
        title: 'TOTAL ORDERS',
        value: totalOrders,
        icon: ShoppingCart,
        color: 'bg-purple-600',
      },
    ];

    // --- Chart Data Preparation ---

    // Bar Chart Data: Monthly Sales vs Profit and Expenses (Mock Data)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const barChartData = {
      labels: months,
      datasets: [
        {
          label: 'Sales',
          data: [4500, 7000, 3000, 5000, 4200, 6800],
          backgroundColor: 'rgba(75, 192, 192, 0.8)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: 'Profit',
          data: [2500, 5500, 1500, 3000, 2200, 4000],
          backgroundColor: 'rgba(153, 102, 255, 0.8)',
          borderColor: 'rgba(153, 102, 255, 1)',
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: 'Expenses',
          data: [2000, 1500, 1500, 2000, 2000, 2800],
          backgroundColor: 'rgba(255, 99, 132, 0.8)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    };

    // Line Chart Data: Daily Sales Trend (Mock Data)
    const days = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];
    const lineChartData = {
      labels: days,
      datasets: [
        {
          label: 'Total Sales',
          data: [3500, 2800, 5500, 4000, 6500, 4200, 7800],
          fill: false,
          backgroundColor: 'rgba(75, 192, 192, 0.6)',
          borderColor: 'rgba(75, 192, 192, 1)',
          tension: 0.4,
        },
        {
          label: 'Daily Profit',
          data: [2000, 1500, 3000, 2500, 4000, 2800, 5000],
          fill: false,
          backgroundColor: 'rgba(153, 102, 255, 0.6)',
          borderColor: 'rgba(153, 102, 255, 1)',
          tension: 0.4,
        },
      ],
    };

    // Chart options for better styling and responsive behavior
    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: {
              family: 'Inter, sans-serif',
            },
          },
        },
        tooltip: {
          bodyFont: {
            family: 'Inter, sans-serif',
          },
          titleFont: {
            family: 'Inter, sans-serif',
            weight: 'bold',
          },
        },
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(200, 200, 200, 0.2)',
            drawBorder: false,
          },
          ticks: { color: '#6B7280' }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(200, 200, 200, 0.2)',
            drawBorder: false,
          },
          ticks: { color: '#6B7280' }
        },
      },
    };

    return (
      <div className="p-6 bg-gray-50 min-h-screen font-inter text-gray-800">
        {/* Dashboard Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-extrabold">DASHBOARD</h2>
        </div>

        {/* Key Metrics Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className={`${metric.color} relative text-white rounded-2xl shadow-lg p-6 flex flex-col justify-between transition-transform duration-300 hover:scale-105 min-h-[150px]`}
            >
              <div className="flex items-center justify-between">
                <metric.icon className="h-10 w-10 text-white opacity-50" />
                <div className="text-right">
                  <h3 className="text-lg font-semibold mb-2">{metric.title}</h3>
                  <p className="text-5xl font-bold">{metric.value}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <BarChart2 className="h-6 w-6 mr-2 text-indigo-600" />
              Monthly Sales & Profit
            </h3>
            <div className="h-80">
              <Bar data={barChartData} options={chartOptions} />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-green-600" />
              Daily Sales Trend
            </h3>
            <div className="h-80">
              <Line data={lineChartData} options={chartOptions} />
            </div>
          </div>
        </section>
      </div>
    );
  }
}

export default Dashboard;
