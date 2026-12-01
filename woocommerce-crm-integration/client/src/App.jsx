import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  BarChart3,
  Settings,
  Plus,
  Trash2,
  Search,
  Menu,
  X,
  IndianRupee,
  User,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import "./App.css";

const initialCustomers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    address: "Pune",
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@gmail.com",
    phone: "9876543211",
    address: "Mumbai",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    phone: "9876543212",
    address: "Delhi",
  },
];

const initialProducts = [
  { id: 1, name: "Wireless Headphones", price: 1999, stock: 25 },
  { id: 2, name: "Smart Watch", price: 2499, stock: 15 },
  { id: 3, name: "Bluetooth Speaker", price: 1499, stock: 30 },
  { id: 4, name: "Laptop Bag", price: 899, stock: 12 },
];

const sampleOrders = [
  { id: "#ORD001", customer: "Rahul Sharma", date: "20 Nov 2026", amount: 1999, status: "Completed" },
  { id: "#ORD002", customer: "Priya Singh", date: "22 Nov 2026", amount: 2499, status: "Pending" },
  { id: "#ORD003", customer: "Amit Kumar", date: "25 Nov 2026", amount: 1499, status: "Completed" },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  // Customer data is stored temporarily in React state.
  const [customers, setCustomers] = useState(initialCustomers);
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerForm, setCustomerForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Product data is stored temporarily in React state.
  const [products, setProducts] = useState(initialProducts);
  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

  const [productSearch, setProductSearch] = useState("");

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Customers", icon: Users },
    { name: "Orders", icon: ShoppingCart },
    { name: "Products", icon: Package },
    { name: "Analytics", icon: BarChart3 },
    { name: "Settings", icon: Settings },
  ];

  const changePage = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  // Add customer
  const addCustomer = (e) => {
    e.preventDefault();

    if (!customerForm.name.trim() || !customerForm.email.trim()) {
      alert("Please enter customer name and email.");
      return;
    }

    const emailExists = customers.some(
      (customer) =>
        customer.email.toLowerCase() === customerForm.email.trim().toLowerCase()
    );

    if (emailExists) {
      alert("This email already exists.");
      return;
    }

    const newCustomer = {
      id: Date.now(),
      name: customerForm.name.trim(),
      email: customerForm.email.trim(),
      phone: customerForm.phone.trim(),
      address: customerForm.address.trim(),
    };

    setCustomers((previous) => [...previous, newCustomer]);

    setCustomerForm({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
  };

  // Delete customer
  const deleteCustomer = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      setCustomers((previous) =>
        previous.filter((customer) => customer.id !== id)
      );
    }
  };

  // Add product
  const addProduct = (e) => {
    e.preventDefault();

    if (!productForm.name.trim() || productForm.price === "" || productForm.stock === "") {
      alert("Please fill all product details.");
      return;
    }

    if (Number(productForm.price) < 0 || Number(productForm.stock) < 0) {
      alert("Price and stock cannot be negative.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: productForm.name.trim(),
      price: Number(productForm.price),
      stock: Number(productForm.stock),
    };

    setProducts((previous) => [...previous, newProduct]);

    setProductForm({
      name: "",
      price: "",
      stock: "",
    });
  };

  // Delete product
  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((previous) =>
        previous.filter((product) => product.id !== id)
      );
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.phone}`
      .toLowerCase()
      .includes(customerSearch.toLowerCase())
  );

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(productSearch.toLowerCase())
  );

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const stockValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  const totalRevenue = sampleOrders.reduce(
    (total, order) => total + order.amount,
    0
  );

  const formatMoney = (amount) =>
    "₹" + Number(amount).toLocaleString("en-IN");

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo">
            <ShoppingCart size={26} />
          </div>
          <h2>WooCRM</h2>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => changePage(item.name)}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="profile-avatar">A</div>
          <div>
            <strong>Admin</strong>
            <p>Administrator</p>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>
            <div>
              <h2>{activePage}</h2>
              <p>Welcome to your WooCommerce CRM dashboard</p>
            </div>
          </div>

          <div className="topbar-user">
            <div className="profile-avatar">A</div>
            <span>Admin</span>
          </div>
        </header>

        <div className="page-content">

          {/* DASHBOARD */}
          {activePage === "Dashboard" && (
            <>
              <div className="welcome-section">
                <div>
                  <h2>Dashboard Overview</h2>
                  <p>Here's what's happening with your store.</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">
                    <Users size={24} />
                  </div>
                  <div>
                    <p>Total Customers</p>
                    <h2>{customers.length}</h2>
                    <span>Customer records</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon purple">
                    <ShoppingCart size={24} />
                  </div>
                  <div>
                    <p>Total Orders</p>
                    <h2>{sampleOrders.length}</h2>
                    <span>Demo orders</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    <Package size={24} />
                  </div>
                  <div>
                    <p>Total Products</p>
                    <h2>{products.length}</h2>
                    <span>Products listed</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">
                    <IndianRupee size={24} />
                  </div>
                  <div>
                    <p>Total Revenue</p>
                    <h2>{formatMoney(totalRevenue)}</h2>
                    <span>Demo order revenue</span>
                  </div>
                </div>
              </div>

              <div className="content-card">
                <div className="section-heading">
                  <div>
                    <h3>Recent Orders</h3>
                    <p>Overview of recent sample orders</p>
                  </div>
                  <button
                    className="secondary-button"
                    onClick={() => changePage("Orders")}
                  >
                    View All
                  </button>
                </div>

                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sampleOrders.map((order) => (
                        <tr key={order.id}>
                          <td>{order.id}</td>
                          <td>{order.customer}</td>
                          <td>{order.date}</td>
                          <td>{formatMoney(order.amount)}</td>
                          <td>
                            <span
                              className={`status-badge ${
                                order.status === "Completed"
                                  ? "completed"
                                  : "pending"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* CUSTOMERS */}
          {activePage === "Customers" && (
            <>
              <div className="welcome-section">
                <div>
                  <h2>Customer Management</h2>
                  <p>Add, view, search and manage your customers.</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">
                    <Users size={24} />
                  </div>
                  <div>
                    <p>Total Customers</p>
                    <h2>{customers.length}</h2>
                    <span>Registered customers</span>
                  </div>
                </div>
              </div>

              <div className="content-card">
                <div className="section-heading">
                  <div>
                    <h3>Add New Customer</h3>
                    <p>Enter the customer information below.</p>
                  </div>
                </div>

                <form className="customer-form" onSubmit={addCustomer}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Customer Name *</label>
                      <input
                        type="text"
                        placeholder="Enter customer name"
                        value={customerForm.name}
                        onChange={(e) =>
                          setCustomerForm({
                            ...customerForm,
                            name: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        placeholder="Enter email address"
                        value={customerForm.email}
                        onChange={(e) =>
                          setCustomerForm({
                            ...customerForm,
                            email: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        placeholder="Enter phone number"
                        value={customerForm.phone}
                        onChange={(e) =>
                          setCustomerForm({
                            ...customerForm,
                            phone: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>Address</label>
                      <input
                        type="text"
                        placeholder="Enter address"
                        value={customerForm.address}
                        onChange={(e) =>
                          setCustomerForm({
                            ...customerForm,
                            address: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <button type="submit" className="primary-button">
                    <Plus size={18} />
                    Add Customer
                  </button>
                </form>
              </div>

              <div className="content-card">
                <div className="section-heading">
                  <div>
                    <h3>Customer List</h3>
                    <p>All your customer records in one place.</p>
                  </div>

                  <div className="search-box">
                    <Search size={18} />
                    <input
                      type="text"
                      placeholder="Search customers..."
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredCustomers.map((customer) => (
                        <tr key={customer.id}>
                          <td>
                            <div className="customer-name">
                              <div className="customer-avatar">
                                {customer.name.charAt(0).toUpperCase()}
                              </div>
                              {customer.name}
                            </div>
                          </td>
                          <td>{customer.email}</td>
                          <td>{customer.phone || "—"}</td>
                          <td>{customer.address || "—"}</td>
                          <td>
                            <button
                              className="delete-button"
                              onClick={() => deleteCustomer(customer.id)}
                              title="Delete customer"
                            >
                              <Trash2 size={17} />
                            </button>
                          </td>
                        </tr>
                      ))}

                      {filteredCustomers.length === 0 && (
                        <tr>
                          <td colSpan="5" className="empty-state">
                            No customers found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ORDERS */}
          {activePage === "Orders" && (
            <>
              <div className="welcome-section">
                <div>
                  <h2>Order Management</h2>
                  <p>View your sample store orders.</p>
                </div>
              </div>

              <div className="content-card">
                <div className="section-heading">
                  <div>
                    <h3>All Orders</h3>
                    <p>{sampleOrders.length} sample orders</p>
                  </div>
                </div>

                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sampleOrders.map((order) => (
                        <tr key={order.id}>
                          <td>{order.id}</td>
                          <td>{order.customer}</td>
                          <td>{order.date}</td>
                          <td>{formatMoney(order.amount)}</td>
                          <td>
                            <span
                              className={`status-badge ${
                                order.status === "Completed"
                                  ? "completed"
                                  : "pending"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* PRODUCTS */}
          {activePage === "Products" && (
            <>
              <div className="welcome-section">
                <div>
                  <h2>Product Management</h2>
                  <p>Add, view and manage your store products.</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">
                    <Package size={24} />
                  </div>
                  <div>
                    <p>Total Products</p>
                    <h2>{products.length}</h2>
                    <span>Products listed</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">
                    <ShoppingCart size={24} />
                  </div>
                  <div>
                    <p>Total Stock</p>
                    <h2>{totalStock}</h2>
                    <span>Items in stock</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon purple">
                    <IndianRupee size={24} />
                  </div>
                  <div>
                    <p>Stock Value</p>
                    <h2>{formatMoney(stockValue)}</h2>
                    <span>Total inventory value</span>
                  </div>
                </div>
              </div>

              <div className="content-card">
                <div className="section-heading">
                  <div>
                    <h3>Add New Product</h3>
                    <p>Enter product details below.</p>
                  </div>
                </div>

                <form className="product-form" onSubmit={addProduct}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Product Name *</label>
                      <input
                        type="text"
                        placeholder="Enter product name"
                        value={productForm.name}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            name: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Price (₹) *</label>
                      <input
                        type="number"
                        min="0"
                        placeholder="Enter price"
                        value={productForm.price}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            price: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Stock Quantity *</label>
                      <input
                        type="number"
                        min="0"
                        placeholder="Enter stock quantity"
                        value={productForm.stock}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            stock: e.target.value,
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="primary-button">
                    <Plus size={18} />
                    Add Product
                  </button>
                </form>
              </div>

              <div className="content-card">
                <div className="section-heading">
                  <div>
                    <h3>Product List</h3>
                    <p>Manage your available products.</p>
                  </div>

                  <div className="search-box">
                    <Search size={18} />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="table-wrapper">
                  <table className="data-table product-table">
                    <thead>
                      <tr>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Stock Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id}>
                          <td>{product.name}</td>
                          <td>{formatMoney(product.price)}</td>
                          <td>{product.stock}</td>
                          <td>
                            <span
                              className={`stock-badge ${
                                product.stock > 10
                                  ? "in-stock"
                                  : product.stock > 0
                                  ? "low-stock"
                                  : "out-stock"
                              }`}
                            >
                              {product.stock > 10
                                ? "In Stock"
                                : product.stock > 0
                                ? "Low Stock"
                                : "Out of Stock"}
                            </span>
                          </td>
                          <td>
                            <button
                              className="delete-button"
                              onClick={() => deleteProduct(product.id)}
                              title="Delete product"
                            >
                              <Trash2 size={17} />
                            </button>
                          </td>
                        </tr>
                      ))}

                      {filteredProducts.length === 0 && (
                        <tr>
                          <td colSpan="5" className="empty-state">
                            No products found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ANALYTICS */}
          {activePage === "Analytics" && (
            <>
              <div className="welcome-section">
                <div>
                  <h2>Analytics Overview</h2>
                  <p>Summary of your CRM data.</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">
                    <Users size={24} />
                  </div>
                  <div>
                    <p>Total Customers</p>
                    <h2>{customers.length}</h2>
                    <span>Customer records</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    <Package size={24} />
                  </div>
                  <div>
                    <p>Total Products</p>
                    <h2>{products.length}</h2>
                    <span>Product records</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">
                    <IndianRupee size={24} />
                  </div>
                  <div>
                    <p>Demo Revenue</p>
                    <h2>{formatMoney(totalRevenue)}</h2>
                    <span>Sample order revenue</span>
                  </div>
                </div>
              </div>

              <div className="content-card">
                <h3>Store Summary</h3>
                <p>Total customers: {customers.length}</p>
                <p>Total products: {products.length}</p>
                <p>Total stock: {totalStock}</p>
                <p>Sample orders: {sampleOrders.length}</p>
                <p>Sample order revenue: {formatMoney(totalRevenue)}</p>
              </div>
            </>
          )}

          {/* SETTINGS */}
          {activePage === "Settings" && (
            <div className="content-card">
              <div className="section-heading">
                <div>
                  <h3>Settings</h3>
                  <p>CRM application information.</p>
                </div>
              </div>

              <div className="settings-info">
                <p><strong>Application:</strong> WooCommerce CRM Integration</p>
                <p><strong>Frontend:</strong> React.js</p>
                <p><strong>Backend:</strong> Node.js and Express.js (not required for this demo)</p>
                <p><strong>Data:</strong> Temporary browser-session state</p>
              </div>
            </div>
          )}

          <footer className="app-footer">
            WooCommerce CRM Integration © 2026
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;