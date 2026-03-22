import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from "@/hooks/useQueries";
import {
  Box,
  ChevronRight,
  Code2,
  ExternalLink,
  Figma,
  GitBranch,
  Github,
  Globe,
  Layers,
  Linkedin,
  Menu,
  Palette,
  Send,
  Smartphone,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiDribbble } from "react-icons/si";
import { toast } from "sonner";

const NAV_LINKS = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Keahlian", href: "#skills" },
  { label: "Proyek", href: "#projects" },
  { label: "Kontak", href: "#contact" },
];

const SKILLS = [
  {
    title: "UI/UX Design",
    icon: <Palette className="w-5 h-5" />,
    items: [
      { icon: <Figma className="w-5 h-5 text-purple-500" />, label: "Figma" },
      {
        icon: <Layers className="w-5 h-5 text-blue-500" />,
        label: "Prototyping",
      },
      {
        icon: <Palette className="w-5 h-5 text-pink-500" />,
        label: "Branding",
      },
      {
        icon: <Smartphone className="w-5 h-5 text-green-500" />,
        label: "Mobile UX",
      },
      { icon: <Zap className="w-5 h-5 text-yellow-500" />, label: "Wireframe" },
      {
        icon: <Box className="w-5 h-5 text-orange-500" />,
        label: "Design Sys",
      },
    ],
  },
  {
    title: "Frontend Dev",
    icon: <Code2 className="w-5 h-5" />,
    items: [
      { icon: <Code2 className="w-5 h-5 text-blue-600" />, label: "React" },
      { icon: <Globe className="w-5 h-5 text-sky-500" />, label: "TypeScript" },
      { icon: <Layers className="w-5 h-5 text-teal-500" />, label: "Tailwind" },
      { icon: <Zap className="w-5 h-5 text-yellow-400" />, label: "Next.js" },
      { icon: <Box className="w-5 h-5 text-violet-500" />, label: "Vite" },
      {
        icon: <Smartphone className="w-5 h-5 text-cyan-500" />,
        label: "React Native",
      },
    ],
  },
  {
    title: "Tools",
    icon: <Terminal className="w-5 h-5" />,
    items: [
      { icon: <GitBranch className="w-5 h-5 text-orange-600" />, label: "Git" },
      {
        icon: <Terminal className="w-5 h-5 text-gray-700" />,
        label: "VS Code",
      },
      { icon: <Globe className="w-5 h-5 text-blue-500" />, label: "Notion" },
      { icon: <Box className="w-5 h-5 text-green-600" />, label: "Storybook" },
      { icon: <Zap className="w-5 h-5 text-red-500" />, label: "Jira" },
      { icon: <Layers className="w-5 h-5 text-indigo-500" />, label: "Slack" },
    ],
  },
];

const PROJECTS = [
  {
    image: "/assets/generated/project-app1.dim_600x400.jpg",
    title: "HealthTrack Mobile App",
    description:
      "Aplikasi kesehatan personal yang membantu pengguna memantau aktivitas harian, nutrisi, dan kesejahteraan mental dengan antarmuka yang intuitif.",
    tags: ["React Native", "TypeScript", "Figma"],
    link: "#",
  },
  {
    image: "/assets/generated/project-app2.dim_600x400.jpg",
    title: "Warung Digital E-Commerce",
    description:
      "Platform belanja online lokal dengan pengalaman pengguna yang mulus, sistem pembayaran terintegrasi, dan manajemen produk yang sederhana.",
    tags: ["Next.js", "Tailwind CSS", "Node.js"],
    link: "#",
  },
  {
    image: "/assets/generated/project-app3.dim_600x400.jpg",
    title: "DataViz Dashboard",
    description:
      "Dasbor analitik interaktif untuk tim pemasaran dengan visualisasi data real-time, laporan otomatis, dan desain responsif.",
    tags: ["React", "D3.js", "REST API"],
    link: "#",
  },
];

