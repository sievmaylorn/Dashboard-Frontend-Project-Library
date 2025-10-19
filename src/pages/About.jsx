import React, { useState } from 'react';
import { Mail, User, Send, MessageSquare } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

import Topbar from "../components/Topbar";
import "./Sitting.css";

const App = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage('');

    setTimeout(() => {
      console.log('Form Submitted:', formData);
      setSubmissionMessage('Thank you for your message! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  const InputField = ({ label, name, type = 'text', Icon }) => (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">{label}</label>
      <div className="input-group">
        {Icon && (
          <span className="input-group-text bg-light">
            <Icon />
          </span>
        )}
        <input
          type={type}
          className="form-control"
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={`Enter your ${label.toLowerCase()}`}
          required
        />
      </div>
    </div>
  );

  const TextAreaField = ({ label, name, Icon }) => (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">{label}</label>
      <div className="input-group">
        {Icon && (
          <span className="input-group-text bg-light align-items-start pt-2">
            <Icon />
          </span>
        )}
        <textarea
          className="form-control"
          id={name}
          name={name}
          rows="5"
          value={formData[name]}
          onChange={handleChange}
          placeholder="Your message..."
          required
        />
      </div>
    </div>
  );

  return (
    <div className="container ">
       <div className="mb-4 "> <Topbar /></div>
      <div className="row shadow-lg rounded-4 overflow-hidden">
        {/* Left Panel */}
        <div className="col-lg-6 bg-primary text-white d-flex flex-column justify-content-center align-items-center p-5">
       
          <h2 className="fw-bold mb-4 typing ">Let's Connect</h2>
          
          <p className="mb-4">We're here to help and answer any question you might have. We look forward to hearing from you!</p>
          <div className="d-flex justify-content-center gap-3">
            <Mail className=" p-2 bg-white text-primary rounded-circle " size={48} />
            <User className="p-2 bg-white text-primary rounded-circle" size={48} />
            <MessageSquare className="p-2 bg-white text-primary rounded-circle" size={48} />
          </div>
          <p className="mt-3 fw-semibold">Digital Communication Hub</p>
        </div>

        {/* Right Panel */}
        <div className="col-lg-6 p-5 bg-white">
          <h1 className="mb-4 fw-bold text-uppercase text-center">Contact Us</h1>
          <form onSubmit={handleSubmit} >
            <InputField label="Name" name="name" Icon={User} />
            <InputField label="Email" name="email" type="email" Icon={Mail} />
            <TextAreaField label="Message" name="message" Icon={MessageSquare} />

            {submissionMessage && (
              <div className="alert alert-success">{submissionMessage}</div>
            )}

            <button
              type="submit"
              className={`btn btn-primary w-100 d-flex align-items-center justify-content-center ${isSubmitting ? 'disabled' : ''}`}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="me-2" />
                  SUBMIT
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
