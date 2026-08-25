import "./Customers.css";

function Customers() {
  const customers = [
    {
      id: 1,
      name: "Teja Valli",
      email: "teja@example.com",
      location: "Guntur, Andhra Pradesh",
      orders: 8,
      spent: 2450,
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@example.com",
      location: "Vijayawada, Andhra Pradesh",
      orders: 5,
      spent: 1680,
    },
    {
      id: 3,
      name: "Rahul",
      email: "rahul@example.com",
      location: "Tenali, Andhra Pradesh",
      orders: 12,
      spent: 3890,
    },
    {
      id: 4,
      name: "Sneha",
      email: "sneha@example.com",
      location: "Bapatla, Andhra Pradesh",
      orders: 6,
      spent: 2140,
    },
    {
      id: 5,
      name: "Kiran",
      email: "kiran@example.com",
      location: "Guntur, Andhra Pradesh",
      orders: 9,
      spent: 3020,
    },
    {
      id: 6,
      name: "Sai Kumar",
      email: "sai@example.com",
      location: "Narasaraopet, Andhra Pradesh",
      orders: 4,
      spent: 1250,
    },
  ];

  return (
    <>
    
      <div className="customers-page">
        <div className="customers-header">
          <div>
            <h1>Customers 👥</h1>
            <p>Manage customers using the Local Farm marketplace.</p>
          </div>

          <input
            className="customer-search"
            type="text"
            placeholder="Search customers..."
          />
        </div>

        <div className="customers-grid">
          {customers.map((customer) => (
            <div className="customer-card" key={customer.id}>
              <div className="customer-avatar">
                {customer.name.charAt(0)}
              </div>

              <div className="customer-info">
                <h2>{customer.name}</h2>

                <p>📧 {customer.email}</p>

                <p>📍 {customer.location}</p>

                <div className="customer-stats">
                  <div>
                    <strong>{customer.orders}</strong>
                    <span>Orders</span>
                  </div>

                  <div>
                    <strong>₹{customer.spent}</strong>
                    <span>Total Spent</span>
                  </div>
                </div>

                <button className="customer-btn">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Customers;