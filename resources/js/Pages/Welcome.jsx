import React, { useState, useEffect, useRef } from 'react';
import { Head } from '@inertiajs/react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import html2canvas from 'html2canvas'; // Pastikan install: npm install html2canvas 
import { 
    SiLaravel, SiReact, SiTailwindcss, SiPhp, 
    SiInertia, SiJavascript, SiHtml5, SiCss3, SiMysql, SiOpenjdk 
} from 'react-icons/si';
import { 
    FiGithub, FiLinkedin, FiMail, FiArrowRight, 
    FiDownload, FiExternalLink, FiCheck, FiInstagram, 
    FiCpu, FiGlobe, FiDatabase, FiLayout, FiSend, FiLayers, FiZap, FiSun, FiMoon, FiPhone, FiMapPin
} from 'react-icons/fi';

// --- Komponen Pembungkus Efek 3D Tilt & Glare Interaktif ---
function InteractiveTiltCard({ children, className }) {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Mengubah posisi mouse relatif menjadi derajat rotasi 3D
    const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

    // Spring untuk transisi pergerakan card yang super halus
    const springRotateX = useSpring(rotateX, { stiffness: 150, damping: 20 });
    const springRotateY = useSpring(rotateY, { stiffness: 150, damping: 20 });

    // Efek kilauan cahaya (glare) mengikuti kursor
    const glareX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
    const glareY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);
    const glareOpacity = useMotionValue(0);
    const springGlareOpacity = useSpring(glareOpacity, { stiffness: 150, damping: 20 });

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left - width / 2;
        const mouseY = e.clientY - rect.top - height / 2;

        x.set(mouseX / width);
        y.set(mouseY / height);
        glareOpacity.set(0.15); // Tingkat transparansi glare saat di-hover
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        glareOpacity.set(0); // Sembunyikan glare pas kursor keluar
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: "preserve-3d",
            }}
            className={`relative perspective-1000 ${className}`}
        >
            {/* Lapisan Glare/Cahaya Pantulan */}
            <motion.div 
                style={{
                    background: `radial-gradient(circle at ${glareX.get()} ${glareY.get()}, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)`,
                    opacity: springGlareOpacity,
                }}
                className="absolute inset-0 z-30 pointer-events-none rounded-[inherit]"
            />
            <div style={{ transform: "translateZ(0px)" }} className="h-full w-full">
                {children}
            </div>
        </motion.div>
    );
}

