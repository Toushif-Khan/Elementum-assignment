import { useState, useEffect, useRef } from "react";
import "./App.css";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-logo">Elementum</div>
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {["Home", "Studio", "Services", "Contact", "FAQs"].map((item) => (
          <li key={item}>
            <a href="#" onClick={() => setMenuOpen(false)}>{item}</a>
          </li>
        ))}
      </ul>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}


function useFadeIn() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}


function Hero() {
  const [ref, visible] = useFadeIn();

  const teamPhotos = [
    { top: "55%", left: "5%", size: 90 },
    { top: "35%", left: "22%", size: 72 },
    { top: "58%", left: "30%", size: 65 },
    { top: "38%", left: "46%", size: 60 },
    { top: "52%", left: "55%", size: 56 },
    { top: "32%", left: "64%", size: 72 },
    { top: "50%", left: "76%", size: 68 },
    { top: "60%", left: "88%", size: 60 },
  ];

  return (
    <section className="hero" ref={ref}>
      
      <div className="deco deco-squiggle-left"></div>
      <div className="deco deco-leaf-right"></div>

      <div className={`hero-text ${visible ? "fade-in" : ""}`}>
        <h1>
          The <span className="underline-yellow">thinkers</span> and doers were{" "}
          <span className="highlight-pink">changing</span> the{" "}
          <span className="highlight-green">status</span> Quo with
        </h1>
        <p className="hero-sub">
          We are a team of strategists, designers, communicators, researchers.
          Together, we believe that progress only happens when you refuse to play
          things safe.
        </p>
      </div>

      
      <div className={`team-photos ${visible ? "fade-in delay-2" : ""}`}>
        {teamPhotos.map((p, i) => (
          <div
            key={i}
            className="team-photo"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <img
              src={`https://i.pravatar.cc/${p.size}?img=${i + 10}`}
              alt="team member"
            />
          </div>
        ))}
      </div>
    </section>
  );
}


function About() {
  const [ref, visible] = useFadeIn();

  return (
    <section className="about" ref={ref}>
  
      <div className={`about-left ${visible ? "slide-left" : ""}`}>
        <h2>
          Tomorrow should be <span className="underline-black">better than today</span>
        </h2>
        <p>
          We are a team of strategists, designers, communicators, researchers.
          Together, we believe that progress only happens when you refuse to play
          things safe.
        </p>
        <a href="#" className="read-more">Read more ———</a>
      </div>

    
      <div className={`about-right ${visible ? "slide-right" : ""}`}>
        <div className="about-img-wrap">
          <div className="red-triangle tri-top-right"></div>
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80"
            alt="team meeting"
          />
        </div>
        <div className="pink-curve-deco"></div>
      </div>
    </section>
  );
}


function Progress() {
  const [ref, visible] = useFadeIn();

  return (
    <section className="progress-section" ref={ref}>
      
      <div className={`progress-left ${visible ? "slide-left" : ""}`}>
        <div className="about-img-wrap small">
          <div className="red-triangle tri-bottom-left"></div>
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=80"
            alt="working"
          />
        </div>
      </div>

  
      <div className={`progress-right ${visible ? "slide-right" : ""}`}>
        <h2>
          See how we can help you{" "}
          <span className="underline-yellow">progress</span>
        </h2>
        <p>
          We add a layer of fearless insights and action that allows change
          makers to accelerate their progress in areas such as brand, design,
          digital, comms and social research.
        </p>
        <a href="#" className="read-more">Read more ———</a>
      </div>
    </section>
  );
}


const services = [
  {
    tag: "Office of multiple interest content",
    title: "Collaborative & partnership",
  },
  {
    tag: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
  },
  {
    tag: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
  },
];

function ServiceRow({ tag, title, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`service-row ${hovered ? "hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <span className="service-tag">{tag}</span>
      <span className="service-title">{title}</span>
      <span className="service-arrow">→</span>
    </div>
  );
}

function Services() {
  const [ref, visible] = useFadeIn();

  return (
    <section className="services" ref={ref}>
      <div className="deco deco-wave-right"></div>
      <h2 className={`services-heading ${visible ? "fade-in" : ""}`}>
        What we <span className="highlight-green">can</span>{" "}
        <span className="underline-yellow">offer</span> you!
      </h2>
      <div className={`services-list ${visible ? "fade-in delay-1" : ""}`}>
        {services.map((s, i) => (
          <ServiceRow key={i} {...s} index={i} />
        ))}
      </div>
    </section>
  );
}


const testimonials = [
  {
    text: "Elementum delivered the site with in the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.",
    img: "https://i.pravatar.cc/80?img=32",
  },
  {
    text: "Working with Elementum was a fantastic experience. Their team understood our vision immediately and delivered beyond expectations. Highly recommend!",
    img: "https://i.pravatar.cc/80?img=47",
  },
];

function Testimonials() {
  const [active, setActive] = useState(0);
  const [ref, visible] = useFadeIn();

  const sideAvatars = [
    { img: "https://i.pravatar.cc/60?img=11", pos: "top-left" },
    { img: "https://i.pravatar.cc/60?img=22", pos: "mid-left" },
    { img: "https://i.pravatar.cc/60?img=5", pos: "bot-left" },
    { img: "https://i.pravatar.cc/60?img=54", pos: "top-right" },
    { img: "https://i.pravatar.cc/80?img=61", pos: "mid-right-big" },
    { img: "https://i.pravatar.cc/60?img=33", pos: "bot-right" },
  ];

  return (
    <section className="testimonials" ref={ref}>
      <h2 className={`${visible ? "fade-in" : ""}`}>
        What our customer says{" "}
        <span className="underline-yellow">About Us</span>
      </h2>

      <div className={`testimonial-body ${visible ? "fade-in delay-1" : ""}`}>
        
        {sideAvatars.map((a, i) => (
          <div key={i} className={`side-avatar ${a.pos}`}>
            <img src={a.img} alt="customer" />
          </div>
        ))}

      
        <div className="testimonial-card">
          <div className="quote-mark left">"</div>
          <img
            src={testimonials[active].img}
            alt="reviewer"
            className="reviewer-img"
          />
          <p>{testimonials[active].text}</p>
          <div className="quote-mark right">"</div>
        </div>
      </div>

   
      <div className="testimonial-dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}


function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);
  const [ref, visible] = useFadeIn();

  return (
    <section className="newsletter" ref={ref}>
      <div className="deco deco-leaf-newsletter"></div>
      <div className={`newsletter-inner ${visible ? "fade-in" : ""}`}>
        <h2>
          Subscribe to <br /> our newsletter
        </h2>
        <p>To make your stay special and even more memorable</p>
        {subscribed ? (
          <p className="success-msg">🎉 You're subscribed!</p>
        ) : (
          <button className="btn-subscribe" onClick={() => setSubscribed(true)}>
            Subscribe Now
          </button>
        )}
      </div>
    </section>
  );
}


const footerLinks = {
  Company: ["Home", "Studio", "Service", "Blog"],
  "Terms & Policies": ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
  "Follow Us": ["Instagram", "LinkedIn", "YouTube", "Twitter"],
};

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {Object.entries(footerLinks).map(([section, links]) => (
          <div key={section} className="footer-col">
            <h4>{section}</h4>
            <ul>
              {links.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="footer-col contact-col">
          <h4>Terms & Policies</h4>
          <p>1498a Futuravia, STE 20 Chicago, IL 63187</p>
          <p>023-456789000</p>
          <p>info@elementum.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>©2023 Elementum. All rights reserved.</p>
      </div>
    </footer>
  );
}


export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Progress />
      <Services />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
