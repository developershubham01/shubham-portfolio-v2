import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import GradientSpheres from "../components/GradientSpheres";
import { LinkItems } from "../constants"
import { Alien } from "../components/models/Alien.jsx"
import TitleHeader from "../components/TitleHeader";
import gsap from 'gsap'
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger)

const About = () => {
    useGSAP(() => {
        gsap.from(".card", {
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 0.8,
            ease: "power3.inOut",
            scrollTrigger: {
                trigger: "#about",
                start: "top 80%",
                markers: false
            }
        })
    }, [])

    return (
        <section id="about" className="relative py-20 px-5 md:px-10 lg:px-20 overflow-hidden">
            <GradientSpheres
                sphere1Class="about-gradient-sphere about-sphere-1"
                sphere2Class="about-gradient-sphere about-sphere-2"
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <TitleHeader
                    title="About Me"
                    number="01"
                    text="Java Full-Stack Developer ||Aspiring Software Engineer"
                />

                <div className="mt-10 md:mt-20">
                    <div className="grid grid-cols-12 gap-5">
                        {/* Main Content Card */}
                        <div className="col-span-12 md:col-span-7">
                            <div className="bg-black-300 rounded-2xl p-7 w-full h-full">
                                <div className="relative">
                                    {/* Gradient background for the icon */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 rounded-full blur-md opacity-30 w-16 h-16 md:w-32 md:h-32"></div>

                                    {/* SVG with gradient fill */}
                                    <svg
                                        className="w-16 h-16 md:w-32 md:h-32 relative z-10"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <defs>
                                            <linearGradient id="javaFsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#F97316" /> {/* orange-500 */}
                                                <stop offset="100%" stopColor="#2563EB" /> {/* blue-600 */}
                                            </linearGradient>
                                        </defs>
                                        <path
                                            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 
                                               10 10 10-4.48 10-10S17.52 2 12 2zm0 
                                               3c1.66 0 3 1.34 3 3s-1.34 3-3 
                                               3-3-1.34-3-3 1.34-3 3-3zm0 
                                               14c-2.5 0-4.71-1.28-6-3.22.03-1.99 
                                               4-3.08 6-3.08s5.97 1.09 6 3.08C16.71 
                                               17.72 14.5 19 12 19z"
                                            stroke="url(#javaFsGradient)"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="mt-5">
                                    <h1 className="text-blue-50 text-3xl md:text-5xl font-medium">
                                       Shubham Sharma
                                    </h1>
                                    <p className="text-lg md:text-2xl mt-2">
                                        Student @ St. Wilfred’s || MCA in Computer Applications ’27 ||
                                        Java Full-Stack Developer experienced in building scalable web
                                        applications with robust backend systems and interactive user
                                        interfaces. Skilled in combining Spring Boot, Hibernate, and
                                        REST APIs with modern frontend frameworks like React 
                                        to deliver complete end-to-end solutions.
                                    </p>

                                    {/* Tech Stack Highlights */}
                                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="tech-card">
                                            <h3 className="gradient-title text-xl font-medium">Backend Expertise</h3>
                                            <p className="mt-2">
                                                Java · Spring Boot · Hibernate/JPA · Microservices ·
                                                REST & GraphQL APIs · JDBC · Multithreading · Maven/Gradle
                                            </p>
                                        </div>
                                        <div className="tech-card">
                                            <h3 className="gradient-title text-xl font-medium">Frontend & Tools</h3>
                                            <p className="mt-2">
                                                React.js · Angular.js · TypeScript · HTML5/CSS3 · 
                                                Tailwind  · JSP/Thymeleaf
                                            </p>
                                        </div>
                                        <div className="tech-card">
                                            <h3 className="gradient-title text-xl font-medium">Databases & Cloud</h3>
                                            <p className="mt-2">
                                                MySQL · PostgreSQL · MongoDB · CI/CD Pipelines
                                            </p>
                                        </div>
                                    </div>

                                    {/* Resume CTA */}
                                    <div className="mt-8" id="resume">
                                        <a
                                            href="/images/shubham_cv.pdf"
                                            download
                                            className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-md transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                            Download Resume
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3D Model Card */}
                        <div className="col-span-12 md:col-span-5">
                            <div className="bg-[#C8D751] hover:cursor-grab rounded-2xl w-full h-60 md:h-full">
                                <div className="w-full h-full">
                                    <Canvas>
                                        <ambientLight />
                                        <OrbitControls enableZoom={false} />
                                        <Alien
                                            scale={2}
                                            position={[0, -5.5, 0]}
                                            rotation={[0, -0.5, 0]}
                                        />
                                    </Canvas>
                                </div>
                            </div>
                        </div>

                        {/* Skill Cards */}
                        <div className="card col-span-12 md:col-span-6">
                            <div className="bg-black-300 rounded-2xl p-7 w-full h-full">
                                <div className="flex flex-col h-full justify-center gap-2">
                                    <h1 className="gradient-title text-2xl md:text-3xl font-medium">
                                        Full-Stack Development
                                    </h1>
                                    <p className="md:text-xl">
                                        Developing complete web solutions from frontend to backend,
                                        integrating React UIs with Spring Boot APIs 
                                        and secure databases.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="card col-span-12 md:col-span-6">
                            <div className="bg-black-300 rounded-2xl p-7 w-full h-full">
                                <div className="flex flex-col h-full justify-center gap-2">
                                    <h1 className="gradient-title text-2xl md:text-3xl font-medium">
                                        Cloud & DevOps
                                    </h1>
                                    <p className="md:text-xl">
                                        Implementing CI/CD pipelines, containerized deployments
                                        (Docker/Kubernetes), and leveraging AWS for secure and scalable solutions.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Motivational Card */}
                        <div className="md:col-span-4 col-span-12 row-span-4">
                            <div className="bg-black-300 rounded-2xl p-7 w-full h-full">
                                <div className="flex flex-col justify-between h-full">
                                    <h1 className="gradient-title md:text-5xl text-3xl font-bold py-2">
                                        CODE JAVA!
                                    </h1>
                                    <h1 className="gradient-title md:text-5xl text-3xl font-bold py-2">
                                        BUILD FULL-STACK!
                                    </h1>
                                    <h1 className="gradient-title md:text-5xl text-3xl font-bold py-2">
                                        SCALE SYSTEMS!
                                    </h1>
                                </div>
                            </div>
                        </div>

                        {/* Link Items */}
                        {LinkItems.map((item, index) => (
                            <a href={item.href} target="_blank" className="md:col-span-4 col-span-12 row-span-2" key={index}>
                                <div>
                                    <div className="bg-black-300 rounded-2xl p-7 w-full h-full group cursor-pointer">
                                        <div className="flex justify-between items-center h-full">
                                            <div className="flex items-center md:gap-5">
                                                <img src={item.icon} alt={item.icon} />
                                                <h1 className="gradient-title md:text-3xl text-xl md:m-0 ms-5 font-medium">
                                                    {item.name}
                                                </h1>
                                            </div>
                                            <div className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform">
                                                <img
                                                    src="/images/arrowupright.svg"
                                                    alt="arrow-up"
                                                    className="md:scale-100 scale-50"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
