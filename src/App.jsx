
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { href: "#intro", label: "Início" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#projetos", label: "Projetos" },
  { href: "#curriculo", label: "Currículo" },
  { href: "#certificados", label: "Certificados" },
  { href: "#contato", label: "Contato" },
  { href: "#freelance", label: "Freelances" },
];

const SKILLS = [
  {
    title: "Frontend",
    desc: "HTML5, CSS3, JavaScript (ES6+), React",
    icons: [
      { src: "imgs/HTML.png", alt: "HTML5" },
      { src: "imgs/CSS.png", alt: "CSS3" },
      { src: "imgs/JavaScript-Logo.png", alt: "JavaScript" },
      { src: "imgs/react-removebg-preview.png", alt: "React" },
    ],
  },
  {
    title: "Backend",
    desc: "Python (Flask/Django), SQL",
    icons: [
      { src: "imgs/sql.png", alt: "SQL" },
      { src: "imgs/flask-removebg-preview.png", alt: "Flask" },
      { src: "imgs/django.png", alt: "Django" },
      { src: "imgs/py.png", alt: "Python" },
    ],
  },
];

const PROJECTS = [
  {
    img: "imgs/2.png",
    title: "Kanary Lite (em andamento)",
    desc: "Projeto para gerenciador de tarefas, este é um projeto completo onde estou criando todas as funcionalidades do app no front end e no lado do backend.",
    code: "",
    live: "https://lobomalone2.github.io/Kanary-Lite/",
  },
  {
    img: "imgs/1 (2).png",
    title: "Radar Tech",
    desc: "Este é um projeto que encontra as melhores ofertas de hardware e eletrônicos no mercado livre, possui integração direta com a API da plataforma.",
    code: "https://github.com/DevSamuelJ/SmartStock",
    live: "#",
  },
  {
    img: "imgs/3.png",
    title: "Análise de Ações (em andamento)",
    desc: "Este projeto tem como objetivo trazer relatórios e gráficos detalhados do histórico de variação de preços das principais ações vigentes no mercado.",
    code: "#",
    live: "#",
  },
];

const FREELANCES = [
  {
    img: "imgs/freela-lp.png",
    title: "Landing Page - Consultoria",
    desc: "Desenvolvimento de página de alta conversão para consultoria financeira, focada em captura de leads via WhatsApp.",
    client: "Confiance Capital",
    live: "#",
    code: "#",
  },
  {
    img: "imgs/freela-inst.png",
    title: "Site Institucional - Escritório Advocacia",
    desc: "Site responsivo com blog integrado e sistema de agendamento de consultas para escritório de direito civil.",
    client: "Silva & Associados",
    live: "#",
    code: "#",
  },
  {
    img: "imgs/freela-ebook.png",
    title: "Página de Captura - E-book Fitness",
    desc: "Criação de página focada em download de material rico com integração direta ao Mailchimp para automação.",
    client: "FitLife Academy",
    live: "#",
    code: "#",
  },
  {
    img: "imgs/freela-bio.png",
    title: "Bio Link Customizado - Influencer",
    desc: "Página personalizada de links para redes sociais, com rastreio de cliques e design otimizado para mobile.",
    client: "Mariana Souza",
    live: "#",
    code: "#",
  },
  {
    img: "imgs/freela-local.png",
    title: "Página Única - Hamburgueria Artesanal",
    desc: "Landing page para delivery local com cardápio digital interativo e integração com API do WhatsApp.",
    client: "Burger House",
    live: "#",
    code: "#",
  },
];

