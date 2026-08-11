import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";
import "./Connect.css";

const contactInfo = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "brijisha2004@gmail.com",
    href: "mailto:brijisha2004@gmail.com",
    color: "#00e5ff",
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    value: "8148583613",
    href: "tel:8148583613",
    color: "#10b981",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Location",
    value: "Tamil Nadu, India",
    href: null,
    color: "#f59e0b",
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "linkedin.com/in/brijisha-b-s",
    href: "https://www.linkedin.com/in/brijisha-b-s-54b51624a/",
    color: "#0ea5e9",
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "github.com/brijishabs",
    href: "https://github.com/brijishabs",
    color: "#8b5cf6",
  },
];

export default function Connect() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    formData.append(
      "access_key",
      "cf044e89-5db7-4416-9d34-5592f4010d1d"
    );

    const object = Object.fromEntries(formData.entries());
    const json = JSON.stringify(object);

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: json,
        }
      );

      const result = await response.json();

      if (result.success) {
        setSent(true);

        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

        event.target.reset();

        setTimeout(() => {
          setSent(false);
        }, 3000);
      } else {
        console.error("Web3Forms Error:", result);
      }
    } catch (error) {
      console.error("Submission Error:", error);
    }
  };

  return (
    <section id="connect" className="connect-section" data-animate="fade-up">
      <div className="container">
        <h2 className="section-title">CONNECT WITH ME</h2>

        <p className="connect-intro">
          I'm always open to discussing new projects, opportunities, or
          collaborations.
          <br />
          Let's build something amazing together!
        </p>

        <div className="connect-grid">
          {/* Contact Information */}
          <div className="contact-info">
            {contactInfo.map((item, i) => (
              <div className="contact-item card" key={i}>
                <div
                  className="contact-icon"
                  style={{
                    color: item.color,
                    background: item.color + "15",
                    borderColor: item.color + "40",
                  }}
                >
                  {item.icon}
                </div>

                <div className="contact-details">
                  <span className="contact-label">{item.label}</span>

                  {item.href ? (
                    <a
                      href={item.href}
                      className="contact-value"
                      target={
                        item.href.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel="noreferrer"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="contact-value no-link">
                      {item.value}
                    </span>
                  )}
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="connect-socials">
              <a
                href="https://github.com/brijishabs"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/brijisha-b-s-54b51624a/"
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:brijisha2004@gmail.com"
                className="social-link"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="message-form card">
            <h3 className="form-title">SEND ME A MESSAGE</h3>

            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={form.message}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  rows="5"
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-send ${sent ? "sent" : ""}`}
              >
                <FaPaperPlane />
                {sent ? "MESSAGE SENT!" : "SEND MESSAGE"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}