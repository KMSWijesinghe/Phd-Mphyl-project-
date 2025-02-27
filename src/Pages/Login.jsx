
import './superregister.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [loginValues, setLoginValues] = useState({
        email: '',
        password: ''
    });

    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    axios.defaults.withCredentials = true;

    // Handle login form submit
    const handleLogin = async (event) => {
        event.preventDefault();
        console.log("Login form submitted");

        if (!loginValues.email || !loginValues.password) {
            setErrorMessage("Please enter both email and password");
            return;
        }

        try {
            const res = await axios.post('http://172.18.2.39:5000/Login', loginValues, {
                withCredentials: true
            });

            if (res.data.Status === "Success") {
                alert("Login Successful");

                // Save authentication in localStorage
                localStorage.setItem("authToken", "true");
                localStorage.setItem("isAdmin", res.data.isAdmin);

                if (res.data.isAdmin) {
                    navigate('/AdminHome');
                } else {
                    navigate('/SupervisorHome');
                }
            } else {
                setErrorMessage(res.data.Status); // Display error message
            }
        } catch (err) {
            console.error(err);
            setErrorMessage("An error occurred during login");
        }
    };

    // Redirect logged-in users away from the login page
    if (localStorage.getItem("authToken") === "true") {
        navigate('/AdminHome'); // Redirect to AdminHome or SupervisorHome
    }
  return ( 
    <div>
    <div className='register1'>
    <Header/>
    <div class="main2">  	
		<input type="checkbox" id="chk" aria-hidden="true"/>

			<div class="signup">
				<form onSubmit={handleLogin}>
					<label htmlFor="chk" aria-hidden="true">Login</label>
					
					<input type="email" name="email" placeholder="Email" required=""
                     onChange={e => setLoginValues({ ...loginValues,email: e.target.value })}/>
          
         			<input type="password" name="password" placeholder="Password" required=""
                     onChange={e => setLoginValues({ ...loginValues,password: e.target.value })}/>
					<button type='submit'>Login</button>
				</form>
			</div>

			
	</div>
    </div>
    <Footer/>
   </div>
    
  )
}



