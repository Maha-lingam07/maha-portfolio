import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
function AboutCard() {
  return <Card className="quote-card-view"><Card.Body><blockquote className="blockquote mb-0">
    <p style={{ textAlign: "justify" }}>Hi, I’m <span className="purple">Mahalingam M</span> from <span className="purple">Chennai, India</span>.<br/>I work remotely as an <span className="purple">AI Quality Specialist at Outlier AI</span>, evaluating and improving large language model outputs.<br/>I’m pursuing a BS in <span className="purple">Data Science and Applications at IIT Madras</span> and hold a BTech in Ceramic Technology from Anna University, AC Tech.<br/><br/>I’m interested in applied machine learning, data science, LLM applications, and the intersection of AI with real-world workflows:</p>
    <ul><li className="about-activity"><ImPointRight /> Building practical AI/ML projects 🤖</li><li className="about-activity"><ImPointRight /> Exploring data and model evaluation 📊</li><li className="about-activity"><ImPointRight /> Combining technology with materials and manufacturing 🔬</li></ul>
    <p style={{ color: "rgb(155 126 172)" }}>“I enjoy building practical systems and improving them through structured evaluation.”</p><footer className="blockquote-footer">Mahalingam</footer>
  </blockquote></Card.Body></Card>;
}
export default AboutCard;
