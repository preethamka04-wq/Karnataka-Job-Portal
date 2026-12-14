
import { useState } from "react";
import "./PostJob.css";

function PostJob({ onJobPosted, language = "en" }) {
  const words = {
    en: {
      heading: "Post a Job",
      description: "Find suitable local workers for your job requirements.",
      title: "Job Title",
      titlePlaceholder: "Example: Construction Helper",
      category: "Work Category",
      selectCategory: "Select category",
      construction: "Construction",
      electrical: "Electrical",
      plumbing: "Plumbing",
      agriculture: "Agriculture",
      driving: "Driving & Delivery",
      cleaning: "Cleaning",
      painting: "Painting",
      other: "Other",
      jobDescription: "Job Description",
      descriptionPlaceholder: "Describe the work requirements",
      district: "District",
      selectDistrict: "Select district",
      taluk: "Taluk",
      talukPlaceholder: "Enter taluk name",
      location: "Village / Town",
      locationPlaceholder: "Enter village or town",
      wage: "Daily Wage (₹)",
      wagePlaceholder: "Example: 600",
      workers: "Number of Workers Required",
      workersPlaceholder: "Example: 5",
      duration: "Job Duration",
      selectDuration: "Select duration",
      oneDay: "1 Day",
      twoSeven: "2–7 Days",
      oneFour: "1–4 Weeks",
      moreMonth: "More than 1 Month",
      startDate: "Work Start Date",
      submit: "Submit Job Posting",
      loginRequired: "Please login as an employer first.",
      success: "Job posted successfully!"
    },
    kn: {
      heading: "ಉದ್ಯೋಗ ಪ್ರಕಟಿಸಿ",
      description: "ನಿಮ್ಮ ಕೆಲಸದ ಅವಶ್ಯಕತೆಗಳಿಗೆ ಸೂಕ್ತವಾದ ಸ್ಥಳೀಯ ಕೆಲಸಗಾರರನ್ನು ಹುಡುಕಿ.",
      title: "ಉದ್ಯೋಗದ ಹೆಸರು",
      titlePlaceholder: "ಉದಾಹರಣೆ: ನಿರ್ಮಾಣ ಸಹಾಯಕ",
      category: "ಕೆಲಸದ ವರ್ಗ",
      selectCategory: "ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      construction: "ನಿರ್ಮಾಣ",
      electrical: "ವಿದ್ಯುತ್ ಕೆಲಸ",
      plumbing: "ಕೊಳಾಯಿ ಕೆಲಸ",
      agriculture: "ಕೃಷಿ",
      driving: "ಚಾಲನೆ ಮತ್ತು ವಿತರಣೆ",
      cleaning: "ಸ್ವಚ್ಛತೆ",
      painting: "ಬಣ್ಣ ಹಚ್ಚುವುದು",
      other: "ಇತರೆ",
      jobDescription: "ಉದ್ಯೋಗದ ವಿವರಣೆ",
      descriptionPlaceholder: "ಕೆಲಸದ ಅವಶ್ಯಕತೆಗಳನ್ನು ವಿವರಿಸಿ",
      district: "ಜಿಲ್ಲೆ",
      selectDistrict: "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      taluk: "ತಾಲೂಕು",
      talukPlaceholder: "ತಾಲೂಕಿನ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      location: "ಪಟ್ಟಣ / ಗ್ರಾಮ",
      locationPlaceholder: "ಪಟ್ಟಣ ಅಥವಾ ಗ್ರಾಮದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      wage: "ದಿನಗೂಲಿ (₹)",
      wagePlaceholder: "ಉದಾಹರಣೆ: 600",
      workers: "ಅಗತ್ಯವಿರುವ ಕೆಲಸಗಾರರ ಸಂಖ್ಯೆ",
      workersPlaceholder: "ಉದಾಹರಣೆ: 5",
      duration: "ಕೆಲಸದ ಅವಧಿ",
      selectDuration: "ಅವಧಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      oneDay: "1 ದಿನ",
      twoSeven: "2–7 ದಿನಗಳು",
      oneFour: "1–4 ವಾರಗಳು",
      moreMonth: "1 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚು",
      startDate: "ಕೆಲಸ ಪ್ರಾರಂಭದ ದಿನಾಂಕ",
      submit: "ಉದ್ಯೋಗ ಪ್ರಕಟಣೆಯನ್ನು ಸಲ್ಲಿಸಿ",
      loginRequired: "ದಯವಿಟ್ಟು ಮೊದಲು ಉದ್ಯೋಗದಾತರಾಗಿ ಲಾಗಿನ್ ಮಾಡಿ.",
      success: "ಉದ್ಯೋಗ ಯಶಸ್ವಿಯಾಗಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ!"
    },
    hi: {
      heading: "नौकरी पोस्ट करें",
      description: "अपनी नौकरी की आवश्यकताओं के लिए उपयुक्त स्थानीय कामगार खोजें।",
      title: "नौकरी का शीर्षक",
      titlePlaceholder: "उदाहरण: निर्माण सहायक",
      category: "कार्य श्रेणी",
      selectCategory: "श्रेणी चुनें",
      construction: "निर्माण",
      electrical: "इलेक्ट्रिकल",
      plumbing: "प्लंबिंग",
      agriculture: "कृषि",
      driving: "ड्राइविंग और डिलीवरी",
      cleaning: "सफाई",
      painting: "पेंटिंग",
      other: "अन्य",
      jobDescription: "नौकरी का विवरण",
      descriptionPlaceholder: "काम की आवश्यकताओं का वर्णन करें",
      district: "जिला",
      selectDistrict: "जिला चुनें",
      taluk: "तालुका",
      talukPlaceholder: "तालुका का नाम दर्ज करें",
      location: "शहर / गाँव",
      locationPlaceholder: "शहर या गाँव का नाम दर्ज करें",
      wage: "दैनिक मजदूरी (₹)",
      wagePlaceholder: "उदाहरण: 600",
      workers: "आवश्यक कामगारों की संख्या",
      workersPlaceholder: "उदाहरण: 5",
      duration: "नौकरी की अवधि",
      selectDuration: "अवधि चुनें",
      oneDay: "1 दिन",
      twoSeven: "2–7 दिन",
      oneFour: "1–4 सप्ताह",
      moreMonth: "1 महीने से अधिक",
      startDate: "काम शुरू होने की तारीख",
      submit: "नौकरी पोस्ट करें",
      loginRequired: "कृपया पहले नियोक्ता के रूप में लॉगिन करें।",
      success: "नौकरी सफलतापूर्वक पोस्ट की गई!"
    },
    ta: {
      heading: "வேலை வெளியிடவும்",
      description: "உங்கள் வேலைத் தேவைகளுக்கு ஏற்ற உள்ளூர் தொழிலாளர்களைக் கண்டறியுங்கள்.",
      title: "வேலையின் தலைப்பு",
      titlePlaceholder: "உதாரணம்: கட்டுமான உதவியாளர்",
      category: "வேலை வகை",
      selectCategory: "வகையைத் தேர்ந்தெடுக்கவும்",
      construction: "கட்டுமானம்",
      electrical: "மின்சார வேலை",
      plumbing: "குழாய் வேலை",
      agriculture: "விவசாயம்",
      driving: "ஓட்டுநர் மற்றும் விநியோகம்",
      cleaning: "சுத்தம் செய்தல்",
      painting: "வண்ணம் பூசுதல்",
      other: "மற்றவை",
      jobDescription: "வேலை விவரம்",
      descriptionPlaceholder: "வேலைத் தேவைகளை விவரிக்கவும்",
      district: "மாவட்டம்",
      selectDistrict: "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்",
      taluk: "வட்டம்",
      talukPlaceholder: "வட்டத்தின் பெயரை உள்ளிடவும்",
      location: "நகரம் / கிராமம்",
      locationPlaceholder: "நகரம் அல்லது கிராமத்தின் பெயரை உள்ளிடவும்",
      wage: "தினசரி கூலி (₹)",
      wagePlaceholder: "உதாரணம்: 600",
      workers: "தேவையான தொழிலாளர்களின் எண்ணிக்கை",
      workersPlaceholder: "உதாரணம்: 5",
      duration: "வேலை கால அளவு",
      selectDuration: "கால அளவைத் தேர்ந்தெடுக்கவும்",
      oneDay: "1 நாள்",
      twoSeven: "2–7 நாட்கள்",
      oneFour: "1–4 வாரங்கள்",
      moreMonth: "1 மாதத்திற்கு மேல்",
      startDate: "வேலை தொடங்கும் தேதி",
      submit: "வேலை அறிவிப்பைச் சமர்ப்பிக்கவும்",
      loginRequired: "முதலில் முதலாளியாக உள்நுழையவும்.",
      success: "வேலை வெற்றிகரமாக வெளியிடப்பட்டது!"
    },
    te: {
      heading: "ఉద్యోగాన్ని ప్రకటించండి",
      description: "మీ పని అవసరాలకు సరిపోయే స్థానిక కార్మికులను కనుగొనండి.",
      title: "ఉద్యోగ శీర్షిక",
      titlePlaceholder: "ఉదాహరణ: నిర్మాణ సహాయకుడు",
      category: "పని వర్గం",
      selectCategory: "వర్గాన్ని ఎంచుకోండి",
      construction: "నిర్మాణం",
      electrical: "విద్యుత్ పని",
      plumbing: "ప్లంబింగ్",
      agriculture: "వ్యవసాయం",
      driving: "డ్రైవింగ్ మరియు డెలివరీ",
      cleaning: "శుభ్రపరచడం",
      painting: "పెయింటింగ్",
      other: "ఇతర",
      jobDescription: "ఉద్యోగ వివరణ",
      descriptionPlaceholder: "పని అవసరాలను వివరించండి",
      district: "జిల్లా",
      selectDistrict: "జిల్లాను ఎంచుకోండి",
      taluk: "తాలూకా",
      talukPlaceholder: "తాలూకా పేరును నమోదు చేయండి",
      location: "పట్టణం / గ్రామం",
      locationPlaceholder: "పట్టణం లేదా గ్రామం పేరును నమోదు చేయండి",
      wage: "రోజువారీ వేతనం (₹)",
      wagePlaceholder: "ఉదాహరణ: 600",
      workers: "అవసరమైన కార్మికుల సంఖ్య",
      workersPlaceholder: "ఉదాహరణ: 5",
      duration: "ఉద్యోగ వ్యవధి",
      selectDuration: "వ్యవధిని ఎంచుకోండి",
      oneDay: "1 రోజు",
      twoSeven: "2–7 రోజులు",
      oneFour: "1–4 వారాలు",
      moreMonth: "1 నెలకు పైగా",
      startDate: "పని ప్రారంభ తేదీ",
      submit: "ఉద్యోగ ప్రకటనను సమర్పించండి",
      loginRequired: "దయచేసి ముందుగా యజమానిగా లాగిన్ అవ్వండి.",
      success: "ఉద్యోగం విజయవంతంగా ప్రకటించబడింది!"
    }
  };

  const t = words[language] || words.en;

  const [job, setJob] = useState({
    title: "",
    category: "",
    description: "",
    district: "",
    taluk: "",
    location: "",
    wage: "",
    workers: "",
    duration: "",
    startDate: ""
  });

  const districts = [
    "Bengaluru Urban", "Bengaluru Rural", "Mysuru",
    "Chamarajanagar", "Mandya", "Hassan", "Tumakuru",
    "Ramanagara", "Kolar", "Chikkaballapura",
    "Chikkamagaluru", "Kodagu", "Dakshina Kannada",
    "Udupi", "Uttara Kannada", "Belagavi", "Bagalkot",
    "Vijayapura", "Dharwad", "Gadag", "Haveri",
    "Ballari", "Vijayanagara", "Koppal", "Raichur",
    "Kalaburagi", "Bidar", "Yadgir", "Shivamogga",
    "Davanagere", "Chitradurga"
  ];

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const employer = JSON.parse(
      localStorage.getItem("employerAccount") || "null"
    );

    if (!employer) {
      alert(t.loginRequired);
      return;
    }

    const newJob = {
      ...job,
      taluk: job.taluk.trim(),
      location: job.location.trim(),
      id: Date.now(),
      employerPhone: employer.phone,
      employerName: employer.organization,
      postedAt: new Date().toISOString()
    };

    const existingJobs = JSON.parse(
      localStorage.getItem("postedJobs") || "[]"
    );

    localStorage.setItem(
      "postedJobs",
      JSON.stringify([...existingJobs, newJob])
    );

    alert(t.success);

    if (onJobPosted) {
      onJobPosted(newJob);
    }

    setJob({
      title: "",
      category: "",
      description: "",
      district: "",
      taluk: "",
      location: "",
      wage: "",
      workers: "",
      duration: "",
      startDate: ""
    });
  };

  return (
    <div className="post-job-page">
      <div className="post-job-card">
        <h1>{t.heading}</h1>
        <p>{t.description}</p>

        <form onSubmit={handleSubmit}>
          <label>{t.title}</label>
          <input
            name="title"
            value={job.title}
            onChange={handleChange}
            placeholder={t.titlePlaceholder}
            required
          />

          <label>{t.category}</label>
          <select
            name="category"
            value={job.category}
            onChange={handleChange}
            required
          >
            <option value="">{t.selectCategory}</option>
            <option value="Construction">{t.construction}</option>
            <option value="Electrical">{t.electrical}</option>
            <option value="Plumbing">{t.plumbing}</option>
            <option value="Agriculture">{t.agriculture}</option>
            <option value="Driving & Delivery">{t.driving}</option>
            <option value="Cleaning">{t.cleaning}</option>
            <option value="Painting">{t.painting}</option>
            <option value="Other">{t.other}</option>
          </select>

          <label>{t.jobDescription}</label>
          <textarea
            name="description"
            value={job.description}
            onChange={handleChange}
            placeholder={t.descriptionPlaceholder}
            rows="4"
            required
          />

          <label>{t.district}</label>
          <select
            name="district"
            value={job.district}
            onChange={handleChange}
            required
          >
            <option value="">{t.selectDistrict}</option>
            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>

          <label>{t.taluk}</label>
          <input
            name="taluk"
            value={job.taluk}
            onChange={handleChange}
            placeholder={t.talukPlaceholder}
            required
          />

          <label>{t.location}</label>
          <input
            name="location"
            value={job.location}
            onChange={handleChange}
            placeholder={t.locationPlaceholder}
            required
          />

          <label>{t.wage}</label>
          <input
            type="number"
            name="wage"
            value={job.wage}
            onChange={handleChange}
            placeholder={t.wagePlaceholder}
            min="1"
            required
          />

          <label>{t.workers}</label>
          <input
            type="number"
            name="workers"
            value={job.workers}
            onChange={handleChange}
            placeholder={t.workersPlaceholder}
            min="1"
            required
          />

          <label>{t.duration}</label>
          <select
            name="duration"
            value={job.duration}
            onChange={handleChange}
            required
          >
            <option value="">{t.selectDuration}</option>
            <option value="1 Day">{t.oneDay}</option>
            <option value="2–7 Days">{t.twoSeven}</option>
            <option value="1–4 Weeks">{t.oneFour}</option>
            <option value="More than 1 Month">{t.moreMonth}</option>
          </select>

          <label>{t.startDate}</label>
          <input
            type="date"
            name="startDate"
            value={job.startDate}
            onChange={handleChange}
            required
          />

          <button type="submit">{t.submit}</button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;
