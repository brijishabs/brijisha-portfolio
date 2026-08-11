import React from 'react';
import { FaGithub, FaRocket } from 'react-icons/fa';
import { MdBarChart, MdFaceRetouchingNatural } from 'react-icons/md';
import { BsCheckCircleFill } from 'react-icons/bs';
import './Projects.css';

const projects = [
  {
    icon: <MdBarChart />,
    iconColor: '#00e5ff',
    title: 'Employee Salary Prediction',
    tags: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn'],
    description:
      'Developed a machine learning model that predicts employee salaries based on experience, education, and job-related features.',
    features: [
      'Data preprocessing',
      'Model training',
      'Salary prediction',
      'Performance evaluation',
    ],
    github: 'https://github.com/brijishabs/Employee-Salary-Prediction.git',
  },
  {
    icon: <MdFaceRetouchingNatural />,
    iconColor: '#8b5cf6',
    title: 'House Price Prediction using Machine Learning',
    tags: ['Python', 'Numpy', 'Pandas', 'Scikit-learn'],
    description:
      'Built a machine learning model to predict house prices based on various features such as location, size, and amenities.',
    features: [
      'Data cleaning and preprocessing',
      'Feature engineering',
      'Model selection and training',
      'Price prediction and evaluation',
    ],
    github: 'https://github.com/brijishabs/House-Price-Prediction-using-Machine-Learning.git',
  },
   {
    icon: <MdFaceRetouchingNatural />,
    iconColor: '#8b5cf6',
    title: 'Titanic Survival Prediction - Data Cleaning Project',
    tags: ['Python', 'Numpy', 'Pandas', 'Scikit-learn'],
    description:
      'Built a Project that to the survival of passengers on the Titanic based on various features such as age, gender',
    features: [
      'Data cleaning and preprocessing',
      'Feature engineering',
    
    ],
    github: 'https://github.com/brijishabs/Titanic-Survival-Prediction-Data-Cleaning-Project.git',
  },
  {
    icon: <MdFaceRetouchingNatural />,
    iconColor: '#8b5cf6',
    title: 'Exploratory Data Analysis on COVID-19 Dataset',
    tags: ['Python', 'Numpy', 'Pandas', 'Scikit-learn'],
    description:
      'A data analysis project exploring global COVID-19 trends using Python, Pandas, Matplotlib, and Seaborn to uncover patterns in cases, deaths, and vaccinations.',
    features: [
      'Data cleaning and preprocessing',
      'Cases, deaths, and vaccination visualizations',
      'Key insights from real-world COVID-19 data',
    
    ],
    github: 'https://github.com/brijishabs/Exploratary-Data-Analysis-on-Covid-19-Dataset.git',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section" data-animate="fade-up">
      <div className="container">
        <h2 className="section-title">MY PROJECTS</h2>

        <div className="projects-list">
          {projects.map((proj, i) => (
            <div className="project-card card" key={i}>
              <div className="proj-header">
                <div className="proj-icon" style={{ color: proj.iconColor, borderColor: proj.iconColor + '40', background: proj.iconColor + '10' }}>
                  {proj.icon}
                </div>
                <div className="proj-meta">
                  <h3 className="proj-title">{proj.title}</h3>
                  <div className="proj-tags">
                    {proj.tags.map((tag, j) => (
                      <span className="tag" key={j}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="proj-desc">{proj.description}</p>

              <ul className="proj-features">
                {proj.features.map((f, j) => (
                  <li key={j}>
                    <BsCheckCircleFill className="check-icon" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="proj-actions">
                <a href={proj.github} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <FaGithub /> VIEW CODE
                </a>
                <a href={proj.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  VIEW DETAILS
                </a>
              </div>
            </div>
          ))}

          {/* More to Come */}
          <div className="more-card card">
            <div className="more-inner">
              <div className="more-text">
                <h3 className="more-title">MORE TO COME</h3>
                <p className="more-desc">
                  I'm constantly learning and working on new exciting projects. Stay tuned!
                </p>
              </div>
              <div className="more-rocket">
                <FaRocket />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