const CERTIFICATES = [
  {
    img: "https://storage.googleapis.com/arquivos_in/Visitantes/Lucas%20S%C3%A9rgio%20Souza%20Lobo345/Lucas%20S%C3%A9rgio%20Souza%20Lobo345.jpg",
    href: "https://storage.googleapis.com/arquivos_in/Visitantes/Lucas%20S%C3%A9rgio%20Souza%20Lobo345/Lucas%20S%C3%A9rgio%20Souza%20Lobo345.jpg",
    title: "Carta de recomendação",
    issuer: "Escola de Tecnologia X",
  },
  {
    img: "https://storage.googleapis.com/arquivos_in/Visitantes/Lucas%20S%C3%A9rgio%20Souza%20Lobo180/Lucas%20S%C3%A9rgio%20Souza%20Lobo180.jpg",
    href: "https://storage.googleapis.com/arquivos_in/Visitantes/Lucas%20S%C3%A9rgio%20Souza%20Lobo180/Lucas%20S%C3%A9rgio%20Souza%20Lobo180.jpg",
    title: "Certificado Internacional Desenvolvedor Web Full Stack - Infinity School",
    issuer: "",
  },
];

/* ---- STYLES ---- */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

  :root {
    --cor-primaria: #021025;
    --cor-secundaria: #0f2b4f;
    --cor-destaque: #33D7FF;
    --cor-texto: #E6EDF3;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body {
    font-family: 'Inter', sans-serif;
    background-color: var(--cor-primaria);
    color: var(--cor-texto);
    line-height: 1.6;
  }

  h1, h2, h3 { color: var(--cor-destaque); margin-bottom: 20px; }
  section { padding: 60px 20px; }
  a { color: var(--cor-destaque); }

  /* NAVBAR */
  .navbar {
    height: 60vh;
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    padding: 40px;
    position: relative;
    overflow: hidden;
    background-color: transparent;
  }
  .navbar-video {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    min-width: 100%; min-height: 100%;
    width: auto; height: auto;
    object-fit: cover;
    z-index: -1;
  }
  .nav-links {
    display: flex;
    list-style: none;
    padding: 0;
    gap: 0;
  }
  .nav-links li { margin-right: 25px; }
  .nav-links a {
    text-decoration: none;
    color: var(--cor-texto);
    font-weight: bold;
    font-size: 1.2em;
    transition: color 0.3s;
  }
  .nav-links a:hover { color: var(--cor-destaque); }

  /* HAMBURGER */
  .hamburger-menu {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 10px;
    z-index: 1001;
  }
  .hamburger-line {
    display: block;
    width: 30px; height: 3px;
    background-color: var(--cor-texto);
    margin: 6px 0;
    transition: transform 0.3s, opacity 0.3s;
  }

  /* INTRO */
  .intro-section {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 40vh;
    text-align: center;
    padding: 40px 20px;
  }
  .intro-content { display: flex; align-items: center; flex-direction: column; }
  .profile-pic {
    width: 150px; height: 150px;
    border-radius: 50%;
    border: 3px solid var(--cor-destaque);
    margin-bottom: 20px;
    object-fit: cover;
  }
  .intro-text h1 { font-size: 2.5em; }
  .intro-text p { max-width: 600px; margin: 0 auto; }

  /* CONTENT */
  .content-section { max-width: 960px; margin: 0 auto; text-align: center; }

  /* SKILLS */
  .skills-container { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; }
  .skill-card {
    background-color: var(--cor-secundaria);
    padding: 20px; border-radius: 8px;
    flex: 1; min-width: 250px;
  }
  .skill-icons {
    display: flex; justify-content: center; align-items: center;
    gap: 15px; margin-bottom: 15px; flex-wrap: wrap;
  }
  .skill-icons img {
    width: 70px; height: 70px;
    object-fit: contain;
    transition: transform 0.2s;
  }
  .skill-icons img:hover { transform: scale(1.1); }

  /* PROJECTS */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
  }
  .project-card {
    background-color: var(--cor-secundaria);
    border-radius: 8px; overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  }
  .project-card img {
    width: 100%; height: 200px;
    object-fit: cover; display: block;
    object-position: top;
  }
  .project-card h3, .project-card p { padding: 15px; text-align: left; }
  .project-card h3 { margin-bottom: 0; }
  .project-links { padding: 0 15px 15px; text-align: left; }
  .project-links a {
    text-decoration: none;
    color: var(--cor-destaque);
    margin-right: 10px; font-weight: bold;
  }
  .project-links span {
    display: block; font-size: 0.85em;
    color: #ccc; margin-bottom: 5px; font-style: italic;
  }

  /* CURRICULO */
  .curriculo-container {
    width: 100%; aspect-ratio: 1 / 1.41;
    border: 1px solid var(--cor-secundaria);
    border-radius: 8px; overflow: hidden;
    margin-bottom: 30px;
  }
  .curriculo-iframe { width: 100%; height: 100%; border: none; }
  .download-button, .whatsapp-button {
    display: inline-block;
    padding: 12px 25px;
    background-color: var(--cor-destaque);
    color: var(--cor-primaria);
    border: none; border-radius: 6px;
    cursor: pointer; font-weight: bold; font-size: 1em;
    text-decoration: none; transition: opacity 0.3s;
  }
  .whatsapp-button {
    display: block; width: 100%;
    max-width: 400px; margin: 0 auto;
    padding: 12px; text-align: center;
  }
  .download-button:hover, .whatsapp-button:hover { opacity: 0.85; }

  /* FOOTER */
  footer {
    text-align: center; padding: 20px;
    background-color: var(--cor-secundaria);
    margin-top: 40px;
  }

  /* MOBILE */
  @media (max-width: 768px) {
    .navbar {
      justify-content: flex-end;
      align-items: center;
      height: 80px;
      padding: 20px;
    }
    .hamburger-menu { display: block; }
    .nav-links {
      display: none;
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100vh;
      background-color: rgba(2,16,37,0.97);
      flex-direction: column;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }
    .nav-links.active { display: flex; }
    .nav-links li { margin: 20px 0; margin-right: 0; }
    .nav-links a { font-size: 1.8em; }
    .hamburger-menu.active .hamburger-line:nth-child(1) { transform: translateY(9px) rotate(45deg); }
    .hamburger-menu.active .hamburger-line:nth-child(2) { opacity: 0; }
    .hamburger-menu.active .hamburger-line:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }
    .intro-section { padding-top: 120px; min-height: auto; }
    .intro-text h1 { font-size: 2em; }
    .curriculo-container { aspect-ratio: auto; height: 600px; }
  }
  @media (max-width: 480px) {
    .intro-text h1 { font-size: 1.8em; }
  }
