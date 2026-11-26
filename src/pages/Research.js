import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { researchAreas } from "../researchAreas";
import Page from "../components/Page";
import { lineAnim, rise } from "../animation";

export default function Research() {
  return (
    <Page>
      <div className="rise">
        <motion.h1 variants={rise}>Research</motion.h1>
      </div>
      <motion.div className="rule" variants={lineAnim} />
      <motion.p className="lede" variants={rise}>
        The projects below are grouped by research interest. Status lines distinguish published results, a conference abstract, preprints, and the M.Tech thesis. Manuscripts still under review are on the{" "}
        <Link to="/publications">publications page</Link>.
      </motion.p>
      {researchAreas.map((area) => (
        <section className="section" key={area.id} aria-labelledby={area.id}>
          <h2 id={area.id}>{area.title}</h2>
          <p>{area.intro}</p>
          <ul className="project-list">
            {area.projects.map((project) => (
              <li className="project" key={project.id}>
                <p className="status">{project.status}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p>
                  <strong>Contribution. </strong>
                  {project.contribution}
                </p>
                <ul className="resource-links">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}
