import { useEffect, useState } from "react";
import Header from '../components/Header';
import Footer from '../components/Footer';
import "./ReviewersTable.css"; // Import the CSS file

export default function ReviewersTable() {
  const [reviewers, setReviewers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://172.18.2.39:5000/api/reviewers") // Adjust backend URL accordingly
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch reviewers");
        }
        return response.json();
      })
      .then((data) => {
        setReviewers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (<div className="ReviewersTable">
   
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    </div>
  );
}
