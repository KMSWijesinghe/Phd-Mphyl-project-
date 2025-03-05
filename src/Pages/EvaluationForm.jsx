import './EvaluationForm.css';
import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useLocation } from "react-router-dom";





const EvaluationForm = () => {

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  
  const [formData, setFormData] = useState({
    studentEmail: '',
    reviewerEmail: '',
    candidateName: '',
    degreeRequest: '',
    title: '',
    titleComments: '',
    justificationComments: '',
    literatureReviewComments: '',
    methodologyComments: '',
    contributionComments: '',
    formattingComments: '',
    totalScore: '',
    recommendWithoutRevision: '',
    recommend: '',
    reject: '',
    revisionComments: '',
    rejectionReasons: '',
    reviewerName: '',
    reviewerAddress: '',
    reviewDate: '',
    additionalComments: ''
  });

  // Extract student email & reviewer email from URL
  useEffect(() => {
    const studentParam = params.get('student');  // Extract "student"
    const reviewerParam = params.get('reviewer');  // Extract "reviewer"
  
    console.log("Extracted Student:", studentParam);
    console.log("Extracted Reviewer:", reviewerParam);
  
    setFormData(prevData => ({
      ...prevData,
      studentEmail: studentParam || '',  // Assign it to studentEmail field
      reviewerEmail: reviewerParam || ''
    }));
  }, [location.search]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const submitEvaluation = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://172.18.2.39:5000/submit-evaluation', formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log(response.data.message);
      alert('Evaluation submitted successfully!');
    } catch (error) {
      console.error('Error submitting evaluation:', error);
      alert("An error occurred during submission: " + error.message);
    }
  };

  return (
    <div className="evaluation-form-container">
      <h1 className="form-title">Evaluation Form</h1>

      <form className="evaluation-form" onSubmit={submitEvaluation}>
        {/* Section 1: Candidate Details */}
        <div className="form-section">
          <h2 className="section-title">1. Candidate Details</h2>
          
          <label className="form-label" htmlFor="studentEmail">Student Email: </label>
          <input
            type="email"
            id="studentEmail"
            name="studentEmail"
            value={formData.studentEmail}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Student Email"
          />

          <label className="form-label" htmlFor="candidateName">Name of the Candidate:</label>
          <input
            type="varchar"
            id="candidateName"
            name="candidateName"
            value={formData.candidateName}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Candidate Name"
          />

          <label className="form-label" htmlFor="degreeRequest">Degree Request:</label>
          <input
            type="varchar"
            id="degreeRequest"
            name="degreeRequest"
            value={formData.degreeRequest}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Degree Request"
          />

          <label className="form-label" htmlFor="title">Title:</label>
          <input
            type="varchar"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Title"
          />
        </div>

        {/* Section 2: Evaluation Criteria */}
        <div className="form-section">
          <h2 className="section-title">2. Evaluation Criteria</h2>

          <label className="form-label1" htmlFor="titleComments">
            Title:<span className="description">impact and relevance of the title in the field <strong>(05%)</strong></span>
          </label>
          <textarea
            id="titleComments"
            name="titleComments"
            value={formData.titleComments}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Detailed Comments"
          />

          <label className="form-label1" htmlFor="justificationComments">
            Justification:<span className="description">Clearly defined research problem, research gap, research questions, objectives etc. <strong>(10%)</strong></span>
          </label>
          <textarea
            id="justificationComments"
            name="justificationComments"
            value={formData.justificationComments}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Detailed Comments"
          />

          <label className="form-label1" htmlFor="literatureReviewComments">
            Literature Review:<span className="description">Sufficient and relevant Research gap and discussion <strong>(20%)</strong></span>
          </label>
          <textarea
            id="literatureReviewComments"
            name="literatureReviewComments"
            value={formData.literatureReviewComments}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Detailed Comments"
          />

          <label className="form-label1" htmlFor="methodologyComments">
            Methodology:<span className="description">Methods are clearly described and valid <strong>(40%)</strong></span>
          </label>
          <textarea
            id="methodologyComments"
            name="methodologyComments"
            value={formData.methodologyComments}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Detailed Comments"
          />

          <label className="form-label1" htmlFor="contributionComments">
            Contribution:<span className="description">Contribution to the existing knowledge <strong>(15%)</strong></span>
          </label>
          <textarea
            id="contributionComments"
            name="contributionComments"
            value={formData.contributionComments}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Detailed Comments"
          />

          <label className="form-label1" htmlFor="formattingComments">
            Formatting:<span className="description">Language and formatting <strong>(10%)</strong></span>
          </label>
          <textarea
            id="formattingComments"
            name="formattingComments"
            value={formData.formattingComments}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Detailed Comments"
          />

          <label className="form-label1" htmlFor="totalScore">Total Score:</label>
          <input
            type="varchar"
            id="totalScore"
            name="totalScore"
            value={formData.totalScore}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Total Score"
          />
        </div>

        {/* Section 3: Recommendation */}
        <div className="form-section">
          <h2 className="section-title">3. Recommendation</h2>

          <div className="form-group">
            <label1>Recommend without revision:</label1>
            <div>
              <label className="radio">
                <input
                  type="radio"
                  name="recommendWithoutRevision"
                  value="yes"
                  checked={formData.recommendWithoutRevision === 'yes'}
                  onChange={handleInputChange}
                />
                Yes
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="recommendWithoutRevision"
                  value="no"
                  checked={formData.recommendWithoutRevision === 'no'}
                  onChange={handleInputChange}
                />
                No
              </label>
            </div>
          </div>

          {formData.recommendWithoutRevision === 'no' && (
            <>
              <div className="form-group">
                <label1>Recommend with revisions:</label1>
                <div>
                  <label className="radio">
                    <input
                      type="radio"
                      name="recommend"
                      value="yes"
                      checked={formData.recommend === 'yes'}
                      onChange={handleInputChange}
                    />
                    Yes
                  </label>
                  <label className="radio">
                    <input
                      type="radio"
                      name="recommend"
                      value="no"
                      checked={formData.recommend === 'no'}
                      onChange={handleInputChange}
                    />
                    No
                  </label>
                </div>
              </div>

              {formData.recommend === 'yes' && (
                <div className="form-group">
                  <label>Revision Comments:</label>
                  <textarea
                    name="revisionComments"
                    value={formData.revisionComments}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Enter revision comments..."
                  />
                </div>
              )}

              {formData.recommend === 'no' && (
                <div className="form-group">
                  <label1>Reject:</label1>
                  <div>
                    <label className="radio">
                      <input
                        type="radio"
                        name="reject"
                        value="yes"
                        checked={formData.reject === 'yes'}
                        onChange={handleInputChange}
                      />
                      Yes
                    </label>
                    <label className="radio">
                      <input
                        type="radio"
                        name="reject"
                        value="no"
                        checked={formData.reject === 'no'}
                        onChange={handleInputChange}
                      />
                      No
                    </label>
                  </div>
                  {formData.reject === 'yes' && (
                    <div className="form-group">
                      <label>Rejection Reasons:</label>
                      <textarea
                        name="rejectionReasons"
                        value={formData.rejectionReasons}
                        onChange={handleInputChange}
                        rows="4"
                        placeholder="Enter rejection reasons..."
                      />
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Section 4: Reviewer Details */}
        <div className="form-section">
          <h2 className="section-title">4. Reviewer Details</h2>

          <label className="form-label" htmlFor="reviewerEmail">Reviewer Email:</label>
          <input
            type="email"
            id="reviewerEmail"
            name="reviewerEmail"
            value={formData.reviewerEmail}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Reviewer Email"
          />

          <label className="form-label" htmlFor="reviewerName">Name of the Reviewer:</label>
          <input
            type="varchar"
            id="reviewerName"
            name="reviewerName"
            value={formData.reviewerName}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Reviewer Name"
          />

          <label className="form-label" htmlFor="reviewerAddress">Address:</label>
          <input
            type="varchar "
            id="reviewerAddress"
            name="reviewerAddress"
            value={formData.reviewerAddress}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Address"
          />

          <label className="form-label" htmlFor="reviewDate">Review Date:</label>
          <input
            type="date"
            id="reviewDate"
            name="reviewDate"
            value={formData.reviewDate}
            onChange={handleInputChange}
            className="form-input"
          />

          <label className="form-label" htmlFor="additionalComments">Additional Comments:</label>
          <textarea
            id="additionalComments"
            name="additionalComments"
            value={formData.additionalComments}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Additional Comments"
          />
        </div>

        <button  type="submit" className="submit-button">Submit</button>
      </form>
    </div>
  );
};

export default EvaluationForm;