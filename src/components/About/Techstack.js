import React from "react";
import { Col, Row } from "react-bootstrap";
import AltIcon from "../../Assets/TechIcons/alt.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Java from "../../Assets/TechIcons/Java.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";
import PyTorch from "../../Assets/TechIcons/pytorch.svg";
import ScikitLearn from "../../Assets/TechIcons/scikitlearn.svg";
import Pandas from "../../Assets/TechIcons/pandas.svg";
import NumPy from "../../Assets/TechIcons/numpy.svg";
import Matplotlib from "../../Assets/TechIcons/Matplotlib.svg";
import Seaborn from "../../Assets/TechIcons/seaborn.svg";
import LangChain from "../../Assets/TechIcons/langchain.svg";
import FastAPI from "../../Assets/TechIcons/fastapi.svg";
import Flask from "../../Assets/TechIcons/flask.svg";
import Next from "../../Assets/TechIcons/Next.js.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import GoogleCloud from "../../Assets/TechIcons/Google Cloud.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import GitHub from "../../Assets/TechIcons/GitHub.svg";
import Linux from "../../Assets/TechIcons/Linux.svg";

const groups = [
  { title: "Programming Languages", skills: [["Python", Python], ["Java", Java], ["SQL", SQL]] },
  { title: "Machine Learning & AI", skills: [["PyTorch", PyTorch], ["scikit-learn", ScikitLearn], ["LightGBM", AltIcon], ["XGBoost", AltIcon], ["CatBoost", AltIcon], ["Statsmodels", AltIcon], ["Transfer Learning", AltIcon], ["Predictive Modelling", AltIcon], ["Feature Engineering", AltIcon], ["Model Evaluation", AltIcon], ["RAG", AltIcon], ["LangChain", LangChain], ["LangGraph", AltIcon], ["Hugging Face", AltIcon], ["NVIDIA NIM", AltIcon], ["RLHF Data Labeling", AltIcon], ["LLM Output Evaluation", AltIcon]] },
  { title: "Application Frameworks", skills: [["FastAPI", FastAPI], ["Flask", Flask], ["Next.js", Next], ["React", ReactIcon], ["TypeScript", AltIcon]] },
  { title: "Data Analysis & Visualization", skills: [["Pandas", Pandas], ["NumPy", NumPy], ["Matplotlib", Matplotlib], ["Seaborn", Seaborn]] },
  { title: "Databases & Cloud", skills: [["IBM Db2", AltIcon], ["Microsoft SQL Server", AltIcon], ["Google Cloud SQL", AltIcon], ["BigQuery", AltIcon], ["Google Cloud Platform", GoogleCloud]] },
  { title: "Analytics & Developer Tools", skills: [["Power BI", AltIcon], ["Tableau", AltIcon], ["Looker", AltIcon], ["Google ADK", AltIcon], ["DirectML", AltIcon], ["Linux", Linux], ["Git", Git], ["GitHub", GitHub]] },
];

function Techstack() {
  return <div className="skillset-groups" style={{ paddingBottom: "50px" }}>
    {groups.map(group => <section className="skillset-group" key={group.title}>
      <h2 className="skillset-group-title">{group.title}</h2>
      <Row className="justify-content-center">
        {group.skills.map(([name, icon]) => <Col xs={6} sm={4} md={3} lg={2} className="skill-card-column" key={name}>
          <div className="skill-card" title={name}>
            <img className="skill-card-icon" src={icon} alt="" aria-hidden="true" />
            <span>{name}</span>
          </div>
        </Col>)}
      </Row>
    </section>)}
  </div>;
}
export default Techstack;
