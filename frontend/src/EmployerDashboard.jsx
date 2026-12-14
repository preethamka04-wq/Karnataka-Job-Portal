
import { useState } from "react";
import {
  FiBriefcase,
  FiPlusCircle,
  FiLogOut,
  FiHome,
  FiMapPin,
  FiTrash2,
  FiCheckCircle,
  FiUsers,
  FiClock,
  FiEdit,
  FiSave,
  FiX
} from "react-icons/fi";

import PostJob from "./PostJob";
import "./EmployerDashboard.css";

function EmployerDashboard({ onLogout, language = "en" }) {
  const words = {
    en: {
      logout: "Logout", welcome: "Welcome", employer: "Employer",
      welcomeText: "Manage your job opportunities from your dashboard.",
      totalJobs: "Total Jobs Posted", activeJobs: "Active Jobs",
      totalApplications: "Total Applications", myJobs: "My Posted Jobs",
      postedCount: "You have posted", jobs: "job(s).",
      viewJobs: "View My Jobs", postJob: "Post a Job",
      postDescription: "Publish a new job opportunity for local workers.",
      back: "Back to Dashboard", noJobs: "You haven't posted any jobs yet.",
      category: "Category", wage: "Daily Wage",
      workers: "Workers Required", duration: "Duration",
      startDate: "Start Date", delete: "Delete Job",
      received: "Received Applications",
      noApplications: "No applications received yet.",
      appliedFor: "Applied for", district: "District",
      skills: "Skills", notSpecified: "Not specified",
      appliedOn: "Applied on", notAvailable: "Not available",
      accept: "Accept", reject: "Reject", status: "Status",
      pending: "Pending", accepted: "Accepted", rejected: "Rejected",
      edit: "Edit Job", save: "Save Changes", cancel: "Cancel",
      title: "Job Title", location: "Village / Town",
      open: "Open", closed: "Closed",
      closeJob: "Close Job", reopenJob: "Reopen Job",
      viewApplicants: "View Applicants", allApplicants: "All Applicants",
      noJobApplicants: "No applications for this job yet.",
      jobStatus: "Job Status", applicants: "Applicants",
      confirmDelete: "Are you sure you want to delete this job?",
      updateError: "Please fill in all required fields."
    },
    kn: {
      logout: "ಲಾಗ್ ಔಟ್", welcome: "ಸ್ವಾಗತ", employer: "ಉದ್ಯೋಗದಾತರೇ",
      welcomeText: "ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಉದ್ಯೋಗಾವಕಾಶಗಳನ್ನು ನಿರ್ವಹಿಸಿ.",
      totalJobs: "ಒಟ್ಟು ಪ್ರಕಟಿಸಿದ ಉದ್ಯೋಗಗಳು", activeJobs: "ಸಕ್ರಿಯ ಉದ್ಯೋಗಗಳು",
      totalApplications: "ಒಟ್ಟು ಅರ್ಜಿಗಳು", myJobs: "ನಾನು ಪ್ರಕಟಿಸಿದ ಉದ್ಯೋಗಗಳು",
      postedCount: "ನೀವು ಪ್ರಕಟಿಸಿರುವುದು", jobs: "ಉದ್ಯೋಗಗಳು.",
      viewJobs: "ನನ್ನ ಉದ್ಯೋಗಗಳನ್ನು ನೋಡಿ", postJob: "ಉದ್ಯೋಗ ಪ್ರಕಟಿಸಿ",
      postDescription: "ಸ್ಥಳೀಯ ಕೆಲಸಗಾರರಿಗಾಗಿ ಹೊಸ ಉದ್ಯೋಗಾವಕಾಶವನ್ನು ಪ್ರಕಟಿಸಿ.",
      back: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      noJobs: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಉದ್ಯೋಗಗಳನ್ನು ಪ್ರಕಟಿಸಿಲ್ಲ.",
      category: "ವರ್ಗ", wage: "ದಿನಗೂಲಿ",
      workers: "ಅಗತ್ಯವಿರುವ ಕೆಲಸಗಾರರು", duration: "ಅವಧಿ",
      startDate: "ಪ್ರಾರಂಭ ದಿನಾಂಕ", delete: "ಉದ್ಯೋಗ ಅಳಿಸಿ",
      received: "ಸ್ವೀಕರಿಸಿದ ಅರ್ಜಿಗಳು",
      noApplications: "ಇನ್ನೂ ಯಾವುದೇ ಅರ್ಜಿಗಳು ಬಂದಿಲ್ಲ.",
      appliedFor: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ಉದ್ಯೋಗ", district: "ಜಿಲ್ಲೆ",
      skills: "ಕೌಶಲ್ಯಗಳು", notSpecified: "ನಿರ್ದಿಷ್ಟಪಡಿಸಿಲ್ಲ",
      appliedOn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ", notAvailable: "ಲಭ್ಯವಿಲ್ಲ",
      accept: "ಒಪ್ಪಿಕೊಳ್ಳಿ", reject: "ತಿರಸ್ಕರಿಸಿ", status: "ಸ್ಥಿತಿ",
      pending: "ಬಾಕಿಯಿದೆ", accepted: "ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ",
      rejected: "ತಿರಸ್ಕರಿಸಲಾಗಿದೆ",
      edit: "ಉದ್ಯೋಗ ಸಂಪಾದಿಸಿ", save: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
      cancel: "ರದ್ದುಮಾಡಿ", title: "ಉದ್ಯೋಗದ ಹೆಸರು",
      location: "ಗ್ರಾಮ / ಪಟ್ಟಣ", open: "ತೆರೆದಿದೆ", closed: "ಮುಚ್ಚಲಾಗಿದೆ",
      closeJob: "ಉದ್ಯೋಗ ಮುಚ್ಚಿ", reopenJob: "ಮತ್ತೆ ತೆರೆಯಿರಿ",
      viewApplicants: "ಅರ್ಜಿದಾರರನ್ನು ನೋಡಿ", allApplicants: "ಎಲ್ಲಾ ಅರ್ಜಿದಾರರು",
      noJobApplicants: "ಈ ಉದ್ಯೋಗಕ್ಕೆ ಇನ್ನೂ ಅರ್ಜಿಗಳಿಲ್ಲ.",
      jobStatus: "ಉದ್ಯೋಗದ ಸ್ಥಿತಿ", applicants: "ಅರ್ಜಿದಾರರು",
      confirmDelete: "ಈ ಉದ್ಯೋಗವನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?",
      updateError: "ದಯವಿಟ್ಟು ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ."
    },
    hi: {
      logout: "लॉगआउट", welcome: "स्वागत है", employer: "नियोक्ता",
      welcomeText: "अपने डैशबोर्ड से नौकरी के अवसरों को प्रबंधित करें।",
      totalJobs: "कुल पोस्ट की गई नौकरियाँ", activeJobs: "सक्रिय नौकरियाँ",
      totalApplications: "कुल आवेदन", myJobs: "मेरी पोस्ट की गई नौकरियाँ",
      postedCount: "आपने पोस्ट की हैं", jobs: "नौकरियाँ।",
      viewJobs: "मेरी नौकरियाँ देखें", postJob: "नौकरी पोस्ट करें",
      postDescription: "स्थानीय कामगारों के लिए नया नौकरी का अवसर प्रकाशित करें।",
      back: "डैशबोर्ड पर वापस जाएँ",
      noJobs: "आपने अभी तक कोई नौकरी पोस्ट नहीं की है।",
      category: "श्रेणी", wage: "दैनिक मजदूरी",
      workers: "आवश्यक कामगार", duration: "अवधि",
      startDate: "शुरू होने की तारीख", delete: "नौकरी हटाएँ",
      received: "प्राप्त आवेदन",
      noApplications: "अभी तक कोई आवेदन प्राप्त नहीं हुआ है।",
      appliedFor: "जिस नौकरी के लिए आवेदन किया", district: "जिला",
      skills: "कौशल", notSpecified: "निर्दिष्ट नहीं",
      appliedOn: "आवेदन की तारीख", notAvailable: "उपलब्ध नहीं",
      accept: "स्वीकार करें", reject: "अस्वीकार करें", status: "स्थिति",
      pending: "लंबित", accepted: "स्वीकृत", rejected: "अस्वीकृत",
      edit: "नौकरी संपादित करें", save: "बदलाव सेव करें",
      cancel: "रद्द करें", title: "नौकरी का नाम",
      location: "गाँव / शहर", open: "खुली", closed: "बंद",
      closeJob: "नौकरी बंद करें", reopenJob: "फिर से खोलें",
      viewApplicants: "आवेदक देखें", allApplicants: "सभी आवेदक",
      noJobApplicants: "इस नौकरी के लिए अभी कोई आवेदन नहीं है।",
      jobStatus: "नौकरी की स्थिति", applicants: "आवेदक",
      confirmDelete: "क्या आप इस नौकरी को हटाना चाहते हैं?",
      updateError: "कृपया सभी आवश्यक जानकारी भरें।"
    },
    ta: {
      logout: "வெளியேறு", welcome: "வரவேற்கிறோம்", employer: "முதலாளி",
      welcomeText: "உங்கள் டாஷ்போர்டிலிருந்து வேலை வாய்ப்புகளை நிர்வகிக்கவும்.",
      totalJobs: "மொத்த வேலை அறிவிப்புகள்", activeJobs: "செயலில் உள்ள வேலைகள்",
      totalApplications: "மொத்த விண்ணப்பங்கள்", myJobs: "நான் வெளியிட்ட வேலைகள்",
      postedCount: "நீங்கள் வெளியிட்டவை", jobs: "வேலைகள்.",
      viewJobs: "எனது வேலைகளைக் காண்க", postJob: "வேலை வெளியிடவும்",
      postDescription: "உள்ளூர் தொழிலாளர்களுக்காக புதிய வேலை வாய்ப்பை வெளியிடுங்கள்.",
      back: "டாஷ்போர்டுக்குத் திரும்பு",
      noJobs: "நீங்கள் இன்னும் எந்த வேலைகளையும் வெளியிடவில்லை.",
      category: "வகை", wage: "தினசரி கூலி",
      workers: "தேவையான தொழிலாளர்கள்", duration: "கால அளவு",
      startDate: "தொடக்க தேதி", delete: "வேலையை நீக்கு",
      received: "பெறப்பட்ட விண்ணப்பங்கள்",
      noApplications: "இதுவரை விண்ணப்பங்கள் வரவில்லை.",
      appliedFor: "விண்ணப்பித்த வேலை", district: "மாவட்டம்",
      skills: "திறன்கள்", notSpecified: "குறிப்பிடப்படவில்லை",
      appliedOn: "விண்ணப்பித்த தேதி", notAvailable: "கிடைக்கவில்லை",
      accept: "ஏற்கவும்", reject: "நிராகரிக்கவும்", status: "நிலை",
      pending: "நிலுவையில்", accepted: "ஏற்கப்பட்டது",
      rejected: "நிராகரிக்கப்பட்டது",
      edit: "வேலையைத் திருத்து", save: "மாற்றங்களைச் சேமி",
      cancel: "ரத்துசெய்", title: "வேலை தலைப்பு",
      location: "கிராமம் / நகரம்", open: "திறந்துள்ளது",
      closed: "மூடப்பட்டுள்ளது", closeJob: "வேலையை மூடு",
      reopenJob: "மீண்டும் திற", viewApplicants: "விண்ணப்பதாரர்களைக் காண்க",
      allApplicants: "அனைத்து விண்ணப்பதாரர்கள்",
      noJobApplicants: "இந்த வேலைக்கு இன்னும் விண்ணப்பங்கள் இல்லை.",
      jobStatus: "வேலை நிலை", applicants: "விண்ணப்பதாரர்கள்",
      confirmDelete: "இந்த வேலையை நீக்க விரும்புகிறீர்களா?",
      updateError: "தேவையான அனைத்து விவரங்களையும் நிரப்பவும்."
    },
    te: {
      logout: "లాగ్ అవుట్", welcome: "స్వాగతం", employer: "యజమాని",
      welcomeText: "మీ డాష్‌బోర్డ్ నుండి ఉద్యోగ అవకాశాలను నిర్వహించండి.",
      totalJobs: "మొత్తం ప్రకటించిన ఉద్యోగాలు", activeJobs: "క్రియాశీల ఉద్యోగాలు",
      totalApplications: "మొత్తం దరఖాస్తులు", myJobs: "నేను ప్రకటించిన ఉద్యోగాలు",
      postedCount: "మీరు ప్రకటించినవి", jobs: "ఉద్యోగాలు.",
      viewJobs: "నా ఉద్యోగాలను చూడండి", postJob: "ఉద్యోగాన్ని ప్రకటించండి",
      postDescription: "స్థానిక కార్మికుల కోసం కొత్త ఉద్యోగ అవకాశాన్ని ప్రకటించండి.",
      back: "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
      noJobs: "మీరు ఇంకా ఎలాంటి ఉద్యోగాలను ప్రకటించలేదు.",
      category: "వర్గం", wage: "రోజువారీ వేతనం",
      workers: "అవసరమైన కార్మికులు", duration: "వ్యవధి",
      startDate: "ప్రారంభ తేదీ", delete: "ఉద్యోగాన్ని తొలగించండి",
      received: "అందిన దరఖాస్తులు",
      noApplications: "ఇంకా దరఖాస్తులు రాలేదు.",
      appliedFor: "దరఖాస్తు చేసిన ఉద్యోగం", district: "జిల్లా",
      skills: "నైపుణ్యాలు", notSpecified: "పేర్కొనలేదు",
      appliedOn: "దరఖాస్తు చేసిన తేదీ", notAvailable: "అందుబాటులో లేదు",
      accept: "అంగీకరించండి", reject: "తిరస్కరించండి", status: "స్థితి",
      pending: "పెండింగ్‌లో ఉంది", accepted: "అంగీకరించబడింది",
      rejected: "తిరస్కరించబడింది",
      edit: "ఉద్యోగాన్ని సవరించండి", save: "మార్పులను సేవ్ చేయండి",
      cancel: "రద్దు చేయండి", title: "ఉద్యోగ శీర్షిక",
      location: "గ్రామం / పట్టణం", open: "తెరిచి ఉంది",
      closed: "మూసివేయబడింది", closeJob: "ఉద్యోగాన్ని మూసివేయండి",
      reopenJob: "మళ్లీ తెరవండి", viewApplicants: "దరఖాస్తుదారులను చూడండి",
      allApplicants: "అందరు దరఖాస్తుదారులు",
      noJobApplicants: "ఈ ఉద్యోగానికి ఇంకా దరఖాస్తులు లేవు.",
      jobStatus: "ఉద్యోగ స్థితి", applicants: "దరఖాస్తుదారులు",
      confirmDelete: "ఈ ఉద్యోగాన్ని తొలగించాలనుకుంటున్నారా?",
      updateError: "దయచేసి అవసరమైన వివరాలన్నింటినీ నమోదు చేయండి."
    }
  };

  const t = words[language] || words.en;

  const [showPostJob, setShowPostJob] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [editingJobId, setEditingJobId] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);

  const employer = JSON.parse(
    localStorage.getItem("employerAccount") || "null"
  );

  const allJobs = JSON.parse(
    localStorage.getItem("postedJobs") || "[]"
  );

  const allApplications = JSON.parse(
    localStorage.getItem("jobApplications") || "[]"
  );

  const myJobs = allJobs.filter(
    job => job.employerPhone === employer?.phone
  );

  const myJobIds = myJobs.map(job => String(job.id));

  const myApplications = allApplications.filter(
    application =>
      application.employerPhone === employer?.phone &&
      myJobIds.includes(String(application.jobId))
  );

  const visibleApplications = selectedJobId
    ? myApplications.filter(
        application => String(application.jobId) === String(selectedJobId)
      )
    : myApplications;

  const totalJobs = myJobs.length;

  const activeJobs = myJobs.filter(
    job => job.status !== "Closed"
  ).length;

  const totalApplications = myApplications.length;

  const statusText = status => {
    if (status === "Accepted") return t.accepted;
    if (status === "Rejected") return t.rejected;
    return t.pending;
  };

  const dateLocale = {
    en: "en-IN",
    kn: "kn-IN",
    hi: "hi-IN",
    ta: "ta-IN",
    te: "te-IN"
  };

  const refreshDashboard = () => {
    setRefresh(value => value + 1);
  };

  const deleteJob = id => {
    if (!window.confirm(t.confirmDelete)) return;

    const updatedJobs = allJobs.filter(
      job => String(job.id) !== String(id)
    );

    localStorage.setItem("postedJobs", JSON.stringify(updatedJobs));

    if (String(selectedJobId) === String(id)) {
      setSelectedJobId(null);
    }

    refreshDashboard();
  };

  const updateJobStatus = (id, status) => {
    const updatedJobs = allJobs.map(job =>
      String(job.id) === String(id) &&
      job.employerPhone === employer?.phone
        ? { ...job, status }
        : job
    );

    localStorage.setItem("postedJobs", JSON.stringify(updatedJobs));
    refreshDashboard();
  };

  const saveJobChanges = (event, id) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const updatedDetails = {
      title: formData.get("title").trim(),
      category: formData.get("category").trim(),
      wage: formData.get("wage").trim(),
      workers: formData.get("workers").trim(),
      duration: formData.get("duration").trim(),
      startDate: formData.get("startDate"),
      district: formData.get("district").trim(),
      taluk: formData.get("taluk").trim(),
      location: formData.get("location").trim()
    };

    if (
      !updatedDetails.title ||
      !updatedDetails.category ||
      !updatedDetails.wage ||
      !updatedDetails.workers ||
      !updatedDetails.duration ||
      !updatedDetails.startDate ||
      !updatedDetails.district ||
      !updatedDetails.location
    ) {
      alert(t.updateError);
      return;
    }

    const updatedJobs = allJobs.map(job =>
      String(job.id) === String(id) &&
      job.employerPhone === employer?.phone
        ? { ...job, ...updatedDetails }
        : job
    );

    localStorage.setItem("postedJobs", JSON.stringify(updatedJobs));
    setEditingJobId(null);
    refreshDashboard();
  };

  const updateApplicationStatus = (id, status) => {
    const application = allApplications.find(
      item =>
        item.id === id &&
        item.employerPhone === employer?.phone
    );

    if (!application || application.status === status) return;

    const updatedApplications = allApplications.map(item =>
      item.id === id &&
      item.employerPhone === employer?.phone
        ? { ...item, status }
        : item
    );

    localStorage.setItem(
      "jobApplications",
      JSON.stringify(updatedApplications)
    );

    refreshDashboard();
  };

  return (
    <div className="employer-dashboard">
      <header className="dashboard-header">
        <h2>
          <FiBriefcase /> KarnatakaJobs
        </h2>

        <button onClick={onLogout}>
          <FiLogOut /> {t.logout}
        </button>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-welcome">
          <h1>
            {t.welcome}, {employer?.organization || t.employer}!
          </h1>
          <p>{t.welcomeText}</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon blue">
              <FiBriefcase />
            </div>
            <div>
              <p>{t.totalJobs}</p>
              <h2>{totalJobs}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <FiCheckCircle />
            </div>
            <div>
              <p>{t.activeJobs}</p>
              <h2>{activeJobs}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <FiUsers />
            </div>
            <div>
              <p>{t.totalApplications}</p>
              <h2>{totalApplications}</h2>
            </div>
          </div>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <FiBriefcase />
            <h3>{t.myJobs}</h3>
            <p>{t.postedCount} {myJobs.length} {t.jobs}</p>
            <button onClick={() => setShowPostJob(false)}>
              {t.viewJobs}
            </button>
          </div>

          <div className="dashboard-card">
            <FiPlusCircle />
            <h3>{t.postJob}</h3>
            <p>{t.postDescription}</p>
            <button onClick={() => setShowPostJob(true)}>
              {t.postJob}
            </button>
          </div>
        </div>

        {showPostJob ? (
          <div className="dashboard-post-job">
            <button
              className="dashboard-back"
              onClick={() => setShowPostJob(false)}
            >
              <FiHome /> {t.back}
            </button>

            <PostJob
              language={language}
              onJobPosted={() => {
                refreshDashboard();
                setShowPostJob(false);
              }}
            />
          </div>
        ) : (
          <>
            <div className="my-jobs-section">
              <h2>{t.myJobs}</h2>

              {myJobs.length === 0 ? (
                <p className="no-jobs">{t.noJobs}</p>
              ) : (
                <div className="my-jobs-grid">
                  {myJobs.map(job => {
                    const isEditing = String(editingJobId) === String(job.id);
                    const jobApplicants = myApplications.filter(
                      application =>
                        String(application.jobId) === String(job.id)
                    ).length;

                    return (
                      <div className="my-job-card" key={job.id}>
                        {isEditing ? (
                          <form
                            className="job-edit-form"
                            onSubmit={event => saveJobChanges(event, job.id)}
                          >
                            <h3>{t.edit}</h3>

                            <label>
                              {t.title}
                              <input
                                name="title"
                                defaultValue={job.title || ""}
                                required
                              />
                            </label>

                            <label>
                              {t.category}
                              <input
                                name="category"
                                defaultValue={job.category || ""}
                                required
                              />
                            </label>

                            <label>
                              {t.wage}
                              <input
                                name="wage"
                                type="number"
                                min="1"
                                defaultValue={job.wage || ""}
                                required
                              />
                            </label>

                            <label>
                              {t.workers}
                              <input
                                name="workers"
                                type="number"
                                min="1"
                                defaultValue={job.workers || ""}
                                required
                              />
                            </label>

                            <label>
                              {t.duration}
                              <input
                                name="duration"
                                defaultValue={job.duration || ""}
                                required
                              />
                            </label>

                            <label>
                              {t.startDate}
                              <input
                                name="startDate"
                                type="date"
                                defaultValue={job.startDate || ""}
                                required
                              />
                            </label>

                            <label>
                              {t.district}
                              <input
                                name="district"
                                defaultValue={job.district || ""}
                                required
                              />
                            </label>

                            <label>
                              Taluk
                              <input
                                name="taluk"
                                defaultValue={job.taluk || ""}
                              />
                            </label>

                            <label>
                              {t.location}
                              <input
                                name="location"
                                defaultValue={job.location || ""}
                                required
                              />
                            </label>

                            <div className="job-edit-actions">
                              <button type="submit" className="job-save-btn">
                                <FiSave /> {t.save}
                              </button>

                              <button
                                type="button"
                                className="job-cancel-btn"
                                onClick={() => setEditingJobId(null)}
                              >
                                <FiX /> {t.cancel}
                              </button>
                            </div>
                          </form>
                        ) : (
                          <>
                            <h3>{job.title}</h3>

                            <p>
                              <FiMapPin /> {job.location}, {job.district}
                            </p>

                            {job.taluk && <p>Taluk: {job.taluk}</p>}

                            <p>{t.category}: {job.category}</p>
                            <p>{t.wage}: ₹{job.wage}</p>
                            <p>{t.workers}: {job.workers}</p>
                            <p>{t.duration}: {job.duration}</p>
                            <p>{t.startDate}: {job.startDate}</p>

                            <p className="job-status-label">
                              {t.jobStatus}:{" "}
                              <strong className={
                                job.status === "Closed" ? "closed-label" : "open-label"
                              }>
                                {job.status === "Closed" ? t.closed : t.open}
                              </strong>
                            </p>

                            <p>
                              <FiUsers /> {t.applicants}: {jobApplicants}
                            </p>

                            <div className="job-management-actions">
                              <button
                                className="job-edit-btn"
                                onClick={() => setEditingJobId(job.id)}
                              >
                                <FiEdit /> {t.edit}
                              </button>

                              <button
                                className="job-view-applicants-btn"
                                onClick={() => {
                                  setSelectedJobId(job.id);
                                  document.getElementById("employer-applications")
                                    ?.scrollIntoView({ behavior: "smooth" });
                                }}
                              >
                                <FiUsers /> {t.viewApplicants}
                              </button>

                              <button
                                className="job-toggle-status-btn"
                                onClick={() =>
                                  updateJobStatus(
                                    job.id,
                                    job.status === "Closed" ? "Open" : "Closed"
                                  )
                                }
                              >
                                {job.status === "Closed" ? t.reopenJob : t.closeJob}
                              </button>

                              <button
                                className="job-delete-btn"
                                onClick={() => deleteJob(job.id)}
                              >
                                <FiTrash2 /> {t.delete}
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div
              className="my-jobs-section applications-section"
              id="employer-applications"
            >
              <h2>
                <FiUsers /> {t.received} ({visibleApplications.length})
              </h2>

              {selectedJobId && (
                <button
                  className="show-all-applicants-btn"
                  onClick={() => setSelectedJobId(null)}
                >
                  {t.allApplicants}
                </button>
              )}

              {visibleApplications.length === 0 ? (
                <p className="no-jobs">
                  {selectedJobId ? t.noJobApplicants : t.noApplications}
                </p>
              ) : (
                <div className="my-jobs-grid">
                  {visibleApplications.map(application => (
                    <div className="my-job-card" key={application.id}>
                      <h3>{application.workerName}</h3>

                      <p>
                        <FiBriefcase /> {t.appliedFor}: {application.jobTitle}
                      </p>

                      <p>
                        <FiMapPin /> {t.district}: {application.workerDistrict}
                      </p>

                      <p>
                        {t.skills}: {
                          application.workerSkills?.join(", ") || t.notSpecified
                        }
                      </p>

                      <p>
                        <FiClock /> {t.appliedOn}: {
                          application.appliedAt
                            ? new Date(application.appliedAt).toLocaleDateString(
                                dateLocale[language] || "en-IN"
                              )
                            : t.notAvailable
                        }
                      </p>

                      <div className="application-actions">
                        <button
                          className="accept-btn"
                          disabled={application.status === "Accepted"}
                          onClick={() =>
                            updateApplicationStatus(application.id, "Accepted")
                          }
                        >
                          {t.accept}
                        </button>

                        <button
                          className="reject-btn"
                          disabled={application.status === "Rejected"}
                          onClick={() =>
                            updateApplicationStatus(application.id, "Rejected")
                          }
                        >
                          {t.reject}
                        </button>
                      </div>

                      <p className="application-status">
                        {t.status}:{" "}
                        <strong>{statusText(application.status)}</strong>
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default EmployerDashboard;
