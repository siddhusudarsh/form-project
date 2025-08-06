import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    queryType: '',
    message: '',
    consent: false
  })

  const [errors, setErrors] = useState({})
  const [showToast, setShowToast] = useState(false)

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'This field is required'
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'This field is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'This field is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.queryType) {
      newErrors.queryType = 'Please select a query type'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'This field is required'
    }

    if (!formData.consent) {
      newErrors.consent = 'To submit this form, please consent to being contacted'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length === 0) {
      setShowToast(true)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        queryType: '',
        message: '',
        consent: false
      })
      
      setTimeout(() => {
        setShowToast(false)
      }, 5000)
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <main className="container">
      <div className="form-container">
        <h1>Contact Us</h1>
        
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">
                First Name <span className="required">*</span>
              </label>
              <input 
                type="text" 
                id="firstName" 
                name="firstName" 
                value={formData.firstName}
                onChange={handleInputChange}
                className={errors.firstName ? 'error' : ''}
                required 
              />
              <span className="error-message">{errors.firstName}</span>
            </div>
            
            <div className="form-group">
              <label htmlFor="lastName">
                Last Name <span className="required">*</span>
              </label>
              <input 
                type="text" 
                id="lastName" 
                name="lastName" 
                value={formData.lastName}
                onChange={handleInputChange}
                className={errors.lastName ? 'error' : ''}
                required 
              />
              <span className="error-message">{errors.lastName}</span>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="email">
              Email Address <span className="required">*</span>
            </label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? 'error' : ''}
              required 
            />
            <span className="error-message">{errors.email}</span>
          </div>
          
          <div className="form-group">
            <label className="form-label">
              Query Type <span className="required">*</span>
            </label>
            <div className="radio-group">
              <div className="radio-option">
                <input 
                  type="radio" 
                  id="generalEnquiry" 
                  name="queryType" 
                  value="general" 
                  checked={formData.queryType === 'general'}
                  onChange={handleInputChange}
                  required 
                />
                <label htmlFor="generalEnquiry" className="radio-label">
                  <span className="radio-custom"></span>
                  General Enquiry
                </label>
              </div>
              <div className="radio-option">
                <input 
                  type="radio" 
                  id="supportRequest" 
                  name="queryType" 
                  value="support" 
                  checked={formData.queryType === 'support'}
                  onChange={handleInputChange}
                  required 
                />
                <label htmlFor="supportRequest" className="radio-label">
                  <span className="radio-custom"></span>
                  Support Request
                </label>
              </div>
            </div>
            <span className="error-message">{errors.queryType}</span>
          </div>
          
          <div className="form-group">
            <label htmlFor="message">
              Message <span className="required">*</span>
            </label>
            <textarea 
              id="message" 
              name="message" 
              rows="4" 
              value={formData.message}
              onChange={handleInputChange}
              className={errors.message ? 'error' : ''}
              required
            ></textarea>
            <span className="error-message">{errors.message}</span>
          </div>
          
          <div className="form-group">
            <div className="checkbox-group">
              <input 
                type="checkbox" 
                id="consent" 
                name="consent" 
                checked={formData.consent}
                onChange={handleInputChange}
                required 
              />
              <label htmlFor="consent" className="checkbox-label">
                <span className="checkbox-custom"></span>
                I consent to being contacted by the team <span className="required">*</span>
              </label>
            </div>
            <span className="error-message">{errors.consent}</span>
          </div>
          
          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </div>

      {showToast && (
        <div className="toast show" role="alert" aria-live="polite">
          <div className="toast-content">
            <img src="/src/assets/icon-success-check.svg" alt="Success" className="toast-icon" />
            <div className="toast-text">
              <h3>Message Sent!</h3>
              <p>Thanks for completing the form. We'll be in touch soon!</p>
            </div>
          </div>
        </div>
      )}

      <div className="attribution">
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
        Coded by <a href="#">Sudarshan Badana</a>.
      </div>
    </main>
  )
}

export default App