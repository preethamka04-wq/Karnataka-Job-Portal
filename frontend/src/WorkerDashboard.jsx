
import { useState } from "react";
import {
  FiBriefcase,
  FiMapPin,
  FiClock,
  FiLogOut,
  FiCheckCircle,
  FiUsers,
  FiUser,
  FiEdit,
  FiSave,
  FiX
} from "react-icons/fi";

import "./WorkerDashboard.css";

function WorkerDashboard({ onLogout, language = "en" }) {
  const [refresh, setRefresh] = useState(0);
  const [editing, setEditing] = useState(false);

  const worker = JSON.parse(
    localStorage.getItem("workerAccount") || "null"
  );

  const [profile, setProfile] = useState(() => ({
    name: worker?.name || "",
    phone: worker?.phone || "",
    district: worker?.district || "",
    taluk: worker?.taluk || "",
    village: worker?.village || "",
    skills: Array.isArray(worker?.skills)
      ? worker.skills.join(", ")
      : worker?.skills || "",
    experience: worker?.experience || "",
    wage: worker?.wage || ""
  }));

  const words = {
    en: {
      logout: "Logout",
      welcome: "Welcome",
      worker: "Worker",
      subtitle: "Find daily-wage jobs near your village.",
      available: "Available Jobs",
      applied: "Jobs Applied",
      accepted: "Accepted",
      jobsIn: "Jobs in",
      matching: "Jobs from your district are ranked by taluk, village and skill matches.",
      noJobs: "No jobs are currently available in your district. Please check again later.",
      category: "Category",
      wage: "Daily Wage",
      workers: "Workers Required",
      duration: "Duration",
      apply: "Apply Now",
      alreadyApplied: "Already Applied",
      applications: "My Applications",
      noApplications: "You haven't applied for any jobs yet.",
      appliedOn: "Applied on",
      status: "Application Status",
      submitted: "Your application has been submitted!",
      duplicate: "You have already applied for this job.",
      pending: "Pending",
      rejected: "Rejected",
      taluk: "Taluk",
      village: "Village / Town",
      skills: "Skills",
      bestMatch: "Best Match",
      locationMatch: "Nearby Match",
      skillMatch: "Skill Match",
      districtMatch: "Same District",
      profile: "My Profile",
      editProfile: "Edit Profile",
      saveProfile: "Save Profile",
      cancel: "Cancel",
      name: "Full Name",
      phone: "Phone Number",
      district: "District",
      experience: "Experience",
      profileUpdated: "Profile updated successfully!",
      workHistory: "Work History",
      noWorkHistory: "No accepted jobs in your history yet.",
      acceptedJobs: "Accepted Jobs",
      acceptedNote: "These are jobs where employers have accepted your applications. They are not marked as completed."
    },
    kn: {
      logout: "ಲಾಗ್ ಔಟ್",
      welcome: "ಸ್ವಾಗತ",
      worker: "ಕಾರ್ಮಿಕರೇ",
      subtitle: "ನಿಮ್ಮ ಗ್ರಾಮದ ಸಮೀಪ ದಿನಗೂಲಿ ಕೆಲಸಗಳನ್ನು ಹುಡುಕಿ.",
      available: "ಲಭ್ಯವಿರುವ ಕೆಲಸಗಳು",
      applied: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ಕೆಲಸಗಳು",
      accepted: "ಒಪ್ಪಿಕೊಂಡ ಅರ್ಜಿಗಳು",
      jobsIn: "ಕೆಲಸಗಳು —",
      matching: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಕೆಲಸಗಳನ್ನು ತಾಲೂಕು, ಗ್ರಾಮ ಮತ್ತು ಕೌಶಲ್ಯಗಳ ಆಧಾರದ ಮೇಲೆ ಕ್ರಮಗೊಳಿಸಲಾಗಿದೆ.",
      noJobs: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯಲ್ಲಿ ಪ್ರಸ್ತುತ ಯಾವುದೇ ಕೆಲಸಗಳು ಲಭ್ಯವಿಲ್ಲ. ನಂತರ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.",
      category: "ವರ್ಗ",
      wage: "ದಿನಗೂಲಿ",
      workers: "ಅಗತ್ಯವಿರುವ ಕಾರ್ಮಿಕರು",
      duration: "ಅವಧಿ",
      apply: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
      alreadyApplied: "ಈಗಾಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ",
      applications: "ನನ್ನ ಅರ್ಜಿಗಳು",
      noApplications: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಕೆಲಸಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿಲ್ಲ.",
      appliedOn: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ",
      status: "ಅರ್ಜಿಯ ಸ್ಥಿತಿ",
      submitted: "ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ!",
      duplicate: "ನೀವು ಈಗಾಗಲೇ ಈ ಕೆಲಸಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದೀರಿ.",
      pending: "ಬಾಕಿ ಇದೆ",
      rejected: "ತಿರಸ್ಕರಿಸಲಾಗಿದೆ",
      taluk: "ತಾಲೂಕು",
      village: "ಪಟ್ಟಣ / ಗ್ರಾಮ",
      skills: "ಕೌಶಲ್ಯಗಳು",
      bestMatch: "ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ",
      locationMatch: "ಹತ್ತಿರದ ಹೊಂದಾಣಿಕೆ",
      skillMatch: "ಕೌಶಲ್ಯ ಹೊಂದಾಣಿಕೆ",
      districtMatch: "ಅದೇ ಜಿಲ್ಲೆ",
      profile: "ನನ್ನ ಪ್ರೊಫೈಲ್",
      editProfile: "ಪ್ರೊಫೈಲ್ ಬದಲಾಯಿಸಿ",
      saveProfile: "ಉಳಿಸಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
      district: "ಜಿಲ್ಲೆ",
      experience: "ಅನುಭವ",
      profileUpdated: "ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
      workHistory: "ಕೆಲಸದ ಇತಿಹಾಸ",
      noWorkHistory: "ಇನ್ನೂ ಯಾವುದೇ ಒಪ್ಪಿಕೊಂಡ ಕೆಲಸಗಳಿಲ್ಲ.",
      acceptedJobs: "ಒಪ್ಪಿಕೊಂಡ ಕೆಲಸಗಳು",
      acceptedNote: "ಉದ್ಯೋಗದಾತರು ನಿಮ್ಮ ಅರ್ಜಿಗಳನ್ನು ಒಪ್ಪಿಕೊಂಡ ಕೆಲಸಗಳು. ಇವು ಪೂರ್ಣಗೊಂಡ ಕೆಲಸಗಳೆಂದು ಗುರುತಿಸಲಾಗಿಲ್ಲ."
    },
    hi: {
      logout: "लॉग आउट",
      welcome: "स्वागत है",
      worker: "कामगार",
      subtitle: "अपने गाँव के पास दैनिक वेतन वाली नौकरियाँ खोजें।",
      available: "उपलब्ध नौकरियाँ",
      applied: "आवेदन की गई नौकरियाँ",
      accepted: "स्वीकृत",
      jobsIn: "नौकरियाँ —",
      matching: "आपके जिले की नौकरियाँ तालुका, गाँव और कौशल के आधार पर क्रमबद्ध हैं।",
      noJobs: "आपके जिले में अभी कोई नौकरी उपलब्ध नहीं है। कृपया बाद में फिर देखें।",
      category: "श्रेणी",
      wage: "दैनिक वेतन",
      workers: "आवश्यक कामगार",
      duration: "अवधि",
      apply: "अभी आवेदन करें",
      alreadyApplied: "पहले ही आवेदन किया है",
      applications: "मेरे आवेदन",
      noApplications: "आपने अभी तक किसी नौकरी के लिए आवेदन नहीं किया है।",
      appliedOn: "आवेदन की तारीख",
      status: "आवेदन की स्थिति",
      submitted: "आपका आवेदन जमा हो गया है!",
      duplicate: "आप इस नौकरी के लिए पहले ही आवेदन कर चुके हैं।",
      pending: "लंबित",
      rejected: "अस्वीकृत",
      taluk: "तालुका",
      village: "शहर / गाँव",
      skills: "कौशल",
      bestMatch: "सबसे अच्छा मेल",
      locationMatch: "नज़दीकी मेल",
      skillMatch: "कौशल मेल",
      districtMatch: "वही जिला",
      profile: "मेरी प्रोफ़ाइल",
      editProfile: "प्रोफ़ाइल संपादित करें",
      saveProfile: "प्रोफ़ाइल सहेजें",
      cancel: "रद्द करें",
      name: "पूरा नाम",
      phone: "फोन नंबर",
      district: "जिला",
      experience: "अनुभव",
      profileUpdated: "प्रोफ़ाइल सफलतापूर्वक अपडेट हुई!",
      workHistory: "कार्य इतिहास",
      noWorkHistory: "अभी तक कोई स्वीकृत नौकरी नहीं है।",
      acceptedJobs: "स्वीकृत नौकरियाँ",
      acceptedNote: "ये वे नौकरियाँ हैं जिनके लिए नियोक्ताओं ने आपका आवेदन स्वीकार किया है। इन्हें पूरा हुआ नहीं माना गया है।"
    },
    ta: {
      logout: "வெளியேறு",
      welcome: "வரவேற்கிறோம்",
      worker: "தொழிலாளி",
      subtitle: "உங்கள் கிராமத்திற்கு அருகிலுள்ள தினக்கூலி வேலைகளைக் கண்டறியுங்கள்.",
      available: "கிடைக்கும் வேலைகள்",
      applied: "விண்ணப்பித்த வேலைகள்",
      accepted: "ஏற்றுக்கொள்ளப்பட்டவை",
      jobsIn: "வேலைகள் —",
      matching: "உங்கள் மாவட்ட வேலைகள் வட்டம், கிராமம் மற்றும் திறன்களின் அடிப்படையில் வரிசைப்படுத்தப்பட்டுள்ளன.",
      noJobs: "உங்கள் மாவட்டத்தில் தற்போது வேலைகள் இல்லை. பின்னர் மீண்டும் பார்க்கவும்.",
      category: "வகை",
      wage: "தினக்கூலி",
      workers: "தேவையான தொழிலாளர்கள்",
      duration: "கால அளவு",
      apply: "விண்ணப்பிக்கவும்",
      alreadyApplied: "ஏற்கனவே விண்ணப்பித்துவிட்டீர்கள்",
      applications: "எனது விண்ணப்பங்கள்",
      noApplications: "நீங்கள் இன்னும் எந்த வேலைக்கும் விண்ணப்பிக்கவில்லை.",
      appliedOn: "விண்ணப்பித்த தேதி",
      status: "விண்ணப்ப நிலை",
      submitted: "உங்கள் விண்ணப்பம் சமர்ப்பிக்கப்பட்டது!",
      duplicate: "இந்த வேலைக்கு நீங்கள் ஏற்கனவே விண்ணப்பித்துள்ளீர்கள்.",
      pending: "நிலுவையில்",
      rejected: "நிராகரிக்கப்பட்டது",
      taluk: "வட்டம்",
      village: "நகரம் / கிராமம்",
      skills: "திறன்கள்",
      bestMatch: "சிறந்த பொருத்தம்",
      locationMatch: "அருகிலுள்ள பொருத்தம்",
      skillMatch: "திறன் பொருத்தம்",
      districtMatch: "அதே மாவட்டம்",
      profile: "எனது சுயவிவரம்",
      editProfile: "சுயவிவரத்தைத் திருத்து",
      saveProfile: "சேமி",
      cancel: "ரத்துசெய்",
      name: "முழுப் பெயர்",
      phone: "தொலைபேசி எண்",
      district: "மாவட்டம்",
      experience: "அனுபவம்",
      profileUpdated: "சுயவிவரம் புதுப்பிக்கப்பட்டது!",
      workHistory: "வேலை வரலாறு",
      noWorkHistory: "இன்னும் ஏற்றுக்கொள்ளப்பட்ட வேலைகள் இல்லை.",
      acceptedJobs: "ஏற்றுக்கொள்ளப்பட்ட வேலைகள்",
      acceptedNote: "முதலாளிகள் உங்கள் விண்ணப்பத்தை ஏற்றுக்கொண்ட வேலைகள் இவை. இவை முடிக்கப்பட்டதாகக் குறிக்கப்படவில்லை."
    },
    te: {
      logout: "లాగ్ అవుట్",
      welcome: "స్వాగతం",
      worker: "కార్మికుడు",
      subtitle: "మీ గ్రామానికి దగ్గరలో రోజువారీ వేతన ఉద్యోగాలను కనుగొనండి.",
      available: "అందుబాటులో ఉన్న ఉద్యోగాలు",
      applied: "దరఖాస్తు చేసిన ఉద్యోగాలు",
      accepted: "ఆమోదించబడినవి",
      jobsIn: "ఉద్యోగాలు —",
      matching: "మీ జిల్లా ఉద్యోగాలు తాలూకా, గ్రామం మరియు నైపుణ్యాల ఆధారంగా క్రమబద్ధీకరించబడ్డాయి.",
      noJobs: "మీ జిల్లాలో ప్రస్తుతం ఉద్యోగాలు అందుబాటులో లేవు. తర్వాత మళ్లీ చూడండి.",
      category: "వర్గం",
      wage: "రోజువారీ వేతనం",
      workers: "అవసరమైన కార్మికులు",
      duration: "వ్యవధి",
      apply: "ఇప్పుడే దరఖాస్తు చేయండి",
      alreadyApplied: "ఇప్పటికే దరఖాస్తు చేశారు",
      applications: "నా దరఖాస్తులు",
      noApplications: "మీరు ఇంకా ఏ ఉద్యోగానికి దరఖాస్తు చేయలేదు.",
      appliedOn: "దరఖాస్తు చేసిన తేదీ",
      status: "దరఖాస్తు స్థితి",
      submitted: "మీ దరఖాస్తు సమర్పించబడింది!",
      duplicate: "మీరు ఇప్పటికే ఈ ఉద్యోగానికి దరఖాస్తు చేశారు.",
      pending: "పెండింగ్",
      rejected: "తిరస్కరించబడింది",
      taluk: "తాలూకా",
      village: "పట్టణం / గ్రామం",
      skills: "నైపుణ్యాలు",
      bestMatch: "ఉత్తమ సరిపోలిక",
      locationMatch: "సమీప సరిపోలిక",
      skillMatch: "నైపుణ్య సరిపోలిక",
      districtMatch: "అదే జిల్లా",
      profile: "నా ప్రొఫైల్",
      editProfile: "ప్రొఫైల్ సవరించండి",
      saveProfile: "సేవ్ చేయండి",
      cancel: "రద్దు చేయండి",
      name: "పూర్తి పేరు",
      phone: "ఫోన్ నంబర్",
      district: "జిల్లా",
      experience: "అనుభవం",
      profileUpdated: "ప్రొఫైల్ విజయవంతంగా నవీకరించబడింది!",
      workHistory: "పని చరిత్ర",
      noWorkHistory: "ఇంకా ఆమోదించబడిన ఉద్యోగాలు లేవు.",
      acceptedJobs: "ఆమోదించబడిన ఉద్యోగాలు",
      acceptedNote: "యజమానులు మీ దరఖాస్తులను ఆమోదించిన ఉద్యోగాలు ఇవి. ఇవి పూర్తయినవిగా గుర్తించబడలేదు."
    }
  };

  const t = (key) => words[language]?.[key] || words.en[key] || key;

  const dateLocales = {
    en: "en-IN",
    kn: "kn-IN",
    hi: "hi-IN",
    ta: "ta-IN",
    te: "te-IN"
  };

  const allJobs = JSON.parse(
    localStorage.getItem("postedJobs") || "[]"
  );

  const allApplications = JSON.parse(
    localStorage.getItem("jobApplications") || "[]"
  );

  const normalize = (value) =>
    String(value || "").trim().toLowerCase();

  const workerSkills = Array.isArray(worker?.skills)
    ? worker.skills
    : typeof worker?.skills === "string"
      ? worker.skills.split(",").map(skill => skill.trim())
      : [];

  const matchingJobs = allJobs
    .filter(job =>
      normalize(job.district) !== "" &&
      normalize(job.district) === normalize(worker?.district)
    )
    .map(job => {
      let score = 0;

      const sameTaluk =
        normalize(job.taluk) !== "" &&
        normalize(job.taluk) === normalize(worker?.taluk);

      const sameVillage =
        normalize(job.location) !== "" &&
        normalize(job.location) === normalize(worker?.village);

      const jobCategory = normalize(job.category);

      const matchingSkills = workerSkills.filter(skill =>
        jobCategory.includes(normalize(skill)) ||
        normalize(skill).includes(jobCategory)
      );

      if (sameTaluk) score += 4;
      if (sameVillage) score += 6;
      score += matchingSkills.length * 2;

      return {
        ...job,
        matchScore: score,
        sameTaluk,
        sameVillage,
        hasSkillMatch: matchingSkills.length > 0
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  const myApplications = allApplications.filter(
    application => application.workerPhone === worker?.phone
  );

  const acceptedApplications = myApplications.filter(
    application => application.status === "Accepted"
  );

  const appliedJobIds = myApplications.map(
    application => String(application.jobId)
  );

  const updateProfileField = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const saveProfile = (e) => {
    e.preventDefault();

    if (!profile.name.trim() || !profile.phone.trim() || !profile.district.trim()) {
      alert("Please fill in your name, phone number and district.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(profile.phone.trim())) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const updatedWorker = {
      ...worker,
      name: profile.name.trim(),
      phone: profile.phone.trim(),
      district: profile.district.trim(),
      taluk: profile.taluk.trim(),
      village: profile.village.trim(),
      skills: profile.skills.split(",").map(skill => skill.trim()).filter(Boolean),
      experience: profile.experience.trim(),
      wage: profile.wage.trim()
    };

    localStorage.setItem("workerAccount", JSON.stringify(updatedWorker));

    const accounts = JSON.parse(
      localStorage.getItem("workerAccounts") || "[]"
    );

    const updatedAccounts = accounts.map(account =>
      account.phone === worker.phone
        ? { ...account, ...updatedWorker }
        : account
    );

    localStorage.setItem("workerAccounts", JSON.stringify(updatedAccounts));

    setEditing(false);
    setRefresh(value => value + 1);
    alert(t("profileUpdated"));
  };

  const applyForJob = (job) => {
    const applications = JSON.parse(
      localStorage.getItem("jobApplications") || "[]"
    );

    const alreadyApplied = applications.some(
      application =>
        String(application.jobId) === String(job.id) &&
        application.workerPhone === worker?.phone
    );

    if (alreadyApplied) {
      alert(t("duplicate"));
      return;
    }

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      workerName: worker.name,
      workerPhone: worker.phone,
      workerDistrict: worker.district,
      workerTaluk: worker.taluk || "",
      workerVillage: worker.village || "",
      workerSkills: worker.skills || [],
      employerPhone: job.employerPhone || "",
      appliedAt: new Date().toISOString(),
      status: "Pending"
    };

    applications.push(newApplication);

    localStorage.setItem(
      "jobApplications",
      JSON.stringify(applications)
    );

    alert(t("submitted"));
    setRefresh(value => value + 1);
  };

  const getStatusClass = (status) => {
    if (status === "Accepted") return "worker-status accepted";
    if (status === "Rejected") return "worker-status rejected";
    return "worker-status pending";
  };

  const getTranslatedStatus = (status) => {
    if (status === "Accepted") return t("accepted");
    if (status === "Rejected") return t("rejected");
    return t("pending");
  };

  return (
    <div className="worker-dashboard">
      <header className="worker-dashboard-header">
        <h2>
          <FiBriefcase /> KarnatakaJobs
        </h2>

        <button onClick={onLogout}>
          <FiLogOut /> {t("logout")}
        </button>
      </header>

      <main className="worker-dashboard-content">
        <section className="worker-welcome">
          <h1>
            {t("welcome")}, {worker?.name || t("worker")}!
          </h1>

          <p>{t("subtitle")}</p>

          <div className="worker-location">
            <FiMapPin />
            {worker?.district}
            {worker?.taluk ? ` — ${worker.taluk}` : ""}
            {worker?.village ? ` — ${worker.village}` : ""}
          </div>
        </section>

        <section className="worker-profile-section">
          <div className="worker-profile-heading">
            <h2><FiUser /> {t("profile")}</h2>

            {!editing && (
              <button
                className="worker-edit-button"
                onClick={() => setEditing(true)}
              >
                <FiEdit /> {t("editProfile")}
              </button>
            )}
          </div>

          {editing ? (
            <form className="worker-profile-form" onSubmit={saveProfile}>
              <label>
                {t("name")}
                <input
                  name="name"
                  value={profile.name}
                  onChange={updateProfileField}
                  required
                />
              </label>

              <label>
                {t("phone")}
                <input
                  name="phone"
                  value={profile.phone}
                  onChange={updateProfileField}
                  maxLength="10"
                  required
                />
              </label>

              <label>
                {t("district")}
                <input
                  name="district"
                  value={profile.district}
                  onChange={updateProfileField}
                  required
                />
              </label>

              <label>
                {t("taluk")}
                <input
                  name="taluk"
                  value={profile.taluk}
                  onChange={updateProfileField}
                />
              </label>

              <label>
                {t("village")}
                <input
                  name="village"
                  value={profile.village}
                  onChange={updateProfileField}
                />
              </label>

              <label>
                {t("skills")}
                <input
                  name="skills"
                  value={profile.skills}
                  onChange={updateProfileField}
                  placeholder="Example: Painting, Plumbing"
                />
              </label>

              <label>
                {t("experience")}
                <input
                  name="experience"
                  value={profile.experience}
                  onChange={updateProfileField}
                />
              </label>

              <label>
                {t("wage")}
                <input
                  name="wage"
                  value={profile.wage}
                  onChange={updateProfileField}
                />
              </label>

              <div className="worker-profile-actions">
                <button type="submit" className="worker-save-button">
                  <FiSave /> {t("saveProfile")}
                </button>

                <button
                  type="button"
                  className="worker-cancel-button"
                  onClick={() => {
                    setProfile({
                      name: worker?.name || "",
                      phone: worker?.phone || "",
                      district: worker?.district || "",
                      taluk: worker?.taluk || "",
                      village: worker?.village || "",
                      skills: Array.isArray(worker?.skills)
                        ? worker.skills.join(", ")
                        : worker?.skills || "",
                      experience: worker?.experience || "",
                      wage: worker?.wage || ""
                    });
                    setEditing(false);
                  }}
                >
                  <FiX /> {t("cancel")}
                </button>
              </div>
            </form>
          ) : (
            <div className="worker-profile-grid">
              <div><strong>{t("name")}:</strong><span>{worker?.name || "-"}</span></div>
              <div><strong>{t("phone")}:</strong><span>{worker?.phone || "-"}</span></div>
              <div><strong>{t("district")}:</strong><span>{worker?.district || "-"}</span></div>
              <div><strong>{t("taluk")}:</strong><span>{worker?.taluk || "-"}</span></div>
              <div><strong>{t("village")}:</strong><span>{worker?.village || "-"}</span></div>
              <div><strong>{t("skills")}:</strong><span>{workerSkills.join(", ") || "-"}</span></div>
              <div><strong>{t("experience")}:</strong><span>{worker?.experience || "-"}</span></div>
              <div><strong>{t("wage")}:</strong><span>{worker?.wage ? `₹${worker.wage}` : "-"}</span></div>
            </div>
          )}
        </section>

        <section className="worker-stats">
          <div className="worker-stat-card">
            <FiBriefcase />
            <div>
              <p>{t("available")}</p>
              <h2>{matchingJobs.length}</h2>
            </div>
          </div>

          <div className="worker-stat-card">
            <FiUsers />
            <div>
              <p>{t("applied")}</p>
              <h2>{myApplications.length}</h2>
            </div>
          </div>

          <div className="worker-stat-card">
            <FiCheckCircle />
            <div>
              <p>{t("accepted")}</p>
              <h2>{acceptedApplications.length}</h2>
            </div>
          </div>
        </section>

        <section className="worker-section">
          <h2><FiBriefcase /> {t("jobsIn")} {worker?.district}</h2>

          <p className="worker-section-description">{t("matching")}</p>

          {matchingJobs.length === 0 ? (
            <p className="worker-empty">{t("noJobs")}</p>
          ) : (
            <div className="worker-jobs-grid">
              {matchingJobs.map(job => {
                const alreadyApplied = appliedJobIds.includes(String(job.id));

                return (
                  <div className="worker-job-card" key={job.id}>
                    <h3>{job.title}</h3>

                    <p><FiMapPin /> {job.location}, {job.district}</p>

                    {job.taluk && <p>{t("taluk")}: {job.taluk}</p>}

                    <p>{t("category")}: {job.category}</p>
                    <p>{t("wage")}: ₹{job.wage}</p>
                    <p>{t("workers")}: {job.workers}</p>
                    <p>{t("duration")}: {job.duration}</p>

                    {job.matchScore > 0 && (
                      <p>
                        <FiCheckCircle />{" "}
                        {job.sameVillage
                          ? t("bestMatch")
                          : job.sameTaluk
                            ? t("locationMatch")
                            : job.hasSkillMatch
                              ? t("skillMatch")
                              : t("districtMatch")}
                      </p>
                    )}

                    <button
                      disabled={alreadyApplied}
                      onClick={() => applyForJob(job)}
                    >
                      {alreadyApplied ? t("alreadyApplied") : t("apply")}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="worker-section">
          <h2><FiBriefcase /> {t("workHistory")}</h2>

          <p className="worker-section-description">
            {t("acceptedNote")}
          </p>

          {acceptedApplications.length === 0 ? (
            <p className="worker-empty">{t("noWorkHistory")}</p>
          ) : (
            <div className="worker-applications-grid">
              {acceptedApplications.map(application => (
                <div className="worker-application-card" key={application.id}>
                  <h3>{application.jobTitle}</h3>

                  <p>
                    {t("appliedOn")}:{" "}
                    {new Date(application.appliedAt).toLocaleDateString(
                      dateLocales[language] || "en-IN"
                    )}
                  </p>

                  <span className="worker-status accepted">
                    {t("accepted")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="worker-section">
          <h2><FiClock /> {t("applications")}</h2>

          {myApplications.length === 0 ? (
            <p className="worker-empty">{t("noApplications")}</p>
          ) : (
            <div className="worker-applications-grid">
              {myApplications.map(application => (
                <div className="worker-application-card" key={application.id}>
                  <h3>{application.jobTitle}</h3>

                  <p>
                    {t("appliedOn")}:{" "}
                    {new Date(application.appliedAt).toLocaleDateString(
                      dateLocales[language] || "en-IN"
                    )}
                  </p>

                  <p>{t("status")}:</p>

                  <span className={getStatusClass(application.status)}>
                    {getTranslatedStatus(application.status)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default WorkerDashboard;
