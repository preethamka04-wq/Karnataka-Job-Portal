
import { useState } from "react";
import "./EmployerLogin.css";

function EmployerLogin({ onLogin, onRegister, language = "en" }) {
  const words = {
    en: {
      heading: "Employer Login",
      description: "Login to manage your job postings.",
      phone: "Phone Number",
      phonePlaceholder: "Enter 10-digit phone number",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      login: "Login",
      noAccount: "Don't have an employer account?",
      register: "Register",
      invalidPhone: "Please enter a valid 10-digit phone number.",
      invalidPassword: "Password must be at least 6 characters.",
      incorrect: "Employer account not found or incorrect login details."
    },
    kn: {
      heading: "ಉದ್ಯೋಗದಾತರ ಲಾಗಿನ್",
      description: "ನಿಮ್ಮ ಉದ್ಯೋಗ ಪ್ರಕಟಣೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ.",
      phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      phonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      passwordPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      login: "ಲಾಗಿನ್",
      noAccount: "ಉದ್ಯೋಗದಾತರ ಖಾತೆ ಇಲ್ಲವೇ?",
      register: "ನೋಂದಣಿ",
      invalidPhone: "ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      invalidPassword: "ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು.",
      incorrect: "ಉದ್ಯೋಗದಾತರ ಖಾತೆ ಕಂಡುಬಂದಿಲ್ಲ ಅಥವಾ ಲಾಗಿನ್ ವಿವರಗಳು ತಪ್ಪಾಗಿವೆ."
    },
    hi: {
      heading: "नियोक्ता लॉगिन",
      description: "अपनी नौकरी की पोस्टिंग प्रबंधित करने के लिए लॉगिन करें।",
      phone: "मोबाइल नंबर",
      phonePlaceholder: "10 अंकों का मोबाइल नंबर दर्ज करें",
      password: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      login: "लॉगिन",
      noAccount: "क्या आपके पास नियोक्ता खाता नहीं है?",
      register: "पंजीकरण करें",
      invalidPhone: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
      invalidPassword: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।",
      incorrect: "नियोक्ता खाता नहीं मिला या लॉगिन विवरण गलत हैं।"
    },
    ta: {
      heading: "முதலாளி உள்நுழைவு",
      description: "உங்கள் வேலை அறிவிப்புகளை நிர்வகிக்க உள்நுழையவும்.",
      phone: "கைபேசி எண்",
      phonePlaceholder: "10 இலக்க கைபேசி எண்ணை உள்ளிடவும்",
      password: "கடவுச்சொல்",
      passwordPlaceholder: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
      login: "உள்நுழை",
      noAccount: "முதலாளி கணக்கு இல்லையா?",
      register: "பதிவு செய்யவும்",
      invalidPhone: "சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.",
      invalidPassword: "கடவுச்சொல்லில் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.",
      incorrect: "முதலாளி கணக்கு கிடைக்கவில்லை அல்லது உள்நுழைவு விவரங்கள் தவறாக உள்ளன."
    },
    te: {
      heading: "యజమాని లాగిన్",
      description: "మీ ఉద్యోగ ప్రకటనలను నిర్వహించడానికి లాగిన్ అవ్వండి.",
      phone: "మొబైల్ నంబర్",
      phonePlaceholder: "10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి",
      password: "పాస్‌వర్డ్",
      passwordPlaceholder: "మీ పాస్‌వర్డ్‌ను నమోదు చేయండి",
      login: "లాగిన్",
      noAccount: "యజమాని ఖాతా లేదా?",
      register: "నమోదు చేయండి",
      invalidPhone: "దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.",
      invalidPassword: "పాస్‌వర్డ్‌లో కనీసం 6 అక్షరాలు ఉండాలి.",
      incorrect: "యజమాని ఖాతా కనుగొనబడలేదు లేదా లాగిన్ వివరాలు తప్పుగా ఉన్నాయి."
    }
  };

  const t = words[language] || words.en;

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert(t.invalidPhone);
      return;
    }

    if (password.trim().length < 6) {
      alert(t.invalidPassword);
      return;
    }

    // Demo login only. Secure backend authentication will be added later.
    const savedEmployer = JSON.parse(
      localStorage.getItem("employerAccount") || "null"
    );

    if (
      !savedEmployer ||
      savedEmployer.phone !== phone ||
      savedEmployer.password !== password
    ) {
      alert(t.incorrect);
      return;
    }

    if (onLogin) {
      onLogin();
    }
  };

  return (
    <div className="employer-login-page">
      <div className="employer-login-card">
        <h2>{t.heading}</h2>
        <p>{t.description}</p>

        <form onSubmit={handleLogin}>
          <label>{t.phone}</label>
          <input
            type="tel"
            placeholder={t.phonePlaceholder}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength="10"
            required
          />

          <label>{t.password}</label>
          <input
            type="password"
            placeholder={t.passwordPlaceholder}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">{t.login}</button>
        </form>

        <p className="login-register-link">
          {t.noAccount}{" "}
          <button type="button" onClick={onRegister}>
            {t.register}
          </button>
        </p>
      </div>
    </div>
  );
}

export default EmployerLogin;