export default function Welcome() {
    // --- State & Logic ---
    const [isDownloading, setIsDownloading] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [lang, setLang] = useState('id');
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [activeToast, setActiveToast] = useState(null);
    const containerRef = useRef(null);
    const cvRef = useRef(null); // Ref untuk elemen CV yang akan di-render ke JPG 

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Spring untuk background ambient glow biar ngejar kursor secara smooth
    const mouseXSpring = useSpring(0, { stiffness: 60, damping: 25 });
    const mouseYSpring = useSpring(0, { stiffness: 60, damping: 25 });

    // --- Content Localization ---
    const content = {
        id: {
            heroTag: "Siap Tempur di 2026",
            heroTitle: ["MERACIK", "DUNIA ", "DIGITAL."],
            heroDesc: "Halo! Aku Anwar. Aku adalah seorang Fullstack Developer yang fokus ngebangun sistem yang sat set, rapi secara logika, dan arsitektur yang kokoh.",
            ctaWork: "Cek Karya Gue",
            skillsTitle: ["Senjata", "Andalan."],
            skillsTag: "Kapabilitas",
            skillsDesc: "Dibuat dengan presisi tinggi. Performa selalu jadi prioritas utama.",
            workTitle: ["Karya", "Terpilih."],
            workTag: "Portofolio",
            certTitle: ["Sertifikasi", "Resmi."],
            certTag: "Kredensial",
            contactTitle: ["Gas Kita", "Kolaborasi."],
            contactTag: "Tersedia Sekarang",
            btnEmail: "Chat via Email",
            btnCreds: "Cek Kredensial",
            systemStatus: "Sistem: Aman Banget",
            footerRights: "© 2026 HAK CIPTA MILIK ANWAR.",
            nav: ['Karya', 'Skill', 'Sertifikat', 'Kontak']
        },
        en: {
            heroTag: "Ready for 2026",
            heroTitle: ["ARCHITECTING", "DIGITAL", "EXCELLENCE."],
            heroDesc: "I am Anwar Syaddad, building high-performance systems with clean logic and scalable architecture.",
            ctaWork: "See My Works",
            skillsTitle: ["Technical", "Arsenal."],
            skillsTag: "Capabilities",
            skillsDesc: "Crafted with precision. Optimized for performance.",
            workTitle: ["Works", "Selected."],
            workTag: "Portfolio",
            certTitle: ["Official", "Certificates."],
            certTag: "Credentials",
            contactTitle: ["Let's build", "Together."],
            contactTag: "Available Now",
            btnEmail: "Email Me",
            btnCreds: "Credentials",
            systemStatus: "System: Optimal",
            footerRights: "© 2026 ALL RIGHTS RESERVED.",
            nav: ['work', 'skills', 'certificates', 'contact']
        }
    };

    const t = content[lang];

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            mouseXSpring.set(e.clientX);
            mouseYSpring.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            lenis.destroy();
        };
    }, []);

    const showToast = (msg) => {
        setActiveToast(msg);
        setTimeout(() => setActiveToast(null), 3000);
    };

    // --- Fitur Download CV ---
    const handleDownloadCV = async (e) => {
        e.preventDefault();
        setIsDownloading(true);
        showToast(lang === 'id' ? "Menyiapkan CV Profesional..." : "Preparing Professional CV...");
        try {
            const element = cvRef.current;
            const canvas = await html2canvas(element, {
                scale: 3, 
                useCORS: true,
                backgroundColor: "#ffffff",
                logging: false,
                windowWidth: 800, 
            });
            const image = canvas.toDataURL("image/jpeg", 1.0);
            const link = document.createElement('a');
            link.href = image;
            link.download = `CV_Anwar_Syaddad_Professional.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast(lang === 'id' ? "CV Berhasil disimpan!" : "CV Saved successfully!");
        } catch (error) {
            console.error("Gagal mengunduh CV:", error);
            showToast("Error downloading CV");
        } finally {
            setIsDownloading(false);
        }
    };

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("anwar@dev.com");
        setCopiedEmail(true);
        showToast(lang === 'id' ? "Email berhasil disalin!" : "Email copied to clipboard!");
        setTimeout(() => setCopiedEmail(false), 2000);
    };

    const handleDummyClick = (name) => {
        showToast(lang === 'id' ? `Menuju ke ${name}...` : `Redirecting to ${name}...`);
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const techStack = [
        { name: 'Laravel', icon: <SiLaravel />, color: 'group-hover:text-[#FF2D20]', desc: 'Framework PHP buat para pengrajin web.' },
        { name: 'React', icon: <SiReact />, color: 'group-hover:text-[#61DAFB]', desc: 'Library JS biar UI makin interaktif dan reaktif.' },
        { name: 'Inertia.js', icon: <SiInertia />, color: 'group-hover:text-[#9553E9]', desc: 'Jembatan modern antara frontend SPA dan backend.' },
        { name: 'PHP', icon: <SiPhp />, color: 'group-hover:text-[#777BB4]', desc: 'Logika di balik layar yang udah teruji zaman.' },
        { name: 'Java', icon: <SiOpenjdk />, color: 'group-hover:text-[#007396]', desc: 'OOP kelas berat buat sistem skala gede.' },
        { name: 'JavaScript', icon: <SiJavascript />, color: 'group-hover:text-[#F7DF1E]', desc: 'Nyawa dari setiap interaksi di web.' },
        { name: 'MySQL', icon: <SiMysql />, color: 'group-hover:text-[#4479A1]', desc: 'Penyimpanan data yang rapi dan terstruktur.' },
        { name: 'Tailwind', icon: <SiTailwindcss />, color: 'group-hover:text-[#06B6D4]', desc: 'Bikin tampilan cantik tanpa ribet nulis CSS.' },
    ];

    const projects = [
        {
            title: lang === 'id' ? "Sistem Perusahaan Skala Besar" : "Scalable Enterprise System",
            category: "Enterprise Solution",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000",
            tech: [<SiOpenjdk />, <SiLaravel />, <SiMysql />],
            desc: lang === 'id' ? "Sistem manajemen full-scale pake arsitektur microservices." : "Full-scale management system utilizing microservices architecture."
        },
        {
            title: lang === 'id' ? "Pengalaman Web Modern" : "Modern Web Experience",
            category: "Product Design",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000",
            tech: [<SiReact />, <SiInertia />, <SiTailwindcss />],
            desc: lang === 'id' ? "Landing page interaktif yang dapet skor 100 di Core Web Vitals." : "Highly interactive landing page optimized for 100/100 Core Web Vitals performance."
        }
    ];

    //Certificate Session
    const certificates = [
        {
            title: "Web Development Bootcamp",
            issuer: "Dicoding Indonesia",
            date: "2024",
            credentialId: "CERT-9921X7",
            type: "Web Development",
            image: "/img/ChatGPT Image May 27, 2026, 03_32_29 AM.png" 
        },
        {
            title: "Mastery of Programming Languages",
            issuer: "Dicoding Indonesia",
            date: "2024",
            credentialId: "LAR-88301B",
            type: "Programming Languages",
            image: "/img/serti2.png" 
        },
        {
            title: "Best Fullstack Developer",
            issuer: "Dicoding Indonesia",
            date: "2024",
            credentialId: "VEX-77192C",
            type: "Fullstack Developer",
            image: "/img/serti3.png" 
        }
    ];

    return (
        <>
            <Head title={`Anwar Syaddad | Fullstack Architect 2026`} />
            
            <div className={`min-h-screen transition-colors duration-700 ${isDarkMode ? 'bg-[#050505]' : 'bg-[#f8f9fa]' } text-slate-300 font-sans selection:bg-indigo-500 selection:text-white leading-relaxed overflow-x-hidden`}>
                
                {/* --- TEMPLATE CV PROFESIONAL (Hidden dari Viewport) --- */}
                <div style={{ position: 'absolute', left: '-9999px', top: '0' }}>
                    <div ref={cvRef} className="w-[800px] bg-white text-slate-800 flex font-sans leading-normal shadow-none border-none">
                        <div className="w-[280px] bg-[#1a202c] text-white p-10 flex flex-col min-h-[1100px]">
                            <div className="mb-8 flex justify-center">
                                <div className="w-40 h-40 rounded-full border-4 border-indigo-500 overflow-hidden bg-slate-700 shadow-xl">
                                    <img 
                                        src="img/profile2.jpeg" 
                                        alt="Profile" 
                                        className="w-full h-full object-cover object-top"
                                        style={{ aspectRatio: '1/1' }}
                                    />
                                </div>
                            </div>
                            
                            <h1 className="text-2xl font-black text-center mb-1 tracking-tight leading-tight uppercase">ANWAR SYADDAD</h1>
                            <p className="text-indigo-400 text-center text-[10px] font-bold uppercase tracking-[0.2em] mb-10 italic">Fullstack Developer</p>

                            <div className="mb-10">
                                <h2 className="text-xs font-black border-b border-indigo-500/50 pb-2 mb-4 uppercase tracking-widest text-white">Profil Ringkas</h2>
                                <p className="text-[10px] leading-relaxed text-slate-300 italic opacity-90">
                                    Lulusan terbaik Teknik Informatika. Berdedikasi dalam membangun arsitektur perangkat lunak yang efisien, skalabel, dan user-centric. Ahli dalam ekosistem Laravel dan React.
                                </p>
                            </div>

                            <div className="mb-10">
                                <h2 className="text-xs font-black border-b border-indigo-500/50 pb-2 mb-4 uppercase tracking-widest text-white">Keahlian Utama</h2>
                                <ul className="text-[10px] space-y-2 text-slate-300 font-medium">
                                    <li className="flex items-center gap-2"><span>•</span> Laravel & PHP Expert</li>
                                    <li className="flex items-center gap-2"><span>•</span> React.js & Modern JS</li>
                                    <li className="flex items-center gap-2"><span>•</span> Microservices & API</li>
                                    <li className="flex items-center gap-2"><span>•</span> SQL & Database Design</li>
                                    <li className="flex items-center gap-2"><span>•</span> UI/UX with Tailwind CSS</li>
                                </ul>
                            </div>

                            <div className="mt-auto">
                                <h2 className="text-xs font-black border-b border-indigo-500/50 pb-2 mb-4 uppercase tracking-widest text-white">Hubungi Saya</h2>
                                <div className="space-y-3 text-[10px] text-slate-300">
                                    <div className="flex items-center gap-3"><FiPhone className="text-indigo-400" /> +62 852-6179-8492</div>
                                    <div className="flex items-center gap-3"><FiMail className="text-indigo-400" /> anwar@dev.com</div>
                                    <div className="flex items-center gap-3"><FiMapPin className="text-indigo-400" /> Medan, Indonesia</div>
                                    <div className="flex items-center gap-3"><FiGlobe className="text-indigo-400" /> www.anamateurdev.com</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 p-12 bg-white">
                            <section className="mb-10">
                                <h2 className="text-xl font-black text-[#1a202c] border-b-4 border-indigo-500 inline-block mb-6 uppercase tracking-tight">Data Pribadi</h2>
                                <div className="grid grid-cols-2 gap-y-3 text-[11px]">
                                    <div className="font-bold text-slate-400 uppercase tracking-tighter text-[9px]">Tempat, Tanggal Lahir</div>
                                    <div className="text-slate-700 font-semibold">: Indonesia, 04 Juli 2005</div>
                                    
                                    <div className="font-bold text-slate-400 uppercase tracking-tighter text-[9px]">Alamat</div>
                                    <div className="text-slate-700 font-semibold">: Jl. Bilal No. 66, Kota Medan</div>
                                    
                                    <div className="font-bold text-slate-400 uppercase tracking-tighter text-[9px]">Jenis Kelamin</div>
                                    <div className="text-slate-700 font-semibold">: Laki-laki</div>
                                    
                                    <div className="font-bold text-slate-400 uppercase tracking-tighter text-[9px]">Agama</div>
                                    <div className="text-slate-700 font-semibold">: Islam</div>
                                    
                                    <div className="font-bold text-slate-400 uppercase tracking-tighter text-[9px]">Status</div>
                                    <div className="text-slate-700 font-semibold">: Aktif Bekerja / Freelance</div>
                                </div>
                            </section>

                            <section className="mb-10">
                                <h2 className="text-xl font-black text-[#1a202c] border-b-4 border-indigo-500 inline-block mb-6 uppercase tracking-tight">Pendidikan</h2>
                                <div className="space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight">Universitas Muhammadiyah Sumatera Utara</h3>
                                            <p className="text-[10px] text-indigo-600 font-bold italic">Sarjana Komputer (S.Kom) - Lulusan Terbaik</p>
                                        </div>
                                        <span className="text-[10px] font-black text-slate-400">(2023 - 2027)</span>
                                    </div>
                                </div>
                            </section>

                            <section className="mb-10">
                                <h2 className="text-xl font-black text-[#1a202c] border-b-4 border-indigo-500 inline-block mb-6 uppercase tracking-tight">Pengalaman Kerja</h2>
                                <div className="space-y-8">
                                    <div>
                                        <div className="flex justify-between mb-1">
                                            <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight">Senior Fullstack Developer</h3>
                                            <span className="text-[10px] font-black text-slate-400 uppercase">2025 - SEKARANG</span>
                                        </div>
                                        <p className="text-[10px] text-indigo-600 font-bold mb-2">Mistar Company, Medan</p>
                                        <ul className="text-[10px] text-slate-600 space-y-1.5 ml-4 list-disc leading-relaxed">
                                            <li>Merancang arsitektur sistem microservices berbasis Laravel & React untuk klien enterprise.</li>
                                            <li>Mengoptimalkan query database MySQL yang meningkatkan kecepatan akses data sebesar 40%.</li>
                                            <li>Memimpin tim pengembang frontend dalam migrasi sistem legacy ke teknologi React & Inertia.js.</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-1">
                                            <h3 className="text-xs font-black text-slate-800 uppercase tracking-tight">Junior Web Developer</h3>
                                            <span className="text-[10px] font-black text-slate-400 uppercase">2023 - 2024</span>
                                        </div>
                                        <p className="text-[10px] text-indigo-600 font-bold mb-2">Bana Creative Industry</p>
                                        <ul className="text-[10px] text-slate-600 space-y-1.5 ml-4 list-disc leading-relaxed">
                                            <li>Membangun puluhan landing page responsif menggunakan Tailwind CSS dan JavaScript.</li>
                                            <li>Bekerja sama dengan tim UI/UX untuk implementasi desain pixel-perfect.</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-xl font-black text-[#1a202c] border-b-4 border-indigo-500 inline-block mb-6 uppercase tracking-tight">Minat & Hobi</h2>
                                <div className="flex gap-6 text-[10px] font-bold text-slate-500 italic">
                                    <span className="flex items-center gap-1">• Software Architecture</span>
                                    <span className="flex items-center gap-1">• Open Source Contribution</span>
                                    <span className="flex items-center gap-1">• Traveling</span>
                                    <span className="flex items-center gap-1">• Reading</span>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                {/* --- Background Ambient Glow --- */}
                <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                    <motion.div 
                        style={{ x: mouseXSpring, y: mouseYSpring }}
                        className={`absolute top-0 left-0 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 ${isDarkMode ? 'bg-indigo-500/10' : 'bg-indigo-500/15'} blur-[120px] rounded-full`}
                    />
                    <motion.div 
                        animate={{ x: -mousePos.x / 25, y: -mousePos.y / 25 }}
                        className={`absolute bottom-[-5%] right-[-2%] w-[35%] h-[35%] ${isDarkMode ? 'bg-purple-900/10' : 'bg-purple-200/30'} blur-[120px] rounded-full`}
                    />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay"></div>
                </div>

                {/* Toast System */}
                <AnimatePresence>
                    {activeToast && (
                        <motion.div 
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] bg-indigo-600 text-white px-6 py-3 rounded-2xl shadow-2xl font-bold text-xs uppercase tracking-widest flex items-center gap-3"
                        >
                            <div className="h-2 w-2 bg-white rounded-full animate-ping" />
                            {activeToast}
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-indigo-500 z-[100] origin-left" style={{ scaleX }} />

                {/* Navbar */}
                <nav className={`fixed top-0 w-full z-50 ${isDarkMode ? 'bg-[#050505]/70' : 'bg-white/70'} backdrop-blur-xl border-b ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                        <motion.div 
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 cursor-pointer group"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        >
                            <div className="h-8 w-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-black text-[10px] tracking-tighter group-hover:scale-110 transition-transform">
                                AD
                            </div>
                            <span className={`${isDarkMode ? 'text-white' : 'text-black'} font-black tracking-[0.2em] text-[10px] uppercase hidden sm:block`}>
                                Anwar<span className="text-indigo-500">.</span>Fullstack Dev
                            </span>
                        </motion.div>

                        <div className="flex items-center gap-4 md:gap-8">
                            <div className="hidden md:flex gap-8 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                                {t.nav.map((item, idx) => (
                                    <button 
                                        key={item}
                                        onClick={() => scrollToSection(['work', 'skills', 'certificates', 'contact'][idx])} 
                                        className="hover:text-indigo-500 transition-colors relative group"
                                    >
                                        {item}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-indigo-500 transition-all group-hover:w-full"></span>
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center gap-3 md:gap-4 border-l border-white/10 pl-4 md:pl-8">
                                <button 
                                    onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
                                    className={`p-2 rounded-full ${isDarkMode ? 'bg-white/5 text-slate-300' : 'bg-black/5 text-slate-800'} hover:scale-110 transition-all flex items-center gap-2`}
                                >
                                    <FiGlobe size={14} />
                                    <span className="text-[9px] font-black uppercase">{lang}</span>
                                </button>

                                <button 
                                    onClick={() => setIsDarkMode(!isDarkMode)}
                                    className={`p-2 rounded-full ${isDarkMode ? 'bg-white/5 text-yellow-400' : 'bg-black/5 text-indigo-600'} hover:scale-110 transition-all`}
                                >
                                    {isDarkMode ? <FiSun size={14} /> : <FiMoon size={14} />}
                                </button>
                                
                                <button 
                                    onClick={handleDownloadCV}
                                    className="relative group overflow-hidden bg-indigo-600 text-white px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest hover:shadow-lg hover:shadow-indigo-500/30 transition-all"
                                    disabled={isDownloading}
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        {isDownloading ? "..." : <><FiDownload /> CV</>}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>

                <main className="max-w-6xl mx-auto px-6 relative z-10">
                   
                    {/* Hero Section */}
                    <section className="min-h-[85vh] flex items-center pt-20">
                        <div className="grid lg:grid-cols-12 gap-6 items-stretch w-full">
                            <InteractiveTiltCard className="lg:col-span-8 h-full">
                                <motion.div 
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className={`h-full ${isDarkMode ? 'bg-white/[0.02] border-white/10' : 'bg-black/[0.02] border-black/5'} border rounded-[2rem] p-8 md:p-12 flex flex-col justify-center relative overflow-hidden group shadow-2xl`}
                                >
                                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <FiZap size={100} className="text-indigo-500" />
                                    </div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="h-[1px] w-8 bg-indigo-500"></span>
                                        <span className="text-indigo-400 text-[9px] font-black uppercase tracking-[0.3em]">{t.heroTag}</span>
                                    </div>
                                    <h1 className={`text-4xl md:text-6xl font-black ${isDarkMode ? 'text-white' : 'text-black'} leading-[1.1] mb-6 tracking-tighter uppercase`}>
                                        {t.heroTitle[0]} <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-400 animate-gradient bg-300%">{t.heroTitle[1]}</span> <br />
                                        {t.heroTitle[2]}
                                    </h1>
                                    <p className="text-slate-500 text-base md:text-lg max-w-lg mb-8 leading-relaxed font-light italic">
                                        {t.heroDesc}
                                    </p>
                                    <div className="flex flex-wrap gap-4">
                                        <button 
                                            onClick={() => scrollToSection('work')}
                                            className="bg-indigo-600 hover:bg-indigo-700 text-white w-12 h-12 rounded-xl flex items-center justify-center transition-all hover:rotate-90 active:scale-90 shadow-xl shadow-indigo-600/20"
                                        >
                                            <FiArrowRight size={20}/>
                                        </button>
                                        <div className={`flex items-center gap-6 px-6 py-3 ${isDarkMode ? 'bg-white/[0.03] border-white/10' : 'bg-black/[0.03] border-black/5'} border rounded-xl backdrop-blur-md`}>
                                            {[
                                                { icon: <FiGithub />, name: "GitHub" },
                                                { icon: <FiLinkedin />, name: "LinkedIn" },
                                                { icon: <FiInstagram />, name: "Instagram" }
                                            ].map((soc, i) => (
                                                <button key={i} onClick={() => handleDummyClick(soc.name)} className="hover:text-indigo-500 transition-all hover:-translate-y-1 text-sm">
                                                    {soc.icon}
                                                </button>
                                            ))}
                                            <button onClick={handleCopyEmail} className="hover:text-indigo-500 transition-all relative">
                                                {copiedEmail ? <FiCheck size={16} className="text-green-500" /> : <FiMail size={16}/>}
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            </InteractiveTiltCard>

                            <InteractiveTiltCard className="lg:col-span-4 h-full">
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8 }}
                                    className={`h-full relative rounded-[2rem] overflow-hidden group border ${isDarkMode ? 'border-white/10' : 'border-black/5'}`}
                                >
                                    <img 
                                        src="img/profile2.jpeg" 
                                        alt="Profile"
                                        className="w-full h-full object-cover object-center grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s]"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-t ${isDarkMode ? 'from-[#050505]' : 'from-white/80'} via-transparent to-transparent`}></div>
                                    <div className="absolute bottom-8 left-8">
                                        <p className={`font-black text-xl tracking-tighter mb-1 uppercase ${isDarkMode ? 'text-white' : 'text-black'}`}>M. Anwar Syaddad, S.Kom.</p>
                                        <div className="flex items-center gap-2">
                                            <div className="h-1 w-1 bg-indigo-500 rounded-full"></div>
                                            <p className="text-indigo-500 text-[8px] font-bold uppercase tracking-[0.2em]">Fullstack Engineer</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </InteractiveTiltCard>
                        </div>
                    </section>

                    {/* Skills Section */}
                    <section id="skills" className="py-20 border-t border-white/5">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                                <h2 className="text-[9px] font-black uppercase tracking-[0.5em] text-indigo-500 mb-3 italic">{t.skillsTag}</h2>
                                <h3 className={`text-4xl md:text-5xl font-black ${isDarkMode ? 'text-white' : 'text-black'} tracking-tighter leading-none uppercase`}>
                                    {t.skillsTitle[0]} <br /> <span className="text-slate-500 italic font-light">{t.skillsTitle[1]}</span>
                                </h3>
                            </motion.div>
                            <p className="text-slate-500 text-sm max-w-xs leading-relaxed italic">
                                {t.skillsDesc}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            {techStack.map((tech, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.03 }}
                                    whileHover={{ y: -5, scale: 1.02, boxShadow: "0px 10px 30px rgba(79, 70, 229, 0.15)" }}
                                    className={`group relative p-6 ${isDarkMode ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05]' : 'bg-black/[0.01] border-black/5 hover:bg-black/[0.03]'} border rounded-[1.5rem] transition-all duration-500 overflow-hidden cursor-help`}
                                    onClick={() => handleDummyClick(tech.name)}
                                >
                                    <div className={`text-3xl text-slate-600 transition-all duration-500 mb-4 group-hover:scale-110 ${tech.color}`}>
                                        {tech.icon}
                                    </div>
                                    <h4 className={`text-xs font-black ${isDarkMode ? 'text-white' : 'text-black'} tracking-tight mb-2 uppercase`}>{tech.name}</h4>
                                    <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-2">{tech.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className={`grid grid-cols-2 md:grid-cols-4 gap-px ${isDarkMode ? 'bg-white/5' : 'bg-black/5'} mt-12 rounded-[1.5rem] overflow-hidden border ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                            {[
                                { icon: <FiCpu />, val: "99.9%", label: "Uptime" },
                                { icon: <FiGlobe />, val: "12", label: "Projects" },
                                { icon: <FiDatabase />, val: "50GB+", label: "Data" },
                                { icon: <FiLayout />, val: "0", label: "Debt" }
                            ].map((stat, i) => (
                                <div key={i} className={`${isDarkMode ? 'bg-[#050505]' : 'bg-white'} p-6 text-center group hover:bg-indigo-500/5 transition-colors`}>
                                    <div className="text-indigo-500 mb-2 flex justify-center text-sm">{stat.icon}</div>
                                    <p className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-black'} mb-1 tracking-tighter`}>{stat.val}</p>
                                    <p className="text-[7px] font-black text-slate-500 uppercase tracking-[0.3em]">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Projects Section */}
                    <section id="work" className="py-20 border-t border-white/5">
                        <div className="flex justify-between items-end mb-16">
                            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                                <h2 className="text-[9px] font-black uppercase tracking-[0.5em] text-indigo-500 mb-3">{t.workTag}</h2>
                                <h3 className={`text-4xl md:text-6xl font-black ${isDarkMode ? 'text-white' : 'text-black'} tracking-tighter uppercase italic leading-none`}>
                                    {t.workTitle[0]}<span className="text-indigo-600">{t.workTitle[1]}</span>
                                </h3>
                            </motion.div>
                            <button 
                                onClick={() => handleDummyClick("GitHub Archive")}
                                className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-indigo-500 border-b border-indigo-500 pb-1 transition-all"
                            >
                                {lang === 'id' ? 'Arsip GitHub' : 'GitHub Archive'}
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {projects.map((project, i) => (
                                <InteractiveTiltCard key={i} className="group cursor-pointer">
                                    <motion.div 
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                        onClick={() => handleDummyClick(project.title)}
                                    >
                                        <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-6 border border-white/10 shadow-lg group-hover:shadow-indigo-500/10 transition-all duration-500">
                                            <img 
                                                src={project.image} 
                                                alt={project.title}
                                                className="w-full h-full object-cover transition-transform duration-[1s] group-hover:scale-105" 
                                            />
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-indigo-900/40 transition-all duration-500 backdrop-blur-0 group-hover:backdrop-blur-sm"></div>
                                            <div className="absolute top-6 left-6 flex gap-2">
                                                {project.tech.map((icon, idx) => (
                                                    <div key={idx} className="p-3 bg-black/60 backdrop-blur-xl rounded-xl text-white border border-white/10 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {icon}
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                                                <p className="text-white font-black text-sm px-10 text-center uppercase tracking-tighter italic">
                                                    "{project.desc}"
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex justify-between items-center px-4">
                                            <div>
                                                <p className="text-indigo-500 font-black text-[8px] uppercase tracking-[0.4em] mb-1">{project.category}</p>
                                                <h4 className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-black'} uppercase`}>{project.title}</h4>
                                            </div>
                                            <div className={`w-12 h-12 rounded-full border flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all ${isDarkMode ? 'border-white/10 text-white' : 'border-black/10 text-black'}`}>
                                                <FiExternalLink size={18}/>
                                            </div>
                                        </div>
                                    </motion.div>
                                </InteractiveTiltCard>
                            ))}
                        </div>
                    </section>

                    {/* Certificates Section */}
                    <section id="certificates" className="py-20 border-t border-white/5">
                        <div className="mb-16">
                            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                                <h2 className="text-[9px] font-black uppercase tracking-[0.5em] text-indigo-500 mb-3 italic">{t.certTag}</h2>
                                <h3 className={`text-4xl md:text-5xl font-black ${isDarkMode ? 'text-white' : 'text-black'} tracking-tighter leading-none uppercase`}>
                                    {t.certTitle[0]} <br /> <span className="text-slate-500 italic font-light">{t.certTitle[1]}</span>
                                </h3>
                            </motion.div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            {certificates.map((cert, i) => (
                                <InteractiveTiltCard key={i} className="group cursor-pointer">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={() => handleDummyClick(cert.title)}
                                        className={`p-4 rounded-[2rem] border ${isDarkMode ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-black/[0.01] border-black/5 hover:bg-black/[0.03]'} h-full flex flex-col justify-between transition-all duration-300 relative overflow-hidden shadow-lg hover:shadow-indigo-500/5`}
                                    >
                                        <div>
                                            {/* Pratinjau Gambar Sertifikat */}
                                            <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden mb-5 border border-white/10 bg-black/20">
                                                <img 
                                                    src={cert.image} 
                                                    alt={cert.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                                                />
                                                <div className="absolute inset-0 bg-black/10 group-hover:bg-indigo-950/20 transition-colors duration-500"></div>
                                                <div className="absolute top-4 left-4">
                                                    <span className="px-3 py-1 rounded-full text-[8px] font-black tracking-widest bg-black/60 backdrop-blur-md text-indigo-400 border border-white/10 uppercase">
                                                        {cert.type}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Detail Sertifikat */}
                                            <div className="px-2">
                                                <div className="flex justify-between items-center mb-2">
                                                    <p className="text-xs text-slate-500 font-medium">{cert.issuer}</p>
                                                    <span className="text-[10px] font-bold text-slate-500">{cert.date}</span>
                                                </div>
                                                <h4 className={`text-base font-black ${isDarkMode ? 'text-white' : 'text-black'} uppercase tracking-tight mb-4 leading-snug group-hover:text-indigo-400 transition-colors`}>
                                                    {cert.title}
                                                </h4>
                                            </div>
                                        </div>

                                        <div className="border-t border-white/5 pt-4 px-2 flex items-center justify-between mt-auto">
                                            <div className="text-[8px] text-slate-500 font-mono">
                                                ID: {cert.credentialId}
                                            </div>
                                            <button 
                                                className={`text-[8px] font-black uppercase tracking-widest flex items-center gap-2 text-indigo-400 group-hover:text-indigo-300 transition-colors`}
                                            >
                                                {t.btnCreds} <FiArrowRight size={10} />
                                            </button>
                                        </div>
                                    </motion.div>
                                </InteractiveTiltCard>
                            ))}
                        </div>
                    </section>

                    {/* Contact & CTA */}
                    <section id="contact" className="py-20">
                        <div className={`grid lg:grid-cols-2 ${isDarkMode ? 'bg-[#0A0A0A]' : 'bg-white'} rounded-[2.5rem] overflow-hidden border ${isDarkMode ? 'border-white/5' : 'border-black/5'} shadow-2xl`}>
                            <div className="p-10 md:p-16 flex flex-col justify-center">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-full border border-indigo-500/30 flex items-center justify-center text-indigo-500">
                                        <FiSend size={16} />
                                    </div>
                                    <span className="text-[8px] font-black uppercase tracking-[0.4em] text-slate-500">{t.contactTag}</span>
                                </div>
                                <h2 className={`text-4xl md:text-6xl font-black ${isDarkMode ? 'text-white' : 'text-black'} mb-6 tracking-tighter leading-tight uppercase italic`}>
                                    {t.contactTitle[0]} <br /> <span className="text-indigo-600">{t.contactTitle[1]}</span>
                                </h2>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="mailto:anwar@dev.com" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-indigo-700 transition-all text-center">
                                        {t.btnEmail}
                                    </a>
                                    <button 
                                        onClick={handleDownloadCV}
                                        className={`px-8 py-4 rounded-xl font-black uppercase text-[10px] tracking-widest border ${isDarkMode ? 'border-white/10 text-white hover:bg-white/5' : 'border-black/10 text-black hover:bg-black/5'} transition-all`}
                                    >
                                        Dapatkan CV
                                    </button>
                                </div>
                            </div>
                            <div className="relative min-h-[300px] lg:min-h-full overflow-hidden">
                                <img 
                                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000" 
                                    alt="Space"
                                    className="absolute inset-0 w-full h-full object-cover grayscale brightness-50"
                                />
                                <div className="absolute inset-0 bg-indigo-900/20 mix-blend-multiply"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center">
                                        <p className="text-white text-3xl font-black tracking-tighter italic uppercase">EST. 2026</p>
                                        <div className="h-[2px] w-12 bg-indigo-500 mx-auto mt-2"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="text-center md:text-left">
                                <p className="text-[9px] font-black uppercase tracking-[0.6em] text-slate-600 mb-1">Muhammad Anwar Syaddad</p>
                                <p className="text-[7px] font-bold text-slate-400 tracking-[0.3em] uppercase">{t.footerRights}</p>
                            </div>
                            <div className="flex gap-8 text-[8px] font-black uppercase tracking-[0.3em] text-slate-500">
                                {['Instagram', 'GitHub', 'LinkedIn'].map(link => (
                                    <button key={link} onClick={() => handleDummyClick(link)} className="hover:text-indigo-500 transition-colors uppercase">
                                        {link}
                                    </button>
                                ))}
                            </div>
                            <div className={`flex items-center gap-3 ${isDarkMode ? 'bg-white/[0.03]' : 'bg-black/[0.03]'} px-4 py-2 rounded-full border ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                                <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-[7px] font-black text-slate-500 tracking-[0.2em] uppercase">{t.systemStatus}</span>
                            </div>
                        </div>
                    </section>
                </main>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-gradient {
                    background-size: 300% 300%;
                    animation: gradient 8s ease infinite;
                }
                html.lenis { height: auto; }
                .lenis.lenis-smooth { scroll-behavior: auto; }
                .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
                .lenis.lenis-stopped { overflow: hidden; }
                
                /* Perspektif CSS untuk Efek 3D */
                .perspective-1000 {
                    perspective: 1000px;
                }
            `}} />
        </>
    );
}