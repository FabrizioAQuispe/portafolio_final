"use client";

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { Mail, Phone, Github, Linkedin, ExternalLink, Code, Database, Server, Smartphone } from 'lucide-react';

const Portfolio = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Fabrizio Alekzander Quispe Rueda",
        "jobTitle": "Desarrollador Full Stack",
        "description": "Desarrollador Full Stack especializado en C#, .NET Core, React y SQL Server con 3+ años de experiencia",
        "url": "https://fabrizioquispe.com",
        "email": "alekzander.fabrizio@gmail.com",
        "telephone": "+51964010973",
        "address": {
            "@type": "PostalAddress",
            "addressCountry": "PE",
            "addressRegion": "Lima"
        },
        "alumniOf": [
            {
                "@type": "EducationalOrganization",
                "name": "Universidad UTP",
                "description": "Ingeniería de Sistemas"
            },
            {
                "@type": "EducationalOrganization", 
                "name": "SENATI",
                "description": "Desarrollador de Software"
            }
        ],
        "knowsAbout": [
            "Desarrollo Full Stack",
            "C# .NET Core",
            "React",
            "Next.js", 
            "SQL Server",
            "JavaScript",
            "APIs REST",
            "Android Development"
        ],
        "workExample": [
            {
                "@type": "CreativeWork",
                "name": "Sistema de Control de Inventarios",
                "description": "Sistema completo para gestión de productos y materiales",
                "programmingLanguage": "C#"
            },
            {
                "@type": "CreativeWork",
                "name": "Página Web Corporativa Brisas del Titicaca",
                "description": "Sitio web corporativo con Next.js",
                "url": "https://brisasdeltiticaca.com.pe"
            }
        ]
    };

    const projects = [
        {
            title: "Sistema de Control de Inventarios",
            description: "Sistema completo para gestión de productos, materiales y reportes de almacén con interfaz intuitiva y base de datos optimizada.",
            tech: ["C#", "SQL Server", "Windows Forms", "Crystal Reports"],
            category: "desktop",
            company: "Brisas del Titicaca",
            slug: "sistema-control-inventarios"
        },
        {
            title: "Página Web Corporativa",
            description: "Desarrollo e implementación de sitio web corporativo con diseño responsivo y optimización SEO.",
            tech: ["Next.js", "React", "CSS3", "JavaScript"],
            category: "web",
            link: "https://brisasdeltiticaca.com.pe",
            company: "Brisas del Titicaca",
            slug: "pagina-web-corporativa"
        },
        {
            title: "Aplicación Móvil VIPAC",
            description: "Contribución al desarrollo de aplicación móvil para servicios de viajes con integración de APIs REST.",
            tech: ["Android Studio", "Java", ".NET Core", "Oracle"],
            category: "mobile",
            link: "https://play.google.com/store/apps/details?id=coom.cool.guias_trasladistass_androiidess",
            company: "Viajes Pacífico",
            slug: "aplicacion-movil-vipac"
        },
        {
            title: "APIs REST Empresariales",
            description: "Desarrollo de APIs robustas para integración de sistemas y mejora de interoperabilidad.",
            tech: ["C#", ".NET Core", "SQL Server", "Postman"],
            category: "api",
            company: "Jazani Consultora",
            slug: "apis-rest-empresariales"
        }
    ];

    const skills = [
        {
            category: "Frontend",
            icon: <Code className="w-6 h-6" />,
            techs: ["React", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "JsonWebToken"]
        },
        {
            category: "Backend",
            icon: <Server className="w-6 h-6" />,
            techs: ["C#", ".NET Core", "NestJS", "API REST", "Node.js"]
        },
        {
            category: "Base de Datos",
            icon: <Database className="w-6 h-6" />,
            techs: ["SQL Server", "Oracle", "MySQL", "Prisma", "Procedimientos Almacenados"]
        },
        {
            category: "Mobile & Tools",
            icon: <Smartphone className="w-6 h-6" />,
            techs: ["Android Studio", "Git/GitHub", "Postman", "Visual Studio", "Linux/Windows Server"]
        }
    ];

    const experience = [
        {
            role: "Analista de Sistemas",
            company: "Brisas del Titicaca",
            period: "Mayo 2024 - Agosto 2025",
            description: "Desarrollo de sistemas de análisis contable, control de inventarios y optimización de bases de datos para mejorar eficiencia operacional."
        },
        {
            role: "Desarrollador Android",
            company: "Viajes Pacífico",
            period: "Julio 2022 - Marzo 2023",
            description: "Desarrollo de funcionalidades móviles, implementación de APIs REST y publicación exitosa en Google Play Store."
        },
        {
            role: "Full Stack Developer",
            company: "Jazani Consultora Ambiental",
            period: "Marzo 2022 - Julio 2022",
            description: "Desarrollo de interfaces aplicando principios SOLID y creación de APIs personalizadas para clientes empresariales."
        }
    ];

    return (
        <>
            <Head>
                <title>Fabrizio Quispe - Desarrollador Full Stack | C# .NET React SQL Server</title>
                <meta name="description" content="Desarrollador Full Stack especializado en C#, .NET Core, React y SQL Server. 3+ años creando sistemas empresariales, APIs REST y aplicaciones web en Lima, Perú." />
                <meta name="keywords" content="desarrollador full stack, programador C#, .NET Core, React, Next.js, SQL Server, APIs REST, desarrollador Lima Perú, sistemas empresariales" />
                <meta name="author" content="Fabrizio Alekzander Quispe Rueda" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://fabrizioquispe.com" />
                
                {/* Open Graph */}
                <meta property="og:title" content="Fabrizio Quispe - Desarrollador Full Stack" />
                <meta property="og:description" content="Desarrollador Full Stack con 3+ años de experiencia en C#, .NET Core, React y SQL Server. Especializado en sistemas empresariales." />
                <meta property="og:url" content="https://fabrizioquispe.com" />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="es_PE" />
                <meta property="og:site_name" content="Fabrizio Quispe Portfolio" />
                
                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Fabrizio Quispe - Desarrollador Full Stack" />
                <meta name="twitter:description" content="Especializado en C#, .NET Core, React y SQL Server con 3+ años de experiencia" />
                
                {/* Structured Data */}
                <script 
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
                
                {/* Additional SEO */}
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta httpEquiv="Content-Language" content="es" />
                <meta name="geo.region" content="PE-LIM" />
                <meta name="geo.placename" content="Lima, Perú" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
                {/* Navigation */}
                <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10" role="navigation" aria-label="Navegación principal">
                    <div className="max-w-6xl mx-auto px-6 py-4">
                        <div className="flex justify-between items-center">
                            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                Fabrizio Quispe
                            </div>
                            <div className="hidden md:flex space-x-8">
                                {['Inicio', 'Sobre Mí', 'Habilidades', 'Proyectos', 'Experiencia', 'Contacto'].map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => setActiveSection(item.toLowerCase().replace(' ', ''))}
                                        className="hover:text-blue-400 transition-colors relative group"
                                        aria-label={`Ir a sección ${item}`}
                                    >
                                        {item}
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full"></span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <header className="pt-24 pb-20 px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <div className="text-center mb-12">
                                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    Desarrollador Full Stack
                                </h1>
                                <h2 className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                                    Especialista en <strong>C#, .NET Core, React y SQL Server</strong> con <span className="text-blue-400 font-semibold">3+ años de experiencia</span> creando sistemas empresariales escalables
                                </h2>
                                <div className="flex flex-wrap justify-center gap-4 mb-12" role="list" aria-label="Tecnologías principales">
                                    <span className="px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 text-blue-300" role="listitem">
                                        C# / .NET Core
                                    </span>
                                    <span className="px-4 py-2 bg-green-500/20 rounded-full border border-green-400/30 text-green-300" role="listitem">
                                        React / Next.js
                                    </span>
                                    <span className="px-4 py-2 bg-purple-500/20 rounded-full border border-purple-400/30 text-purple-300" role="listitem">
                                        SQL Server
                                    </span>
                                    <span className="px-4 py-2 bg-orange-500/20 rounded-full border border-orange-400/30 text-orange-300" role="listitem">
                                        APIs REST
                                    </span>
                                </div>
                                <div className="flex justify-center space-x-6">
                                    <a href="mailto:alekzander.fabrizio@gmail.com"
                                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors"
                                        aria-label="Enviar email a Fabrizio Quispe">
                                        <Mail className="w-5 h-5" aria-hidden="true" />
                                        Contáctame
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* About Section */}
                <section className="py-20 px-6 bg-blue-800/50" id="sobre-mi" aria-labelledby="about-heading">
                    <div className="max-w-6xl mx-auto">
                        <h2 id="about-heading" className="text-4xl font-bold text-center mb-12">Sobre Mí</h2>
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <p className="text-lg text-blue-100 mb-6 leading-relaxed">
                                    Soy un <strong>desarrollador Full Stack especializado en crear soluciones empresariales eficientes</strong>.
                                    Mi experiencia abarca desde sistemas de escritorio hasta aplicaciones web modernas y APIs robustas usando tecnologías como <strong>C#, .NET Core, React y SQL Server</strong>.
                                </p>
                                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                                    Durante transiciones profesionales, me dedico al <strong>aprendizaje continuo</strong> y desarrollo de proyectos
                                    personales que integran tecnologías móviles, web y administración de bases de datos para mantenerme actualizado con las últimas tendencias del desarrollo de software.
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-blue-400 mb-2">3+</div>
                                        <div className="text-gray-400">Años de Experiencia</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-green-400 mb-2">4+</div>
                                        <div className="text-gray-400">Proyectos Completados</div>
                                    </div>
                                </div>
                            </div>
                            <aside className="relative">
                                <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                                    <h3 className="text-xl font-semibold mb-4 text-blue-400">Educación</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="font-semibold">Ingeniería de Sistemas e Informática</div>
                                            <div className="text-gray-400">Universidad UTP (En curso)</div>
                                        </div>
                                        <div>
                                            <div className="font-semibold">Desarrollador de Software</div>
                                            <div className="text-gray-400">SENATI (2018-2021)</div>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section className="py-20 px-6" id="habilidades" aria-labelledby="skills-heading">
                    <div className="max-w-6xl mx-auto">
                        <h2 id="skills-heading" className="text-4xl font-bold text-center mb-12">Habilidades Técnicas</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {skills.map((skill) => (
                                <article key={skill.category}
                                    className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all hover:scale-105">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="text-blue-400" aria-hidden="true">{skill.icon}</div>
                                        <h3 className="text-xl font-semibold">{skill.category}</h3>
                                    </div>
                                    <ul className="flex flex-wrap gap-2" role="list">
                                        {skill.techs.map((tech) => (
                                            <li key={tech}
                                                className="px-3 py-1 bg-gray-700/50 rounded-full text-sm text-gray-300">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <section className="py-20 px-6 bg-white/5" id="proyectos" aria-labelledby="projects-heading">
                    <div className="max-w-6xl mx-auto">
                        <h2 id="projects-heading" className="text-4xl font-bold text-center mb-12">Proyectos Destacados</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {projects.map((project) => (
                                <article key={project.title}
                                    className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all group">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors">
                                            {project.title}
                                        </h3>
                                        {project.link && (
                                            <a href={project.link}
                                                className="text-gray-400 hover:text-blue-400 transition-colors"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Ver ${project.title} (abre en nueva ventana)`}>
                                                <ExternalLink className="w-5 h-5" aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                                    <div className="text-sm text-blue-400 mb-4 font-medium">{project.company}</div>
                                    <ul className="flex flex-wrap gap-2" role="list" aria-label="Tecnologías utilizadas">
                                        {project.tech.map((tech) => (
                                            <li key={tech}
                                                className="px-2 py-1 bg-blue-500/20 rounded text-sm text-blue-300 border border-blue-400/30">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Experience Section */}
                <section className="py-20 px-6" id="experiencia" aria-labelledby="experience-heading">
                    <div className="max-w-4xl mx-auto">
                        <h2 id="experience-heading" className="text-4xl font-bold text-center mb-12">Experiencia Profesional</h2>
                        <div className="space-y-8">
                            {experience.map((exp, index) => (
                                <article key={exp.role}
                                    className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 relative">
                                    <div className="absolute -left-3 top-8 w-6 h-6 bg-blue-500 rounded-full border-4 border-slate-900" aria-hidden="true"></div>
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-blue-400">{exp.role}</h3>
                                            <div className="text-lg text-white">{exp.company}</div>
                                        </div>
                                        <time className="text-gray-400 md:text-right">{exp.period}</time>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-16 lg:py-20 px-4 md:px-6 bg-slate-800/30" id="contacto" aria-labelledby="contact-heading">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 id="contact-heading" className="text-3xl md:text-4xl font-bold mb-6 md:mb-8">¿Trabajamos Juntos?</h2>
                        <p className="text-lg md:text-xl text-slate-300 mb-8 md:mb-12 max-w-2xl mx-auto">
                            Siempre estoy interesado en nuevos proyectos y oportunidades de desarrollo de software.
                            Si necesitas un <strong>desarrollador Full Stack especializado en C# y React</strong>, hablemos.
                        </p>
                        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 md:gap-6 mb-8 md:mb-12">
                            <a href="mailto:alekzander.fabrizio@gmail.com"
                                className="flex items-center justify-center gap-3 bg-slate-700/60 hover:bg-slate-600/60 px-4 md:px-6 py-3 md:py-4 rounded-xl transition-colors backdrop-blur-sm border border-slate-600/50"
                                aria-label="Enviar email">
                                <Mail className="w-5 md:w-6 h-5 md:h-6 text-cyan-400" aria-hidden="true" />
                                <span className="text-sm md:text-base">alekzander.fabrizio@gmail.com</span>
                            </a>
                            <a href="tel:+51964010973"
                                className="flex items-center justify-center gap-3 bg-slate-700/60 hover:bg-slate-600/60 px-4 md:px-6 py-3 md:py-4 rounded-xl transition-colors backdrop-blur-sm border border-slate-600/50"
                                aria-label="Llamar por teléfono">
                                <Phone className="w-5 md:w-6 h-5 md:h-6 text-emerald-400" aria-hidden="true" />
                                <span className="text-sm md:text-base">+51 964010973</span>
                            </a>
                        </div>
                        <div className="flex justify-center space-x-6">
                            <a href="https://github.com/FabrizioAQuispe"
                                className="text-slate-400 hover:text-white transition-colors transform hover:scale-110"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Ver perfil de GitHub (abre en nueva ventana)">
                                <Github className="w-7 md:w-8 h-7 md:h-8" aria-hidden="true" />
                            </a>
                            <a href="https://www.linkedin.com/in/fabrizio-alekzander-quispe-rueda-668425354"
                                className="text-slate-400 hover:text-cyan-400 transition-colors transform hover:scale-110"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Ver perfil de LinkedIn (abre en nueva ventana)">
                                <Linkedin className="w-7 md:w-8 h-7 md:h-8" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-6 md:py-8 px-4 md:px-6 border-t border-slate-800">
                    <div className="max-w-6xl mx-auto text-center text-slate-400">
                        <p className="text-sm md:text-base">
                            &copy; 2025 <strong>Fabrizio Alekzander Quispe Rueda</strong> - Desarrollador Full Stack en Lima, Perú. 
                            Construido con Next.js y Tailwind CSS.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default Portfolio;