import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slides } from "../data/siteData.jsx";

export function Hero() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSlide(v => (v + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);
  const move = dir => setSlide((slide + dir + slides.length) % slides.length);
  return (
    <section className="hero">
      {slides.map((item, i) => (
        <img key={item.image} src={item.image} alt={item.alt} className={i === slide ? "active" : ""}/>
      ))}
      <button className="slider-btn prev" onClick={() => move(-1)}><ChevronLeft/></button>
      <button className="slider-btn next" onClick={() => move(1)}><ChevronRight/></button>
      <div className="dots">
        {slides.map((_, i) => <button key={i} className={i === slide ? "active" : ""} onClick={() => setSlide(i)}/>)}
      </div>
    </section>
  );
}
