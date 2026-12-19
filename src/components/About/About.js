import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Aboutcard from "./AboutCard";
function About() {
  const groups = {
    "Programming": "Python · Java · SQL",
    "Machine Learning": "PyTorch · scikit-learn · LightGBM · XGBoost · CatBoost · Statsmodels · Transfer learning · Feature engineering · Model evaluation",
    "Data & Visualization": "Pandas · NumPy · Matplotlib · Seaborn",
    "Generative AI": "RAG · LangChain · LangGraph · Hugging Face · NVIDIA NIM · RLHF labeling · LLM evaluation",
    "Applications": "FastAPI · Flask · Next.js · React · TypeScript",
    "Data Platforms": "IBM Db2 · Microsoft SQL Server · Google Cloud SQL · BigQuery · Google Cloud Platform",
    "Tools": "Linux · Git · GitHub · Power BI · Tableau · Looker · Google ADK · DirectML",
  };
  return <><Particle/><Container fluid className="about-section"><Container>
    <Row className="justify-content-center"><Col md={9} style={{ paddingTop: "30px", paddingBottom: "50px" }}><h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>About <strong className="purple">Me</strong></h1><Aboutcard/></Col></Row>
    <h1 className="project-heading">Technical <strong className="purple">Skills</strong></h1>
    <Row className="justify-content-center">{Object.entries(groups).map(([name, skills]) => <Col md={6} lg={4} className="project-card" key={name}><div className="project-card-view h-100 p-4"><h3>{name}</h3><p>{skills}</p></div></Col>)}</Row>
    <h1 className="project-heading mt-5"><strong className="purple">Certifications</strong></h1>
    <p className="text-center">Microsoft Certified: Azure AI Fundamentals · IBM RDBMS with DB2 · LinkedIn Linux CentOS (NASBA CPE accredited) · Google Cloud skill badges</p>
  </Container></Container></>;
}
export default About;
