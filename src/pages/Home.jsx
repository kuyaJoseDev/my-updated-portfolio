import "./Home.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Home() {
  return (
    <section className="page home">
      
      {/* Hero Image */}
      <motion.img
        src="/images/M1.jpg"
        alt="Jose Fernan Miguela"
        className="hero-image"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Hero Text */}
      <motion.div
        className="hero-text"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <h1>
          Hi, I’m <span className="highlight">Jose Fernan Miguela</span>
        </h1>

        {/* ✅ TYPING ANIMATION */}
        <h2 className="typing-text">
          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "",
              500,
              "Web Designer",
              2000,
              "",
              500,
            ]}
            speed={50}
            repeat={Infinity}
            cursor={true}
          />
        </h2>

        <p>
          I design and build modern, responsive, and user-friendly web
          applications. I also create clean and engaging UI/UX designs
          that enhance user experience and bring ideas to life.
        </p>

        {/* Social Links */}
        <div className="social-links">
          <a
            href="https://github.com/kuyaJoseDev"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/jose-devs-51604b386/"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>

          <a
            href="https://www.facebook.com/josefernan.miranda"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-facebook"></i>
          </a>

          <a
            href="https://x.com/JoseFernan0905"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-twitter"></i>
          </a>
        </div>
      </motion.div>
    </section>
  );
}