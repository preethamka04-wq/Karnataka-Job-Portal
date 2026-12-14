
import { useState } from "react";
import {
  FiUser,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiLock
} from "react-icons/fi";
import "./WorkerRegister.css";

function WorkerRegister({ jobToApply, onRegistered, language = "en" }) {
  const words = {
    en: {
      heading: "Worker Registration",
      applyText: "Register to apply for",
      description: "Register to find nearby daily-wage jobs.",
      name: "Full Name",
      namePlaceholder: "Enter your name",
      mobile: "Mobile Number",
      mobilePlaceholder: "Enter a fictional test number",
      password: "Create Password",
      passwordPlaceholder: "Create a demo password",
      district: "District",
      districtPlaceholder: "Select district",
      taluk: "Taluk",
      talukPlaceholder: "Enter your taluk",
      village: "Village / Town",
      villagePlaceholder: "Enter village or town",
      skills: "Skills",
      experience: "Work Experience",
      experiencePlaceholder: "Select experience",
      fresher: "Fresher",
      lessYear: "Less than 1 year",
      oneThree: "1-3 years",
      threeFive: "3-5 years",
      moreFive: "More than 5 years",
      wage: "Expected Daily Wage (₹)",
      wagePlaceholder: "Example: 600",
      registerApply: "Register & Apply",
      submit: "Submit Registration",
      note: "Student demo only. Account information is stored locally in this browser and is not secure. Use fictional test details and never enter a real password.",
      fill: "Please fill in all fields.",
      validPhone: "Enter a valid 10-digit test mobile number.",
      passwordLength: "Password must contain at least 6 characters.",
      exists: "This worker account already exists. Please log in.",
      alreadyApplied: "You have already applied for this job.",
      applicationSuccess: "Registration successful! Your application has been submitted.",
      registrationSuccess: "Worker registration successful! You can now log in."
    },
    kn: {
      heading: "ಕಾರ್ಮಿಕರ ನೋಂದಣಿ",
      applyText: "ಈ ಕೆಲಸಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ನೋಂದಾಯಿಸಿ:",
      description: "ಹತ್ತಿರದ ದಿನಗೂಲಿ ಕೆಲಸಗಳನ್ನು ಹುಡುಕಲು ನೋಂದಾಯಿಸಿ.",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      namePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      mobile: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      mobilePlaceholder: "ಕಾಲ್ಪನಿಕ ಪರೀಕ್ಷಾ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      password: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
      passwordPlaceholder: "ಡೆಮೊ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
      district: "ಜಿಲ್ಲೆ",
      districtPlaceholder: "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      taluk: "ತಾಲೂಕು",
      talukPlaceholder: "ನಿಮ್ಮ ತಾಲೂಕನ್ನು ನಮೂದಿಸಿ",
      village: "ಗ್ರಾಮ / ಪಟ್ಟಣ",
      villagePlaceholder: "ಗ್ರಾಮ ಅಥವಾ ಪಟ್ಟಣ ನಮೂದಿಸಿ",
      skills: "ಕೌಶಲ್ಯಗಳು",
      experience: "ಕೆಲಸದ ಅನುಭವ",
      experiencePlaceholder: "ಅನುಭವ ಆಯ್ಕೆಮಾಡಿ",
      fresher: "ಹೊಸಬರು",
      lessYear: "1 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ",
      oneThree: "1-3 ವರ್ಷಗಳು",
      threeFive: "3-5 ವರ್ಷಗಳು",
      moreFive: "5 ವರ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು",
      wage: "ನಿರೀಕ್ಷಿತ ದಿನಗೂಲಿ (₹)",
      wagePlaceholder: "ಉದಾಹರಣೆ: 600",
      registerApply: "ನೋಂದಣಿ ಮಾಡಿ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
      submit: "ನೋಂದಣಿ ಸಲ್ಲಿಸಿ",
      note: "ವಿದ್ಯಾರ್ಥಿಗಳ ಡೆಮೊ ಮಾತ್ರ. ಖಾತೆಯ ಮಾಹಿತಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ ಮತ್ತು ಸುರಕ್ಷಿತವಲ್ಲ. ಕಾಲ್ಪನಿಕ ವಿವರಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ.",
      fill: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
      validPhone: "ಸರಿಯಾದ 10 ಅಂಕಿಯ ಪರೀಕ್ಷಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      passwordLength: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು.",
      exists: "ಈ ಕಾರ್ಮಿಕರ ಖಾತೆ ಈಗಾಗಲೇ ಇದೆ. ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ.",
      alreadyApplied: "ನೀವು ಈಗಾಗಲೇ ಈ ಕೆಲಸಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದೀರಿ.",
      applicationSuccess: "ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ನಿಮ್ಮ ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.",
      registrationSuccess: "ಕಾರ್ಮಿಕರ ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ಈಗ ಲಾಗಿನ್ ಮಾಡಬಹುದು."
    },
    hi: {
      heading: "श्रमिक पंजीकरण",
      applyText: "इस नौकरी के लिए आवेदन करने हेतु पंजीकरण करें:",
      description: "अपने आस-पास दैनिक वेतन वाली नौकरियाँ खोजने के लिए पंजीकरण करें।",
      name: "पूरा नाम",
      namePlaceholder: "अपना नाम दर्ज करें",
      mobile: "मोबाइल नंबर",
      mobilePlaceholder: "काल्पनिक परीक्षण नंबर दर्ज करें",
      password: "पासवर्ड बनाएँ",
      passwordPlaceholder: "डेमो पासवर्ड बनाएँ",
      district: "जिला",
      districtPlaceholder: "जिला चुनें",
      taluk: "तालुका",
      talukPlaceholder: "अपना तालुका दर्ज करें",
      village: "गाँव / शहर",
      villagePlaceholder: "गाँव या शहर दर्ज करें",
      skills: "कौशल",
      experience: "कार्य अनुभव",
      experiencePlaceholder: "अनुभव चुनें",
      fresher: "नया उम्मीदवार",
      lessYear: "1 वर्ष से कम",
      oneThree: "1-3 वर्ष",
      threeFive: "3-5 वर्ष",
      moreFive: "5 वर्ष से अधिक",
      wage: "अपेक्षित दैनिक वेतन (₹)",
      wagePlaceholder: "उदाहरण: 600",
      registerApply: "पंजीकरण करें और आवेदन करें",
      submit: "पंजीकरण जमा करें",
      note: "केवल छात्र डेमो। खाता जानकारी इस ब्राउज़र में स्थानीय रूप से संग्रहीत होती है और सुरक्षित नहीं है। केवल काल्पनिक विवरणों का उपयोग करें।",
      fill: "कृपया सभी फ़ील्ड भरें।",
      validPhone: "एक मान्य 10 अंकों का परीक्षण मोबाइल नंबर दर्ज करें।",
      passwordLength: "पासवर्ड में कम से कम 6 अक्षर होने चाहिए।",
      exists: "यह श्रमिक खाता पहले से मौजूद है। कृपया लॉगिन करें।",
      alreadyApplied: "आपने इस नौकरी के लिए पहले ही आवेदन किया है।",
      applicationSuccess: "पंजीकरण सफल! आपका आवेदन जमा हो गया है।",
      registrationSuccess: "श्रमिक पंजीकरण सफल! अब आप लॉगिन कर सकते हैं।"
    },
    ta: {
      heading: "தொழிலாளர் பதிவு",
      applyText: "இந்த வேலைக்கு விண்ணப்பிக்க பதிவு செய்யவும்:",
      description: "அருகிலுள்ள தினக்கூலி வேலைகளைக் கண்டறிய பதிவு செய்யவும்.",
      name: "முழுப் பெயர்",
      namePlaceholder: "உங்கள் பெயரை உள்ளிடவும்",
      mobile: "கைபேசி எண்",
      mobilePlaceholder: "கற்பனை சோதனை எண்ணை உள்ளிடவும்",
      password: "கடவுச்சொல் உருவாக்கவும்",
      passwordPlaceholder: "டெமோ கடவுச்சொல் உருவாக்கவும்",
      district: "மாவட்டம்",
      districtPlaceholder: "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்",
      taluk: "வட்டம்",
      talukPlaceholder: "உங்கள் வட்டத்தை உள்ளிடவும்",
      village: "கிராமம் / நகரம்",
      villagePlaceholder: "கிராமம் அல்லது நகரத்தை உள்ளிடவும்",
      skills: "திறன்கள்",
      experience: "பணி அனுபவம்",
      experiencePlaceholder: "அனுபவத்தைத் தேர்ந்தெடுக்கவும்",
      fresher: "புதியவர்",
      lessYear: "1 ஆண்டிற்கும் குறைவு",
      oneThree: "1-3 ஆண்டுகள்",
      threeFive: "3-5 ஆண்டுகள்",
      moreFive: "5 ஆண்டுகளுக்கு மேல்",
      wage: "எதிர்பார்க்கும் தினக்கூலி (₹)",
      wagePlaceholder: "உதாரணம்: 600",
      registerApply: "பதிவு செய்து விண்ணப்பிக்கவும்",
      submit: "பதிவைச் சமர்ப்பிக்கவும்",
      note: "மாணவர் டெமோ மட்டும். கணக்கு விவரங்கள் இந்த உலாவியில் உள்ளூரில் சேமிக்கப்படும்; அவை பாதுகாப்பானவை அல்ல. கற்பனை விவரங்களை மட்டும் பயன்படுத்தவும்.",
      fill: "அனைத்து விவரங்களையும் நிரப்பவும்.",
      validPhone: "சரியான 10 இலக்க சோதனை கைபேசி எண்ணை உள்ளிடவும்.",
      passwordLength: "கடவுச்சொல்லில் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.",
      exists: "இந்தத் தொழிலாளர் கணக்கு ஏற்கனவே உள்ளது. உள்நுழையவும்.",
      alreadyApplied: "இந்த வேலைக்கு நீங்கள் ஏற்கனவே விண்ணப்பித்துள்ளீர்கள்.",
      applicationSuccess: "பதிவு வெற்றிகரமாக முடிந்தது! உங்கள் விண்ணப்பம் சமர்ப்பிக்கப்பட்டது.",
      registrationSuccess: "தொழிலாளர் பதிவு வெற்றிகரமாக முடிந்தது! இப்போது உள்நுழையலாம்."
    },
    te: {
      heading: "కార్మికుల నమోదు",
      applyText: "ఈ ఉద్యోగానికి దరఖాస్తు చేయడానికి నమోదు చేసుకోండి:",
      description: "సమీపంలోని రోజువారీ వేతన ఉద్యోగాలను కనుగొనడానికి నమోదు చేసుకోండి.",
      name: "పూర్తి పేరు",
      namePlaceholder: "మీ పేరు నమోదు చేయండి",
      mobile: "మొబైల్ నంబర్",
      mobilePlaceholder: "కల్పిత పరీక్ష నంబర్ నమోదు చేయండి",
      password: "పాస్‌వర్డ్ సృష్టించండి",
      passwordPlaceholder: "డెమో పాస్‌వర్డ్ సృష్టించండి",
      district: "జిల్లా",
      districtPlaceholder: "జిల్లాను ఎంచుకోండి",
      taluk: "తాలూకా",
      talukPlaceholder: "మీ తాలూకా నమోదు చేయండి",
      village: "గ్రామం / పట్టణం",
      villagePlaceholder: "గ్రామం లేదా పట్టణం నమోదు చేయండి",
      skills: "నైపుణ్యాలు",
      experience: "పని అనుభవం",
      experiencePlaceholder: "అనుభవాన్ని ఎంచుకోండి",
      fresher: "కొత్త అభ్యర్థి",
      lessYear: "1 సంవత్సరం కంటే తక్కువ",
      oneThree: "1-3 సంవత్సరాలు",
      threeFive: "3-5 సంవత్సరాలు",
      moreFive: "5 సంవత్సరాల కంటే ఎక్కువ",
      wage: "ఆశించిన రోజువారీ వేతనం (₹)",
      wagePlaceholder: "ఉదాహరణ: 600",
      registerApply: "నమోదు చేసి దరఖాస్తు చేయండి",
      submit: "నమోదు సమర్పించండి",
      note: "విద్యార్థుల డెమో మాత్రమే. ఖాతా సమాచారం ఈ బ్రౌజర్‌లో స్థానికంగా నిల్వ చేయబడుతుంది; ఇది సురక్షితం కాదు. కల్పిత వివరాలను మాత్రమే ఉపయోగించండి.",
      fill: "దయచేసి అన్ని వివరాలను పూరించండి.",
      validPhone: "చెల్లుబాటు అయ్యే 10 అంకెల పరీక్ష మొబైల్ నంబర్ నమోదు చేయండి.",
      passwordLength: "పాస్‌వర్డ్‌లో కనీసం 6 అక్షరాలు ఉండాలి.",
      exists: "ఈ కార్మికుడి ఖాతా ఇప్పటికే ఉంది. దయచేసి లాగిన్ చేయండి.",
      alreadyApplied: "మీరు ఇప్పటికే ఈ ఉద్యోగానికి దరఖాస్తు చేశారు.",
      applicationSuccess: "నమోదు విజయవంతమైంది! మీ దరఖాస్తు సమర్పించబడింది.",
      registrationSuccess: "కార్మికుల నమోదు విజయవంతమైంది! ఇప్పుడు లాగిన్ చేయవచ్చు."
    }
  };

  const tr = words[language] || words.en;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    district: "",
    taluk: "",
    village: "",
    skills: [],
    experience: "",
    wage: ""
  });

  const skillOptions = [
    "Construction Helper", "Painting", "Electrician", "Plumbing",
    "Carpentry", "Driving", "Agriculture", "Cleaning", "Delivery",
    "Loading and Packaging", "Hotel Helper", "Gardening"
  ];

  const districts = [
    "Bengaluru Urban", "Bengaluru Rural", "Mysuru",
    "Chamarajanagar", "Mandya", "Hassan", "Tumakuru",
    "Kodagu", "Shivamogga", "Udupi", "Dakshina Kannada",
    "Uttara Kannada", "Belagavi", "Dharwad", "Vijayapura",
    "Kalaburagi", "Ballari", "Raichur", "Koppal", "Bidar",
    "Yadgir", "Haveri", "Gadag", "Bagalkot",
    "Chikkamagaluru", "Chitradurga", "Davanagere",
    "Kolar", "Chikkaballapura", "Ramanagara", "Vijayanagara"
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSkillChange = (skill) => {
    setForm(previous => ({
      ...previous,
      skills: previous.skills.includes(skill)
        ? previous.skills.filter(item => item !== skill)
        : [...previous.skills, skill]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() || !form.phone || !form.password ||
      !form.district || !form.taluk.trim() || !form.village.trim() ||
      form.skills.length === 0 || !form.experience || !form.wage
    ) {
      alert(tr.fill);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert(tr.validPhone);
      return;
    }

    if (form.password.length < 6) {
      alert(tr.passwordLength);
      return;
    }

    const workerProfile = {
      name: form.name.trim(),
      phone: form.phone,
      district: form.district,
      taluk: form.taluk.trim(),
      village: form.village.trim(),
      skills: form.skills,
      experience: form.experience,
      wage: form.wage,
      id: form.phone,
      registeredAt: new Date().toISOString()
    };

    const workerAccounts = JSON.parse(
      localStorage.getItem("workerAccounts") || "[]"
    );

    const existingWorker = workerAccounts.find(
      worker => worker.phone === form.phone
    );

    if (existingWorker) {
      alert(tr.exists);
      return;
    }

    workerAccounts.push({
      ...workerProfile,
      password: form.password
    });

    localStorage.setItem("workerAccounts", JSON.stringify(workerAccounts));
    localStorage.setItem("workerAccount", JSON.stringify(workerProfile));

    if (jobToApply) {
      const applications = JSON.parse(
        localStorage.getItem("jobApplications") || "[]"
      );

      const alreadyApplied = applications.some(
        application =>
          String(application.jobId) === String(jobToApply.id) &&
          application.workerPhone === form.phone
      );

      if (alreadyApplied) {
        alert(tr.alreadyApplied);
        return;
      }

      applications.push({
        id: Date.now(),
        jobId: jobToApply.id,
        jobTitle: jobToApply.title,
        workerName: form.name,
        workerPhone: form.phone,
        workerDistrict: form.district,
        workerTaluk: form.taluk.trim(),
        workerVillage: form.village.trim(),
        workerSkills: form.skills,
        employerPhone: jobToApply.employerPhone || "",
        appliedAt: new Date().toISOString(),
        status: "Pending"
      });

      localStorage.setItem("jobApplications", JSON.stringify(applications));
      alert(tr.applicationSuccess);
    } else {
      alert(tr.registrationSuccess);
    }

    if (onRegistered) {
      onRegistered(workerProfile);
    }
  };

  return (
    <div className="registration-page" id="register">
      <div className="registration-container">
        <div className="registration-heading">
          <span className="registration-icon">
            <FiBriefcase />
          </span>

          <h1>{tr.heading}</h1>

          <p>
            {jobToApply
              ? `${tr.applyText} ${jobToApply.title}.`
              : tr.description}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          <label><FiUser /> {tr.name}</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder={tr.namePlaceholder}
          />

          <label><FiPhone /> {tr.mobile}</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder={tr.mobilePlaceholder}
            maxLength="10"
          />

          <label><FiLock /> {tr.password}</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder={tr.passwordPlaceholder}
          />

          <label><FiMapPin /> {tr.district}</label>
          <select
            name="district"
            value={form.district}
            onChange={handleChange}
          >
            <option value="">{tr.districtPlaceholder}</option>
            {districts.map(district => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>

          <label><FiMapPin /> {tr.taluk}</label>
          <input
            name="taluk"
            value={form.taluk}
            onChange={handleChange}
            placeholder={tr.talukPlaceholder}
          />

          <label>{tr.village}</label>
          <input
            name="village"
            value={form.village}
            onChange={handleChange}
            placeholder={tr.villagePlaceholder}
          />

          <label>{tr.skills}</label>
          <div className="skills-grid">
            {skillOptions.map(skill => (
              <label className="skill-option" key={skill}>
                <input
                  type="checkbox"
                  checked={form.skills.includes(skill)}
                  onChange={() => handleSkillChange(skill)}
                />
                {skill}
              </label>
            ))}
          </div>

          <label>{tr.experience}</label>
          <select
            name="experience"
            value={form.experience}
            onChange={handleChange}
          >
            <option value="">{tr.experiencePlaceholder}</option>
            <option value="Fresher">{tr.fresher}</option>
            <option value="Less than 1 year">{tr.lessYear}</option>
            <option value="1-3 years">{tr.oneThree}</option>
            <option value="3-5 years">{tr.threeFive}</option>
            <option value="More than 5 years">{tr.moreFive}</option>
          </select>

          <label>{tr.wage}</label>
          <input
            type="number"
            name="wage"
            value={form.wage}
            onChange={handleChange}
            placeholder={tr.wagePlaceholder}
            min="1"
          />

          <button type="submit" className="register-submit">
            {jobToApply ? tr.registerApply : tr.submit}
          </button>

          <p className="form-note">{tr.note}</p>
        </form>
      </div>
    </div>
  );
}

export default WorkerRegister;
