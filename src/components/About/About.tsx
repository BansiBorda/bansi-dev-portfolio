import { Container } from "./styles";
import bansi from "../../assets/bansi.jpg"
import express from "../../assets/express-js.svg"
import mongo from "../../assets/mongodb.svg"
import nodejs from "../../assets/nodejs.svg";
import shopify from "../../assets/shopify.svg";
import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
// import nodeIcon from "../../assets/node-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import vueIcon from "../../assets/vue-icon.svg";
import boostrapIcon from "../../assets/bootstrap-icon.svg";
import mysqlIcon from "../../assets/mysql-icon.svg";
import sassIcon from "../../assets/sass-icon.svg";
import { Fade } from 'react-awesome-reveal';
export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <Fade animateIn="fadeInLeft">
          <h2>About me</h2>
        </Fade>
        <Fade animateIn="fadeInLeft" delay={0.1 * 1000}>
          <p>
          Full Stack Developer with 3+ years of experience building scalable, high-performance applications using React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB/MySQL. Skilled in modular UI architecture, REST API development, real-time communication, and performance optimization.
             </p>
        </Fade>
        <Fade animateIn="fadeInLeft" delay={0.2 * 1000} style={{ marginTop: "2rem", marginBottom: "2rem" }}>
          <p>
          Strong analytical and problem-solving abilities with a proven track record of improving load times, enhancing code quality, and delivering secure, production-ready solutions in Agile environments.
          </p>
        </Fade>
        <Fade animateIn="fadeInLeft" delay={0.3 * 1000}>
          <p>
          Experienced in implementing reusable UI components, integrating WebSockets for real-time features, and collaborating with UI/UX, QA, and product teams to deliver pixel-perfect, production-ready releases.
          </p>
        </Fade>
        <Fade animateIn="fadeInLeft" delay={400}>
          <div className="education">
            <h3>Education:</h3>
            <h4>Bachelor of Computer Applications (BCA)</h4>
            <p>SDJ International College | 2020 – 2023</p>
            <p>Surat</p>
          </div>
        </Fade>
        <Fade animateIn="fadeInLeft" delay={550}>
          <div className="experience">
             <h3>Experience:</h3>
             <h4>Full Stack Developer</h4>
             <p>Zylate Infotech | Jul 2023 – Present</p>
             <p>Surat, India</p>
             <br />
             <h4>Full Stack Developer</h4>
             <p>SkyTouch Infotech | Apr 2022 – Jun 2023</p>
             <p>Surat, India</p>
          </div>
        </Fade>
        <Fade animateIn="fadeInLeft" delay={700}>
          <div className="languages">
            <h3>Languages:</h3>
            <p>English (Professional), Hindi (Native), Gujarati (Native)</p>
          </div>
        </Fade>

        <Fade animateIn="fadeInLeft" delay={0.4 * 1000}>
          <h3>Here are my main skills:</h3>
        </Fade>
        <div className="hard-skills">
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.12 * 1000}>
              <img src={reactIcon} alt="React.js" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.13 * 1000}>
              <img src={jsIcon} alt="JavaScript" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.14 * 1000}>
              <img src={typescriptIcon} alt="TypeScript" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.15 * 1000}>
              <img src={nodejs} alt="Node.js" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.16 * 1000}>
              <img src={express} alt="Express.js" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.17 * 1000}>
              <img src={mongo} alt="MongoDB" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.18 * 1000}>
              <img src={mysqlIcon} alt="MySQL" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.19 * 1000}>
              <img src={htmlIcon} alt="HTML5" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.20 * 1000}>
              <img src={cssIcon} alt="CSS3" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.21 * 1000}>
              <img src={sassIcon} alt="SCSS" />
            </Fade>
          </div>
          <div className="hability">
            <Fade animateIn="fadeInUp" delay={0.22 * 1000}>
              <img src={boostrapIcon} alt="Bootstrap" />
            </Fade>
          </div>
        </div>
      </div>
      <div className="about-image">
        <Fade animateIn="fadeInRight" delay={0.21 * 1000}>
          <img src={bansi} alt="Bansi Borda" />
        </Fade>
      </div>
    </Container>
  )
}
