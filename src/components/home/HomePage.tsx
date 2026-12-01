import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Users,
  Target,
  Award,
  CheckCircle2,
  PlayCircle,
  FileText,
  ArrowRight,
  Star,
  PhoneCall,
  Menu,
  X,
  TrendingUp,
  ShieldCheck,
  Clock,
} from "lucide-react";

export default function HomePage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [callbackForm, setCallbackForm] = useState({
    name: "",
    phone: "",
    exam: "",
  });
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const courses = [
    {
      id: 1,
      category: "mentorship",
      badge: "MOST POPULAR",
      title: "1-on-1 Rankers Mentorship Program",
      subtitle:
        "Personalized study plans, weekly strategy calls & daily accountability.",
      features: [
        "Weekly 1-on-1 Video Calls",
        "Custom Daily Timetable",
        "24/7 Doubt Resolution on Chat",
      ],
      price: "₹2,499",
      originalPrice: "₹4,999",
      rating: "4.9 (1.2k+)",
    },
    {
      id: 2,
      category: "notes",
      badge: "HIGH YIELD",
      title: "Complete Revision Notes & Mind Maps",
      subtitle:
        "Crisp, exam-oriented PDFs, formula sheets & current affairs digests.",
      features: [
        "Subject-wise Short Notes",
        "Last-Minute Formula Sheets",
        "Downloadable & Printable PDFs",
      ],
      price: "₹999",
      originalPrice: "₹1,999",
      rating: "4.8 (3.4k+)",
    },
    {
      id: 3,
      category: "tests",
      badge: "EXAM PATTERN",
      title: "All-India Mock Test Series + Analytics",
      subtitle:
        "Real exam interface with detailed video solutions & AIR percentile.",
      features: [
        "25 Full-Length Mock Tests",
        "50+ Sectional & Topic Tests",
        "AI Weak-Area Identification",
      ],
      price: "₹1,499",
      originalPrice: "₹2,999",
      rating: "4.9 (2.8k+)",
    },
    {
      id: 4,
      category: "combo",
      badge: "ALL-IN-ONE PASS",
      title: "Ultimate Selection Master Pack",
      subtitle: "Complete Mentorship + All Revision Notes + Full Test Series.",
      features: [
        "Unlimited 1-on-1 Mentorship",
        "All PDF Notes & Mind Maps",
        "Complete Test Series Access",
      ],
      price: "₹3,999",
      originalPrice: "₹8,999",
      rating: "5.0 (950+)",
    },
  ];

  const filteredCourses =
    activeTab === "all"
      ? courses
      : courses.filter(
          (c) => c.category === activeTab || c.category === "combo",
        );

  const handleCallbackSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCallbackSubmitted(true);
    setTimeout(() => setCallbackSubmitted(false), 4000);
    setCallbackForm({ name: "", phone: "", exam: "" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* ================= TOP ANNOUNCEMENT BAR ================= */}
      <div className="bg-[#0F172A] text-white text-xs py-2 px-4 text-center font-medium">
        🎉 <span className="text-orange-400 font-bold">New Batch Alert:</span>{" "}
        Get 2 Free Mock Tests & Sample Revision Notes on Signup!{" "}
        <button
          onClick={() => navigate("/login")}
          className="underline font-bold ml-1 hover:text-orange-300"
        >
          Claim Now →
        </button>
      </div>

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div
          onClick={() => navigate("/")}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        >
          {/* Brand Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-orange-600/20">
              🚀
            </div>
            <div>
              <span className="block text-xl font-extrabold text-slate-900 tracking-tight leading-none">
                EduPrep
              </span>
              <span className="block text-[10px] font-bold text-orange-600 tracking-widest uppercase">
                Mentorship & Prep
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#programs" className="hover:text-orange-600 transition">
              Programs
            </a>
            <a href="#features" className="hover:text-orange-600 transition">
              Why Us
            </a>
            <a
              href="#free-resources"
              className="hover:text-orange-600 transition"
            >
              Free Notes
            </a>
            <a
              href="#testimonials"
              className="hover:text-orange-600 transition"
            >
              Selections
            </a>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-orange-600 transition"
            >
              Student Login
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-orange-700 text-white text-xs font-bold shadow-md shadow-orange-600/20 transition"
            >
              Join Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-5 space-y-3">
            <a
              href="#programs"
              className="block py-2 text-sm font-semibold text-slate-700"
            >
              Programs
            </a>
            <a
              href="#features"
              className="block py-2 text-sm font-semibold text-slate-700"
            >
              Why Us
            </a>
            <a
              href="#free-resources"
              className="block py-2 text-sm font-semibold text-slate-700"
            >
              Free Notes
            </a>
            <a
              href="#testimonials"
              className="block py-2 text-sm font-semibold text-slate-700"
            >
              Selections
            </a>
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => navigate("/login")}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="flex-1 py-2.5 rounded-xl bg-[#EA580C] text-white text-xs font-bold"
              >
                Sign Up Free
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="bg-gradient-to-br from-[#FFF7F2] via-[#FFF1E8] to-[#FFE7D9] py-12 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-orange-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse" />
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                Trusted by 50,000+ Serious Aspirants
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-serif font-bold text-slate-900 leading-[1.15]">
              Your Shortcut to Top Ranks:{" "}
              <span className="text-[#EA580C]">
                Mentorship, Notes & Test Series
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Stop drowning in bulky books. Prepare smartly with 1-on-1 guidance
              from past toppers, ultra-crisp revision notes, and real exam-level
              mock tests.
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => navigate("/signup")}
                className="px-7 py-4 rounded-2xl bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-bold flex items-center gap-2 shadow-xl shadow-slate-900/15 transition"
              >
                Start Free Preparation <ArrowRight size={16} />
              </button>
              <a
                href="#programs"
                className="px-7 py-4 rounded-2xl bg-white hover:bg-orange-50 text-slate-900 border border-slate-200 text-sm font-bold flex items-center gap-2 transition"
              >
                <PlayCircle size={18} className="text-[#EA580C]" /> Explore
                Courses
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-600" /> 1-on-1
                Topper Mentors
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-600" /> Updated
                2026 Syllabus
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-600" /> Instant
                PDF Downloads
              </span>
            </div>
          </div>

          {/* Right Quick Callback Card (EduTap Style Lead Capture) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-orange-100">
              <span className="text-[11px] font-bold tracking-widest text-[#EA580C] uppercase block mb-1">
                Free Strategy Session
              </span>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
                Talk to an Exam Mentor
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Confused about study plan or resources? Book a free 15-minute
                1-on-1 counseling call.
              </p>

              {callbackSubmitted ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2
                    size={32}
                    className="text-emerald-600 mx-auto"
                  />
                  <h4 className="font-bold text-emerald-900 text-sm">
                    Callback Requested!
                  </h4>
                  <p className="text-xs text-emerald-700">
                    Our senior mentor will call you within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={callbackForm.name}
                      onChange={(e) =>
                        setCallbackForm({
                          ...callbackForm,
                          name: e.target.value,
                        })
                      }
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={callbackForm.phone}
                      onChange={(e) =>
                        setCallbackForm({
                          ...callbackForm,
                          phone: e.target.value,
                        })
                      }
                      placeholder="Enter 10-digit mobile number"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                      Target Exam
                    </label>
                    <select
                      required
                      value={callbackForm.exam}
                      onChange={(e) =>
                        setCallbackForm({
                          ...callbackForm,
                          exam: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:border-orange-500 bg-white"
                    >
                      <option value="">Select Your Target Exam</option>
                      <option value="jee">JEE Main / Advanced</option>
                      <option value="neet">NEET UG</option>
                      <option value="upsc">UPSC CSE</option>
                      <option value="cat">CAT / MBA</option>
                      <option value="gate">GATE / ESE</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#EA580C] hover:bg-orange-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-orange-600/20 transition mt-2"
                  >
                    <PhoneCall size={15} /> Request Free Callback
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= IMPACT METRICS STRIP ================= */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-2xl bg-slate-50">
            <span className="block text-3xl font-extrabold text-[#EA580C]">
              10,000+
            </span>
            <span className="text-xs font-semibold text-slate-600 mt-1 block">
              1-on-1 Mentorship Calls
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50">
            <span className="block text-3xl font-extrabold text-[#EA580C]">
              50,000+
            </span>
            <span className="text-xs font-semibold text-slate-600 mt-1 block">
              Revision Notes Downloaded
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50">
            <span className="block text-3xl font-extrabold text-[#EA580C]">
              200K+
            </span>
            <span className="text-xs font-semibold text-slate-600 mt-1 block">
              Mock Tests Attempted
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50">
            <span className="block text-3xl font-extrabold text-[#EA580C]">
              4.9 / 5
            </span>
            <span className="text-xs font-semibold text-slate-600 mt-1 block">
              Average Student Rating
            </span>
          </div>
        </div>
      </section>

      {/* ================= PROGRAMS & COURSES CATALOG ================= */}
      <section id="programs" className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
              Structured Preparation
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">
              Choose Your Winning Edge
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Whether you need personal mentorship, crisp revision PDFs, or
              exam-level mock tests—pick a plan tailored to your weak areas.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { id: "all", label: "All Programs" },
              { id: "mentorship", label: "1-on-1 Mentorship" },
              { id: "notes", label: "Revision Notes" },
              { id: "tests", label: "Test Series" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition ${
                  activeTab === tab.id
                    ? "bg-[#0F172A] text-white shadow-md"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-orange-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Course Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-lg bg-orange-100 text-[#EA580C] text-[10px] font-extrabold tracking-wider">
                      {course.badge}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star size={13} fill="currentColor" /> {course.rating}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-5">
                    {course.subtitle}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {course.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-emerald-500 shrink-0 mt-0.5"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-extrabold text-slate-900">
                      {course.price}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      {course.originalPrice}
                    </span>
                  </div>
                  <button
                    onClick={() => navigate("/signup")}
                    className="w-full py-3 rounded-xl bg-[#EA580C] hover:bg-orange-700 text-white text-xs font-bold transition"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE EDUPREP ================= */}
      <section id="features" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
              The EduPrep Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">
              Built for Serious Aspirants
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-7 rounded-3xl bg-[#FFF8F4] border border-orange-100">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center mb-5">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Mentors Who Cleared It
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No generic advice. Get paired with mentors who have personally
                aced your target exam and know exact exam-hall strategies.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#FFF8F4] border border-orange-100">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center mb-5">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Zero-Fluff Revision Notes
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                100-page chapters condensed into 8-page visual mind maps and
                formula sheets so you can revise the entire syllabus in 48
                hours.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#FFF8F4] border border-orange-100">
              <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center mb-5">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Deep Performance Analytics
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every mock test breaks down your accuracy, time spent per
                question, and weak sub-topics compared against top 1% scorers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FREE STARTER KIT BANNER ================= */}
      <section id="free-resources" className="py-14 bg-[#0F172A] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider">
              100% Free Starter Kit
            </span>
            <h2 className="text-3xl font-serif font-bold">
              Try Before You Trust Us
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Create a free student account right now and instantly unlock 5
              sample chapter notes, 2 full-length All-India mock tests, and a
              free mentorship consultation.
            </p>
          </div>
          <button
            onClick={() => navigate("/signup")}
            className="px-8 py-4 rounded-2xl bg-[#EA580C] hover:bg-orange-600 text-white font-bold text-sm shrink-0 shadow-xl shadow-orange-600/30 transition flex items-center gap-2"
          >
            Unlock Free Starter Kit <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section id="testimonials" className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
              Student Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">
              Hear From Our Top Rankers
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Ananya Verma",
                rank: "AIR 42 • Selected",
                quote:
                  "The short revision notes saved my last month of preparation. Instead of re-reading heavy textbooks, I revised every formula sheet 4 times.",
              },
              {
                name: "Rohan Kulkarni",
                rank: "99.4 Percentile",
                quote:
                  "My mentor identified that I was spending too much time on tricky questions in mocks. Fixing that single habit boosted my score by 35 marks.",
              },
              {
                name: "Sneha Nair",
                rank: "AIR 19 • Selected",
                quote:
                  "EduPrep’s test series matched the exact difficulty level of the actual exam. The post-test analytics showed me exactly where I was losing accuracy.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm"
              >
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 italic leading-relaxed mb-6">
                  "{item.quote}"
                </p>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {item.name}
                  </h4>
                  <span className="text-xs font-bold text-[#EA580C]">
                    {item.rank}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          <div>
            <span className="text-lg font-extrabold text-white block mb-2">
              EduPrep
            </span>
            <p className="leading-relaxed">
              Empowering aspirants across India with structured 1-on-1
              mentorship, concise revision notes, and real-exam test series.
            </p>
          </div>
          <div>
            <h5 className="text-white font-bold uppercase tracking-wider mb-3">
              Offerings
            </h5>
            <ul className="space-y-2">
              <li>
                <a href="#programs" className="hover:text-white">
                  1-on-1 Mentorship
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white">
                  Short Revision Notes
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white">
                  All-India Test Series
                </a>
              </li>
              <li>
                <a href="#free-resources" className="hover:text-white">
                  Free Mock Tests
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold uppercase tracking-wider mb-3">
              Company
            </h5>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white">
                  Success Stories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Become a Mentor
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold uppercase tracking-wider mb-3">
              Get Started
            </h5>
            <p className="mb-3">
              Create your free account to access study resources.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2.5 rounded-xl bg-[#EA580C] text-white font-bold hover:bg-orange-700 transition"
            >
              Login / Sign Up
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 text-center text-[11px]">
          © {new Date().getFullYear()} EduPrep Technologies. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
