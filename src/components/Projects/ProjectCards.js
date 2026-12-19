import React from "react";
import Tilt from "react-parallax-tilt";
import { BsGithub, BsArrowUpRight } from "react-icons/bs";
import { FaBuilding, FaHome, FaRobot, FaSearch, FaMagic, FaFlask } from "react-icons/fa";
import Spotlight from "../Spotlight";

const icons = {
  building: FaBuilding,
  home: FaHome,
  robot: FaRobot,
  search: FaSearch,
  magic: FaMagic,
  flask: FaFlask,
};

/* Generated cover used until a real screenshot is set via `image`. */
function Cover({ project }) {
  const Icon = icons[project.icon] || FaRobot;
  if (project.image) {
    return (
      <div className="project-cover">
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
      </div>
    );
  }
  return (
    <div className="project-cover project-cover-generated" aria-hidden="true">
      <div className="cover-grid" />
      <div className="cover-orb" />
      <Icon className="cover-icon" />
      <span className="cover-label">{project.category}</span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <Tilt
      className="tilt-wrap"
      tiltMaxAngleX={4}
      tiltMaxAngleY={4}
      perspective={1200}
      transitionSpeed={1200}
      scale={1.01}
    >
      <Spotlight as="article" className="project-card-new" style={{ "--accent": project.accent }}>
        <Cover project={project} />
        <div className="project-body">
          <div className="project-meta">
            <span className="project-category">{project.category}</span>
            <span className="project-metric">{project.metric}</span>
          </div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.description}</p>
          <div className="project-tech">
            {project.tech.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          {(project.link || project.demo) && (
            <div className="project-links">
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">
                  <BsGithub /> Code
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn-glow btn-sm">
                  Live demo <BsArrowUpRight />
                </a>
              )}
            </div>
          )}
        </div>
      </Spotlight>
    </Tilt>
  );
}

export default ProjectCard;
