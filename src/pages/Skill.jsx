import { useState, useEffect } from "react";
import "./Skill.css";

export default function Skill() {
  const [activeSkill, setActiveSkill] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);

  const skills = [
    {
      name: "ReactJS",
      level: 90,
      description: "Frontend library for building UI components.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "JavaScript",
      level: 85,
      description: "Core programming language for web development.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "Tailwind CSS",
      level: 80,
      description: "Utility-first CSS framework for fast UI design.",
      image:
        "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
    },
    {
      name: "HTML",
      level: 95,
      description: "Structure of web pages.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS",
      level: 90,
      description: "Styling and layout design.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },

    // ✅ NEW DESIGN SKILLS
    {
      name: "Figma",
      level: 100,
      description:
        "UI/UX design tool for creating modern web and mobile interfaces.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    },
    {
      name: "Adobe Photoshop",
      level: 80,
      description:
        "Graphic design and image editing tool for web layouts and visuals.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
    },
{
  name: "Adobe Illustrator",
  level: 80,
  description:
    "Vector graphics and illustration software for creating logos, icons, and scalable designs.",
  image:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
},
    {
      name: "PHP",
      level: 75,
      description:
        "Server-side scripting language for dynamic web applications.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    },
    {
      name: "MySQL",
      level: 80,
      description: "Relational database management system.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    },
    {
      name: "PostgreSQL",
      level: 90,
      description: "Advanced open-source relational database.",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
  ];

  // Animate progress bar
  useEffect(() => {
    if (activeSkill) {
      setProgressWidth(0);
      const timer = setTimeout(() => {
        setProgressWidth(activeSkill.level);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setProgressWidth(0);
    }
  }, [activeSkill]);

  const closePopup = () => {
    setIsClosing(true);
    setTimeout(() => {
      setActiveSkill(null);
      setIsClosing(false);
    }, 300);
  };

  return (
    <section className="page skills">
      <div className="skills-container">
        <h2>Skills</h2>

        {/* SKILL GRID */}
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="logo-box"
              onClick={() => setActiveSkill(skill)}
            >
              <img src={skill.image} alt={skill.name} />
            </div>
          ))}
        </div>

        {/* POPUP */}
        {activeSkill && (
          <div
            className={`popup-overlay ${isClosing ? "fade-out" : ""}`}
            onClick={closePopup}
          >
            <div
              className={`popup-card ${isClosing ? "fade-out" : ""}`}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={activeSkill.image} alt={activeSkill.name} />
              <h3>{activeSkill.name}</h3>
              <p>{activeSkill.description}</p>
              <p className="percentage">{activeSkill.level}%</p>

              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{ width: `${progressWidth}%` }}
                ></div>
              </div>

              <button onClick={closePopup}>Close</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}