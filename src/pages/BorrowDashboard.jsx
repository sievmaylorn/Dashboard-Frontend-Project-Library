// "use client"
import { useState } from "react";
import { Pencil, Trash2, Plus, BookOpen } from "lucide-react";
import Topbar from "../components/Topbar";
export default function BorrowDashboard() {
  const [records, setRecords] = useState([
    {
      id: 1,
      memberName: "John Doe",
      bookTitle: "The Great Gatsby",
      borrowDate: "2025-10-01",
      returnDate: "2025-10-10",
      status: "Returned",
    },
    {
      id: 2,
      memberName: "Alice Smith",
      bookTitle: "1984",
      borrowDate: "2025-10-05",
      returnDate: "",
      status: "Borrowed",
    },
  ]);

  const [formData, setFormData] = useState({
    id: null,
    memberName: "",
    bookTitle: "",
    borrowDate: "",
    returnDate: "",
    status: "Borrowed",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSave = () => {
    if (isEditing) {
      setRecords(records.map((r) => (r.id === formData.id ? formData : r)));
    } else {
      setRecords([...records, { ...formData, id: Date.now() }]);
    }
    resetForm();
  };

  const handleEdit = (record) => {
    setFormData(record);
    setIsEditing(true);
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const resetForm = () => {
    setFormData({
      id: null,
      memberName: "",
      bookTitle: "",
      borrowDate: "",
      returnDate: "",
      status: "Borrowed",
    });
    setIsEditing(false);
    setIsDialogOpen(false);
  };

  return (
    <div className="container-fluid bg-light min-vh-100 p-4" style={{ width: "80vw" }}>
    <div> <Topbar /></div>
      {/* Main Dashboard */}
      
      <h2 className="mb-5 mt-5">Borrow & Return Records</h2>
      <div className="card shadow-sm mt-5">
        <div className="card-header d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <div className="bg-primary text-white p-2 rounded">
              <BookOpen size={24} />
            </div>
            <h4 className="mb-0">Borrow & Return Records</h4>
          </div>
          <button
            className="btn btn-primary d-flex align-items-center gap-2"
            onClick={() => setIsDialogOpen(true)}
          >
            <Plus size={16} />
            Add Record
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Borrow ID</th>
                <th>User Name</th>
                <th>Book Title</th>
                <th>Borrow Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id}>
                  <td>#{r.id}</td>
                  <td>{r.memberName}</td>
                  <td>{r.bookTitle}</td>
                  <td>{r.borrowDate}</td>
                  <td>{r.returnDate || "-"}</td>
                  <td>{r.status}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEdit(r)}
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(r.id)}
                      title="Delete"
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

      {/* Modal */}
      {isDialogOpen && (
        <div
        
          className="modal show fade d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {isEditing ? "Edit Record" : "Add New Record"}
                </h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Member Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.memberName}
                    onChange={(e) => setFormData({ ...formData, memberName: e.target.value })}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Book Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.bookTitle}
                    onChange={(e) => setFormData({ ...formData, bookTitle: e.target.value })}
                  />
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <label className="form-label">Borrow Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.borrowDate}
                      onChange={(e) => setFormData({ ...formData, borrowDate: e.target.value })}
                    />
                  </div>
                  <div className="col">
                    <label className="form-label">Return Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.returnDate}
                      onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option>Borrowed</option>
                    <option>Returned</option>
                    <option>Overdue</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleSave}>
                  {isEditing ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
