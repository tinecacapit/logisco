"use client";

import Link from "next/link";

const days = ["Mon 1", "Tue 2", "Wed 3", "Thu 4", "Fri 5", "Sat 6", "Sun 7"];

const bookings = [
  { client: "Goldilocks", driver: "Mark Reyes", helper: "Joshua Lim", day: "Mon 1", color: "green" },
  { client: "KFC", driver: "Alex Sanchez", helper: "Hans Lorenzo", day: "Mon 1", color: "yellow" },
  { client: "Jollibee", driver: "Sergio Fernandez", helper: "Joshua Mendoza", day: "Mon 1", color: "blue" },

  { client: "Red Ribbon", driver: "Dennis Salazar", helper: "Joshua Lim", day: "Tue 2", color: "pink" },
  { client: "Flash", driver: "Kevin Bautista", helper: "Joshua Lim", day: "Tue 2", color: "pink" },

  { client: "Pizza Hut", driver: "Adrian Santos", helper: "Marvin Torres", day: "Wed 3", color: "yellow" },
  { client: "Shakeys", driver: "Mark Reyes", helper: "Loren Cruz", day: "Wed 3", color: "orange" },
  { client: "Wendys", driver: "Miguel Reyes", helper: "Jane Mercado", day: "Wed 3", color: "pink" },
  { client: "Popeyes", driver: "Nathan Flores", helper: "Adam Antonio", day: "Wed 3", color: "yellow" },
  { client: "Yellow Cab", driver: "Ethan Ramirez", helper: "Marvin Torres", day: "Wed 3", color: "purple" },

  { client: "Mc Donalds", driver: "Nathan Flores", helper: "Joshua Lim", day: "Thu 4", color: "gray" },
  { client: "7/11", driver: "Mark Reyes", helper: "Jane Mercado", day: "Thu 4", color: "green" },
  { client: "Kimbab", driver: "Miguel Reyes", helper: "Marvin Torres", day: "Thu 4", color: "gray" },
  { client: "Chowking", driver: "Adrian Santos", helper: "Hans Lorenzo", day: "Thu 4", color: "orange" },
];

export default function CalendarPage() {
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
          <Link href="/">▦ Dashboard</Link>
          <Link href="/calendar" className="active">◫ Calendar</Link>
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

        <section className="admin-calendar-header">
          <div>
            <h1>Calendar</h1>
            <p>View weekly delivery schedules, assigned crew, and pending confirmations.</p>
          </div>

          <div className="admin-calendar-actions">
            <button className="calendar-light-btn">Today</button>
            <button className="calendar-primary-btn">+ New Booking</button>
          </div>
        </section>

        <section className="admin-calendar-card">
          <aside className="admin-calendar-left">
            <div className="calendar-mini-header">
              <button>‹</button>
              <strong>June 2026</strong>
              <button>›</button>
            </div>

            <div className="calendar-mini-week">
              <span>Mo</span>
              <span>Tu</span>
              <span>We</span>
              <span>Th</span>
              <span>Fr</span>
              <span>Sa</span>
              <span>Su</span>
            </div>

            <div className="calendar-mini-days">
              {Array.from({ length: 35 }, (_, index) => {
                const day = index + 1;

                return (
                  <span key={index} className={day === 1 ? "selected" : ""}>
                    {day <= 30 ? day : ""}
                  </span>
                );
              })}
            </div>

            <button className="calendar-side-btn">Unassigned Bookings</button>

            <button className="calendar-side-btn urgent">
              Awaiting Crew Confirmation
              <span>2</span>
            </button>
          </aside>

          <section className="admin-week-grid">
            {days.map((day) => {
              const dayBookings = bookings.filter((booking) => booking.day === day);

              return (
                <div className="admin-day-column" key={day}>
                  <div className="admin-day-header">
                    <strong>{day}</strong>
                    <span>{dayBookings.length} trip(s)</span>
                  </div>

                  <div className="admin-day-body">
                    {dayBookings.length === 0 ? (
                      <div className="admin-empty-day">No schedule</div>
                    ) : (
                      dayBookings.map((booking, index) => (
                        <div className={`admin-booking ${booking.color}`} key={index}>
                          <div className="admin-booking-title">
                            <strong>{booking.client}</strong>
                            <input type="checkbox" />
                          </div>

                          <p>Driver: {booking.driver}</p>
                          <p>Helper: {booking.helper}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        </section>
      </main>
    </div>
  );
}