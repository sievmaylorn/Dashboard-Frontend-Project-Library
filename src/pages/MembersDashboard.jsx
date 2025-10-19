import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Topbar from "../components/Topbar";
function MembersDashboard() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ name: "", tel: "", membership: "", image: null });
  const [editData, setEditData] = useState({ id: null, name: "", tel: "", membership: "", image: null, imageFile: null });

  // Handle input change
  const handleChange = (e) => {
    if (e.target.type === "file") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  // Add new member
  const handleAdd = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      name: form.name,
      tel: form.tel,
      membership: form.membership,
      joinedDate: new Date().toLocaleDateString(),
      image: form.image ? URL.createObjectURL(form.image) : null,
    };
    setData([newItem, ...data]);
    setForm({ name: "", tel: "", membership: "", image: null });
  };

  // Delete member
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    setData(data.filter((item) => item.id !== id));
  };

  // Open edit modal
  const openEditModal = (item) => {
    setEditData({ ...item, imageFile: null });
  };

  // Handle edit input
  const handleEditChange = (e) => {
    if (e.target.type === "file") {
      setEditData({ ...editData, imageFile: e.target.files[0] });
    } else {
      setEditData({ ...editData, [e.target.name]: e.target.value });
    }
  };

  // Update member
  const handleUpdate = () => {
    setData(
      data.map((item) =>
        item.id === editData.id
          ? {
              ...item,
              name: editData.name,
              tel: editData.tel,
              membership: editData.membership,
              image: editData.imageFile ? URL.createObjectURL(editData.imageFile) : editData.image,
            }
          : item
      )
    );
  };

  return (
    <div>
       <div className= " mt-4 mb-4"> <Topbar /></div>
      <h2 className="text-center mb-4 fw-bold text-primary">👥 Members Dashboard</h2>

      {/* Add Member */}
    <div className="card shadow-sm mb-4">
  <div className="card-body" style={{ width: "80vw" }}>
    <h5 className="card-title mb-3">Add New Member</h5>

    <form
      onSubmit={handleAdd}
      className="d-flex align-items-center flex-nowrap gap-2"
      style={{ overflowX: "auto" }}
    >
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full Name"
        className="form-control shadow-none border"
        style={{ minWidth: "180px" }}
        required
      />

      <input
        type="text"
        name="tel"
        value={form.tel}
        onChange={handleChange}
        placeholder="Telephone"
        className="form-control shadow-none border"
        style={{ minWidth: "150px" }}
        required
      />

      <input
        type="text"
        name="membership"
        value={form.membership}
        onChange={handleChange}
        placeholder="Membership"
        className="form-control shadow-none border"
        style={{ minWidth: "150px" }}
        required
      />

      <input
        type="file"
        name="image"
        onChange={handleChange}
        className="form-control shadow-none border"
        style={{ minWidth: "200px" }}
      />

      <button type="submit" className="btn btn-primary ms-2" style={{ height: "40px" }}>
         +Add
      </button>
    </form>
  </div>
</div>


      {/* Members Table */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title mb-3">Members List</h5>
          <table className="table align-middle">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Telephone</th>
                <th>Membership</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No data available.
                  </td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="rounded-circle object-fit-cover border"
                          width="50"
                          height="50"
                        />
                      )}
                    </td>
                    <td>{item.name}</td>
                    <td>{item.tel}</td>
                    <td>{item.membership}</td>
                    <td>{item.joinedDate}</td>
                    <td>
                      <button
                        onClick={() => openEditModal(item)}
                        className="btn btn-sm btn-warning me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#editModal"
                      >
                        ✏️ Edit
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="btn btn-sm btn-danger">
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      <div className="modal fade" id="editModal" tabIndex="-1" aria-labelledby="editModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title" id="editModalLabel">
                ✏️ Edit Member
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={editData.name || ""}
                  onChange={handleEditChange}
                  className="form-control shadow-none border"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Telephone</label>
                <input
                  type="text"
                  name="tel"
                  value={editData.tel || ""}
                  onChange={handleEditChange}
                  className="form-control shadow-none border"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Membership</label>
                <input
                  type="text"
                  name="membership"
                  value={editData.membership || ""}
                  onChange={handleEditChange}
                  className="form-control shadow-none border"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Image</label>
                <input type="file" name="image" onChange={handleEditChange} className="form-control shadow-none border" />
                {editData.image && (
                  <img
                    src={editData.imageFile ? URL.createObjectURL(editData.imageFile) : editData.image}
                    alt="Preview"
                    className="rounded mt-2"
                    width="50"
                    height="50"
                  />
                )}
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="button" onClick={handleUpdate} data-bs-dismiss="modal" className="btn btn-primary">
                💾 Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MembersDashboard;
