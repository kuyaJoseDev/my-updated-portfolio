import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const result = await emailjs.sendForm(
        "service_5n23ane",
        "template_bpp6psb",
        form.current,
        "Bet8y8JJbU8ZuuxvR"
      );

      console.log("EmailJS Result:", result);
      setStatus("success");
      form.current.reset();
      setTimeout(() => setStatus(""), 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      setTimeout(() => setStatus(""), 5000);
    }
  };

  return (
    <>
      {/* CONTACT SECTION */}
      <section className="page contact" id="contact">
        <div className="contact-container">
          <div className="contact-text">
            <h1>Contact Me</h1>
            <p>
              Got a project idea or just want to say hello? Reach out — I’ll get back to you quickly.
            </p>
          </div>

          <form className="contact-form" ref={form} onSubmit={sendEmail}>
            <input type="text" name="user_name" placeholder="Your Name" required />
            <input type="email" name="user_email" placeholder="Your Email" required />
            <textarea name="message" placeholder="Your Message" required></textarea>
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* STATUS */}
          <div className={`status-msg-container ${status ? "show" : ""}`}>
            {status === "success" && <p className="status-msg success">✅ Message sent successfully!</p>}
            {status === "error" && <p className="status-msg error">❌ Failed to send message. Try again.</p>}
            {status === "sending" && <p className="status-msg sending">✉️ Sending your message...</p>}
          </div>
        </div>
      </section>

      {/* ✅ MODERN FOOTER */}
      <footer className="footer">
        <div className="footer-content">

          {/* Brand */}
          <div className="footer-brand">
            <h3>JOSE.DEV</h3>
            <p>Frontend Developer & UI Designer</p>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#skill">Skills</a>
            <a href="#about">Projects</a> {/* 🔥 FIXED */}
          </div>

          {/* Socials */}
          <div className="footer-socials">
            <h4>Connect</h4>
            <a href="https://www.facebook.com/josefernan.miranda" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://github.com/kuyaJoseDev" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/jose-fernan-miguela-51604b386/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Jose. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}