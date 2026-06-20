"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const sampleBookings = [
  {
    id: 1,
    orderId: "ORD-1100",
    client: "Jollibee",
    product: "Frozen Chicken",
    driver: "Daniel Cruz",
    dateTime: "June 5, 2026, 2:00 AM",
    pickup: "Warehouse A",
    dropoff: "Jollibee Branch",
    status: "Pending",
  },
  {
    id: 2,
    orderId: "ORD-1101",
    client: "KFC",
    product: "Frozen Fries",
    driver: "Kevin Bautista",
    dateTime: "June 5, 2026, 9:00 AM",
    pickup: "Cold Storage",
    dropoff: "KFC Branch",
    status: "Pending",
  },
  {
    id: 3,
    orderId: "ORD-1095",
    client: "Mc Donaldals",
    product: "Utensils",
    driver: "Nathan Flores",
    dateTime: "June 4, 2026, 1:00 PM",
    pickup: "Main Depot",
    dropoff: "Mc Donaldals Branch",
    status: "In Transit",
  },
  {
    id: 4,
    orderId: "ORD-1099",
    client: "Pizza Hut",
    product: "Frozen Pizza",
    driver: "Adrian Santos",
    dateTime: "June 3, 2026, 2:00 AM",
    pickup: "Warehouse B",
    dropoff: "Pizza Hut Branch",
    status: "Completed",
  },
  {
    id: 5,
    orderId: "ORD-1088",
    client: "Goldilocks",
    product: "Cake",
    driver: "Mark Reyes",
    dateTime: "June 1, 2026, 2:00 AM",
    pickup: "Bakery Hub",
    dropoff: "Goldilocks Branch",
    status: "Foul Trip",
  },
];

