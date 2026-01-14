import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import API from "../api";
import './adminHome.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AdminHome() {
    const [students, setStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState(null);
    const navigate = useNavigate();

    const [auth, setAuth] = useState(Boolean(localStorage.getItem("authToken")));
    const [name, setName] = useState(localStorage.getItem("userName") || '');
    const [message, setMessage] = useState('');
    const [news, setNews] = useState([]);

    // ✅ Student search/autocomplete states
    const [studentSearchTerm, setStudentSearchTerm] = useState('');
    const [showStudentSuggestions, setShowStudentSuggestions] = useState(false);

    useEffect(() => {
        console.log("🚀 Adminhome triggered!");
        const isPopup = window.opener !== null;
        if (isPopup) return;

        API.get("/SupervisorHome", {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' }
        })
            .then(res => {
                console.log("SupervisorHome Response:", res.data);

                if (res.data.Status === "Success") {
                    setAuth(true);
                    setName(res.data.name);
                    localStorage.setItem("authToken", res.data.authToken);
                    localStorage.setItem("userName", res.data.name);

                    return Promise.all([API.get('/students'), API.get('/news')]);
                } else {
                    throw new Error(res.data.Error || "Authentication Failed");
                }
            })
            .then(([studentsResponse, newsResponse]) => {
                console.log("studentsResponse.data:", studentsResponse.data);
                setStudents(Array.isArray(studentsResponse.data) ? studentsResponse.data : []);
                setNews(newsResponse.data ?? []);
            })
            .catch(err => {
                console.error("Authentication error:", err);
                setAuth(false);
                setMessage(err.message || "Server Error");
                localStorage.removeItem("authToken");
                localStorage.removeItem("userName");
                navigate("/Login");
            });
    }, [navigate]);

    // ✅ Filter students by name OR id (NO EMAIL)
    const filteredStudents = students.filter((s) => {
        const q = studentSearchTerm.trim().toLowerCase();
        if (!q) return true;

        const nm = String(s.name ?? '').toLowerCase();
        const id = String(s.student_id ?? '');

        return nm.includes(q) || id.includes(studentSearchTerm.trim());
    });

    // ✅ show first 10 when input is empty
    const studentsToShow =
        studentSearchTerm.trim() === ""
            ? students.slice(0, 10)
            : filteredStudents;

    // ✅ Select from suggestions (ONLY NAME in input)
    const handleSelectStudent = (student) => {
        setSelectedStudents(student);
        setStudentSearchTerm(student.name || '');
        setShowStudentSuggestions(false);
    };

    const handleGoToProfile = async () => {
        if (!selectedStudents) {
            alert('Please select a student');
            return;
        }

        try {
            const response = await API.get(`/students/id/${encodeURIComponent(selectedStudents.student_id)}`);
            const studentDetails = response.data;

            navigate('/AdminHome/Admin', {
                state: { studentDetails: studentDetails[0] }
            });
        } catch (error) {
            console.error('Error fetching student details:', error);
            alert('Could not fetch student details');
        }
    };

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

    const [registerValues, setRegisterValues] = useState({
        rew_name: '',
        rew_email: '',
        telNo: '',
        address: '',
        field: '',
    });

    const handleReviwers = (event) => {
        event.preventDefault();

        API.post('/AdminHome', registerValues)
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

    const handleLogout = () => {
        API.get("/logout", { withCredentials: true })
            .then(() => {
                setAuth(false);
                localStorage.removeItem("authToken");
                localStorage.removeItem("userName");
                navigate("/Login");
            })
            .catch(err => console.error("Logout error:", err));
    };

    const isPopup = window.opener !== null;
    if (isPopup) return <Outlet />;

    return (
        <div>
            <div className='AdminAll'>
                <Header />

                {auth ? (
                    <div>
                        <h2>You are Authorized--{name}</h2>
                        <button className='log' onClick={handleLogout}>Logout</button>
                        <button className='reviewDetails' onClick={openReviewersPopup}>
                            Reviewers Details...
                        </button>
                    </div>
                ) : (
                    <div>{message || 'Not authorized'}</div>
                )}

                <div className='AdminHome' style={{ overflow: "visible" }}>
                    <div className='StudentList' style={{ overflow: "visible" }}>
                        <h3>Student List</h3>

                        {/* ✅ Student Search + Suggestions (NAME ONLY) */}
                        <div style={{ position: "relative", width: "100%" }}>
                            <input
                                type="text"
                                placeholder="Search student by name / ID..."
                                value={studentSearchTerm}
                                onChange={(e) => {
                                    setStudentSearchTerm(e.target.value);
                                    setShowStudentSuggestions(true);
                                    setSelectedStudents(null); // force selection again
                                }}
                                onFocus={() => setShowStudentSuggestions(true)}
                                className="select_block"
                                style={{ marginBottom: "10px" }}
                            />

                            {showStudentSuggestions && (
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
                                        maxHeight: "220px",
                                        overflowY: "auto",
                                        zIndex: 99999,
                                    }}
                                >
                                    {studentsToShow.length > 0 ? (
                                        studentsToShow.map((student) => (
                                            <div
                                                key={student.student_id}
                                                onClick={() => handleSelectStudent(student)}
                                                style={{
                                                    padding: "10px",
                                                    cursor: "pointer",
                                                    borderBottom: "1px solid #eee",
                                                    color: "#000",
                                                }}
                                            >
                                                <div style={{ fontWeight: "600" }}>
                                                    {student.name}
                                                </div>

                                            </div>
                                        ))
                                    ) : (
                                        <div style={{ padding: "10px", color: "#777" }}>
                                            No students found
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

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
                                    type="text"
                                    name="rew_name"
                                    placeholder="Reviewer Name"
                                    required
                                    onChange={e => setRegisterValues({ ...registerValues, rew_name: e.target.value })}
                                />
                                <input
                                    type="email"
                                    name="rew_email"
                                    placeholder="Email"
                                    required
                                    onChange={e => setRegisterValues({ ...registerValues, rew_email: e.target.value })}
                                />
                                <input
                                    type="text"
                                    name="telNo"
                                    placeholder="TelNo."
                                    required
                                    onChange={e => setRegisterValues({ ...registerValues, telNo: e.target.value })}
                                />
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="Address"
                                    required
                                    onChange={e => setRegisterValues({ ...registerValues, address: e.target.value })}
                                />
                                <input
                                    type="text"
                                    name="field"
                                    placeholder="Qualification"
                                    required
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
            <Footer />
        </div>
    );
}
