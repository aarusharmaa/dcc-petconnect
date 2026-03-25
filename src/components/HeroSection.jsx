import "../styles/hero.css";
import { useEffect, useState, useRef } from "react";

const data = [
  {
    img: "/images/phone1.png",
    text: "Manage your pet’s health at your fingertips.",
  },
  {
    img: "/images/phone2.png",
    text: "Access past treatments, invoices & reminders.",
  },
  {
    img: "/images/phone3.png",
    text: "Track vaccinations and medical history easily.",
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(false);
  const phoneRef = useRef();


  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(".hero-container");
      if (!section) return;

      const rect = section.getBoundingClientRect();

      const progress = Math.min(
        Math.max((window.innerHeight - rect.top) / section.offsetHeight, 0),
        1
      );

      const newIndex = Math.min(
        Math.floor(progress * data.length),
        data.length - 1
      );

      setIndex((prev) => {
        if (prev !== newIndex) {
          setFade(true);
          return newIndex;
        }
        return prev;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  useEffect(() => {
    if (fade) {
      const timeout = setTimeout(() => setFade(false), 400);
      return () => clearTimeout(timeout);
    }
  }, [fade]);


  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!phoneRef.current) return;

      const x = (window.innerWidth / 2 - e.clientX) / 25;
      const y = (window.innerHeight / 2 - e.clientY) / 25;

      phoneRef.current.style.transform = `
        rotateY(${x}deg)
        rotateX(${y}deg)
        scale(1.05)
      `;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);


  useEffect(() => {
    const moveGlow = (e) => {
      const glow = document.querySelector(".cursor-glow");
      if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }
    };

    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  return (
    <div className="hero-container" id="home">
      <div className="hero">
        {/* LEFT */}
        <div className="hero-left">
          <h1 className="gradient-text">
            DCC <br /> PetConnect
          </h1>

          <p className={`dynamic-text ${fade ? "text-fade" : ""}`}>
            {data[index]?.text}
          </p>

          <div className="input-box">
            <input placeholder="Enter the Phone number" />
            <button className="cta-btn">Join the family</button>
          </div>

          <div className="stores">
            <span className="store-btn">Google Play</span>
            <span className="store-btn">App Store</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          <img
            ref={phoneRef}
            src={data[index]?.img}
            className={`phone-img ${fade ? "fade-img" : ""}`}
            key={index}
            alt="phone preview"
          />
        </div>
      </div>

      {/* CURSOR GLOW */}
      <div className="cursor-glow"></div>

      {/* DEPTH OVERLAY */}
      <div className="hero-bg-overlay"></div>
    </div>
  );
}