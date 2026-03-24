import { FiGithub, FiExternalLink } from "react-icons/fi";
import { hackathons, hackathonsDescription } from "../data";
import DecryptText from "../components/DecryptText";
import SectionReveal from "../components/SectionReveal";
import "./Hackathons.css";

function Hackathons() {
  return (
    <div id="hackathons" className="hackathons-page section">
      <div className="container">
        <SectionReveal>
          <DecryptText
            text="Hackathons"
            as="h1"
            className="section-title"
            delay={0}
            speed={30}
            animateOn="view"
          />
          <DecryptText
            text={hackathonsDescription}
            as="p"
            className="section-description"
            delay={100}
            speed={15}
            animateOn="view"
          />
          <div className="hackathons-list">
            {hackathons.map((hackathon) => (
              <div key={hackathon.id} className="hackathon-card">
                <div className="hackathon-header">
                  <DecryptText
                    text={hackathon.name}
                    as="h3"
                    className="hackathon-name"
                    delay={100}
                    speed={25}
                    animateOn="view"
                  />
                  <DecryptText
                    text={hackathon.award}
                    as="span"
                    className="hackathon-award"
                    delay={200}
                    speed={20}
                    animateOn="view"
                  />
                </div>
                <DecryptText
                  text={`project: ${hackathon.project}`}
                  as="p"
                  className="hackathon-project"
                  delay={200}
                  speed={20}
                  animateOn="view"
                />
                {hackathon.theme && (
                  <DecryptText
                    text={`theme: ${hackathon.theme}`}
                    as="p"
                    className="hackathon-theme"
                    delay={250}
                    speed={20}
                    animateOn="view"
                  />
                )}
                <DecryptText
                  text={hackathon.projectDescription}
                  as="p"
                  className="hackathon-description"
                  delay={300}
                  speed={15}
                  animateOn="view"
                />
                <div className="hackathon-tags">
                  {hackathon.technologies.map((tech, i) => (
                    <span key={tech} className="tag">
                      <DecryptText text={tech} delay={400 + i * 60} speed={20} animateOn="view" />
                    </span>
                  ))}
                </div>
                <div className="hackathon-links">
                  {hackathon.githubLink && (
                    <a
                      href={hackathon.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hackathon-link"
                    >
                      <FiGithub size={14} />{" "}
                      <DecryptText text="Code" delay={500} speed={25} animateOn="view" />
                    </a>
                  )}
                  {hackathon.liveLink && (
                    <a
                      href={hackathon.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hackathon-link"
                    >
                      <FiExternalLink size={14} />{" "}
                      <DecryptText text="Live" delay={500} speed={25} animateOn="view" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}

export default Hackathons;
