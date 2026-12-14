
import { useState } from "react";
import { translations } from "./translations";

import {
  FiSearch,
  FiMapPin,
  FiBriefcase,
  FiUsers,
  FiShield,
  FiArrowRight,
  FiMenu,
  FiTool,
  FiTruck,
  FiHome,
  FiArrowLeft,
} from "react-icons/fi";

import WorkerRegister from "./WorkerRegister";
import WorkerLogin from "./WorkerLogin";
import WorkerDashboard from "./WorkerDashboard";
import EmployerRegister from "./EmployerRegister";
import EmployerLogin from "./EmployerLogin";
import EmployerDashboard from "./EmployerDashboard";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedJob, setSelectedJob] = useState(null);

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("portalLanguage") || "en";
  });

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const changeLanguage = (e) => {
    const selectedLanguage = e.target.value;
    setLanguage(selectedLanguage);
    localStorage.setItem("portalLanguage", selectedLanguage);
  };

  const goHome = () => {
    setCurrentPage("home");
    setRegisterOpen(false);
    setMenuOpen(false);
    setSelectedJob(null);
    window.scrollTo(0, 0);
  };

  const openPage = (page) => {
    setCurrentPage(page);
    setRegisterOpen(false);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleWorkerLogin = () => {
    openPage("workerDashboard");
  };

  const LanguageSelector = () => (
    <select
      className="language-select"
      value={language}
      onChange={changeLanguage}
      aria-label="Select language"
    >
      <option value="en">English</option>
      <option value="kn">ಕನ್ನಡ</option>
      <option value="hi">हिन्दी</option>
      <option value="ta">தமிழ்</option>
      <option value="te">తెలుగు</option>
    </select>
  );

  // WORKER REGISTRATION
  if (currentPage === "register") {
    return (
      <div className="app registration-view">
        <header className="navbar">
          <a
            href="#home"
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
          >
            <FiBriefcase />
            Karnataka<span>Jobs</span>
          </a>

          <LanguageSelector />

          <button className="nav-button" onClick={goHome}>
            <FiArrowLeft /> {t("backHome")}
          </button>
        </header>

        <WorkerRegister
          jobToApply={selectedJob}
          onRegistered={goHome}
          language={language}
        />
      </div>
    );
  }

  // WORKER LOGIN
  if (currentPage === "workerLogin") {
    return (
      <div className="app registration-view">
        <header className="navbar">
          <a
            href="#home"
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
          >
            <FiBriefcase />
            Karnataka<span>Jobs</span>
          </a>

          <LanguageSelector />

          <button className="nav-button" onClick={goHome}>
            <FiArrowLeft /> {t("backHome")}
          </button>
        </header>

        <WorkerLogin
          onLogin={handleWorkerLogin}
          onBack={goHome}
          language={language}
        />
      </div>
    );
  }

  // WORKER DASHBOARD
  if (currentPage === "workerDashboard") {
    const loggedInWorker = localStorage.getItem("workerAccount");

    if (!loggedInWorker) {
      return (
        <div className="app registration-view">
          <header className="navbar">
            <a
              href="#home"
              className="logo"
              onClick={(e) => {
                e.preventDefault();
                goHome();
              }}
            >
              <FiBriefcase />
              Karnataka<span>Jobs</span>
            </a>

            <LanguageSelector />

            <button className="nav-button" onClick={goHome}>
              <FiArrowLeft /> {t("backHome")}
            </button>
          </header>

          <WorkerLogin
            onLogin={handleWorkerLogin}
            onBack={goHome}
            language={language}
          />
        </div>
      );
    }

    return (
      <WorkerDashboard
        onLogout={() => {
          localStorage.removeItem("workerAccount");
          openPage("workerLogin");
        }}
        onHome={goHome}
        language={language}
      />
    );
  }

  // EMPLOYER REGISTRATION
  if (currentPage === "employer") {
    return (
      <div className="app registration-view">
        <header className="navbar">
          <a
            href="#home"
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
          >
            <FiBriefcase />
            Karnataka<span>Jobs</span>
          </a>

          <LanguageSelector />

          <button className="nav-button" onClick={goHome}>
            <FiArrowLeft /> {t("backHome")}
          </button>
        </header>

        <EmployerRegister
          onRegistered={() => openPage("employerLogin")}
          language={language}
        />
      </div>
    );
  }

  // EMPLOYER LOGIN
  if (currentPage === "employerLogin") {
    return (
      <div className="app registration-view">
        <header className="navbar">
          <a
            href="#home"
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
          >
            <FiBriefcase />
            Karnataka<span>Jobs</span>
          </a>

          <LanguageSelector />

          <button className="nav-button" onClick={goHome}>
            <FiArrowLeft /> {t("backHome")}
          </button>
        </header>

        <EmployerLogin
          onLogin={() => openPage("dashboard")}
          onRegister={() => openPage("employer")}
          language={language}
        />
      </div>
    );
  }

  // EMPLOYER DASHBOARD
  if (currentPage === "dashboard") {
    return (
      <EmployerDashboard
        onLogout={() => {
          localStorage.removeItem("employerAccount");
          openPage("employerLogin");
        }}
        onHome={goHome}
        language={language}
      />
    );
  }

  // SAMPLE JOBS
  const sampleJobs = [
    {
      id: "sample-1",
      title: "Construction Helper",
      district: "Mysuru",
      location: "Mysuru",
      wage: "600",
      type: "Construction",
    },
    {
      id: "sample-2",
      title: "Electrician Assistant",
      district: "Bengaluru",
      location: "Bengaluru",
      wage: "750",
      type: "Electrical",
    },
    {
      id: "sample-3",
      title: "Farm Worker",
      district: "Mandya",
      location: "Mandya",
      wage: "500",
      type: "Agriculture",
    },
    {
      id: "sample-4",
      title: "Painter Assistant",
      district: "Chamarajanagar",
      location: "Chamarajanagar",
      wage: "650",
      type: "Painting",
    },
    {
      id: "sample-5",
      title: "Delivery Helper",
      district: "Hassan",
      location: "Hassan",
      wage: "550",
      type: "Delivery",
    },
    {
      id: "sample-6",
      title: "Housekeeping Worker",
      district: "Mysuru",
      location: "Mysuru",
      wage: "500",
      type: "Housekeeping",
    },
  ];

  // EMPLOYER-POSTED JOBS
  const employerJobs = JSON.parse(
    localStorage.getItem("postedJobs") || "[]"
  ).map((job) => ({
    ...job,
    district: job.district,
    location: job.location,
    type: job.category,
  }));

  // COMBINE AVAILABLE JOBS ONLY
  const allJobs = [
    ...employerJobs.filter((job) => job.status !== "Closed"),
    ...sampleJobs,
  ];

  // SEARCH FILTER
  const filteredJobs = allJobs.filter((job) => {
    const searchText = search.toLowerCase();
    const locationText = location.toLowerCase();

    const searchMatch =
      job.title?.toLowerCase().includes(searchText) ||
      job.type?.toLowerCase().includes(searchText) ||
      job.category?.toLowerCase().includes(searchText);

    const locationMatch =
      job.district?.toLowerCase().includes(locationText) ||
      job.location?.toLowerCase().includes(locationText);

    return searchMatch && locationMatch;
  });

  // HOME PAGE
  return (
    <div className="app">
      <header className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            goHome();
          }}
        >
          <FiBriefcase />
          Karnataka<span>Jobs</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FiMenu />
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={goHome}>
            {t("home")}
          </a>

          <a
            href="#categories"
            onClick={() => setMenuOpen(false)}
          >
            {t("categories")}
          </a>

          <a
            href="#jobs"
            onClick={() => setMenuOpen(false)}
          >
            {t("findJobs")}
          </a>

          <a
            href="#employers"
            onClick={() => setMenuOpen(false)}
          >
            {t("employers")}
          </a>
        </nav>

        <LanguageSelector />

        <div className="register-menu">
          <button
            className="nav-button"
            onClick={() => setRegisterOpen(!registerOpen)}
          >
            {t("register")}
          </button>

          {registerOpen && (
            <div className="register-options">
              <button onClick={() => openPage("register")}>
                {t("registerWorker")}
              </button>

              <button onClick={() => openPage("workerLogin")}>
                {t("workerLogin")}
              </button>

              <button onClick={() => openPage("employer")}>
                {t("registerEmployer")}
              </button>

              <button onClick={() => openPage("employerLogin")}>
                {t("employerLogin")}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            {t("heroTag")}
          </span>

          <h1>{t("heroTitle")}</h1>

          <p>{t("heroDescription")}</p>

          <div className="search-box">
            <div className="search-input">
              <FiSearch />
              <input
                type="text"
                placeholder={t("jobPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="search-input">
              <FiMapPin />
              <input
                type="text"
                placeholder={t("districtPlaceholder")}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <button
              className="search-button"
              onClick={() => {
                document.getElementById("jobs")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              {t("searchJobs")} <FiArrowRight />
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <h3>1000+</h3>
              <p>{t("jobSeekers")}</p>
            </div>

            <div>
              <h3>500+</h3>
              <p>{t("jobOpportunities")}</p>
            </div>

            <div>
              <h3>31</h3>
              <p>{t("districts")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories section" id="categories">
        <div className="section-heading">
          <span>{t("explore")}</span>
          <h2>{t("popularCategories")}</h2>
          <p>{t("categoryDescription")}</p>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <FiTool />
            <h3>{t("construction")}</h3>
            <p>{t("constructionJobs")}</p>
          </div>

          <div className="category-card">
            <FiHome />
            <h3>{t("plumbing")}</h3>
            <p>{t("plumbingJobs")}</p>
          </div>

          <div className="category-card">
            <FiTruck />
            <h3>{t("driving")}</h3>
            <p>{t("drivingJobs")}</p>
          </div>

          <div className="category-card">
            <FiUsers />
            <h3>{t("cleaning")}</h3>
            <p>{t("cleaningJobs")}</p>
          </div>
        </div>
      </section>

      {/* JOB LISTINGS */}
      <section className="jobs-section section" id="jobs">
        <div className="section-heading">
          <span>{t("latest")}</span>
          <h2>{t("recentJobs")}</h2>
          <p>{t("jobsDescription")}</p>
        </div>

        <div className="job-grid">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <div className="job-icon">
                <FiBriefcase />
              </div>

              <span className="job-type">
                {job.type || job.category}
              </span>

              <h3>{job.title}</h3>

              <p>
                <FiMapPin /> {job.location || job.district}, Karnataka
              </p>

              <div className="job-card-bottom">
                <strong>₹{job.wage}/day</strong>
                <span>{t("dailyWage")}</span>
              </div>

              <button
                className="apply-button"
                onClick={() => {
                  setSelectedJob(job);
                  openPage("register");
                }}
              >
                {t("applyNow")} <FiArrowRight />
              </button>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <p className="no-jobs">
            {t("noJobs")}
          </p>
        )}
      </section>

      {/* EMPLOYER SECTION */}
      <section className="employer-section" id="employers">
        <div className="employer-content">
          <span>{t("forEmployers")}</span>
          <h2>{t("employerHeading")}</h2>

          <p>{t("employerDescription")}</p>

          <button
            className="employer-button"
            onClick={() => openPage("employer")}
          >
            {t("registerEmployer")} <FiArrowRight />
          </button>

          <button
            className="employer-button"
            onClick={() => openPage("employerLogin")}
          >
            {t("employerLogin")} <FiArrowRight />
          </button>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="trust-section section">
        <div className="section-heading">
          <span>{t("whyChoose")}</span>
          <h2>{t("betterWay")}</h2>
        </div>

        <div className="trust-grid">
          <div>
            <FiMapPin />
            <h3>{t("nearby")}</h3>
            <p>{t("nearbyDescription")}</p>
          </div>

          <div>
            <FiBriefcase />
            <h3>{t("wageDetails")}</h3>
            <p>{t("wageDescription")}</p>
          </div>

          <div>
            <FiShield />
            <h3>{t("saferSearch")}</h3>
            <p>{t("saferDescription")}</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="logo">
          <FiBriefcase />
          Karnataka<span>Jobs</span>
        </div>

        <p>{t("footerDescription")}</p>

        <p className="copyright">
          {t("allRights")}
        </p>
      </footer>
    </div>
  );
}

export default App;
