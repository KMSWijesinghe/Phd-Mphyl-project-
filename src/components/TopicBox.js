
import './topicbox.css'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import React, { useState } from "react";
import Header from '../components/Header'
import Footer from '../components/Footer'



/*const RegisterStudent = () => {
  const navigate = useNavigate();}

  const SuperRegister = () => {
    navigate('/another');}*/



export default function TopicBox() {

  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const handleNavigation = (path) => {
    navigate(path); // Navigate to the given path
    setIsDropdownVisible(false); // Close the dropdown
  };

  const topic = "PHD/MPhil Students Portal"
  return (<div>
    <div className='home'>
      <Header />
      <div className="container">

        <div className="top-buttons">
          <Link
            to="https://fgs.kln.ac.lk/index.php/more/download-forms-for-mphil-phd-students/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="register-button1">
              DOWNLOAD FORMS
            </button>
          </Link>

          <Link
            to="https://fgs.kln.ac.lk/index.php/more/guidelines/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="register-button1">
              GUIDELINES
            </button>
          </Link>
        </div>



        {/* Register Section */}
        <div className="register-section">
          <h3 className='h3'>REGISTER</h3>
          <Link to="/RegisterStudent">
            <button className="register-button">STUDENT REGISTRATION</button>
          </Link>
          {/*  <Link to="/SuperRegister">
      <button className="register-button">FOR SUPERVISORS</button>
      </Link>
    */}
          <div className="dropdown-container">
            <button className="register-button" onClick={toggleDropdown}>
              LOGIN OPTIONS
            </button>
            {isDropdownVisible && (
              <div className="dropdown-menu">
                <button
                  className="register-button"
                  onClick={() => handleNavigation("/Login")}
                >
                  Administrator
                </button>
                <button
                  className="register-button"
                  onClick={() => handleNavigation("/LoginStudent")}
                >
                  Student
                </button>
              </div>
            )}
          </div>
        </div>

        {/* About Us Section */}
        <div className="about-section">
          <h3 className='h3'>About Us</h3>
          <p className='p'>
            "The Faculty aspires to be an internationally recognised institution of higher
            education in a culture of excellence and integrity that helps to generate and
            impart knowledge in the medical sciences"
          </p>
        </div>
      </div>

    </div>
    <Footer />
  </div>
  )
}