`;

/* ---- COMPONENTS ---- */

function Navbar() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => setOpen(false);

  return (
    <header>
      <nav className="navbar">
        <video autoPlay muted loop className="navbar-video">
          <source src="videos/intro.mp4" type="video/mp4" />
          <source src="videos/seu-video-loop.webm" type="video/webm" />
        </video>

        <ul className={`nav-links${open ? " active" : ""}`} id="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={handleLinkClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger-menu${open ? " active" : ""}`}
          id="hamburger-menu"
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>
    </header>
  );
}

function Intro() {
  return (
    <section id="intro" className="intro-section">
      <div className="intro-content">
        <img src="imgs/perfil.jpg" alt="Foto de Perfil de Lucas Lobo" className="profile-pic" />
        <div className="intro-text">
          <h1>Olá, eu sou Lucas Lobo</h1>
          <p>
            Sou estudante de Análise e Desenvolvimento de Sistemas e, paralelamente, foco meus
            estudos no desenvolvimento web full-stack. Minha paixão é construir soluções completas,
            combinando tecnologias de front-end (como React, JavaScript, HTML e CSS) com habilidades
            de back-end (usando Python e SQL). Meu objetivo principal é participar de projetos que me
            desafiem e agreguem conhecimento prático, permitindo-me crescer e ganhar experiência real
            na área.
          </p>
        </div>
      </div>
    </section>
  );
}

