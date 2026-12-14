
import React, { useState } from "react";
import "./EmployerRegister.css";

function EmployerRegister({ onRegistered, language = "en" }) {
  const words = {
    en: {
      heading: "Employer Registration",
      description: "Register your business or organization to find local workers.",
      organization: "Business / Organization Name",
      organizationPlaceholder: "Enter organization name",
      employerType: "Employer Type",
      selectEmployer: "Select employer type",
      individual: "Individual",
      smallBusiness: "Small Business",
      company: "Company",
      contractor: "Contractor",
      farmer: "Farmer",
      contact: "Contact Person",
      contactPlaceholder: "Enter contact person name",
      mobile: "Mobile Number",
      mobilePlaceholder: "10-digit mobile number",
      password: "Create Password",
      passwordPlaceholder: "Create a password (minimum 6 characters)",
      district: "District",
      selectDistrict: "Select district",
      location: "Town / Village",
      locationPlaceholder: "Enter town or village",
      category: "Work Category",
      selectCategory: "Select work category",
      construction: "Construction",
      electrical: "Electrical",
      plumbing: "Plumbing",
      agriculture: "Agriculture",
      driving: "Driving & Delivery",
      cleaning: "Cleaning",
      painting: "Painting",
      other: "Other",
      address: "Business Address",
      addressPlaceholder: "Enter business address",
      register: "Register as Employer",
      validPhone: "Please enter a valid 10-digit Indian mobile number.",
      passwordLength: "Password must contain at least 6 characters.",
      success: "Employer registration successful! Please login."
    },
    kn: {
      heading: "ಉದ್ಯೋಗದಾತರ ನೋಂದಣಿ",
      description: "ಸ್ಥಳೀಯ ಕೆಲಸಗಾರರನ್ನು ಹುಡುಕಲು ನಿಮ್ಮ ವ್ಯವಹಾರ ಅಥವಾ ಸಂಸ್ಥೆಯನ್ನು ನೋಂದಾಯಿಸಿ.",
      organization: "ವ್ಯವಹಾರ / ಸಂಸ್ಥೆಯ ಹೆಸರು",
      organizationPlaceholder: "ಸಂಸ್ಥೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      employerType: "ಉದ್ಯೋಗದಾತರ ಪ್ರಕಾರ",
      selectEmployer: "ಉದ್ಯೋಗದಾತರ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ",
      individual: "ವೈಯಕ್ತಿಕ",
      smallBusiness: "ಸಣ್ಣ ವ್ಯವಹಾರ",
      company: "ಕಂಪನಿ",
      contractor: "ಗುತ್ತಿಗೆದಾರ",
      farmer: "ರೈತ",
      contact: "ಸಂಪರ್ಕ ವ್ಯಕ್ತಿ",
      contactPlaceholder: "ಸಂಪರ್ಕ ವ್ಯಕ್ತಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      mobile: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      mobilePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      password: "ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
      passwordPlaceholder: "ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ",
      district: "ಜಿಲ್ಲೆ",
      selectDistrict: "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      location: "ಪಟ್ಟಣ / ಗ್ರಾಮ",
      locationPlaceholder: "ಪಟ್ಟಣ ಅಥವಾ ಗ್ರಾಮದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      category: "ಕೆಲಸದ ವರ್ಗ",
      selectCategory: "ಕೆಲಸದ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      construction: "ನಿರ್ಮಾಣ",
      electrical: "ವಿದ್ಯುತ್ ಕೆಲಸ",
      plumbing: "ಕೊಳಾಯಿ ಕೆಲಸ",
      agriculture: "ಕೃಷಿ",
      driving: "ಚಾಲನೆ ಮತ್ತು ವಿತರಣೆ",
      cleaning: "ಸ್ವಚ್ಛತೆ",
      painting: "ಬಣ್ಣ ಹಚ್ಚುವುದು",
      other: "ಇತರೆ",
      address: "ವ್ಯವಹಾರದ ವಿಳಾಸ",
      addressPlaceholder: "ವ್ಯವಹಾರದ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",
      register: "ಉದ್ಯೋಗದಾತರಾಗಿ ನೋಂದಾಯಿಸಿ",
      validPhone: "ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      passwordLength: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು.",
      success: "ಉದ್ಯೋಗದಾತರ ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ."
    },
    hi: {
      heading: "नियोक्ता पंजीकरण",
      description: "स्थानीय कामगारों को खोजने के लिए अपना व्यवसाय या संगठन पंजीकृत करें।",
      organization: "व्यवसाय / संगठन का नाम",
      organizationPlaceholder: "संगठन का नाम दर्ज करें",
      employerType: "नियोक्ता का प्रकार",
      selectEmployer: "नियोक्ता का प्रकार चुनें",
      individual: "व्यक्तिगत",
      smallBusiness: "छोटा व्यवसाय",
      company: "कंपनी",
      contractor: "ठेकेदार",
      farmer: "किसान",
      contact: "संपर्क व्यक्ति",
      contactPlaceholder: "संपर्क व्यक्ति का नाम दर्ज करें",
      mobile: "मोबाइल नंबर",
      mobilePlaceholder: "10 अंकों का मोबाइल नंबर",
      password: "पासवर्ड बनाएँ",
      passwordPlaceholder: "कम से कम 6 अक्षरों का पासवर्ड बनाएँ",
      district: "जिला",
      selectDistrict: "जिला चुनें",
      location: "शहर / गाँव",
      locationPlaceholder: "शहर या गाँव का नाम दर्ज करें",
      category: "कार्य श्रेणी",
      selectCategory: "कार्य श्रेणी चुनें",
      construction: "निर्माण",
      electrical: "इलेक्ट्रिकल",
      plumbing: "प्लंबिंग",
      agriculture: "कृषि",
      driving: "ड्राइविंग और डिलीवरी",
      cleaning: "सफाई",
      painting: "पेंटिंग",
      other: "अन्य",
      address: "व्यवसाय का पता",
      addressPlaceholder: "व्यवसाय का पता दर्ज करें",
      register: "नियोक्ता के रूप में पंजीकरण करें",
      validPhone: "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
      passwordLength: "पासवर्ड में कम से कम 6 अक्षर होने चाहिए।",
      success: "नियोक्ता पंजीकरण सफल हुआ! कृपया लॉगिन करें।"
    },
    ta: {
      heading: "முதலாளி பதிவு",
      description: "உள்ளூர் தொழிலாளர்களைக் கண்டறிய உங்கள் வணிகம் அல்லது நிறுவனத்தைப் பதிவு செய்யுங்கள்.",
      organization: "வணிகம் / நிறுவனத்தின் பெயர்",
      organizationPlaceholder: "நிறுவனத்தின் பெயரை உள்ளிடவும்",
      employerType: "முதலாளி வகை",
      selectEmployer: "முதலாளி வகையைத் தேர்ந்தெடுக்கவும்",
      individual: "தனிநபர்",
      smallBusiness: "சிறு வணிகம்",
      company: "நிறுவனம்",
      contractor: "ஒப்பந்ததாரர்",
      farmer: "விவசாயி",
      contact: "தொடர்பு நபர்",
      contactPlaceholder: "தொடர்பு நபரின் பெயரை உள்ளிடவும்",
      mobile: "கைபேசி எண்",
      mobilePlaceholder: "10 இலக்க கைபேசி எண்",
      password: "கடவுச்சொல்லை உருவாக்கவும்",
      passwordPlaceholder: "குறைந்தது 6 எழுத்துகள் கொண்ட கடவுச்சொல்",
      district: "மாவட்டம்",
      selectDistrict: "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்",
      location: "நகரம் / கிராமம்",
      locationPlaceholder: "நகரம் அல்லது கிராமத்தின் பெயரை உள்ளிடவும்",
      category: "வேலை வகை",
      selectCategory: "வேலை வகையைத் தேர்ந்தெடுக்கவும்",
      construction: "கட்டுமானம்",
      electrical: "மின்சார வேலை",
      plumbing: "குழாய் வேலை",
      agriculture: "விவசாயம்",
      driving: "ஓட்டுநர் மற்றும் விநியோகம்",
      cleaning: "சுத்தம் செய்தல்",
      painting: "வண்ணம் பூசுதல்",
      other: "மற்றவை",
      address: "வணிக முகவரி",
      addressPlaceholder: "வணிக முகவரியை உள்ளிடவும்",
      register: "முதலாளியாகப் பதிவு செய்யவும்",
      validPhone: "சரியான 10 இலக்க இந்திய கைபேசி எண்ணை உள்ளிடவும்.",
      passwordLength: "கடவுச்சொல்லில் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.",
      success: "முதலாளி பதிவு வெற்றிகரமாக முடிந்தது! உள்நுழையவும்."
    },
    te: {
      heading: "యజమాని నమోదు",
      description: "స్థానిక కార్మికులను కనుగొనడానికి మీ వ్యాపారం లేదా సంస్థను నమోదు చేయండి.",
      organization: "వ్యాపారం / సంస్థ పేరు",
      organizationPlaceholder: "సంస్థ పేరును నమోదు చేయండి",
      employerType: "యజమాని రకం",
      selectEmployer: "యజమాని రకాన్ని ఎంచుకోండి",
      individual: "వ్యక్తిగత",
      smallBusiness: "చిన్న వ్యాపారం",
      company: "కంపెనీ",
      contractor: "కాంట్రాక్టర్",
      farmer: "రైతు",
      contact: "సంప్రదింపు వ్యక్తి",
      contactPlaceholder: "సంప్రదింపు వ్యక్తి పేరును నమోదు చేయండి",
      mobile: "మొబైల్ నంబర్",
      mobilePlaceholder: "10 అంకెల మొబైల్ నంబర్",
      password: "పాస్‌వర్డ్ సృష్టించండి",
      passwordPlaceholder: "కనీసం 6 అక్షరాల పాస్‌వర్డ్ సృష్టించండి",
      district: "జిల్లా",
      selectDistrict: "జిల్లాను ఎంచుకోండి",
      location: "పట్టణం / గ్రామం",
      locationPlaceholder: "పట్టణం లేదా గ్రామం పేరును నమోదు చేయండి",
      category: "పని వర్గం",
      selectCategory: "పని వర్గాన్ని ఎంచుకోండి",
      construction: "నిర్మాణం",
      electrical: "విద్యుత్ పని",
      plumbing: "ప్లంబింగ్",
      agriculture: "వ్యవసాయం",
      driving: "డ్రైవింగ్ మరియు డెలివరీ",
      cleaning: "శుభ్రపరచడం",
      painting: "పెయింటింగ్",
      other: "ఇతర",
      address: "వ్యాపార చిరునామా",
      addressPlaceholder: "వ్యాపార చిరునామాను నమోదు చేయండి",
      register: "యజమానిగా నమోదు చేయండి",
      validPhone: "దయచేసి సరైన 10 అంకెల భారతీయ మొబైల్ నంబర్‌ను నమోదు చేయండి.",
      passwordLength: "పాస్‌వర్డ్‌లో కనీసం 6 అక్షరాలు ఉండాలి.",
      success: "యజమాని నమోదు విజయవంతమైంది! దయచేసి లాగిన్ చేయండి."
    }
  };

  const t = words[language] || words.en;

  const [form, setForm] = useState({
    organization: "",
    employerType: "",
    contactPerson: "",
    phone: "",
    password: "",
    district: "",
    location: "",
    category: "",
    address: ""
  });

  const districts = [
    "Bengaluru Urban", "Bengaluru Rural", "Mysuru", "Chamarajanagar",
    "Mandya", "Hassan", "Tumakuru", "Ramanagara", "Kolar",
    "Chikkaballapura", "Chikkamagaluru", "Kodagu", "Dakshina Kannada",
    "Udupi", "Uttara Kannada", "Belagavi", "Bagalkot", "Vijayapura",
    "Dharwad", "Gadag", "Haveri", "Ballari", "Vijayanagara",
    "Koppal", "Raichur", "Kalaburagi", "Bidar", "Yadgir",
    "Shivamogga", "Davangere", "Chitradurga"
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert(t.validPhone);
      return;
    }

    if (form.password.length < 6) {
      alert(t.passwordLength);
      return;
    }

    // Demo-only storage. Use secure backend authentication for real accounts.
    localStorage.setItem(
      "employerAccount",
      JSON.stringify({
        organization: form.organization,
        phone: form.phone,
        password: form.password,
        contactPerson: form.contactPerson,
        district: form.district
      })
    );

    alert(t.success);

    if (onRegistered) {
      onRegistered();
    }
  };

  return (
    <div className="employer-page">
      <div className="employer-card">
        <h1>{t.heading}</h1>
        <p>{t.description}</p>

        <form onSubmit={handleSubmit}>
          <label>{t.organization}</label>
          <input
            name="organization"
            value={form.organization}
            onChange={handleChange}
            placeholder={t.organizationPlaceholder}
            required
          />

          <label>{t.employerType}</label>
          <select
            name="employerType"
            value={form.employerType}
            onChange={handleChange}
            required
          >
            <option value="">{t.selectEmployer}</option>
            <option value="Individual">{t.individual}</option>
            <option value="Small Business">{t.smallBusiness}</option>
            <option value="Company">{t.company}</option>
            <option value="Contractor">{t.contractor}</option>
            <option value="Farmer">{t.farmer}</option>
          </select>

          <label>{t.contact}</label>
          <input
            name="contactPerson"
            value={form.contactPerson}
            onChange={handleChange}
            placeholder={t.contactPlaceholder}
            required
          />

          <label>{t.mobile}</label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder={t.mobilePlaceholder}
            maxLength="10"
            required
          />

          <label>{t.password}</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder={t.passwordPlaceholder}
            minLength="6"
            required
          />

          <label>{t.district}</label>
          <select
            name="district"
            value={form.district}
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

          <label>{t.location}</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder={t.locationPlaceholder}
            required
          />

          <label>{t.category}</label>
          <select
            name="category"
            value={form.category}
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

          <label>{t.address}</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder={t.addressPlaceholder}
            rows="3"
            required
          />

          <button type="submit">{t.register}</button>
        </form>
      </div>
    </div>
  );
}

export default EmployerRegister;
