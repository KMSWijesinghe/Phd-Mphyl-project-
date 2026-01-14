import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API from "../api";
import './Admin.css';

// Removed unused imports
// import Header from '../components/Header';
// import Footer from '../components/Footer';



function Admin() {



    const location = useLocation();
    const navigate = useNavigate();
    const studentDetails = location.state?.studentDetails;

    const [reviewers, setReviewers] = useState([]);
    const [supervisors, setSupervisors] = useState([]); // Store supervisors here
    const [students, setStudents] = useState([]);
    const [selectedReviewer, setSelectedReviewer] = useState('');
    const [selectedReviewerEmail, setSelectedReviewerEmail] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);



    useEffect(() => {
        const fetchReviewers = async () => {
            try {
                setLoading(true);
                const response = await API.get('/reviewers');
                setReviewers(response.data);
                if (response.data.length > 0) {
                    setSelectedReviewer(response.data[0].id);
                    setSelectedReviewerEmail(response.data[0].email);
                }
            } catch (error) {
                setError('Failed to fetch reviewers');
            } finally {
                setLoading(false);
            }
        };





        const fetchSupervisors = async () => {
            if (!studentDetails?.studentEmail) {
                setError('Student email not available');
                return;
            }
            try {
                const response = await API.get(`/supervisors/${studentDetails.studentEmail}`);
                setSupervisors(response.data);
            } catch (error) {
                setError('Failed to fetch supervisors');
            }
        };

        fetchReviewers();
        fetchSupervisors(); // Fetch supervisors only for the selected student
    }, [studentDetails]);

    const filteredReviewers = reviewers.filter((r) =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDownload = () => {
        if (studentDetails?.proposalLink) {
            window.open(studentDetails.proposalLink, "_blank");
        } else {
            setError("Proposal link not available");
        }
    };

    const handleDownloadApplication = () => {
        const link = studentDetails?.applicationFormLink;
        if (link) window.open(link, "_blank");
        else setError("Application form not available");
    };

    const handleDownload2 = () => {
        if (studentDetails?.reviewReportA) {
            window.open(studentDetails.reviewReportA, "_blank");

        } else {
            setError("Proposal link not available");
        }
    };

    useEffect(() => {
        console.log("Admin studentDetails:", studentDetails);
    }, [studentDetails]);

    const handleDownload1 = () => {
        if (studentDetails?.drive_view_link) {
            window.open(studentDetails.drive_view_link, "_blank");
        } else {
            setError("Proposal link not available");
        }
    };

    const handleReviewerChange = (event) => {
        const selectedId = event.target.value;
        console.log('Selected ID:', selectedId); // Debug log

        if (!selectedId) {
            setSelectedReviewer('');
            setSelectedReviewerEmail('');
            return;
        }

        const reviewer = reviewers.find(r => r.id.toString() === selectedId);
        console.log('Found reviewer:', reviewer); // Debug log

        if (reviewer) {
            setSelectedReviewer(selectedId);
            setSelectedReviewerEmail(reviewer.email);
            setError('');
        } else {
            setError('Reviewer not found');
            setSelectedReviewer('');
            setSelectedReviewerEmail('');
        }
    };

    const handleSelectReviewer = (reviewer) => {
        setSelectedReviewer(reviewer.id.toString());
        setSelectedReviewerEmail(reviewer.email);
        setSearchTerm(`${reviewer.name} (${reviewer.email})`); // show selected name in input
        setShowSuggestions(false);
        setError('');
    };


    const handleSendProposal = async () => {
        try {
            setError('');
            console.log('Current state:', { // Debug log
                selectedReviewer,
                selectedReviewerEmail,
                studentDetails
            });

            if (!selectedReviewerEmail) {
                setError("Please select a reviewer");
                return;
            }

            if (!studentDetails?.studentName || !studentDetails?.studentEmail || !studentDetails?.proposalLink) {
                setError("Student details or proposal link not available");
                return;
            }

            //Generate evaluation form link dynamically
            const evaluationFormLink = `http://localhost:3000/EvaluationForm?student=${encodeURIComponent(studentDetails.studentEmail)}&reviewer=${encodeURIComponent(selectedReviewerEmail)}`;

            const response = await API.post('/send-proposal', {
                reviewerEmail: selectedReviewerEmail,
                studentName: studentDetails.studentName,
                studentEmail: studentDetails.studentEmail,
                proposalLink: studentDetails.proposalLink,
                evaluationFormLink: evaluationFormLink  // Sending the form link
            });

            if (response.data.status === 'Success') {
                alert("Proposal sent successfully to reviewer");
            } else {
                throw new Error(response.data.error || "Failed to send proposal");
            }
        } catch (error) {
            console.error('Error sending proposal:', error);
            setError(error.response?.data?.error || "Failed to send proposal to reviewer");
        }
    };

    const handleSendProposal1 = async () => {
        try {
            setError('');
            console.log('Current state:', { // Debug log
                selectedReviewer,
                selectedReviewerEmail,
                studentDetails
            });

            if (!selectedReviewerEmail) {
                setError("Please select a reviewer");
                return;
            }

            if (!studentDetails?.studentName || !studentDetails?.studentEmail || !studentDetails?.drive_view_link) {
                setError("Student details or proposal link not available");
                return;
            }

            const response = await API.post('/send-corrected-proposal', {
                reviewerEmail: selectedReviewerEmail,
                studentName: studentDetails.studentName,
                studentEmail: studentDetails.studentEmail,
                drive_view_link: studentDetails.drive_view_link
            });

            if (response.data.status === 'Success') {
                alert("Proposal sent successfully to reviewer");
            } else {
                throw new Error(response.data.error || "Failed to send proposal");
            }
        } catch (error) {
            console.error('Error sending proposal:', error);
            setError(error.response?.data?.error || "Failed to send proposal to reviewer");
        }
    };


    {/*const handleDocumentUpload = () => {
    // Navigate to Review_Document_Upload page with student details
    navigate('/Review_Document_Upload', {
      state: {
        studentDetails: studentDetails,
        reviewerEmail: selectedReviewerEmail
      }
    });
  };

  if (loading) {
      return <div>Loading...</div>;
  }

  if (!studentDetails) {
      return <div>No student details available. Please select a student first.</div>;
  }
*/}



    const handleDocumentUpload1 = () => {
        // Navigate to Review_Document_Upload page with student details
        navigate('/Approved_Prop_upload', {
            state: {
                studentDetails: studentDetails,
                reviewerEmail: selectedReviewerEmail
            }
        });
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!studentDetails) {
        return <div>No student details available. Please select a student first.</div>;
    }

    return (
        <div className='Admin'>
            <div className='studentdetails'>

                <h3>Name   : {studentDetails.studentName}</h3>
                <h3>Email  : {studentDetails.studentEmail}</h3>
                <h3>Tel    : {studentDetails.tel}</h3>

            </div>
            <div className='student'>
                <div>
                    <button className='bttn' onClick={handleDownload}>
                        Download the proposal
                    </button>
                </div>
                <div>
                    <button className='bttn' onClick={handleDownloadApplication}>
                        Download the Application
                    </button>
                </div>
                <div className="sellection">
                    {error && <div className="error-message" style={{ color: 'white', marginBottom: '5px', fontSize: '15px', marginLeft: '10px', marginTop: '10px' }}>{error}</div>}
                    {/* ✅ AUTOCOMPLETE SEARCH INPUT */}
                    <div style={{ position: "relative", width: "100%" }}>
                        <input
                            type="text"
                            placeholder="Type reviewer name or email..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setShowSuggestions(true);
                            }}
                            onFocus={() => setShowSuggestions(true)}
                            className="select_block"
                            style={{ marginBottom: "10px" }}
                        />

                        {/* ✅ suggestions list while typing */}
                        {showSuggestions && searchTerm.trim() !== "" && (
                            <div
                                style={{
                                    position: "absolute",
                                    top: "100%",
                                    left: 0,
                                    right: 0,
                                    background: "white",
                                    border: "1px solid #ccc",
                                    borderRadius: "6px",
                                    marginTop: "4px",
                                    maxHeight: "180px",
                                    overflowY: "auto",
                                    zIndex: 9999,
                                }}
                            >
                                {filteredReviewers.length > 0 ? (
                                    filteredReviewers.map((reviewer) => (
                                        <div
                                            key={reviewer.id}
                                            onClick={() => handleSelectReviewer(reviewer)}
                                            style={{
                                                padding: "10px",
                                                cursor: "pointer",
                                                borderBottom: "1px solid #eee",
                                            }}
                                        >
                                            <div style={{ fontWeight: "600" }}>{reviewer.name}</div>
                                            <div style={{ fontSize: "12px", color: "#555" }}>{reviewer.email}</div>
                                        </div>
                                    ))
                                ) : (
                                    <div style={{ padding: "10px", color: "#777" }}>No reviewers found</div>
                                )}
                            </div>
                        )}
                    </div>
                    <button
                        className='bttnadmin'
                        onClick={handleSendProposal}
                        disabled={!selectedReviewer || !studentDetails.proposalLink}
                    >
                        Send The proposal
                    </button>
                </div>
                <div>

                    <button
                        onClick={handleDownload2}
                        className='bttn'>Download Review Report</button>
                </div>
            </div>



            {/* <div className='student'>
              <div>
                  <button className='bttn' onClick={handleDownload1}>
                      Download Corrected proposal
                  </button>
              </div>
              <div className="sellection">
                  {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
                  <select 
                      value={selectedReviewer}
                      onChange={handleReviewerChange}
                      className="select_block"
                  >
                      <option value="">Select a reviewer</option>
                      {reviewers.map((reviewer) => (
                          <option 
                              key={reviewer.id} 
                              value={reviewer.id.toString()}
                          >
                              {reviewer.name}
                          </option>
                      ))}
                  </select>
                  <button 
                      className='bttn1' 
                      onClick={handleSendProposal1}
                      disabled={!selectedReviewer || !studentDetails.drive_view_link}
                  >
                      Send The Corrected proposal
                  </button>
              </div>
              <div>
                  
                  <button 
                  onClick={handleDocumentUpload1}
                  className='bttn'>Upload the Approved Proposal</button>
              </div>
          </div> */}

            <div className="containerR">
                <div className='ridercontainer'>
                    <h2 className="titleS">Supervisors List</h2>

                </div>
                <div className="table-containerR">
                    <table className="reviewers-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Supervisor Name</th>
                                <th>Role</th>
                                <th>Email</th>
                                <th>Qualification</th>
                                <th>Telephone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {supervisors.length > 0 ? (
                                supervisors.map((supervisor) => (
                                    <tr key={supervisor.id}>
                                        <td>{supervisor.id || "N/A"}</td>
                                        <td>{supervisor.sup_name || "N/A"}</td>
                                        <td>{supervisor.role || "N/A"}</td>
                                        <td>{supervisor.sup_email || "N/A"}</td>
                                        <td>{supervisor.qualifications || "N/A"}</td>
                                        <td>{supervisor.telNo || "N/A"}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">No supervisors found for this student.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default Admin;