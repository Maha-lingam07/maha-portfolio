import React from "react";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import HuggingFace from "../Assets/TechIcons/huggingface.svg";
import Gmail from "../Assets/TechIcons/gmail.svg";
import Kaggle from "../Assets/TechIcons/Kaggle.svg";
import { profile } from "../data/content";

const img = (src) => <img src={src} alt="" aria-hidden="true" className="social-img" />;

export const socialLinks = [
  { href: profile.github, label: "GitHub", icon: <AiFillGithub />, external: true },
  { href: profile.linkedin, label: "LinkedIn", icon: <FaLinkedinIn />, external: true },
  { href: profile.kaggle, label: "Kaggle", icon: img(Kaggle), external: true },
  { href: profile.huggingface, label: "Hugging Face", icon: img(HuggingFace), external: true },
  { href: `mailto:${profile.email}`, label: "Email", icon: img(Gmail) },
];

function Socials({ className = "hero-socials" }) {
  return (
    <ul className={className}>
      {socialLinks.map((i) => (
        <li key={i.label}>
          <a
            href={i.href}
            aria-label={i.label}
            title={i.label}
            {...(i.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {i.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default Socials;
