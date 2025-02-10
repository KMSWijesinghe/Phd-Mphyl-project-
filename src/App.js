//import logo from './logo.svg';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from './Pages/Home';
import RegisterStudent from './Pages/RegisterStudent';
import SuperRegister from './Pages/SuperRegister';
import Login from './Pages/Login';
import DragAndDrop from "./components/DragAndDrop";
import RegistrationProcess from "./Pages/RegistrationProcess";
import File_Upload from "./components/File_Upload";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Review_Upload from "./Pages/Review_Upload";
import SupervisorHome from "./Pages/SupervisorHome";
import LoginStudent from './Pages/LogingStudent';
import Admin from './Pages/Admin';
import AdminHome from "./Pages/AdminHome";
import Review_Document_Upload from "./Pages/Review_Document_Upload";
import Corrected_Proposal_upload from "./Pages/Corrected_Proposal_upload";
import Approved_Prop_upload from "./Pages/Appoved_prop_Upload";
import EvaluationForm from "./Pages/EvaluationForm";
import EvaluationReport from "./Pages/EvaluationReport";
import EvaluationReportStudent from "./Pages/EvaluationReportStudent";

import ProtectedRoute from "./components/ProtectedRoute";
import ReviewersTable from "./Pages/Reviewers";
import TopicBox from "./components/TopicBox";




function App() {
  return (
    <div className ="App">


      
    
      <BrowserRouter>

      <Routes>
      
 {/* Parent Route */}
 <Route path="/AdminHome" element={<ProtectedRoute><AdminHome /></ProtectedRoute>}>
                    {/* Child Route */}
                    <Route path="Admin" element={<Admin />} />
                    <Route path="Review_Document_Upload" element={<Review_Document_Upload />} />
                    <Route path="Reviewers" element={<ReviewersTable />} />
                    <></>
                </Route>
                </Routes>


      <Routes>
        
          <Route index element={<TopicBox/>} />
          <Route path="/RegisterStudent" element={<RegisterStudent/>} />
          <Route path="/SuperRegister" element={<SuperRegister/>} />
          <Route path="/Login" element={<Login/>} />
          <Route path="/RegistrationProcess" element={<RegistrationProcess/>} />
         <Route path="/file_Upload" element={<File_Upload/>} />
         <Route path="/Review_Upload" element={<Review_Upload/>} />
         <Route path="/LoginStudent" element={<LoginStudent/>} />
         <Route path="/SupervisorHome" element={<SupervisorHome/>} />
         <Route path="/Review_Document_Upload" element={<Review_Document_Upload/>} />
          <Route path="/Corrected_Proposal_Upload" element={<Corrected_Proposal_upload/>} />
          <Route path="/Approved_Prop_Upload" element={<Approved_Prop_upload/>} />
          <Route path="/EvaluationForm" element={<EvaluationForm/>} />
          <Route path="/EvaluationReport" element={<EvaluationReport/>} />
          <Route path="/evaluation-report/:reportId" element={<EvaluationReport />} />
          <Route path="/evaluation-report-student/:reportId" element={<EvaluationReportStudent />} />
          
         
         

        


         <Route 
          path="/upload/proposal" 
          element={<File_Upload documentType="proposal" />} 
        />
        <Route 
          path="/upload/review-report" 
          element={<File_Upload documentType="review_report" />} 
        />
        <Route 
          path="/upload/corrected-proposal" 
          element={<File_Upload documentType="corrected_proposal" />} 
        />
        <Route 
          path="/upload/final-approved-proposal" 
          element={<File_Upload documentType="final_approved_proposal" />} 
        />
        
        {/* Other routes */}
        <Route path="/RegistrationProcess" element={<RegistrationProcess />} />

        
          
        
      </Routes>
    </BrowserRouter>
   </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

export default App;