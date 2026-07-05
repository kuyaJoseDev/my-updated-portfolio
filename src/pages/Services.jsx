import { useState, useEffect, useRef } from "react";
import "./Services.css";

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const cardsRef = useRef([]);

  const servicesData = [
    {
      title: "Web Development",
      image: "/images/webdev.jpg",
      desc: "Building fast, scalable, and responsive web applications.",
      details:
        "I create full-stack web applications using modern technologies like React, PHP, and JavaScript.",
      link: "https://capstone-tawny-ten.vercel.app/",
    },
    {
      title: "Mobile Responsive",
      image: "/images/mobile.jpg",
      desc: "Creating websites optimized for mobile devices.",
      details:
        "I design mobile-first layouts ensuring your website works smoothly on all devices.",
      link: "https://mywebsite-five-iota.vercel.app/",
    },
    {
      title: "UI/UX Design",
      image: "/images/UIDesign.jpg",
      desc: "Designing modern and user-friendly interfaces.",
      details:
        "I build clean, intuitive interfaces using Figma and modern design principles.",
      link: "https://mywebsite-five-iota.vercel.app/",
    },
    {
      title: "Performance Optimization",
      image: "/images/Performance Optimization.jpg",
      desc: "Optimizing speed and SEO performance.",
      details:
        "I improve website loading speed, SEO, and performance metrics.",
      link: "https://capstone-tawny-ten.vercel.app/",
    },
  ];

  // IntersectionObserver for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="page services">
      <h1>My Services</h1>

      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="service-card"
            ref={(el) => (cardsRef.current[index] = el)}
            onClick={() => setSelectedService(service)}
          >
            <img src={service.image} alt={service.title} />
            <h2>{service.title}</h2>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>

      {/* MODAL POPUP */}
      {selectedService && (
        <div
          className="service-modal-overlay"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="service-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedService(null)}
            >
              ✕
            </button>

            <img src={selectedService.image} alt={selectedService.title} />

            <h2>{selectedService.title}</h2>
            <p>{selectedService.details}</p>

            <a
              href={selectedService.link}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-btn"
            >
              Visit Project →
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
