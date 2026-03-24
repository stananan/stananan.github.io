import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo } from "../data";
import DecryptText from "../components/DecryptText";
import "./Home.css";

function Home() {
  const links = [
    {
      href: personalInfo.github,
      icon: <FiGithub size={18} />,
      label: "github",
      external: true,
    },
    {
      href: personalInfo.linkedin,
      icon: <FiLinkedin size={18} />,
      label: "linkedin",
      external: true,
    },
    {
      href: `mailto:${personalInfo.email}`,
      icon: <FiMail size={18} />,
      label: personalInfo.email,
    },
  ];

  return (
    <div id="home" className="home">
      <section className="hero section">
        <div className="container">
          <DecryptText
            text="Hi, I'm"
            as="p"
            className="hero-greeting"
            delay={200}
            speed={25}
            animateOn="mount"
          />
          <DecryptText
            text={personalInfo.name}
            as="h1"
            className="hero-name"
            delay={500}
            speed={40}
            animateOn="mount"
          />
          <DecryptText
            text={personalInfo.tagline}
            as="p"
            className="hero-tagline"
            delay={1000}
            speed={20}
            animateOn="mount"
          />
          <div className="hero-contact-links">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="contact-link"
              >
                {link.icon}{" "}
                <DecryptText text={link.label} delay={1200} speed={20} animateOn="mount" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
