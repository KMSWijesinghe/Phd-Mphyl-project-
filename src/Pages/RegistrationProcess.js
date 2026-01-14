import React, { useEffect, useState } from 'react'
import './registrationProcess.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useNavigate, Link } from 'react-router-dom';
import API from "../api";
import axios from 'axios';


function RegistrationProcess() {
  const navigate = useNavigate();





  // State for proceed button
  const [canProceed, setCanProceed] = useState(false);

  // Set axios credentials


  // State for authentication
  const [auth, setAuth] = useState(false);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [reviewReportLink, setReviewReportLink] = useState(null);
  const [approvedReportLink, setApprovedReportLink] = useState(null);
  const [registerValues, setRegisterValues] = useState({
    sup_name: '',
    sup_email: '',
    telNo: '',
    qualifications: '',
    role: '', // New field for supervisor role
    student_email: '', // Include student email
  });




  // Handle registration form submit
  const handleSupervisors = (event) => {
    event.preventDefault();
    console.log('Registration form submitted:', registerValues);

    API.post('/registration', registerValues)
      .then((res) => {
        if (res.data.Status === 'Registration Success') {
          alert('Supervisor Registered Successfully');

        } else {
          alert(res.data.Error || 'Registration failed');
        }
        console.log(res);
      })
      .catch((err) => {
        console.error(err);
        alert('An error occurred during registration');
      });
  };



  // Authentication check
  useEffect(() => {
    API.get('/RegistrationProcess')
      .then((res) => {
        if (res.data.Status === 'Success') {
          setAuth(true);
          setName(res.data.name);
          setEmail(res.data.email);

          // Include student email in registration values
          setRegisterValues((prev) => ({ ...prev, student_email: res.data.email }));
        } else {
          setAuth(false);
          setMessage(res.data.Error);
          navigate('/LoginStudent');
        }
      })
      .catch((err) => {
        console.error('Authentication error:', err);
        navigate('/LoginStudent');
      });
  }, [navigate]);

  // State for document upload tracking
  const [documentStatus, setDocumentStatus] = useState({
    proposal: false,
    reviewReport: false,
    correctedProposal: false,
    approvedFinalProposal: false
  });

  // Check document upload status
  {/*useEffect(() => {
    // Fetch document status from backend
    const fetchDocumentStatus = async () => {
      try {
        const response = await axios.get('http://localhost:5000/document-status');
        setDocumentStatus(response.data);
        
        // Check if all documents are uploaded
        if (
          response.data.proposal && 
          response.data.reviewReport && 
          response.data.correctedProposal && 
          response.data.approvedFinalProposal
        ) {
          setCanProceed(true);
        }
      } catch (error) {
        console.error("Error fetching document status:", error);
      }
    };

    if (auth) {
      fetchDocumentStatus();
    }
  }, [auth]); */}

  // Handle proceed button click
  const handleProceed = () => {
    if (canProceed) {
      navigate('/home'); // Navigate to home page
    }
  };
  const handleLogout = () => {
    API.get('/logout', {
      withCredentials: true // Ensures cookies are sent with the request
    })
      .then(() => {
        setAuth(false);
        navigate('/LoginStudent'); // Redirect to the login page
      })
      .catch(err => {
        console.error("Logout error:", err.response ? err.response.data : err);
      });
  };

  {/* const handleReviewReportClick = async () => {
    try {
      const response = await axios.post('http://localhost:5000/review_report', { email });
      if (response.data.length > 0) {
        const link = response.data[0].rewFileLink; // Assuming `rewFileLink` is in the response
        setReviewReportLink(link);
        window.open(link, '_blank'); // Open the link in a new tab
      } else {
        alert('No review report available for your email.');
      }
    } catch (error) {
      console.error('Error fetching review report link:', error);
      alert('Failed to fetch the review report link.');
    }
  };
  */}

  const handleApprovedReportClick = async () => {
    try {
      const response = await API.post('/review', { email });

      if (response.data.feedback_link_student) { // Use `feedback_link_student` from the response
        const link = response.data.feedback_link_student;
        setApprovedReportLink(link);
        window.open(link, '_blank'); // Open the link in a new tab
      } else {
        alert('No review report available for your email.');
      }
    } catch (error) {
      console.error('Error fetching review report link:', error);
      alert('Failed to fetch the review report link.');
    }
  };


  const handleReviewReportClick = async () => {
    if (!email) {
      alert('User email not found. Please log in again.');
      return;
    }

    try {
      // Add loading state if needed
      setIsLoading(true);

      const response = await API.post('/review', {
        email: email
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      // Log the response for debugging
      console.log('Server response:', response);

      if (response.data && response.data.rewFileLink) {
        const link = response.data.rewFileLink;
        setReviewReportLink(link);
        window.open(link, '_blank');
      } else if (response.data.message) {
        // Handle the "no report available" message
        alert(response.data.message);
      } else {
        alert('Invalid response format from server');
      }
    } catch (error) {
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });

      // More specific error messages based on the error type
      if (error.response) {
        // Server responded with an error status
        alert(`Server error: ${error.response.data.error || 'Unknown error'}`);
      } else if (error.request) {
        // Request was made but no response received
        alert('No response from server. Please check your connection.');
      } else {
        // Something happened in setting up the request
        alert('Failed to send request. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };




  return (
    <div>
      <div className='registers'>
        <Header />


        {auth && (
          <div>
            <h2>You are Authorized -- {name}</h2>
            <button className='log' onClick={handleLogout}>Logout</button>
          </div>
        )}


        <div className='allcontainer'>

          <div className="containers">
            {/* Proposal Submit Button - Always enabled as first step */}
            <div>
              <Link
                to="/File_Upload"
              // No disabled link class for first document
              >
                <button
                  className='btn'
                // No disabled attribute for first document
                >
                  Submit The Proposal
                </button>
              </Link>
            </div>

            {/* Review Report Button - Enabled only after proposal */}
            <div>

              <button
                className='btn'
                onClick={handleApprovedReportClick}
              >
                Review Report
              </button>

            </div>

            {/* Corrected Proposal Button */}
            <div>
              <Link
                to="/Corrected_Proposal_upload"

              >
                <button
                  className='btn'

                >
                  Submit The Corrected Proposal
                </button>
              </Link>

            </div>

            { /* 
            <div>
              
               
              
                <button 
                  className='btn'
                  onClick={handleApprovedReportClick} 
                  
                >
                  Approved Final Proposal
                </button>
             
              
            </div> */}

            {/* Proceed Button */}
            <button
              className="proceed-btn"
              onClick={handleProceed}
              disabled={!canProceed}
            >
              {canProceed ? 'Proceed to Home' : ' Proceed'}
            </button>
          </div>


          <div className="addReviewers1">
            <h3>Add Supervisors</h3>
            <div className="signup">
              <form onSubmit={handleSupervisors}>
                <input
                  type="text"
                  name="sup_name"
                  placeholder="Supervisor Name"
                  required
                  onChange={(e) => setRegisterValues({ ...registerValues, sup_name: e.target.value })}
                />
                <input
                  type="email"
                  name="sup_email"
                  placeholder="Email"
                  required
                  onChange={(e) => setRegisterValues({ ...registerValues, sup_email: e.target.value })}
                />

                <input
                  type="text"
                  name="telNo."
                  placeholder="TelNo."
                  required
                  onChange={(e) => setRegisterValues({ ...registerValues, telNo: e.target.value })}
                />

                <input
                  type="text"
                  name="qualification"
                  placeholder="Qualifications"
                  required
                  onChange={(e) => setRegisterValues({ ...registerValues, qualifications: e.target.value })}
                />

                {/* Dropdown for Supervisor Role */}
                <select
                  name="role"
                  required
                  value={registerValues.role || ""} // Bind the value to the state
                  onChange={(e) => setRegisterValues({ ...registerValues, role: e.target.value })}
                >
                  <option value="" disabled>
                    Select Supervisor Role
                  </option>
                  <option value="Primary Supervisor">Main Supervisor</option>
                  <option value="Secondary Supervisor 1">Co. Supervisor 1</option>
                  <option value="Secondary Supervisor 2">Co. Supervisor 2</option>
                  <option value="Secondary Supervisor 3">Co. Supervisor 3</option>
                  <option value="Secondary Supervisor 4">Co. Supervisor 4</option>
                  <option value="Industry Supervisor">Industry Supervisor</option>
                </select>

                <button type="submit">Register</button>
              </form>

            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>

  )
}

export default RegistrationProcess;