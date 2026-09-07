// AboutPage.jsx
import React from "react";
import PagewithSidePanel from "../PagewithSidePanel.jsx";

const AboutPage = () => {
  return (
    <>
      <div className="title"></div>
      <PagewithSidePanel
        sections={[
            {
              imageSrc: "/images/About.png",
              title: "Introduction",
              header: "Ron Cedric B. Geronimo",
              subheader: "Frontend Developer / 3D Web Developer / Software Engineer",
              content: [
                "Bachelor of Science in Computer Science | Intelligent Systems",
                "De La Salle University - Dasmariñas | 2021-2025 ",
                "I am a Frontend Developer and Software Engineer with a strong foundation in modern frontend development and a passion for creating responsive, interactive, and user-centered web experiences. I specialize in building clean, maintainable interfaces with a focus on performance, usability, and meaningful user experiences. I also have a particular interest in interactive and 3D web development.",
                "I develop projects using React, Next.js, TypeScript, JavaScript, HTML, CSS, SASS, Bootstrap, Three.js, React Three Fiber, Drei, GSAP, and other modern frontend technologies. I'm also knowledgeable in backend development and software engineering, working with technologies such as Python, PHP, Laravel, and C#, as well as scientific computing and data analysis using NumPy, Pandas, SciPy, and Matplotlib. Alongside development, I use Blender and Figma for 3D modeling, visual design, wireframing, and interface planning.",
                "Currently, I am seeking opportunities to gain professional experience, contribute to real-world projects, and continue developing my skills as a frontend developer and software engineer. I am passionate about continuous learning and building effective web applications with clean code, intuitive interfaces, and seamless user experiences. I continuously explore new technologies and approaches to make web applications more engaging, maintainable, and impactful.",
              ],
              variant: "profile",
              resumeHref: "/RonCedricGeronimo_Resume.pdf",
            },
            {
              imageSrc: "/images/About2.png",
              content: [
                "Web development and software development is not a one-man job, it requires a collaboration effort to achieve success. That is why, when working in a team, I take an interdependent and active approach, which is contributing ideas while keeping open to feedback and fresh ideas. More importantly, I approach development with a focus on problem-solving, clarity, and continuous improvement. This ensures that each solution I contribute is both efficient and maintainable. When facing challenges such as bugs, tight deadlines, or differing opinions, it is very important for me to remain adaptable and focused on solutions because it allows me to concentrate on resolving issues and keep the team aligned. Through collaboration, I have learned the importance of teamwork, effective communication, and the ability to grow by learning from others' experiences and insights."
              ],
            },
            {
              imageSrc: "/images/About3.png",
              content: [
                "I am exploring 3D web development as a way to build immersive web experiences that blend interactivity with visual storytelling. I aim to design interfaces that go beyond traditional layouts, offering users more engaging and memorable interactions. The use of 3D introduces depth into the browser which includes rotations, zooms, and animations that transform static pages dynamically.",
                "I am particularly inspired by games, cinematic environments, and story-based design, where each element contributes to a larger experience. I combine design and development by creating 3D assets in Blender and integrating them into the web using modern frontend technologies. Through this approach, users feel curious, immersed, and connected to the interface in a more meaningful way. While I have a strong interest in 3D, I remain equally capable of developing clean and responsive traditional interfaces, which adapts my approach based on project needs."
              ],
            },
          ]}
      />
    </>
  );
};

export default AboutPage;
