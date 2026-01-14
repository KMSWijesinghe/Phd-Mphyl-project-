import React, { useEffect, useState } from 'react';
import './EvaluationReport.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import API from "../api";
import { useLocation } from 'react-router-dom';
import { useParams } from 'react-router-dom'; // Use useParams to get reportId from the URL
import axios from 'axios';

export default function EvaluationReport() {
  {/*  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const studentEmail = params.get('student');
  const reviewerEmail = params.get('reviewer'); */}
  const { reportId } = useParams(); // Get reportId from the URL
  const [evaluationData, setEvaluationData] = useState(null);



  {/* useEffect(() => {
    const fetchEvaluationData = async () => {
      try {
        console.log("Fetching data for:", studentEmail, reviewerEmail);
        const response = await axios.get('http://localhost:5000/get-evaluation', {
          params: { studentEmail, reviewerEmail },
        });
        console.log("Received data:", response.data);
        setEvaluationData(response.data);
      } catch (error) {
        console.error('Error fetching evaluation data:', error);
      }
    };

    fetchEvaluationData();
  }, [studentEmail, reviewerEmail]); */}

  useEffect(() => {
    const fetchEvaluationData = async () => {
      try {
        console.log("Fetching data for reportId:", reportId);
        const response = await API.get(`/get-evaluation/${reportId}`);
        console.log("Received data:", response.data);
        setEvaluationData(response.data);
      } catch (error) {
        console.error('Error fetching evaluation data:', error);
      }
    };

    fetchEvaluationData();
  }, [reportId]); // Fetch data whenever reportId changes

  const criteria = [
    { title: "Title", description: "Importance and relevance to the field of degree", marks: "5%", comments: evaluationData?.title_comments },
    { title: "Justification", description: "Clearly defined research problem, research gap, research questions, objectives etc.", marks: "10%", comments: evaluationData?.justification_comments },
    { title: "Literature Review", description: "Sufficient and relevant. Research gap and discussion are supported by sufficient literature", marks: "20%", comments: evaluationData?.literature_review_comments },
    { title: "Methodology", description: "Objectives are clearly mentioned. Methods are clearly described and valid for the given objectives. Details of analytical methods are included", marks: "40%", comments: evaluationData?.methodology_comments },
    { title: "Contribution to Knowledge", description: "Innovative/creative/novel nature. Contribution to the existing knowledge in the field of study", marks: "15%", comments: evaluationData?.contribution_comments },
    { title: "Formatting", description: "Language is clear and accurate. Diagrams/tables and references are well-formatted", marks: "10%", comments: evaluationData?.formatting_comments },
  ];

  if (!evaluationData) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Header />

      <div className='evaluation_container'>
        <div className='evaluation_report'>
          <h1 className='h1er'>Evaluation of Proposals for MPhil, PhD Degree</h1>
          <h1 className='h1er'>BOS Medical Sciences</h1>
          <h1 className='h1erl'>Faculty of Medicine, University of Kelaniya</h1>

          <h4 className='h3er'>Name of the Candidate: <span className='retrieved'>{evaluationData.candidate_name}</span></h4>
          <h4 className='h3er'>Degree Requested: <span className='retrieved'>{evaluationData.degree_request}</span></h4>
          <h4 className='h3er'>Title: <span className='retrieved'>{evaluationData.title}</span></h4>

          <div className="table-container">
            <table className="styled-table">
              <thead>
                <tr className="bg-gray-300">
                  <th>Criteria</th>
                  <th>Maximum Allocated Marks</th>
                  <th>Detailed Comments</th>
                </tr>
              </thead>
              <tbody>
                {criteria.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <strong>{index + 1}. {item.title}:</strong> {item.description}
                    </td>
                    <td className="center-text">{item.marks}</td>
                    <td>{item.comments}</td>
                  </tr>
                ))}
                <tr className="total-row">
                  <td>Total</td>
                  <td className="center-text">100%</td>
                  <td>{evaluationData.total_score}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="h3topic"><u>Reviewed Proposal</u></h3>

          {evaluationData.reviewed_proposal ? (
            <h4 className="h3er">
              Reviewed Proposal File:&nbsp;
              <a
                href={evaluationData.reviewed_proposal}
                target="_blank"
                rel="noopener noreferrer"
                className="retrieved"
              >
                View / Download
              </a>
            </h4>
          ) : (
            <h4 className="h3er">Reviewed Proposal File: Not available</h4>
          )}


          <h3 className='h3topic'><u>Recommendation</u></h3>

          <h4 className='h3er'>Recommendation: {evaluationData.recommend_without_revision === 'yes' ? 'Recommend without revision' : evaluationData.recommend === 'yes' ? 'Recommend with revisions' : 'Reject'}</h4>
          {evaluationData.revision_comments && (
            <h4 className='h3er'>Revision Comments: {evaluationData.revision_comments}</h4>
          )}
          {evaluationData.rejectionReasons && (
            <h4 className='h3er'>Rejection Reasons: {evaluationData.rejection_reasons}</h4>
          )}

          <h3 className='h3topic'><u>Reviewer Details</u></h3>

          <h4 className='h3er'>Name of the Reviewer: <span className='retrieved'>{evaluationData.reviewer_name}</span></h4>
          <h4 className='h3er'>Address: <span className='retrieved'>{evaluationData.reviewer_address}</span></h4>
          <h4 className='h3er'>Email Address: <span className='retrieved'>{evaluationData.reviewer_email}</span></h4>
          <h4 className='h3er'>Date: <span className='retrieved'>{evaluationData.review_date}</span></h4>


        </div>
      </div>

      <Footer />
    </div>
  );
}