function Habilidades() {
  return (
    <section id="habilidades" className="content-section">
      <h2>Minhas Habilidades</h2>
      <div className="skills-container">
        {SKILLS.map((skill) => (
          <div className="skill-card" key={skill.title}>
            <div className="skill-icons">
              {skill.icons.map((icon) => (
                <img key={icon.alt} src={icon.src} alt={icon.alt} />
              ))}
            </div>
            <h3>{skill.title}</h3>
            <p>{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ img, title, desc, code, live, client }) {
  return (
    <div className="project-card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="project-links">
        {client && <span>Cliente: {client}</span>}
        {code && code !== "#" ? (
          <a href={code} target="_blank" rel="noopener noreferrer">
            Ver Código
          </a>
        ) : code === "#" ? (
          <a href="#" onClick={(e) => e.preventDefault()}>
            Ver Código
          </a>
        ) : null}
        {live && (
          <a href={live !== "#" ? live : undefined} target="_blank" rel="noopener noreferrer">
            Ver Online
          </a>
        )}
      </div>
    </div>
  );
}

function Projetos() {
  return (
    <section id="projetos" className="content-section">
      <h2>Projetos Anteriores</h2>
      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}

function Freelances() {
  return (
    <section id="freelance" className="content-section">
      <h2>Freelances Realizados</h2>
      <p style={{ marginBottom: 30 }}>
        Projetos desenvolvidos para clientes reais, focados em conversão e presença digital.
      </p>
      <div className="projects-grid">
        {FREELANCES.map((f) => (
          <ProjectCard key={f.title} {...f} />
        ))}
      </div>
    </section>
  );
}

function Curriculo() {
  return (
    <section id="curriculo" className="content-section">
      <h2>Meu Currículo</h2>
      <p style={{ marginBottom: 30 }}>
        Visualize meu currículo completo abaixo ou clique no botão para baixar.
      </p>
      <div className="curriculo-container">
        <iframe
          src="doc/Currículo - Lucas Lobo.pdf"
          title="Currículo Lucas Lobo"
          className="curriculo-iframe"
        >
          Seu navegador não suporta a visualização de PDFs.{" "}
          <a href="doc/Lucas Lobo.pdf" target="_blank" rel="noopener noreferrer">
            Clique aqui para baixar o PDF
          </a>
          .
        </iframe>
      </div>
      <a
        href="doc/Lucas Lobo.pdf"
        className="download-button"
        download="Curriculo_Lucas_Lobo.pdf"
      >
        Baixar Currículo (PDF)
      </a>
    </section>
  );
}

function Certificados() {
  return (
    <section id="certificados" className="content-section">
      <h2>Meus Certificados</h2>
      <div className="projects-grid">
        {CERTIFICATES.map((c) => (
          <div className="project-card" key={c.title}>
            <a href={c.href} target="_blank" rel="noopener noreferrer">
              <img src={c.img} alt={c.title} />
            </a>
            <h3>{c.title}</h3>
            {c.issuer && <p>Emitido por: {c.issuer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Contato() {
  return (
    <section id="contato" className="content-section">
      <h2>Entre em Contato</h2>
      <p
        style={{
          marginBottom: 30,
          maxWidth: 600,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Clique no botão abaixo para me enviar uma mensagem direta no WhatsApp. Ficarei feliz em
        conversar!
      </p>
      <a
        href="https://wa.me/5511999998888"
        className="whatsapp-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        Chamar no WhatsApp
      </a>
    </section>
  );
}

/* ---- APP ---- */
export default function App() {
  return (
    <>
      <style>{css}</style>
      <Navbar />
      <main>
        <Intro />
        <Habilidades />
        <Projetos />
        <Freelances />
        <Curriculo />
        <Certificados />
        <Contato />
      </main>
      <footer>
        <p>&copy; 2025 Lucas Lobo. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}