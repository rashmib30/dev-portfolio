"use client";

import Navbar from "./components/navbar";
import Reveal from "./components/reveal";
import ThemeToggle from "./components/themetoggle";

type Project = {
  title: string;
  description: string;
  image: string;
  link: string;
};

const projects = [
  {
    title: "LLM Knowledge Assistant",
    description:
      "An AI assistant that answers questions using private documents with retrieval and embeddings.",
    image: "/project1.jpg",
    link: "https://github.com/yourname/project-one",
  },
  {
    title: "RAG Search System",
    description:
      "A semantic search prototype combining vector search with generation.",
    image: "/project2.png",
    link: "https://github.com/yourname/project-two",
  },
  {
    title: "Model Monitoring Tool",
    description:
      "A lightweight system for tracking model metrics, drift, and evaluation.",
    image: "/project3.png",
    link: "https://github.com/yourname/project-three",
  },
];

const skills = [
  {
    title: "Machine Learning Engineering",
    description:
      "Designing, training, and deploying machine learning models with a focus on real-world performance.",
    link: "https://www.deeplearning.ai/",
  },
  {
    title: "Applied AI & LLMs",
    description:
      "Building intelligent systems using large language models, embeddings, and retrieval techniques.",
    link: "https://www.promptingguide.ai/",
  },
  {
    title: "Data & Model Pipelines",
    description:
      "Creating data pipelines, evaluation workflows, and monitoring for long-term model reliability.",
    link: "https://mlops.community/",
  },
];

const skills1 = [
  {
    title: "Machine Learning Engineering",
    description:
      "Designing, training, and deploying machine learning models with a focus on real-world performance.",
    link: "https://www.deeplearning.ai/",
  },
  {
    title: "Applied AI & LLMs",
    description:
      "Building intelligent systems using large language models, embeddings, and retrieval techniques.",
    link: "https://www.promptingguide.ai/",
  },
  {
    title: "Data & Model Pipelines",
    description:
      "Creating data pipelines, evaluation workflows, and monitoring for long-term model reliability.",
    link: "https://mlops.community/",
  },
];
export default function Home() {
  return (
    <main
      id="home"
      className="noise px-6 md:px-24 max-w-7xl mx-auto relative z-10"
    >
      <div className="flex justify-between items-center">
        <Navbar />
        <ThemeToggle />
      </div>

      {/* HERO */}
      <Reveal>
        <section className="min-h-[70vh] flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl md:text-8xl font-light tracking-tight">
            <b>Arun Balaji M</b>
          </h1>

          <div className="mt-6 h-px w-24 bg-black animate-pulse" />

          <p className="mt-8 max-w-xl text-gray-600 text-lg">
            AI Engineer focused on building practical, reliable, and
            thoughtfully designed intelligent systems.
          </p>
        </section>{" "}
      </Reveal>

      {/* WHAT I DO */}
      <section className="mt-32 max-w-4xl">
        <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-10">
          What I Do
        </h2>

        <div className="grid md:grid-cols-3 gap-20">
          {skills1.map((skill1, index) => (
            <Reveal key={index}>
              <div>
                <h3 className="text-lg mb-3">{skill1.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {skill1.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="
  mt-32
  bg-black text-white
  dark:bg-white dark:text-black
  py-24
  w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]
  transition-colors duration-500
"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-24">
          <h2 className="text-sm uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-16">
            Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <Reveal key={index}>
                <a
                  href={skill.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
  group
  bg-black text-white
  dark:bg-white dark:text-black
  p-8 rounded-card
  transition
  flex flex-col justify-between min-h-[260px]
"
                >
                  <div className="text-xs uppercase tracking-widest text-gray-400">
                    {skill.title}
                  </div>

                  <div className="mt-4 text-3xl font-light">{skill.title}</div>

                  <p className="mt-6 text-sm text-gray-300 dark:text-gray-600 leading-relaxed mb-6">
                    {skill.description}
                  </p>

                  <span
                    className="
  mt-auto
  text-sm
  text-gray-400 dark:text-gray-500
  opacity-0
  group-hover:opacity-100
  transition-opacity
"
                  >
                    <span className="inline-block group-hover:translate-x-1 transition-transform">
                      Learn more →
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mt-40 scroll-mt-24">
        <h2 className="text-3xl font-light mb-12">My Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Reveal key={index}>
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="
  group
  rounded-card
  bg-white
  transition-colors
"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden rounded-card">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover block grayscale group-hover:grayscale-0 transition duration-500 scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg mb-2">{project.title}</h3>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 text-sm opacity-0 group-hover:opacity-100 transition">
                    Open →
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mt-32 max-w-2xl">
        <h2 className="text-sm uppercase tracking-widest text-gray-500">
          About Me
        </h2>

        <p className="mt-6 text-gray-700 leading-relaxed">
          I’m an AI engineer focused on building practical, trustworthy systems.
          I enjoy working at the intersection of machine learning, software
          engineering, and product thinking.
        </p>

        <p className="mt-4 text-gray-700 leading-relaxed">
          My approach emphasizes clarity, evaluation, and long-term
          maintainability over quick demos or hype-driven solutions.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mt-32 mb-24">
        <h2 className="text-sm uppercase tracking-widest text-gray-500">
          Contact
        </h2>

        <p className="mt-6 text-gray-700">
          Feel free to reach out if you want to collaborate or just say hello.
        </p>

        <p className="mt-4">
          <a
            href="mailto:you@email.com"
            className="underline underline-offset-4 hover:text-gray-600"
          >
            you@email.com
          </a>
        </p>
      </section>
    </main>
  );
}
