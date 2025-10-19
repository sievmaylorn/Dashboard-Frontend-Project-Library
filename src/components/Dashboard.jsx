import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Topbar from "../components/Topbar";

function Dashboard() {
  const borrowedBooks = [
    {
      title: "Digital Archive Methods",
      author: "George Reece",
      borrower: "Kim",
      isbn: "978-5432109876",
      status: "Returned",
      date: "Oct 23, 2025",
    },
    {
      title: "Digital Archive Methods",
      author: "George Reece",
      borrower: "Kim",
      isbn: "978-5432109876",
      status: "Borrowed",
      date: "Oct 23, 2025",
    },
  ];

  return (
    <div className="container py-4 w-100" >
      
      <div className="mb-4 "> <Topbar /></div>

      <h2 className="text-left  mb-4 fw-bold text-primary" style={{ width: "80vw" }}>📚 Library Dashboard</h2>


        
      {/* Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-2">
          <div className="card text-white bg-primary h-100">
            <div className="card-body text-center">
              <h3 className="card-title">3,245</h3>
              <p className="card-text">Total Books</p>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card text-white bg-success h-100">
            <div className="card-body text-center">
              <h3 className="card-title">1,122</h3>
              <p className="card-text">Total Members</p>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card text-white bg-warning h-100">
            <div className="card-body text-center">
              <h3 className="card-title">215</h3>
              <p className="card-text">Books Borrowed</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-info h-100">
            <div className="card-body text-center">
              <h3 className="card-title">50</h3>
              <p className="card-text">Books Returned Today</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-danger h-100">
            <div className="card-body text-center">
              <h3 className="card-title">10</h3>
              <p className="card-text">Overdue Books: Today</p>
            </div>
          </div>
        </div>
      </div>

      {/* Borrowed Books Table */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title mb-3">Recent Borrowed Books</h5>
          <table className="table table-bordered align-middle">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Borrower</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {borrowedBooks.map((book, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={book.image || "https://i.pinimg.com/474x/e1/07/23/e10723876cbdd44eaad4181d635d64f1.jpg"}
                        alt={book.title}
                        className="rounded me-2"
                        width="50"
                        height="50"
                      />
                      <div>
                        <p className="mb-0 fw-semibold">{book.title}</p>
                        <small className="text-muted">ISBN: {book.isbn}</small>
                      </div>
                    </div>
                  </td>
                  <td>{book.author}</td>
                  <td>{book.borrower}</td>
                  <td>
                    <span
                      className={`badge ${
                        book.status === "Available"
                          ? "bg-success"
                          : book.status === "Borrowed"
                          ? "bg-warning text-dark"
                          : "bg-secondary"
                      }`}
                    >
                      {book.status}
                    </span>
                  </td>
                  <td>{book.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
