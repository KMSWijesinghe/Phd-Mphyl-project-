import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Outlet } from 'react-router-dom';
import './adminHome.css'
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AdminHome() {
    const [students, setStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState('');
    const navigate = useNavigate();
    const [auth, setAuth] = useState(localStorage.getItem("authToken") === "true");
    const [name, setName] = useState(localStorage.getItem("userName") || '');
    const [message, setMessage] = useState('')
    const [news, setNews] = useState([]);
    
    useEffect(() => {
        // Check if this is the main window or a popup
        const isPopup = window.opener !== null;
        
        // Only run authentication check in main window
        if (!isPopup) {
            axios.get("http://172.18.2.39:5000/SupervisorHome", { withCredentials: true })
                .then(res => {
                    if (res.data.Status === "Success") {
                        setAuth(true);
                        setName(res.data.name);
                        localStorage.setItem("authToken", "true"); 
                        localStorage.setItem("userName", res.data.name);
                    } else {
                        setAuth(false);
                        setMessage(res.data.Error);
                        localStorage.removeItem("authToken");
                        localStorage.removeItem("userName");
                        navigate("/Login");
                    }
                })
                .catch(err => {
                    console.error("Authentication error:", err);
                    setAuth(false);
                    setMessage("Server Error");
                    localStorage.removeItem("authToken");
                    localStorage.removeItem("userName");
                    navigate("/Login");
                });

            // Fetch students and news only in main window
            const fetchStudents = async () => {
                try {
                    const response = await axios.get('http://172.18.2.39:5000/students');
                    setStudents(response.data);
                } catch (error) {
                    console.error('Error fetching students:', error);
                }
            };

            const fetchNews = async () => {
                try {
                    const response = await axios.get('http://172.18.2.39:5000/news');
                    setNews(response.data);
                } catch (error) {
                    console.error('Error fetching news:', error);
                }
            };

            fetchStudents();
            fetchNews();
        }
    }, []);

    const handleStudentChange = (event) => {
        const selectedStudent = students.find(student => student.student_id.toString() === event.target.value);
        setSelectedStudents(selectedStudent);
    };

    // Modified to keep student profile in the same window
    const handleGoToProfile = async () => {
        if (!selectedStudents) {
            alert('Please select a student');
            return;
        }

        try {
            const response = await axios.get(`http://172.18.2.39:5000/students/id/${encodeURIComponent(selectedStudents.student_id)}`);
            const studentDetails = response.data;
            navigate('/AdminHome/Admin', { 
                state: { studentDetails: studentDetails[0] }
            });
        } catch (error) {
            console.error('Error fetching student details:', error);
            alert('Could not fetch student details');
        }
    };

    // Function to open reviewers in a popup window
    const openReviewersPopup = () => {
        const width = 800;
        const height = 600;
        const left = (window.screen.width / 2) - (width / 2);
        const top = (window.screen.height / 2) - (height / 2);
        
        window.open(
            "/AdminHome/Reviewers", 
            "ReviewersWindow",
            `width=${width},height=${height},left=${left},top=${top}`
        );
    };

    const handleReviwers = (event) => {
        event.preventDefault();
        console.log("Registration form submitted");

        axios.post('http://172.18.2.39:5000/AdminHome', registerValues)
            .then(res => {
                if (res.data.Status === "Registration Success") {
                    alert("Reviewer Registered Successfully");
                } else {
                    alert(res.data.Error || "Registration failed");
                }
            })
            .catch(err => {
                console.error(err);
                alert("An error occurred during registration");
            });
    };

    const [registerValues, setRegisterValues] = useState({
        rew_name: '',
        rew_email: '',
        telNo: '',
        address: '',
        field: '',
    });

    const handleLogout = () => {
        axios.get("http://172.18.2.39:5000/logout", { withCredentials: true })
            .then(() => {
                setAuth(false);
                localStorage.removeItem("authToken");
                localStorage.removeItem("userName");
                navigate("/Login");
            })
            .catch(err => {
                console.error("Logout error:", err);
            });
    };

    // Check if this is a popup window
    const isPopup = window.opener !== null;

    // If this is a popup, only render the Outlet
    if (isPopup) {
        return <Outlet />;
    }

    return (
        <div>
            <div className='AdminAll'>
                <Header/>
                {auth ? (
                    <div>
                        <h2>You are Authorized--{name}</h2>
                        <button className='log' onClick={handleLogout}>Logout</button>
                        <button 
                            className='reviewDetails' 
                            onClick={openReviewersPopup}
                        >
                            Reviewers Details...
                        </button>
                    </div>
                ) : (
                    <div>{navigate('/Login')}</div>
                )}

                <div className='AdminHome'>
                    <div className='StudentList'>
                        <h3>Student List</h3>
                        <select 
                            value={selectedStudents ? selectedStudents.student_id : ''}
                            onChange={handleStudentChange}
                            className="select_block"
                        >
                            <option value="">Select a student</option>
                            {students.map((student) => (
                                <option 
                                    key={student.student_id} 
                                    value={student.student_id.toString()}
                                >
                                    {student.name}
                                </option>
                            ))}
                        </select>
                        <button 
                            className='go_to_profile' 
                            type='button'
                            onClick={handleGoToProfile}
                            disabled={!selectedStudents}
                        >
                            Go to Profile
                        </button>
                    </div>
                    
                    <div className='addReviewers'>
                        <h3>Add Reviewers</h3>
                        <div className="signup">
                            <form onSubmit={handleReviwers}>
                                <input 
                                    type="varchar" 
                                    name="rew_name" 
                                    placeholder="Reviewer Name" 
                                    required=""
                                    onChange={e => setRegisterValues({ ...registerValues, rew_name: e.target.value })} 
                                />
                                <input 
                                    type="email" 
                                    name="rew_email" 
                                    placeholder="Email" 
                                    required=""
                                    onChange={e => setRegisterValues({ ...registerValues, rew_email: e.target.value })} 
                                />
                                <input 
                                    type="text" 
                                    name="telNo" 
                                    placeholder="TelNo." 
                                    required=""
                                    onChange={e => setRegisterValues({ ...registerValues, telNo: e.target.value })} 
                                />
                                <input 
                                    type="text" 
                                    name="address" 
                                    placeholder="Address" 
                                    required=""
                                    onChange={e => setRegisterValues({ ...registerValues, address: e.target.value })} 
                                />
                                <input 
                                    type="varchar" 
                                    name="field" 
                                    placeholder="Qualification" 
                                    required=""
                                    onChange={e => setRegisterValues({ ...registerValues, field: e.target.value })} 
                                />
                                <button type='submit'>Register</button>
                            </form>
                        </div>
                    </div>

                    <div className="News">
                        <h3>News Portal</h3>
                        <div className="news-container">
                            {news.length > 0 ? (
                                <ul>
                                    {news.map((item) => (
                                        <li key={item.id}>
                                            <span>{item.message}</span>
                                            <small>{new Date(item.timestamp).toLocaleString()}</small>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p>No news available</p>
                            )}
                        </div>
                    </div>
                </div>
                <Outlet />
            </div>
            <Footer/> 
        </div>
    );
}