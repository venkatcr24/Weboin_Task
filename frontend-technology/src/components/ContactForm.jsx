import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/contact.css";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validateForm = () => {
    let newErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        formData.email
      )
    ) {
      newErrors.email = "Invalid email address";
    }

    // Message Validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      toast.success("Message sent successfully!");

      // Reset Form
      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setErrors({});
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-box">
          <h2 className="text-center mb-4">
            Contact Us
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <input
                type="text"
                className={`form-control ${
                  errors.name ? "is-invalid" : ""
                }`}
                placeholder="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

              {errors.name && (
                <div className="invalid-feedback">
                  {errors.name}
                </div>
              )}
            </div>

            {/* Email */}
            <div className="mb-3">
              <input
                type="email"
                className={`form-control ${
                  errors.email ? "is-invalid" : ""
                }`}
                placeholder="Your Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (
                <div className="invalid-feedback">
                  {errors.email}
                </div>
              )}
            </div>

            {/* Message */}
            <div className="mb-3">
              <textarea
                rows="5"
                className={`form-control ${
                  errors.message ? "is-invalid" : ""
                }`}
                placeholder="Your Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>

              {errors.message && (
                <div className="invalid-feedback">
                  {errors.message}
                </div>
              )}
            </div>

            <button className="btn btn-warning w-100">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Toastify Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
      />
    </section>
  );
}

export default ContactForm;