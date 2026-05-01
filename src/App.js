import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import "./App.css";

const data = {
  name: "Oussama Zouini",
  title: "Ingénieur IA & Full-Stack",
  subtitle: "4e année Génie Informatique · UPM Marrakech",
  email: "o.zouini@upm.ac.ma",
  phone: "0605 831 592",
  github: "https://github.com/ousstheprogrammer",
  linkedin: "https://linkedin.com/in/oussama-zouini",
  location: "Marrakech, Maroc",
  about: "Je construis des systèmes intelligents qui résolvent de vrais problèmes. Entre le code front-end et les modèles de machine learning, j'explore la zone où l'ingénierie rencontre l'intelligence. Disponible pour un stage PFA à partir de juin 2026.",
  experiences: [
    { period: "06/2025 – 08/2026", title: "Application Immobilière", company: "Prestige Informatique", city: "Témara", desc: "Développement full-stack d'une plateforme de gestion immobilière. Architecture moderne avec React, Node.js et MongoDB.", tags: ["React.js", "Node.js", "MongoDB"], current: true },
    { period: "Capgemini 2024", title: "Véhicule Autonome — Club IT", company: "Capgemini", city: "Maroc", desc: "Conception d'un prototype de véhicule autonome : algorithmes de navigation, intégration de capteurs IoT, optimisation du traitement temps-réel.", tags: ["IoT", "Algorithmes", "Capteurs", "Agile"], current: false },
    { period: "06/2023 – 08/2023", title: "Gestion des Dons de Sang", company: "Norsys Afrique", city: "Marrakech", desc: "Application web complète pour la gestion des donneurs de sang. Conception UX, back-end API REST et base de données relationnelle.", tags: ["React.js", "Laravel", "MySQL"], current: false },
    { period: "07/2022 – 08/2022", title: "Module ERP", company: "Integral Progress Technologie", city: "Marrakech", desc: "Développement d'un module de gestion ERP. Premier stage professionnel avec une stack moderne TypeScript + Laravel.", tags: ["React.js", "TypeScript", "Laravel", "MariaDB"], current: false },
    { period: "Freelance", title: "Quiz Éducatif Web", company: "Lycée", city: "Marrakech", desc: "Application web interactive de quiz. Gestion autonome du projet de bout en bout.", tags: ["React.js", "Laravel", "MySQL"], current: false },
  ],
  skills: [
    { category: "IA & Data", items: ["Python", "Machine Learning", "TensorFlow", "Data Analysis", "Power BI", "Modélisation prédictive"] },
    { category: "Front-End", items: ["React.js", "Next.js", "Vue.js", "Angular", "TypeScript", "Tailwind CSS", "Figma"] },
    { category: "Back-End", items: ["Node.js", "Laravel", "Spring Boot", "Express.js", "REST API", "PHP", "Java"] },
    { category: "Bases de données", items: ["MySQL", "MongoDB", "Oracle", "MariaDB"] },
    { category: "DevOps & Outils", items: ["Docker", "AWS", "CI/CD", "GitHub Actions", "Git", "Vercel", "Linux"] },
    { category: "IoT & Électronique", items: ["Arduino", "ESP32", "Capteurs", "MQTT", "TCP/IP"] },
  ],
  certifications: [
    { issuer: "DeepLearning.AI", name: "AI Engineer / ML Specialization" },
    { issuer: "Google", name: "Google AI / Machine Learning" },
    { issuer: "IBM", name: "AI Engineering Professional Certificate" },
    { issuer: "Meta · Coursera", name: "Front-End Developer Certificate" },
    { issuer: "PMI", name: "Agile Certified Practitioner (ACP)" },
    { issuer: "Scrum Alliance", name: "Certified ScrumMaster (CSM)" },
    { issuer: "VMware", name: "Spring Professional Certification" },
  ],
  projects: [
    { title: "Smart Room IoT", desc: "Système intelligent pour optimiser la consommation énergétique. Automatisation des équipements via capteurs et ESP32.", tags: ["Arduino", "ESP32", "IoT", "MQTT"] },
    { title: "Gestion des Inscriptions", desc: "Application web & mobile avec géolocalisation et gestion avancée des rôles utilisateurs.", tags: ["React", "Spring Boot", "MySQL"] },
    { title: "Système ML Prédictif", desc: "Collecte, préparation et modélisation de données. Entraînement de modèles de machine learning pour la prédiction.", tags: ["Python", "Scikit-learn", "Pandas", "NumPy"] },
  ],
};

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

