"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const skills = [
    { name: "React", level: 90, icon: "⚛️" },
    { name: "TypeScript", level: 85, icon: "📘" },
    { name: "Next.js", level: 88, icon: "▲" },
    { name: "Node.js", level: 80, icon: "🟢" },
  ];

  const projects = [
    {
      title: "프로젝트 A",
      desc: "혁신적인 웹 애플리케이션",
      tags: ["React", "Next.js"],
      emoji: "🚀",
    },
    {
      title: "프로젝트 B",
      desc: "사용자 친화적인 대시보드",
      tags: ["TypeScript", "Node.js"],
      emoji: "📊",
    },
    {
      title: "프로젝트 C",
      desc: "실시간 데이터 시각화",
      tags: ["React", "D3.js"],
      emoji: "📈",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* 애니메이션 배경 그라데이션 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
        <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />
      </div>

      {/* 마우스 따라다니는 효과 */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.1), transparent 80%)`,
        }}
      />

      {/* 네비게이션 - 글래스모피즘 */}
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          scrollY > 50 ? "top-2" : ""
        }`}
      >
        <div className="px-6 py-3 rounded-full backdrop-blur-2xl bg-white/40 shadow-lg border border-white/20">
          <div className="flex gap-8 items-center">
            <div className="text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Portfolio
            </div>
            <div className="flex gap-6 text-sm font-medium text-gray-700">
              <a
                href="#about"
                className="hover:text-blue-600 transition-colors"
              >
                About
              </a>
              <a
                href="#skills"
                className="hover:text-blue-600 transition-colors"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="hover:text-blue-600 transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="hover:text-blue-600 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* 히어로 섹션 */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative z-10">
        <div
          className={`text-center max-w-4xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* 프로필 카드 - 글래스모피즘 */}
          <div className="mb-8 inline-block">
            <div className="w-36 h-36 rounded-3xl backdrop-blur-2xl bg-white/40 border border-white/20 shadow-2xl flex items-center justify-center text-5xl hover:scale-105 transition-transform">
              👨‍💻
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
            안녕하세요 👋
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              개발자 홍길동입니다
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto font-medium">
            사용자 경험을 최우선으로 생각하는 풀스택 개발자입니다.
            <br />
            깔끔한 코드와 아름다운 디자인을 추구합니다.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl backdrop-blur-2xl bg-gradient-to-r from-blue-500/90 to-indigo-500/90 text-white font-medium hover:scale-105 transition-all shadow-xl border border-white/20 hover:shadow-2xl"
            >
              연락하기
            </a>
            <a
              href="#projects"
              className="px-8 py-4 rounded-2xl backdrop-blur-2xl bg-white/40 text-gray-700 font-medium hover:scale-105 transition-all shadow-lg border border-white/20 hover:bg-white/50"
            >
              프로젝트 보기
            </a>
          </div>

          {/* 소셜 링크 */}
          <div className="flex gap-4 justify-center mt-12">
            {[
              { name: "GitHub", icon: "💻" },
              { name: "LinkedIn", icon: "💼" },
              { name: "Email", icon: "✉️" },
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="w-14 h-14 rounded-2xl backdrop-blur-2xl bg-white/40 border border-white/20 shadow-lg flex items-center justify-center text-2xl hover:scale-110 hover:bg-white/50 transition-all"
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 스킬 섹션 */}
      <section id="skills" className="py-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            기술 스택
          </h2>
          <div className="grid gap-6">
            {skills.map((skill, i) => (
              <div
                key={i}
                className="rounded-3xl backdrop-blur-2xl bg-white/40 border border-white/20 p-6 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{skill.icon}</span>
                  <span className="font-bold text-gray-800 text-lg">
                    {skill.name}
                  </span>
                  <span className="ml-auto text-blue-600 font-semibold">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-white/50 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-1000 ease-out shadow-lg"
                    style={{
                      width: isVisible ? `${skill.level}%` : "0%",
                      transitionDelay: `${i * 100}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 프로젝트 섹션 */}
      <section id="projects" className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            주요 프로젝트
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div
                key={i}
                className="rounded-3xl backdrop-blur-2xl bg-white/40 border border-white/20 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 cursor-pointer group"
              >
                <div className="w-full h-40 rounded-2xl bg-gradient-to-br from-blue-100/50 to-indigo-100/50 backdrop-blur-sm mb-4 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                  {project.emoji}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-700 mb-4 font-medium">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full backdrop-blur-xl bg-blue-100/60 text-blue-700 text-sm font-semibold border border-blue-200/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 연락 섹션 */}
      <section id="contact" className="py-20 px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="rounded-3xl backdrop-blur-2xl bg-white/40 border border-white/20 shadow-2xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              함께 작업하고 싶으신가요?
            </h2>
            <p className="text-lg text-gray-700 mb-8 font-medium">
              새로운 프로젝트나 협업 기회에 대해 언제든 연락주세요!
            </p>
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl backdrop-blur-2xl bg-gradient-to-r from-blue-500/90 to-indigo-500/90 text-white font-semibold hover:shadow-2xl transition-all hover:scale-105 border border-white/20"
            >
              <span className="text-2xl">📧</span>
              <span>이메일 보내기</span>
            </a>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="py-8 px-6 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block px-6 py-3 rounded-full backdrop-blur-2xl bg-white/40 border border-white/20 shadow-lg">
            <p className="text-gray-700 font-medium">
              © 2024 Portfolio. Made with Next.js 💙
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </main>
  );
}
