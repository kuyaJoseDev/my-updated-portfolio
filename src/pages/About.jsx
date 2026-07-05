import { useState, useEffect, useRef } from "react";
import "./About.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

export default function About() {
  const projects = [
    {
      name: "CampusHub",
      description:
        "Integrated Student Records, Activities, and Social Interaction System (ISRASIS)",
      images: ["C6.jpg", "C2.jpg", "C3.jpg", "C4.jpg", "C5.jpg"],
      link: "https://capstone-tawny-ten.vercel.app/",
    },
    {
      name: "FoodieHub",
      description:
        "Delivered hot to your doorstep, crafted with love, and bursting with flavor.",
      images: ["F5.jpg", "F2.jpg", "F3.jpg", "F4.jpg"],
      link: "https://mywebsite-five-iota.vercel.app/",
    },
    {
      name: "GameStudio",
      description:
        "Hey gamers 🎮 We’re GameStudio — a crew of dreamers, coders, and storytellers making awesome games for awesome people.",
      images: ["G1.jpg", "G2.jpg", "G3.jpg", "G4.jpg", "G5.jpg"],
      link: "https://gamestudio-psi.vercel.app/",
    },
  ];

  // ✅ NEW WEB DESIGNS
  const webDesigns = [
    {
      title: "E-Commerce UI Design",
      images: ["E7.jpg", "EE1.jpg", "E2.jpg", "E3.jpg", "E4.jpg","E5.jpg","E6.jpg"],
      description: "Modern and clean e-commerce interface design.",
      link: "https://www.figma.com/design/bSDS4mV4Iy71Npswnocdqd/My-Website-Designs?node-id=1-2&t=CIPKk2XNIdrPywYL-1",
    },
    {
      title: "Website Map Design",
      images: ["M3.jpg", "M4.jpg", "M2.jpg", "M5.jpg","MM1.jpg"],
      description: "Modern Map Website with smooth UX and animations.",
       link: "https://www.figma.com/design/bSDS4mV4Iy71Npswnocdqd/My-Website-Designs?node-id=144-1069&t=RasGApB9r6psS8Dw-1",
    },
    {
      title: "Shoe Store Website With Smart Animate",
      images: ["S5.jpg", "S6.jpg", "S1.jpg", "S2.jpg", "S3.jpg", "S4.jpg" ],
      description: "Customize your Shoes of your choice .",
      link: "https://www.figma.com/design/189khOBsj0tgTeCA0MY99N/My-Shoes-Store-Customize-Website?node-id=0-1&t=Ghsop8SbHMFTte3G-1",
    },
     {
    title: "Furniture E-Commerce Website",
    images: ["FW1.jpg", "FW2.jpg", "FW3.jpg", "FW4.jpg" , "FW5.jpg" , "FW6.jpg" , "FW7.jpg"],
    description: "Modern Furniture website with elegant design.",
    link: "https://www.figma.com/design/189khOBsj0tgTeCA0MY99N/My-Website-Design?node-id=335-318&t=if87y5AGHVXeIWaT-1",
  },

 
  {
    title: "Landing Page E-Commerce Website",
    images: ["L6.jpg", "L2.jpg", "L3.jpg", "L4.jpg", "L5.jpg"],
    description: "Landing page for an e-commerce website.",
    link: "https://www.figma.com/design/189khOBsj0tgTeCA0MY99N/My-Website-Design?node-id=293-16182&t=9S9bgBWR74WFPRkk-1",
  },

  
  {
    title: "Brochure Design",
    images: ["B1.jpg", "B2.jpg", "B3.jpg", "B4.jpg"],
    description: "Minimal personal portfolio showcasing projects and skills.",
    link: "https://www.figma.com/design/bSDS4mV4Iy71Npswnocdqd/My-Website-Designs?node-id=288-1134&t=DoygL2SHdDQs0zx1-1",
  },
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalIndex, setModalIndex] = useState(0);

  const animatedRefs = useRef([]);

  const openModal = (images, index = 0) => {
    setModalImages(images);
    setModalIndex(index);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  // Disable scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "auto";
  }, [modalOpen]);

  // ✅ FIXED animation (no buggy stagger)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          } else {
            entry.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    animatedRefs.current.forEach((el) => el && observer.observe(el));

    return () =>
      animatedRefs.current.forEach((el) => el && observer.unobserve(el));
  }, []);

  const educationData = [
    {
      title: "Elementary School",
      school: "Doña Juana Elementary School",
      address:
        "St. Peter St., Doña Juana Homes, Holy Spirit, Quezon City, Metro Manila",
      years: "2006 - 2012",
      img: "/images/Donajuana.jpg",
    },
    {
      title: "Junior High School",
      school: "Holy Spirit National High School",
      address:
        "M3RJ+259, Kalapati St, Quezon City, Metro Manila",
      years: "2012 - 2016",
      img: "/images/HolySpirit.jpg",
    },
    {
      title: "Senior High School",
      school: "Asian Institute of Computer Studies",
      address:
        "AICS Bldg., Commonwealth Ave., Holy Spirit Drive, Brgy Don Antonio Dr, Quezon City",
      years: "2016 - 2018",
      img: "/images/aics1.jpg",
    },
  ];

  const infoData = [
    { icon: "/images/L1.jpg", text: "Quezon City, Philippines" },
    { icon: "/images/E1.jpg", text: "miguelajosefernan@gmail.com" },
    { icon: "/images/P1.jpg", text: "+63 9451 688 8485" },
  ];

  return (
    <section className="page about">
      <h1>
        About <span className="highlight">Me</span>
      </h1>

      <div className="about-card">
        {/* Education */}
        <div className="education-section">
          <h3>Educational Background</h3>
          <br />
          <div className="timeline">
            {educationData.map((edu, idx) => (
              <div
                className="timeline-item"
                key={idx}
                ref={(el) => (animatedRefs.current[idx] = el)}
              >
                <div className="timeline-icon">
                  <img src={edu.img} alt={edu.title} />
                </div>
                <div className="timeline-content">
                  <h4>{edu.title}</h4>
                  <p>{edu.school}</p>
                  <p>{edu.address}</p>
                  <span>{edu.years}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="info-section">
          {infoData.map((info, i) => (
            <p
              key={i}
              ref={(el) =>
                (animatedRefs.current[educationData.length + i] = el)
              }
            >
              <img src={info.icon} alt="icon" className="info-icon" />
              {info.text}
            </p>
          ))}
        </div>

        <div className="btn-group"></div>
      </div>

      {/* PROJECTS */}
      <h2>Featured Projects</h2>
      <div className="project-grid">
        {projects.map((project, idx) => (
          <div
            className="project-card"
            key={idx}
            onClick={() => openModal(project.images)}
            ref={(el) =>
              (animatedRefs.current[
                educationData.length + infoData.length + idx
              ] = el)
            }
          >
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={5}
              slidesPerView={1}
              loop
              autoplay={{ delay: 2500 }}
              navigation
              pagination={{ clickable: true }}
            >
              {project.images.map((img, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={`/images/${img}`}
                    alt={`${project.name} ${i + 1}`}
                    className="project-thumbnail"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="project-info">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  onClick={(e) => e.stopPropagation()}
                >
                  Visit Website
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      <br></br>

      {/* ✅ WEB DESIGN SECTION */}
      <h2>
        My  <span className="highlight"> Web Designs</span>
      </h2>

      <div className="project-grid">
        {webDesigns.map((design, idx) => (
          <div
            className="project-card"
            key={idx}
            onClick={() => openModal(design.images)}
            ref={(el) =>
              (animatedRefs.current[
                educationData.length +
                  infoData.length +
                  projects.length +
                  idx
              ] = el)
            }
          >
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={5}
              slidesPerView={1}
              loop
              autoplay={{ delay: 2500 }}
              navigation
              pagination={{ clickable: true }}
            >
              {design.images.map((img, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={`/images/${img}`}
                    alt={`${design.title} ${i + 1}`}
                    className="project-thumbnail"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

       <div className="project-info">
  <h3>{design.title}</h3>
  <p>{design.description}</p>

  {design.link && (
    <a
      href={design.link}
      target="_blank"
      rel="noreferrer"
      className="btn"
      onClick={(e) => e.stopPropagation()}
    >
      View Design
    </a>
  )}
</div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="about-overlay" onClick={closeModal}>
          <div className="expanded-card" onClick={(e) => e.stopPropagation()}>
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={10}
              slidesPerView={1}
              loop
              autoplay={{ delay: 2500 }}
              navigation
              pagination={{ clickable: true }}
              initialSlide={modalIndex}
            >
              {modalImages.map((img, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={`/images/${img}`}
                    alt={`Project Image ${i + 1}`}
                    className="modal-image"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </section>
  );
}