function AnimSection({ children, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["about", "skills", "experience", "projects", "certifications", "contact"];
  return (
    <nav className={"nav" + (scrolled ? " nav--scrolled" : "")}>
      <div className="nav__logo">
        <span className="nav__logo-oz">OZ</span>
        <span className="nav__logo-name">Oussama Zouini</span>
      </div>
      <ul className="nav__links">
        {links.map((l) => <li key={l}><a href={"#" + l} className="nav__link">{l}</a></li>)}
      </ul>
      <button className="nav__burger" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="nav__mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {links.map((l) => <a key={l} href={"#" + l} className="nav__mobile-link" onClick={() => setMenuOpen(false)}>{l}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero__bg">
        {[...Array(5)].map((_, i) => <div key={i} className={"hero__orb hero__orb--" + (i + 1)} />)}
      </div>
      <div className="hero__content">
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <div className="hero__badge">⚡ Disponible · Stage PFA · Juin 2026</div>
          <h1 className="hero__title">
            <span className="hero__name">{data.name}</span>
            <br />
            <span className="hero__role">{data.title}</span>
          </h1>
          <p className="hero__sub">{data.subtitle}</p>
          <p className="hero__about">{data.about}</p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">Me contacter</a>
            <a href="#experience" className="btn btn--ghost">Voir mon parcours →</a>
          </div>
          <div className="hero__meta">
            <span>📍 {data.location}</span>
            <span>📧 {data.email}</span>
            <span>📞 {data.phone}</span>
          </div>
        </motion.div>
      </div>
      <motion.div className="hero__scroll" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
        <span>défiler</span>
        <div className="hero__scroll-bar" />
      </motion.div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section--white" id="skills">
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="sec-head">
            <span className="sec-num">02</span>
            <h2 className="sec-title">Compétences</h2>
            <p className="sec-sub">Un ingénieur qui traverse les frontières techniques.</p>
          </motion.div>
          <div className="skills-grid">
            {data.skills.map((g) => (
              <motion.div key={g.category} variants={fadeUp} className="skill-card">
                <div className="skill-card__cat">{g.category}</div>
                <div className="tags-row">
                  {g.items.map((item) => <span key={item} className="tag">{item}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimSection>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section section--dark" id="experience">
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="sec-head sec-head--light">
            <span className="sec-num sec-num--gold">03</span>
            <h2 className="sec-title sec-title--light">Expériences</h2>
            <p className="sec-sub sec-sub--light">Ce que j'ai construit, pas seulement ce que j'ai appris.</p>
          </motion.div>
          <div className="timeline">
            {data.experiences.map((exp, i) => (
              <motion.div key={i} variants={fadeUp} className={"tl-item" + (exp.current ? " tl-item--active" : "")}>
                <div className="tl-left">
                  <div className="tl-dot" />
                  {i < data.experiences.length - 1 && <div className="tl-line" />}
                </div>
                <div className="tl-body">
                  {exp.current && <span className="tl-badge">En cours</span>}
                  <div className="tl-period">{exp.period}</div>
                  <div className="tl-title">{exp.title}</div>
                  <div className="tl-company">{exp.company} — {exp.city}</div>
                  <p className="tl-desc">{exp.desc}</p>
                  <div className="tags-row">
                    {exp.tags.map((t) => <span key={t} className="tag tag--ghost">{t}</span>)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimSection>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section--sand" id="projects">
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="sec-head">
            <span className="sec-num">04</span>
            <h2 className="sec-title">Projets Académiques</h2>
            <p className="sec-sub">Construire pour comprendre, comprendre pour innover.</p>
          </motion.div>
          <div className="proj-grid">
            {data.projects.map((p, i) => (
              <motion.div key={i} variants={fadeUp} className="proj-card">
                <div className="proj-card__num">0{i + 1}</div>
                <h3 className="proj-card__title">{p.title}</h3>
                <p className="proj-card__desc">{p.desc}</p>
                <div className="tags-row">
                  {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimSection>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section section--forest" id="certifications">
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="sec-head sec-head--light">
            <span className="sec-num sec-num--gold">05</span>
            <h2 className="sec-title sec-title--light">Certifications</h2>
            <p className="sec-sub sec-sub--light">Prouvé, au-delà de l'université.</p>
          </motion.div>
          <div className="certs-grid">
            {data.certifications.map((c, i) => (
              <motion.div key={i} variants={fadeUp} className="cert-card">
                <div className="cert-card__issuer">{c.issuer}</div>
                <div className="cert-card__name">{c.name}</div>
              </motion.div>
            ))}
          </div>
        </AnimSection>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section section--white contact" id="contact">
      <div className="container">
        <AnimSection>
          <motion.div variants={fadeUp} className="contact__inner">
            <span className="sec-num">06</span>
            <h2 className="contact__title">
              La bonne rencontre<br />
              <em>ne doit rien au hasard.</em>
            </h2>
            <p className="contact__sub">
              Si tu cherches un ingénieur IA curieux, autonome et engagé — on devrait parler.
            </p>
            <div className="contact__btns">
              <a href={"mailto:" + data.email} className="btn btn--primary">✉ {data.email}</a>
              <a href={data.github} target="_blank" rel="noreferrer" className="btn btn--outline">GitHub ↗</a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="btn btn--outline">LinkedIn ↗</a>
            </div>
            <p className="contact__foot">Oussama Zouini · Marrakech · {data.phone}</p>
          </motion.div>
        </AnimSection>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
    </div>
  );
}