function scrollToSection(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-hero border-b border-border/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-foreground text-primary-foreground flex items-center justify-center text-xs font-bold rounded-sm font-serif">
            SC
          </div>
          <span className="font-semibold text-sm text-foreground hidden sm:block">
            Sari Cahaya
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
              onClick={() => scrollToSection(link.href)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Button
            data-ocid="nav.resume.button"
            variant="outline"
            size="sm"
            className="hidden md:flex rounded-full border-foreground/80 text-foreground bg-hero hover:bg-foreground hover:text-primary-foreground text-xs font-medium px-5"
            asChild
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Lihat Resume
            </a>
          </Button>

          <button
            type="button"
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-hero border-t border-border px-6 py-4 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => {
                  scrollToSection(link.href);
                  setMobileOpen(false);
                }}
                className="text-sm font-medium text-muted-foreground hover:text-foreground text-left transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-foreground"
            >
              Lihat Resume →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="bg-hero min-h-[calc(100vh-64px)] flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 w-full py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-7"
        >
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Portfolio
            </p>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground leading-[1.05] tracking-tight">
              Halo, Saya
              <br />
              <span className="italic">Sari Cahaya</span>
            </h1>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed max-w-md">
            UI/UX Designer &amp; Frontend Developer dengan pengalaman 5+ tahun
            menciptakan pengalaman digital yang indah, fungsional, dan berpusat
            pada pengguna.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              data-ocid="hero.projects.primary_button"
              onClick={() => scrollToSection("#projects")}
              className="bg-foreground text-primary-foreground hover:bg-foreground/85 rounded-xl px-7 py-3 text-sm font-semibold h-auto"
            >
              Lihat Proyek
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              data-ocid="hero.contact.secondary_button"
              variant="outline"
              onClick={() => scrollToSection("#contact")}
              className="border-foreground/70 text-foreground bg-hero hover:bg-foreground hover:text-primary-foreground rounded-xl px-7 py-3 text-sm font-semibold h-auto"
            >
              Hubungi Saya
            </Button>
          </div>
        </motion.div>

        {/* Right – portrait */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-80 lg:w-96 lg:h-[480px]">
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
              <img
                src="/assets/generated/portrait-sari.dim_600x700.jpg"
                alt="Sari Cahaya"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-foreground/10 rounded-2xl -z-10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-background py-24">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              01 / Tentang Saya
            </p>
            <h2 className="font-serif text-4xl font-bold text-foreground leading-tight">
              Tentang Saya
            </h2>
          </div>
          <p className="text-[15px] text-muted-foreground leading-[1.75]">
            Saya adalah seorang desainer dan pengembang yang bersemangat dalam
            menciptakan produk digital yang tidak hanya indah secara visual
            tetapi juga memberikan pengalaman pengguna yang luar biasa. Saya
            percaya bahwa desain yang baik adalah jembatan antara teknologi dan
            manusia.
          </p>
          <ul className="space-y-3">
            {[
              "5+ tahun pengalaman di bidang UI/UX Design",
              "Spesialisasi dalam desain produk mobile & web",
              "Kolaborasi erat dengan tim engineering & product",
              "Berpengalaman di startup dan perusahaan teknologi",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-muted-foreground"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-foreground flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-card">
            <img
              src="/assets/generated/about-working.dim_600x500.jpg"
              alt="Sari bekerja"
              className="w-full h-72 object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="bg-hero py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
            02 / Keahlian
          </p>
          <h2 className="font-serif text-4xl font-bold text-foreground">
            Keahlian
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILLS.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-card"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-foreground">{category.icon}</span>
                <h3 className="font-semibold text-foreground text-[15px]">
                  {category.title}
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {category.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-1.5 p-2.5 bg-background rounded-xl border border-border/70 hover:shadow-xs transition-shadow"
                  >
                    {item.icon}
                    <span className="text-[10px] font-medium text-muted-foreground text-center leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="bg-background py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
            03 / Proyek
          </p>
          <h2 className="font-serif text-4xl font-bold text-foreground">
            Proyek Pilihan
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              data-ocid={`projects.item.${i + 1}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden shadow-card border border-border/60 group"
            >
              <div className="overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-semibold text-foreground text-[15px] leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-[10px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground border-0"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <a
                  href={project.link}
                  data-ocid={`projects.view.button.${i + 1}`}
                  className="flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-muted-foreground transition-colors pt-1 group/link"
                >
                  Lihat Proyek
                  <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submitContact = useSubmitContact();

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Nama wajib diisi";
    if (!form.email.trim()) e.email = "Email wajib diisi";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      e.email = "Format email tidak valid";
    if (!form.message.trim()) e.message = "Pesan wajib diisi";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    try {
      await submitContact.mutateAsync(form);
      toast.success("Pesan terkirim! Saya akan menghubungi Anda segera.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Gagal mengirim pesan. Coba lagi.");
    }
  }

  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <section id="contact" className="bg-dark-surface text-[oklch(0.86_0_0)]">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.6_0_0)] mb-2">
            04 / Kontak
          </p>
          <h2 className="font-serif text-4xl font-bold text-[oklch(0.96_0.013_85)]">
            Mari Berkolaborasi
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-medium text-[oklch(0.75_0_0)]"
                  >
                    Nama
                  </label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.name.input"
                    placeholder="Nama Anda"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="bg-[oklch(0.3_0_0)] border-[oklch(0.38_0_0)] text-[oklch(0.95_0_0)] placeholder:text-[oklch(0.55_0_0)] focus-visible:ring-[oklch(0.65_0_0)] rounded-lg h-11"
                  />
                  {errors.name && (
                    <p
                      data-ocid="contact.name.error_state"
                      className="text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-medium text-[oklch(0.75_0_0)]"
                  >
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    data-ocid="contact.email.input"
                    type="email"
                    placeholder="email@anda.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="bg-[oklch(0.3_0_0)] border-[oklch(0.38_0_0)] text-[oklch(0.95_0_0)] placeholder:text-[oklch(0.55_0_0)] focus-visible:ring-[oklch(0.65_0_0)] rounded-lg h-11"
                  />
                  {errors.email && (
                    <p
                      data-ocid="contact.email.error_state"
                      className="text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-medium text-[oklch(0.75_0_0)]"
                >
                  Pesan
                </label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.message.textarea"
                  placeholder="Ceritakan tentang proyek Anda..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  rows={5}
                  className="bg-[oklch(0.3_0_0)] border-[oklch(0.38_0_0)] text-[oklch(0.95_0_0)] placeholder:text-[oklch(0.55_0_0)] focus-visible:ring-[oklch(0.65_0_0)] rounded-lg resize-none"
                />
                {errors.message && (
                  <p
                    data-ocid="contact.message.error_state"
                    className="text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                data-ocid="contact.submit_button"
                disabled={submitContact.isPending}
                className="w-full bg-[oklch(0.38_0_0)] hover:bg-[oklch(0.45_0_0)] text-[oklch(0.95_0_0)] border border-[oklch(0.5_0_0)] rounded-lg h-12 font-semibold text-sm transition-colors"
              >
                {submitContact.isPending ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Mengirim...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Kirim Pesan
                  </span>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="font-serif text-xl font-semibold text-[oklch(0.96_0.013_85)] mb-2">
                Sari Cahaya
              </h3>
              <p className="text-sm text-[oklch(0.65_0_0)] leading-relaxed">
                Saya terbuka untuk peluang freelance, kolaborasi proyek, dan
                posisi full-time.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: <Linkedin className="w-5 h-5" />,
                  label: "LinkedIn",
                  sub: "/in/saricahaya",
                  href: "https://linkedin.com",
                  ocid: "contact.linkedin.link",
                },
                {
                  icon: <Github className="w-5 h-5" />,
                  label: "GitHub",
                  sub: "@saricahaya",
                  href: "https://github.com",
                  ocid: "contact.github.link",
                },
                {
                  icon: <SiDribbble className="w-5 h-5" />,
                  label: "Dribbble",
                  sub: "saricahaya",
                  href: "https://dribbble.com",
                  ocid: "contact.dribbble.link",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  data-ocid={social.ocid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[oklch(0.3_0_0)] border border-[oklch(0.38_0_0)] flex items-center justify-center text-[oklch(0.75_0_0)] group-hover:bg-[oklch(0.4_0_0)] transition-colors">
                    {social.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[oklch(0.9_0_0)]">
                      {social.label}
                    </p>
                    <p className="text-xs text-[oklch(0.6_0_0)]">
                      {social.sub}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="border-t border-[oklch(0.32_0_0)]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[oklch(0.55_0_0)]">
            © {currentYear}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[oklch(0.75_0_0)] transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <nav className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-xs text-[oklch(0.55_0_0)] hover:text-[oklch(0.75_0_0)] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Toaster position="top-right" richColors />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  );
}
