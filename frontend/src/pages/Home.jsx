
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileText,
  GraduationCap,
  Handshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";

// Laravel API configuration
const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

function Home() {
  const [statistics, setStatistics] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  // Get real data from Laravel backend
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const response = await fetch(`${API_URL}/home`);

        if (!response.ok) {
          throw new Error("Unable to fetch home data");
        }

        const data = await response.json();

        setStatistics(data.statistics || {});
        setAnnouncements(data.announcements || []);
        setApiError(false);
      } catch (error) {
        console.error("Home API Error:", error);
        setApiError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // System statistics
  const stats = [
    {
      title: "Registered Students",
      value: statistics?.students,
      icon: Users,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Partner Organizations",
      value: statistics?.organizations,
      icon: Building2,
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      title: "Internship Applications",
      value: statistics?.applications,
      icon: ClipboardList,
      color: "bg-cyan-100 text-cyan-700",
    },
    {
      title: "Successful Placements",
      value: statistics?.placements,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-700",
    },
  ];

  // System features
  const features = [
    {
      icon: GraduationCap,
      title: "Student Management",
      description:
        "Manage student information, registration, and internship participation.",
    },
    {
      icon: ClipboardList,
      title: "Internship Application",
      description:
        "Allow students to submit and track their internship applications.",
    },
    {
      icon: Building2,
      title: "Organization Management",
      description:
        "Manage partner organizations and available internship opportunities.",
    },
    {
      icon: Handshake,
      title: "Internship Placement",
      description:
        "Organize internship placements and connect students with organizations.",
    },
    {
      icon: Users,
      title: "Supervisor Management",
      description:
        "Assign university supervisors and monitor student internship progress.",
    },
    {
      icon: FileText,
      title: "Reports and Evaluation",
      description:
        "Submit internship reports, evaluate performance, and generate reports.",
    },
  ];

  // Internship process
  const steps = [
    {
      number: "01",
      title: "Registration",
      description: "Students register and create their profiles.",
    },
    {
      number: "02",
      title: "Application",
      description: "Students apply for internship opportunities.",
    },
    {
      number: "03",
      title: "Approval",
      description: "Applications are reviewed and approved.",
    },
    {
      number: "04",
      title: "Placement",
      description: "Students are assigned to organizations.",
    },
    {
      number: "05",
      title: "Monitoring",
      description: "Supervisors monitor internship progress.",
    },
    {
      number: "06",
      title: "Evaluation",
      description: "Students submit reports and receive evaluations.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">

        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-400/10" />
        <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-white/5" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
              <GraduationCap size={18} />
              Wollo University
            </span>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Welcome to the{" "}
              <span className="text-cyan-300">
                Internship Management
              </span>{" "}
              System
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
              A centralized platform designed to simplify internship
              applications, student placements, supervision, monitoring,
              and evaluation at Wollo University.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/internship-application"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-blue-900 shadow-lg transition hover:bg-blue-50"
              >
                Manage Applications
                <ArrowRight size={19} />
              </Link>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-lg border border-white/50 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Explore System
                <ChevronRight size={19} />
              </a>

            </div>
          </div>

          {/* Hero illustration */}
          <div className="hidden lg:flex lg:justify-center">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-[3rem] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm xl:h-96 xl:w-96">

              <div className="absolute inset-5 rounded-[2.5rem] border border-white/20" />

              <div className="text-center">
                <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-3xl bg-white shadow-xl">
                  <GraduationCap
                    size={85}
                    className="text-blue-800"
                    strokeWidth={1.5}
                  />
                </div>

                <h2 className="mt-7 text-2xl font-bold">
                  Learn. Practice. Grow.
                </h2>

                <p className="mt-2 text-blue-100">
                  Connecting Education with Industry
                </p>
              </div>

              <div className="absolute -left-8 top-12 rounded-xl bg-white p-4 text-blue-900 shadow-lg">
                <BriefcaseBusiness size={28} />
              </div>

              <div className="absolute -bottom-6 -right-5 rounded-xl bg-white p-4 text-blue-900 shadow-lg">
                <CheckCircle2 size={28} />
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section id="about" className="scroll-mt-20 px-5 py-16 sm:px-8 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
              About Our System
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Making Internship Management Easier
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              The Wollo University Internship Management and Placement
              System provides a centralized digital environment for
              managing the complete internship process. It improves
              communication, information management, supervision,
              and coordination between students, university staff,
              and host organizations.
            </p>

          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <ShieldCheck size={30} />
              </div>

              <h3 className="text-xl font-bold">Centralized Management</h3>

              <p className="mt-3 leading-7 text-slate-600">
                Manage internship information and activities through
                one organized platform.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                <Clock3 size={30} />
              </div>

              <h3 className="text-xl font-bold">Time Efficiency</h3>

              <p className="mt-3 leading-7 text-slate-600">
                Reduce manual paperwork and simplify internship
                application and reporting activities.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <BarChart3 size={30} />
              </div>

              <h3 className="text-xl font-bold">Better Monitoring</h3>

              <p className="mt-3 leading-7 text-slate-600">
                Support internship progress monitoring, evaluation,
                and report generation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section id="features" className="bg-white px-5 py-16 sm:px-8 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
              What We Offer
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Our System Features
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Explore the main services designed to support
              effective internship management.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                    <Icon size={29} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="process" className="bg-slate-100 px-5 py-16 sm:px-8 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
              Internship Process
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              How the System Works
            </h2>

            <p className="mt-4 text-slate-600">
              A simple process from student registration to final evaluation.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-lg font-bold text-white">
                  {step.number}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-2 leading-6 text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= STATISTICS SECTION ================= */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
              System Overview
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Our System at a Glance
            </h2>

            <p className="mt-4 text-slate-600">
              Statistics retrieved from the university system.
            </p>
          </div>

          {apiError && (
            <p className="mt-6 rounded-lg bg-amber-50 p-4 text-center text-sm text-amber-800">
              Statistics are currently unavailable. Please check the
              Laravel API connection.
            </p>
          )}

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-3xl font-extrabold text-slate-900">
                        {loading
                          ? "..."
                          : stat.value ?? "—"}
                      </h3>
                    </div>

                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${stat.color}`}>
                      <Icon size={28} />
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================= ANNOUNCEMENTS ================= */}
      <section id="announcements" className="bg-white px-5 py-16 sm:px-8 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="flex flex-wrap items-end justify-between gap-4">

            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-blue-700">
                Latest Updates
              </span>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                News & Announcements
              </h2>
            </div>

          </div>

          {announcements.length > 0 ? (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {announcements.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:shadow-lg"
                >
                  <div className="flex items-center gap-2 text-sm text-blue-700">
                    <CalendarDays size={17} />
                    {item.created_at
                      ? new Date(item.created_at).toLocaleDateString()
                      : "Date unavailable"}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}

            </div>
          ) : (
            <div className="mt-9 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">

              <CalendarDays
                size={42}
                className="mx-auto text-slate-400"
              />

              <h3 className="mt-4 text-lg font-bold text-slate-800">
                {loading
                  ? "Loading announcements..."
                  : "No Announcements Available"}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                University announcements will appear here when published.
              </p>

            </div>
          )}

        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-700 px-5 py-16 text-center text-white sm:px-8">

        <div className="mx-auto max-w-3xl">

          <h2 className="text-3xl font-bold sm:text-4xl">
            Start Your Internship Journey
          </h2>

          <p className="mt-5 leading-8 text-blue-100">
            Explore internship opportunities, manage applications,
            and develop practical professional skills through
            Wollo University's Internship Management System.
          </p>

          <Link
            to="/internship-application"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-7 py-4 font-bold text-blue-900 transition hover:bg-blue-50"
          >
            Go to Internship Applications
            <ArrowRight size={20} />
          </Link>

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="bg-slate-950 px-5 py-14 text-white sm:px-8">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700">
                <GraduationCap size={28} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Wollo University
                </h2>

                <p className="text-sm text-slate-400">
                  Internship Management System
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md leading-7 text-slate-400">
              A digital platform supporting internship application,
              placement, supervision, monitoring, and evaluation.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold">
              Contact & Useful Links
            </h3>

            <div className="mt-5 space-y-4 text-slate-400">

              <p className="flex items-center gap-3">
                <MapPin size={19} className="text-blue-400" />
                Wollo University, Ethiopia
              </p>

              <p className="flex items-center gap-3">
                <Mail size={19} className="text-blue-400" />
                University Contact Office
              </p>

              <p className="flex items-center gap-3">
                <Phone size={19} className="text-blue-400" />
                Contact the university administration
              </p>

            </div>

            <div className="mt-6 flex flex-wrap gap-5 text-sm">
              <Link to="/dashboard" className="transition hover:text-blue-400">
                Dashboard
              </Link>

              <Link to="/organizations" className="transition hover:text-blue-400">
                Organizations
              </Link>

              <Link to="/reports" className="transition hover:text-blue-400">
                Reports
              </Link>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Wollo University.
          Internship Management and Placement System. All Rights Reserved.
        </div>

      </section>

    </div>
  );
}

export default Home;
