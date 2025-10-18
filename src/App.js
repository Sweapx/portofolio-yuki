import React, { useState, useEffect, useRef } from 'react';

// === Komponen Ikon (SVG) ===
// Ikon sederhana untuk tautan eksternal dan media sosial
const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block ml-1">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

// === Komponen Canvas Partikel ===
// Komponen ini mengelola semua logika untuk animasi latar belakang canvas
const ParticleCanvas = () => {
    const canvasRef = useRef(null);
    const particlesArray = useRef([]);
    const mouse = useRef({ x: null, y: null, radius: 150 });

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Atur ukuran canvas sesuai jendela
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        // Class untuk membuat partikel individu
        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = '#8C8C8C';
                ctx.fill();
            }

            update() {
                if (this.x > canvas.width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.directionY = -this.directionY;
                }
                
                // Cek deteksi tabrakan dengan mouse
                let dx = mouse.current.x - this.x;
                let dy = mouse.current.y - this.y;
                let distance = Math.sqrt(dx*dx + dy*dy);
                if (distance < mouse.current.radius + this.size){
                    if(mouse.current.x < this.x && this.x < canvas.width - this.size * 10){
                        this.x += 10;
                    }
                    if(mouse.current.x > this.x && this.x > this.size * 10){
                        this.x -= 10;
                    }
                    if(mouse.current.y < this.y && this.y < canvas.height - this.size * 10){
                        this.y += 10;
                    }
                     if(mouse.current.y > this.y && this.y > this.size * 10){
                        this.y -= 10;
                    }
                }

                this.x += this.directionX;
                this.y += this.directionY;
                this.draw();
            }
        }

        // Inisialisasi partikel
        const init = () => {
            particlesArray.current = [];
            let numberOfParticles = (canvas.height * canvas.width) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 5) + 1;
                let x = (Math.random() * ((window.innerWidth - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((window.innerHeight - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * 5) - 2.5;
                let directionY = (Math.random() * 5) - 2.5;
                let color = '#8C8C8C';
                particlesArray.current.push(new Particle(x, y, directionX, directionY, size, color));
            }
        };

        // Fungsi untuk menghubungkan partikel dengan garis
        const connect = () => {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.current.length; a++) {
                for (let b = a; b < particlesArray.current.length; b++) {
                    let distance = ((particlesArray.current[a].x - particlesArray.current[b].x) * (particlesArray.current[a].x - particlesArray.current[b].x)) +
                                 ((particlesArray.current[a].y - particlesArray.current[b].y) * (particlesArray.current[a].y - particlesArray.current[b].y));
                    if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                        opacityValue = 1 - (distance / 20000);
                        ctx.strokeStyle = `rgba(140, 140, 140, ${opacityValue})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray.current[a].x, particlesArray.current[a].y);
                        ctx.lineTo(particlesArray.current[b].x, particlesArray.current[b].y);
                        ctx.stroke();
                    }
                }
            }
        };

        // Loop animasi
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            for (let i = 0; i < particlesArray.current.length; i++) {
                particlesArray.current[i].update();
            }
            connect();
        };

        const handleMouseMove = (event) => {
            mouse.current.x = event.clientX;
            mouse.current.y = event.clientY;
        };

        const handleResize = () => {
            resizeCanvas();
            init();
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);
        
        resizeCanvas();
        init();
        animate();

        // Cleanup function
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0"></canvas>;
};


// === Komponen Utama Aplikasi ===

// Data untuk proyek (bisa diganti dengan data Anda)
const projectData = [
    {
        title: "Platform E-commerce",
        description: "Sebuah platform e-commerce modern yang dibangun dengan MERN Stack, menampilkan data produk real-time dan otentikasi pengguna.",
        tags: ["PHP", "MySQL", "Bootstrap"],
        link: "https://famfikti.ct.ws/",
        image: "https://placehold.co/600x400/1e293b/a3a3a3?text=E-commerce"
    },
    {
        title: "Aplikasi Visualisasi Data",
        description: "Dashboard interaktif untuk memvisualisasikan data penjualan menggunakan D3.js dan React, dengan filter dinamis.",
        tags: ["React", "D3.js", "Firebase"],
        link: "#",
        image: "https://placehold.co/600x400/1e293b/a3a3a3?text=Data+Viz"
    },
    {
        title: "Aplikasi Web Cuaca",
        description: "Aplikasi cuaca yang simpel dan responsif menggunakan API publik untuk menampilkan prakiraan cuaca.",
        tags: ["JavaScript", "HTML", "CSS", "API"],
        link: "#",
        image: "https://placehold.co/600x400/1e293b/a3a3a3?text=Weather+App"
    }
];

// Komponen Navbar
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const links = ["Tentang", "Proyek", "Kontak"];

    return (
        <nav className="bg-gray-900 bg-opacity-80 backdrop-blur-md fixed w-full z-20 top-0 left-0 border-b border-gray-700">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a href="#home" className="flex items-center">
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">Portofolio</span>
                </a>
                <div className="flex md:order-2">
                    <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600">
                        <span className="sr-only">Buka menu utama</span>
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
                        </svg>
                    </button>
                </div>
                <div className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'}`} id="navbar-sticky">
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-700 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0">
                        {links.map(link => (
                            <li key={link}>
                                <a href={`#${link.toLowerCase()}`} className="block py-2 pl-3 pr-4 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-cyan-400 md:p-0 transition-colors duration-300">{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

// Komponen Hero
const Hero = () => (
    <section id="home" className="h-screen flex items-center justify-center text-center relative">
        <ParticleCanvas />
        <div className="z-10 bg-gray-900 bg-opacity-30 p-8 rounded-xl backdrop-blur-sm">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">Halo, Saya Yuliano Christoper</h1>
            <p className="text-xl md:text-2xl text-gray-300">Saya seorang Web Developer & UI/UX Enthusiast.</p>
        </div>
    </section>
);

// Komponen Tentang
const About = () => (
    <section id="tentang" className="py-20 bg-gray-900 text-white relative z-10">
        <div className="container mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl font-bold mb-6 text-cyan-400">Tentang Saya</h2>
            <div className="max-w-3xl mx-auto">
                 <img 
                    src="https://placehold.co/150x150/e2e8f0/1e293b?text=Foto" 
                    alt="Foto Profil" 
                    className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-cyan-400 shadow-lg"
                 />
                <p className="text-lg text-gray-300 leading-relaxed">
                    Saya adalah seorang pengembang web dengan hasrat untuk menciptakan aplikasi yang bersih, efisien, dan ramah pengguna. Dengan pengalaman dalam teknologi front-end dan back-end, saya bersemangat untuk memecahkan masalah kompleks dan mempelajari hal-hal baru setiap hari.
                </p>
            </div>
        </div>
    </section>
);

// Komponen Proyek
const Projects = () => (
    <section id="proyek" className="py-20 bg-gray-800 relative z-10">
        <div className="container mx-auto px-6 md:px-12">
            <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">Proyek Unggulan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projectData.map((project, index) => (
                    <div key={index} className="bg-gray-900 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
                        <img src={project.image} alt={project.title} className="w-full h-56 object-cover"/>
                        <div className="p-6">
                            <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                            <p className="text-gray-400 mb-4">{project.description}</p>
                            <div className="mb-4">
                                {project.tags.map(tag => (
                                    <span key={tag} className="inline-block bg-cyan-800 text-cyan-200 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">{tag}</span>
                                ))}
                            </div>
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                                Lihat Proyek <ExternalLinkIcon />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// Komponen Kontak
const Contact = () => (
    <section id="kontak" className="py-20 bg-gray-900 text-white relative z-10">
        <div className="container mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl font-bold mb-6 text-cyan-400">Hubungi Saya</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                Tertarik untuk bekerja sama atau punya pertanyaan? Jangan ragu untuk menghubungi saya!
            </p>
            <a href="mailto:emailanda@contoh.com" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300 shadow-lg">
                Kirim Email
            </a>
        </div>
    </section>
);

// Footer
const Footer = () => (
    <footer className="bg-gray-900 text-center py-6 relative z-10 border-t border-gray-700">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} Yuliano Christoper. Dibuat dengan React & Tailwind CSS.</p>
    </footer>
);


// Komponen App Utama
export default function App() {
  return (
    <div className="bg-gray-900">
        <Navbar />
        <main>
            <Hero />
            <About />
            <Projects />
            <Contact />
        </main>
        <Footer />
    </div>
  )
}