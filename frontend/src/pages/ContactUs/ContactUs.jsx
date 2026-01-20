import React, { useState } from 'react'
import './ContactUs.css'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (error) setError('')
  }

  const validateForm = () => {
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters')
      return false
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please provide a valid email')
      return false
    }
    if (!formData.subject.trim()) {
      setError('Subject is required')
      return false
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setError('Message must be at least 10 characters')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const response = await fetch('http://localhost:4000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitted(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          type: 'general'
        })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(data.message || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      console.error('Error:', err)
      setError('An error occurred. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='contact-us-page'>
      <div className='contact-header'>
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Get in touch with our team!</p>
      </div>

      <div className='contact-container'>
        {/* Contact Information */}
        <div className='contact-info'>
          <div className='info-box'>
            <div className='info-icon'>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2C8.27 2 2 8.27 2 16s6.27 14 14 14 14-6.27 14-14S23.73 2 16 2zm0 26c-6.63 0-12-5.37-12-12s5.37-12 12-12 12 5.37 12 12-5.37 12-12 12z" fill="#ff6a00"/>
              </svg>
            </div>
            <h3>Location</h3>
            <p>123 Food Street</p>
            <p>Restaurant City, RC 12345</p>
          </div>

          <div className='info-box'>
            <div className='info-icon'>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26.5 4H5.5C4.12 4 3 5.12 3 6.5v19C3 26.88 4.12 28 5.5 28h21c1.38 0 2.5-1.12 2.5-2.5v-19C29 5.12 27.88 4 26.5 4zm0 4L16 13L5.5 8h21z" fill="#ff6a00"/>
              </svg>
            </div>
            <h3>Email</h3>
            <p><a href="mailto:info@foodrestaurant.com">info@foodrestaurant.com</a></p>
            <p><a href="mailto:support@foodrestaurant.com">support@foodrestaurant.com</a></p>
          </div>

          <div className='info-box'>
            <div className='info-icon'>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M27.31 24.18c-1.41-0.75-2.53-1.62-3.17-2.48-0.64-0.86-0.96-1.89-0.96-3.05 0-1.5 0.45-2.9 1.34-4.15 0.89-1.25 2.08-2.17 3.47-2.73v-2.42c0-0.5-0.09-1-0.26-1.47-0.17-0.47-0.42-0.9-0.74-1.29l-2.35-2.35c-0.39-0.32-0.82-0.57-1.29-0.74-0.47-0.17-0.97-0.26-1.47-0.26h-13c-1 0-1.95 0.37-2.68 1.1-0.73 0.73-1.1 1.68-1.1 2.68v20c0 1 0.37 1.95 1.1 2.68 0.73 0.73 1.68 1.1 2.68 1.1h14c1 0 1.95-0.37 2.68-1.1 0.73-0.73 1.1-1.68 1.1-2.68v-2.42zm-4.74-4.96c-0.7 0.98-1.05 2.15-1.05 3.48 0 0.82 0.16 1.59 0.47 2.29 0.31 0.7 0.77 1.32 1.37 1.85" fill="#ff6a00"/>
              </svg>
            </div>
            <h3>Phone</h3>
            <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
            <p><a href="tel:+1234567891">+1 (234) 567-891</a></p>
          </div>

          <div className='info-box'>
            <div className='info-icon'>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2C8.27 2 2 8.27 2 16s6.27 14 14 14 14-6.27 14-14S23.73 2 16 2zm0 26c-6.63 0-12-5.37-12-12s5.37-12 12-12 12 5.37 12 12-5.37 12-12 12z" fill="#ff6a00"/>
                <path d="M15 8h2v9h-2zM15 18h2v2h-2z" fill="#ff6a00"/>
              </svg>
            </div>
            <h3>Hours</h3>
            <p>Mon - Fri: 9 AM - 10 PM</p>
            <p>Sat - Sun: 10 AM - 11 PM</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className='contact-form-container'>
          <h2>Send us a Message</h2>
          
          {submitted && (
            <div className='success-message'>
              <p>✓ Thank you! Your message has been sent successfully.</p>
            </div>
          )}

          {error && (
            <div className='error-message'>
              <p>✗ {error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className='contact-form'>
            <div className='form-group'>
              <label htmlFor='name'>Name *</label>
              <input
                type='text'
                id='name'
                name='name'
                value={formData.name}
                onChange={handleChange}
                placeholder='Your name'
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='email'>Email *</label>
              <input
                type='email'
                id='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='Your email'
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='phone'>Phone</label>
              <input
                type='tel'
                id='phone'
                name='phone'
                value={formData.phone}
                onChange={handleChange}
                placeholder='Your phone number'
              />
            </div>

            <div className='form-group'>
              <label htmlFor='subject'>Subject *</label>
              <input
                type='text'
                id='subject'
                name='subject'
                value={formData.subject}
                onChange={handleChange}
                placeholder='Subject of your message'
                required
              />
            </div>

            <div className='form-group'>
              <label htmlFor='type'>Message Type</label>
              <select
                id='type'
                name='type'
                value={formData.type}
                onChange={handleChange}
                className='form-select'
              >
                <option value='general'>General Inquiry</option>
                <option value='feedback'>Feedback</option>
                <option value='complaint'>Complaint</option>
                <option value='business'>Business Proposal</option>
                <option value='other'>Other</option>
              </select>
            </div>

            <div className='form-group'>
              <label htmlFor='message'>Message *</label>
              <textarea
                id='message'
                name='message'
                value={formData.message}
                onChange={handleChange}
                placeholder='Your message (minimum 10 characters)'
                rows='6'
                required
              ></textarea>
              <small className='char-count'>{formData.message.length}/1000</small>
            </div>

            <button 
              type='submit' 
              className='submit-btn'
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