export default function Home() {
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    client: "",
    product: "",
    driver: "",
    dateTime: "",
    pickup: "",
    dropoff: "",
    status: "Pending",
  });

  useEffect(() => {
    const savedBookings = localStorage.getItem("logisticsDashboardBookings");

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      setBookings(sampleBookings);
    }
  }, []);

  useEffect(() => {
    if (bookings.length > 0) {
      localStorage.setItem("logisticsDashboardBookings", JSON.stringify(bookings));
    }
  }, [bookings]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function generateOrderId() {
    const nextNumber = 1100 + bookings.length + 1;
    return `ORD-${nextNumber}`;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.client || !form.product || !form.driver || !form.dateTime) {
      alert("Please fill in client, product, driver, and date/time.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      orderId: generateOrderId(),
      ...form,
      dateTime: new Date(form.dateTime).toLocaleString(),
    };

    setBookings((prev) => [newBooking, ...prev]);

    setForm({
      client: "",
      product: "",
      driver: "",
      dateTime: "",
      pickup: "",
      dropoff: "",
      status: "Pending",
    });

    setShowForm(false);
  }

  function updateStatus(id, newStatus) {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, status: newStatus } : booking
      )
    );
  }

  const pendingBookings = useMemo(
    () => bookings.filter((booking) => booking.status === "Pending"),
    [bookings]
  );

  const activeDeliveries = useMemo(
    () => bookings.filter((booking) => booking.status === "In Transit"),
    [bookings]
  );

  const completedBookings = useMemo(
    () => bookings.filter((booking) => booking.status === "Completed"),
    [bookings]
  );

  const foulTrips = useMemo(
    () => bookings.filter((booking) => booking.status === "Foul Trip"),
    [bookings]
  );

  return (
    <div className="dashboard-screen">
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <div className="dash-logo-box">JP</div>
          <div className="dash-logo-text">
            <span>PATERNO TRUCKING</span>
            <span>SERVICES</span>
          </div>
        </div>

        <nav className="dash-nav">
          <Link href="/" className="active">▦ Dashboard</Link>
          <Link href="/calendar">◫ Calendar</Link>
          <a>♟ Clients & Partners</a>
          <a>♡ Employee Directory</a>
          <a>▱ Fleet Status</a>
          <a>✦ Fleet Live Tracking</a>
          <a>▤ Reports & Forecast</a>
        </nav>

        <div className="dash-sidebar-footer">
          <div className="dash-user-dot">N</div>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          <div className="dash-search-wrap">
            <span className="dash-search-icon">⌕</span>
            <input type="text" placeholder="Search" />
          </div>

          <div className="dash-top-icons">
            <button>♧</button>
            <button>●</button>
          </div>
        </header>

        <section className="dash-alert">
          <div className="dash-alert-bar" />
          <div className="dash-alert-content">
            <strong>Forecast Alert: Below Normal</strong>
            <p>
              Your MLR forecast for June 2026 shows a{" "}
              <span>12.5% variance</span>, which is below the normal range.
              Review the latest forecast insights and take action to mitigate
              potential shortfall.
            </p>
          </div>

          <button className="dash-alert-btn">Update Forecast</button>
        </section>

        <section className="dash-title-row">
          <h1>Dashboard</h1>
        </section>

        <section className="dash-summary-grid">
          <SummaryCard
            title="Pending Tasks"
            value={pendingBookings.length}
            subtitle="Awaiting assignment or pickup"
          />
          <SummaryCard
            title="In Transit"
            value={activeDeliveries.length}
            subtitle="Currently in delivery"
          />
          <SummaryCard
            title="Completed"
            value={completedBookings.length}
            subtitle="Successfully delivered"
          />
          <SummaryCard
            title="Failed Trips"
            value={foulTrips.length}
            subtitle="Failed deliveries"
          />
        </section>

        <section className="dash-table-grid">
          <DashboardTable
            title="Pending Bookings"
            bookings={pendingBookings}
            showActions
            onNewBooking={() => setShowForm(true)}
            updateStatus={updateStatus}
          />

          <DashboardTable
            title="Active Delivery"
            bookings={activeDeliveries}
            updateStatus={updateStatus}
          />

          <DashboardTable
            title="Recently Completed"
            bookings={completedBookings}
            updateStatus={updateStatus}
          />

          <DashboardTable
            title="Foul Trips"
            bookings={foulTrips}
            updateStatus={updateStatus}
          />
        </section>
      </main>

      {showForm && (
        <div className="dash-modal-overlay">
          <div className="dash-modal">
            <div className="dash-modal-header">
              <h2>New Booking</h2>
              <button onClick={() => setShowForm(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit} className="dash-form">
              <div className="dash-form-grid">
                <div className="dash-field">
                  <label>Client</label>
                  <input
                    name="client"
                    value={form.client}
                    onChange={handleChange}
                    placeholder="Example: Jollibee"
                  />
                </div>

                <div className="dash-field">
                  <label>Product</label>
                  <input
                    name="product"
                    value={form.product}
                    onChange={handleChange}
                    placeholder="Example: Frozen Chicken"
                  />
                </div>

                <div className="dash-field">
                  <label>Driver</label>
                  <input
                    name="driver"
                    value={form.driver}
                    onChange={handleChange}
                    placeholder="Example: Daniel Cruz"
                  />
                </div>

                <div className="dash-field">
                  <label>Date & Time</label>
                  <input
                    type="datetime-local"
                    name="dateTime"
                    value={form.dateTime}
                    onChange={handleChange}
                  />
                </div>

                <div className="dash-field">
                  <label>Pickup Location</label>
                  <input
                    name="pickup"
                    value={form.pickup}
                    onChange={handleChange}
                    placeholder="Enter pickup location"
                  />
                </div>

                <div className="dash-field">
                  <label>Drop-off Location</label>
                  <input
                    name="dropoff"
                    value={form.dropoff}
                    onChange={handleChange}
                    placeholder="Enter drop-off location"
                  />
                </div>

                <div className="dash-field dash-field-full">
                  <label>Status</label>
                  <select name="status" value={form.status} onChange={handleChange}>
                    <option value="Pending">Pending</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Completed">Completed</option>
                    <option value="Foul Trip">Foul Trip</option>
                  </select>
                </div>
              </div>

              <div className="dash-form-actions">
                <button type="button" className="dash-cancel-btn" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="dash-save-btn">
                  Save Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, subtitle }) {
  return (
    <div className="dash-summary-card">
      <div className="dash-summary-circle" />
      <h3>{title}</h3>
      <strong>{value}</strong>
      <p>{subtitle}</p>
    </div>
  );
}

function DashboardTable({ title, bookings, showActions, onNewBooking, updateStatus }) {
  return (
    <div className="dash-table-card">
      <div className="dash-table-header">
        <h2>{title}</h2>

        {showActions && (
          <div className="dash-table-actions">
            <button>+ On Call Booking</button>
            <button onClick={onNewBooking}>+ New Booking</button>
          </div>
        )}
      </div>

      <div className="dash-table-wrap">
        <table className="dash-table">
          <thead>
            <tr>
              <th>OrderID</th>
              <th>Client</th>
              <th>Product</th>
              <th>Driver</th>
              <th>Date & Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="6" className="dash-empty-cell">
                  No records found
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.orderId}</td>
                  <td>{booking.client}</td>
                  <td>{booking.product}</td>
                  <td>{booking.driver}</td>
                  <td>{booking.dateTime}</td>
                  <td>
                    <select
                      className={`dash-status ${booking.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                      value={booking.status}
                      onChange={(e) => updateStatus(booking.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Transit">In Transit</option>
                      <option value="Completed">Completed</option>
                      <option value="Foul Trip">Foul Trip</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}