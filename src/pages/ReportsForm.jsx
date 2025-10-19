import React, { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import Topbar from "../components/Topbar";

export default function ReportsForm() {
  const [report, setReport] = useState({
    totalBorrowed: "",
    mostBorrowedBook: "",
    mostActiveMember: "",
    lateReturns: "",
    newMembers: "",
  });

  // Default table data (mock)
  const [records, setRecords] = useState([
    { id: 101, memberName: "Alice Smith", bookTitle: "Atomic Habits", borrowDate: "10", returnDate: "50"},
    // { id: 102, memberName: "Bob Johnson", bookTitle: "The Great Gatsby", borrowDate: "2025-10-05", returnDate: null, status: "Borrowed" },
  ]);

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setReport({ ...report, [name]: value });
  };

  // Add form data to dashboard when submitting
  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent empty submission
    if (!report.mostBorrowedBook || !report.mostActiveMember) {
      alert("Please fill in the required fields.");
      return;
    }

    // Create a new dashboard record
    const newRecord = {
      id: Date.now(),
      memberName: report.mostActiveMember,
      bookTitle: report.mostBorrowedBook,
      borrowDate: new Date().toISOString().split("T")[0],
      returnDate: "",
      status: "Reported",
    };

    // Add new record at the top of the table
    setRecords([newRecord, ...records]);

    // Clear the form after submission
    setReport({
      totalBorrowed: "",
      mostBorrowedBook: "",
      mostActiveMember: "",
      lateReturns: "",
      newMembers: "",
    });

    alert("✅ Report Added to Dashboard!");
  };

  // Edit/Delete handlers
  const handleEdit = (record) => alert("Editing record for: " + record.memberName);
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setRecords(records.filter((r) => r.id !== id));
      alert("Deleted record ID: " + id);
    }
  };

  return (
    <div className="container py-3">
        <div className="mb-4 "> <Topbar />
        </div>
      {/* ====== FORM SECTION ====== */}
      <div className="card shadow-lg border-0 rounded-4 mb-5">
        <div className="card-body p-5">
          <h2 className="text-center text-primary fw-bold mb-4">
            📈 Monthly Report Form
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Total Borrowed This Month</label>
                <input
                  type="number"
                  name="totalBorrowed"
                  value={report.totalBorrowed}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g. 230"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Most Borrowed Book</label>
                <input
                  type="text"
                  name="mostBorrowedBook"
                  value={report.mostBorrowedBook}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g. Atomic Habits"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Most Active Member</label>
                <input
                  type="text"
                  name="mostActiveMember"
                  value={report.mostActiveMember}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g. John"
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Late Returns</label>
                <input
                  type="number"
                  name="lateReturns"
                  value={report.lateReturns}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g. 12"
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">New Members</label>
                <input
                  type="number"
                  name="newMembers"
                  value={report.newMembers}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g. 8"
                />
              </div>
            </div>

            <div className="mt-4">
              <button type="submit" className="btn btn-primary w-100 btn-lg">
                Submit Report
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ====== DASHBOARD SECTION ====== */}
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-header bg-primary text-white py-3 rounded-top-4">
          <h3 className="fs-4 fw-bold mb-0">📚 Dashboard - Recent Reports</h3>
        </div>

        <div className="table-responsive">
          <table className="table table-hover table-striped align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="ps-4">Total Borrowed</th>
                <th>Most Borrowed</th>
                <th>Most Active</th>
                <th>Late Returns</th>
                <th>New Members</th>

                <th className="text-center pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id}>
                  <td className="ps-4">#{r.id}</td>
                  <td>{r.memberName}</td>
                  <td>{r.bookTitle}</td>
                  <td>{r.borrowDate}</td>
                  <td>{r.returnDate || "—"}</td>
                  {/* <td>
                    <span
                      className={`badge rounded-pill px-3 py-2 fs-6 ${
                        r.status === "Returned"
                          ? "bg-success"
                          : r.status === "Overdue"
                          ? "bg-danger"
                          : r.status === "Reported"
                          ? "bg-info"
                          : "bg-secondary"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td> */}
                  <td className="text-center pe-4">
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => handleEdit(r)}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(r.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
