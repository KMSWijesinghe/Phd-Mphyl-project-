import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import API from "../api";
import './Admin.css';

function Admin() {
    const location = useLocation();
    const navigate = useNavigate();
    const studentDetails = location.state?.studentDetails;

    const [reviewers, setReviewers] = useState([]);
    const [supervisors, setSupervisors] = useState([]);

    // ✅ NEW: store 2 selected reviewers
    const [selectedReviewers, setSelectedReviewers] = useState([]); // [{id,name,email}]
    const [selectedReviewerEmails, setSelectedReviewerEmails] = useState([]); // ["a@..","b@.."]

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [tileMessages, setTileMessages] = useState({
        proposal: '',
        application: '',
        reviewers: '',
        reviewReport: ''
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    const setTileMessage = (tile, message) => {
        setTileMessages({
            proposal: '',
            application: '',
            reviewers: '',
            reviewReport: '',
            [tile]: message
        });
    };

    useEffect(() => {
        const fetchReviewers = async () => {
            try {
                setLoading(true);
                const response = await API.get('/reviewers');
                setReviewers(response.data || []);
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
                setSupervisors(response.data || []);
            } catch (error) {
                setError('Failed to fetch supervisors');
            }
        };

        fetchReviewers();
        fetchSupervisors();
    }, [studentDetails]);

    const filteredReviewers = reviewers.filter((r) =>
        (r.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.email || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDownload = () => {
        if (studentDetails?.proposalLink) {
            setTileMessage('proposal', '');
            window.open(studentDetails.proposalLink, "_blank");
        } else {
            setTileMessage('proposal', "Proposal link not available");
        }
    };

    const handleDownloadApplication = () => {
        const link = studentDetails?.applicationFormLink;
        if (link) {
            setTileMessage('application', '');
            window.open(link, "_blank");
        } else {
            setTileMessage('application', "Application form not available");
        }
    };

    const handleDownload2 = () => {
        if (studentDetails?.reviewReportA) {
            setTileMessage('reviewReport', '');
            window.open(studentDetails.reviewReportA, "_blank");
        } else {
            setTileMessage('reviewReport', "Review report not available");
        }
    };

    // ✅ NEW: select up to 2 reviewers
    const handleSelectReviewer = (reviewer) => {
        setError('');
        setTileMessage('reviewers', '');

        if (!reviewer?.email) return;

        if (selectedReviewerEmails.includes(reviewer.email)) {
            setShowSuggestions(false);
            return;
        }

        if (selectedReviewerEmails.length >= 2) {
            setTileMessage('reviewers', "You can select only two reviewers");
            setShowSuggestions(false);
            return;
        }

        setSelectedReviewers((prev) => [...prev, reviewer]);
        setSelectedReviewerEmails((prev) => [...prev, reviewer.email]);

        setSearchTerm(''); // clear for selecting next reviewer
        setShowSuggestions(false);
    };

    // ✅ NEW: remove selected reviewer
    const handleRemoveReviewer = (emailToRemove) => {
        setSelectedReviewers((prev) => prev.filter((r) => r.email !== emailToRemove));
        setSelectedReviewerEmails((prev) => prev.filter((e) => e !== emailToRemove));
    };

    const handleSendProposal = async () => {
        try {
            setError('');
            setTileMessage('reviewers', '');

            if (selectedReviewerEmails.length !== 2) {
                setTileMessage('reviewers', "Please select two reviewers");
                return;
            }

            if (!studentDetails?.studentName || !studentDetails?.studentEmail || !studentDetails?.proposalLink) {
                setTileMessage('reviewers', "Student details or proposal link not available");
                return;
            }

            const evaluationFormLink = `http://172.18.2.39:3000/EvaluationForm`;

            const response = await API.post('/send-proposal', {
                reviewerEmails: selectedReviewerEmails, // ✅ array of 2 emails
                studentName: studentDetails.studentName,
                studentEmail: studentDetails.studentEmail,
                proposalLink: studentDetails.proposalLink,
                evaluationFormLink
            });

            if (response.data.status === 'Success') {
                setTileMessage('reviewers', "Proposal sent successfully to two reviewers");
            } else {
                throw new Error(response.data.error || "Failed to send proposal");
            }
        } catch (error) {
            console.error('Error sending proposal:', error);
            setTileMessage('reviewers', error.response?.data?.error || "Failed to send proposal to reviewers");
        }
    };

    const handleDocumentUpload1 = () => {
        navigate('/Approved_Prop_upload', {
            state: {
                studentDetails: studentDetails,
                reviewerEmail: selectedReviewerEmails[0] || '' // kept for compatibility (if needed)
            }
        });
    };

    if (loading) return <div>Loading...</div>;
    if (!studentDetails) return <div>No student details available. Please select a student first.</div>;

    return (
        <div className='Admin'>
            <div className='studentdetails'>
                <h3>Name   : {studentDetails.studentName}</h3>
                <h3>Email  : {studentDetails.studentEmail}</h3>
                <h3>Tel    : {studentDetails.tel}</h3>
            </div>

            <div className='student'>
                <div className="action-tile">
                    <div className="selection-header">
                        <h3>Download Proposal</h3>
                        <p>Open the uploaded research proposal for this student.</p>
                    </div>
                    {tileMessages.proposal && (
                        <div className="error-message">
                            {tileMessages.proposal}
                        </div>
                    )}
                    <button className='bttn' onClick={handleDownload}>
                        Download the Proposal
                    </button>
                </div>

                <div className="action-tile">
                    <div className="selection-header">
                        <h3>Download Application</h3>
                        <p>Open the student's submitted application form.</p>
                    </div>
                    {tileMessages.application && (
                        <div className="error-message">
                            {tileMessages.application}
                        </div>
                    )}
                    <button className='bttn' onClick={handleDownloadApplication}>
                        Download the Application
                    </button>
                </div>

                <div className="sellection">
                    <div className="selection-header">
                        <h3>Select Reviewers</h3>
                        <p>Choose two reviewers and send the proposal for evaluation.</p>
                    </div>
                    {tileMessages.reviewers && (
                        <div className="error-message">
                            {tileMessages.reviewers}
                        </div>
                    )}

                    {/* ✅ AUTOCOMPLETE SEARCH INPUT */}
                    <div className="reviewer-picker">
                        {/* ✅ Selected reviewer chips */}
                        <div className="selected-reviewers">
                            {selectedReviewers.map((r) => (
                                <div
                                    key={r.email}
                                    className="reviewer-chip"
                                >
                                    <span>{r.name} ({r.email})</span>
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveReviewer(r.email)}
                                        className="remove-reviewer-btn"
                                        aria-label="Remove reviewer"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                            {selectedReviewers.length === 0 && (
                                <div className="selection-placeholder">
                                    No reviewers selected yet.
                                </div>
                            )}
                        </div>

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
                        />

                        {/* ✅ suggestions list while typing */}
                        {showSuggestions && searchTerm.trim() !== "" && (
                            <div className="reviewer-suggestions">
                                {filteredReviewers.length > 0 ? (
                                    filteredReviewers.map((reviewer) => (
                                        <div
                                            key={reviewer.id}
                                            onClick={() => handleSelectReviewer(reviewer)}
                                            className="reviewer-suggestion-item"
                                        >
                                            <div className="reviewer-name">{reviewer.name}</div>
                                            <div className="reviewer-email">{reviewer.email}</div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="no-reviewers-found">No reviewers found</div>
                                )}
                            </div>
                        )}
                    </div>

                    <button
                        className='bttnadmin'
                        onClick={handleSendProposal}
                        disabled={selectedReviewerEmails.length !== 2 || !studentDetails.proposalLink}
                    >
                        Send The Proposal
                    </button>
                </div>

                <div className="action-tile">
                    <div className="selection-header">
                        <h3>Download Review Report</h3>
                        <p>Open the latest submitted review report for this student.</p>
                    </div>
                    {tileMessages.reviewReport && (
                        <div className="error-message">
                            {tileMessages.reviewReport}
                        </div>
                    )}
                    <button onClick={handleDownload2} className='bttn'>
                        Download Review Report
                    </button>
                </div>
            </div>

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
