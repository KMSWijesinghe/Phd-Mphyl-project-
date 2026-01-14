import './registerstudentcomp.css'
import React, { useState } from 'react';
import axios from 'axios';
import API from "../api";
import { useNavigate } from 'react-router-dom';


export default function RegisterStudentComp() {
  const [url, setUrl] = useState('http://localhost:3000/');
  const [registerValues, setRegisterValues] = useState({
    name: '',
    email: '',
    telNo: '',

    tittle: '',
    field: '',
    password: ''
  });



  const navigate = useNavigate();
  const [applicationFormFile, setApplicationFormFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Handle registration form submit
  const handleRegister = async (event) => {
    event.preventDefault();

    try {
      if (!applicationFormFile) {
        alert("Please upload the Application Form (PDF/Word).");
        return;
      }

      setUploading(true);

      const fd = new FormData();
      fd.append("name", registerValues.name);
      fd.append("email", registerValues.email);
      fd.append("telNo", registerValues.telNo);
      fd.append("tittle", registerValues.tittle);
      fd.append("address", registerValues.address);
      fd.append("field", registerValues.field);
      fd.append("password", registerValues.password);

      // IMPORTANT: field name must match backend upload.single("application_form")
      fd.append("application_form", applicationFormFile);

      const res = await API.post("/RegisterStudentComp", fd); // do not set Content-Type manually

      if (res.data.Status === "Registration Success and Email Sent") {
        alert("You have Registered Successfully");
        navigate("/LoginStudent");
      } else {
        alert(res.data.Error || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred during registration: " + (err.response?.data?.Message || err.message));
    } finally {
      setUploading(false);
    }
  };


  return (



    <div class="main1">
      <input type="checkbox" id="chk" aria-hidden="true" />

      <div class="signup1">
        <form onSubmit={handleRegister}>
          <label for="chk" aria-hidden="true">Sign up</label>



          <input type="varchar" name="name" placeholder="User name" required=""
            onChange={e => setRegisterValues({ ...registerValues, name: e.target.value })} />

          <input type="email" name="email" placeholder="Email" required=""
            onChange={e => setRegisterValues({ ...registerValues, email: e.target.value })} />

          <input type="varchar" name="tittle" placeholder="Proposal Tittle" required=""
            onChange={e => setRegisterValues({ ...registerValues, tittle: e.target.value })} />

          <input type="varchar" name="telNo" placeholder="Telephone No" required=""
            onChange={e => setRegisterValues({ ...registerValues, telNo: e.target.value })} />

          <input type="varchar" name="address" placeholder="Address" required=""
            onChange={e => setRegisterValues({ ...registerValues, address: e.target.value })} />

          <select

            name="field"
            id="field"
            required
            onChange={e => setRegisterValues({ ...registerValues, field: e.target.value })}
          >
            <option value="" disabled selected>Select the Programme</option>
            <option value="PhD">PhD</option>
            <option value="MPhil">MPhil</option>
          </select>

          <input type="password" name="password" placeholder="Password" required=""
            onChange={e => setRegisterValues({ ...registerValues, password: e.target.value })} />

          <label style={{ color: "#fff", marginBottom: "5px", marginTop: "10px", display: "block", fontSize: "18px" }}>
            Application Form Upload
          </label>

          <input
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(e) => setApplicationFormFile(e.target.files?.[0] || null)}
            required
          />

          <button disabled={uploading}>
            {uploading ? "Uploading..." : "Sign up"}
          </button>

        </form>
      </div>

    </div>

  )
}
