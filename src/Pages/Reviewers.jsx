import { useEffect, useState } from "react";
import API from "../api";
import "./ReviewersTable.css";

export default function ReviewersTable() {
  const [reviewers, setReviewers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ edit modal state
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editReviewerId, setEditReviewerId] = useState(null);
  const [editValues, setEditValues] = useState({
    rew_name: "",
    rew_email: "",
    field: "",
    telNo: "",
    address: "",
  });

  const fetchReviewers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/reviewers");
      setReviewers(res.data);
      setError(null);
    } catch (e) {
      console.error(e);
      setError("Failed to fetch reviewers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviewers();
  }, []);

  // ✅ Open edit modal & prefill form
  const openEdit = (reviewer) => {
    setEditReviewerId(reviewer.rew_id);
    setEditValues({
      rew_name: reviewer.rew_name ?? "",
      rew_email: reviewer.rew_email ?? "",
      field: reviewer.field ?? "",
      telNo: reviewer.telNo ?? "",
      address: reviewer.address ?? "",
    });
    setIsEditOpen(true);
  };

  const closeEdit = () => {
    setIsEditOpen(false);
    setEditReviewerId(null);
  };

  // ✅ Update reviewer (EDIT)
  const handleUpdateReviewer = async (e) => {
    e.preventDefault();
    if (!editReviewerId) return;

    try {
      // 🔧 Adjust endpoint to match your backend
      // Option A: PUT /api/reviewers/:id
      await API.put(`/api/reviewers/${editReviewerId}`, editValues);

      // Update UI without refetch
      setReviewers((prev) =>
        prev.map((r) =>
          r.rew_id === editReviewerId ? { ...r, ...editValues } : r
        )
      );

      closeEdit();
    } catch (err) {
      console.error(err);
      setError("Failed to update reviewer");
    }
  };

  // ✅ Delete reviewer
  const handleDeleteReviewer = async (id) => {
    const ok = window.confirm("Are you sure you want to delete this reviewer?");
    if (!ok) return;

    try {
      // 🔧 Adjust endpoint to match your backend
      // Option A: DELETE /api/reviewers/:id
      await API.delete(`/api/reviewers/${id}`);

      // Update UI
      setReviewers((prev) => prev.filter((r) => r.rew_id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete reviewer");
    }
  };

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="ReviewersTable">
      <div className="containerR">
        <h2 className="title">Reviewers List</h2>

        <div className="table-containerR">
          <table className="reviewers-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Field</th>
                <th>Telephone</th>
                <th>Address</th>
                <th>Actions</th> {/* ✅ NEW */}
              </tr>
            </thead>
            <tbody>
              {reviewers.map((reviewer) => (
                <tr key={reviewer.rew_id}>
                  <td>{reviewer.rew_id}</td>
                  <td>{reviewer.rew_name}</td>
                  <td>{reviewer.rew_email}</td>
                  <td>{reviewer.field}</td>
                  <td>{reviewer.telNo || "N/A"}</td>
                  <td>{reviewer.address || "N/A"}</td>

                  {/* ✅ NEW buttons */}
                  <td className="actions-cell">
                    <button className="btn-edit" onClick={() => openEdit(reviewer)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDeleteReviewer(reviewer.rew_id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ✅ Edit Modal */}
      {isEditOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Reviewer</h3>

            <form onSubmit={handleUpdateReviewer} className="modal-form">
              <input
                type="text"
                placeholder="Name"
                value={editValues.rew_name}
                onChange={(e) =>
                  setEditValues({ ...editValues, rew_name: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email"
                value={editValues.rew_email}
                onChange={(e) =>
                  setEditValues({ ...editValues, rew_email: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="Field"
                value={editValues.field}
                onChange={(e) =>
                  setEditValues({ ...editValues, field: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Telephone"
                value={editValues.telNo}
                onChange={(e) =>
                  setEditValues({ ...editValues, telNo: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Address"
                value={editValues.address}
                onChange={(e) =>
                  setEditValues({ ...editValues, address: e.target.value })
                }
              />

              <div className="modal-actions">
                <button type="submit" className="btn-save">
                  Save
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={closeEdit}
                  style={{ marginLeft: "8px" }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
