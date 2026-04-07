import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const revealItems = document.querySelectorAll(".home-scroll-reveal");

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Assignments",
      description: "Create and manage assignments easily",
    },
    {
      title: "Students",
      description: "Submit work and track performance",
    },
    {
      title: "Teachers",
      description: "Evaluate and give feedback instantly",
    },
  ];

  return (
    <div className="home-page">
      <div className="home-orb home-orb-one" aria-hidden="true" />
      <div className="home-orb home-orb-two" aria-hidden="true" />
      <div className="home-orb home-orb-three" aria-hidden="true" />

      <nav className="home-navbar">
        <h2 className="home-brand">Smart Assignment</h2>

        <div className="home-actions">
          <button className="home-btn home-btn-ghost" onClick={() => navigate("/login")}>
            Login
          </button>

          <button className="home-btn home-btn-solid" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </nav>

      <div className="home-hero">
        <p className="home-eyebrow home-reveal home-reveal-1">Digital Learning, Reimagined</p>
        <h1 className="home-reveal home-reveal-2">Smart Web-Based Assignment Platform</h1>

        <p className="home-reveal home-reveal-3">
          Create, submit, and evaluate assignments with a modern workflow built for
          teachers and students.
        </p>

        <div className="home-cta-group home-reveal home-reveal-4">
          <button className="home-btn home-btn-primary" onClick={() => navigate("/register")}>
            Get Started
          </button>
          <button className="home-btn home-btn-outline" onClick={() => navigate("/login")}>
            Explore Dashboard
          </button>
        </div>
      </div>

      <div className="home-features">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className="home-feature-card home-scroll-reveal"
            style={{ "--home-reveal-delay": `${index * 130}ms` }}
          >
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}