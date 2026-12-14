
import { useState } from "react";
import {
  FiUser,
  FiLock,
  FiLogIn,
  FiArrowLeft
} from "react-icons/fi";

import "./WorkerLogin.css";

function WorkerLogin({ onLogin, onBack, language = "en" }) {
  const words = {
    en: {
      heading: "Worker Login",
      description: "Login to find jobs in your district.",
      mobile: "Mobile Number",
      mobilePlaceholder: "Enter registered mobile number",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      login: "Login to Dashboard",
      back: "Back",
      note: "Demo login: use the fictional details entered during registration.",
      required: "Please enter your mobile number and password.",
      invalid: "Invalid mobile number or password.",
      success: "Worker login successful!"
    },
    kn: {
      heading: "ಕಾರ್ಮಿಕರ ಲಾಗಿನ್",
      description: "ನಿಮ್ಮ ಜಿಲ್ಲೆಯಲ್ಲಿ ಕೆಲಸಗಳನ್ನು ಹುಡುಕಲು ಲಾಗಿನ್ ಮಾಡಿ.",
      mobile: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      mobilePlaceholder: "ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      passwordPlaceholder: "ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ",
      login: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಲಾಗಿನ್ ಮಾಡಿ",
      back: "ಹಿಂದಕ್ಕೆ",
      note: "ಡೆಮೊ ಲಾಗಿನ್: ನೋಂದಣಿ ಸಮಯದಲ್ಲಿ ಬಳಸಿದ ಕಾಲ್ಪನಿಕ ವಿವರಗಳನ್ನು ಬಳಸಿ.",
      required: "ದಯವಿಟ್ಟು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
      invalid: "ತಪ್ಪಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.",
      success: "ಕಾರ್ಮಿಕರ ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ!"
    },
    hi: {
      heading: "श्रमिक लॉगिन",
      description: "अपने जिले में नौकरियाँ खोजने के लिए लॉगिन करें।",
      mobile: "मोबाइल नंबर",
      mobilePlaceholder: "पंजीकृत मोबाइल नंबर दर्ज करें",
      password: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      login: "डैशबोर्ड में लॉगिन करें",
      back: "वापस",
      note: "डेमो लॉगिन: पंजीकरण के समय दर्ज किए गए काल्पनिक विवरणों का उपयोग करें।",
      required: "कृपया मोबाइल नंबर और पासवर्ड दर्ज करें।",
      invalid: "गलत मोबाइल नंबर या पासवर्ड।",
      success: "श्रमिक लॉगिन सफल!"
    },
    ta: {
      heading: "தொழிலாளர் உள்நுழைவு",
      description: "உங்கள் மாவட்டத்தில் வேலைகளைக் கண்டறிய உள்நுழையவும்.",
      mobile: "கைபேசி எண்",
      mobilePlaceholder: "பதிவு செய்யப்பட்ட கைபேசி எண்ணை உள்ளிடவும்",
      password: "கடவுச்சொல்",
      passwordPlaceholder: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
      login: "டாஷ்போர்டில் உள்நுழையவும்",
      back: "பின்னால்",
      note: "டெமோ உள்நுழைவு: பதிவின்போது பயன்படுத்திய கற்பனை விவரங்களைப் பயன்படுத்தவும்.",
      required: "கைபேசி எண் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.",
      invalid: "தவறான கைபேசி எண் அல்லது கடவுச்சொல்.",
      success: "தொழிலாளர் உள்நுழைவு வெற்றிகரமாக முடிந்தது!"
    },
    te: {
      heading: "కార్మికుల లాగిన్",
      description: "మీ జిల్లాలో ఉద్యోగాలను కనుగొనడానికి లాగిన్ అవ్వండి.",
      mobile: "మొబైల్ నంబర్",
      mobilePlaceholder: "నమోదు చేసిన మొబైల్ నంబర్ నమోదు చేయండి",
      password: "పాస్‌వర్డ్",
      passwordPlaceholder: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
      login: "డ్యాష్‌బోర్డ్‌లోకి లాగిన్ అవ్వండి",
      back: "వెనుకకు",
      note: "డెమో లాగిన్: నమోదులో ఉపయోగించిన కల్పిత వివరాలను ఉపయోగించండి.",
      required: "దయచేసి మొబైల్ నంబర్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
      invalid: "చెల్లని మొబైల్ నంబర్ లేదా పాస్‌వర్డ్.",
      success: "కార్మికుల లాగిన్ విజయవంతమైంది!"
    }
  };

  const tr = words[language] || words.en;

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!phone || !password) {
      alert(tr.required);
      return;
    }

    const workers = JSON.parse(
      localStorage.getItem("workerAccounts") || "[]"
    );

    const worker = workers.find(
      account =>
        account.phone === phone &&
        account.password === password
    );

    if (!worker) {
      alert(tr.invalid);
      return;
    }

    const workerProfile = { ...worker };
    delete workerProfile.password;

    localStorage.setItem(
      "workerAccount",
      JSON.stringify(workerProfile)
    );

    alert(tr.success);

    if (onLogin) {
      onLogin(workerProfile);
    }
  };

  return (
    <div className="worker-login-page">
      <div className="worker-login-card">

        <div className="worker-login-icon">
          <FiUser />
        </div>

        <h1>{tr.heading}</h1>

        <p>{tr.description}</p>

        <form onSubmit={handleSubmit}>

          <label>
            <FiUser /> {tr.mobile}
          </label>

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={tr.mobilePlaceholder}
            maxLength="10"
          />

          <label>
            <FiLock /> {tr.password}
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={tr.passwordPlaceholder}
          />

          <button type="submit">
            <FiLogIn /> {tr.login}
          </button>

        </form>

        <button
          type="button"
          className="worker-login-back"
          onClick={onBack}
        >
          <FiArrowLeft /> {tr.back}
        </button>

        <p className="worker-login-note">
          {tr.note}
        </p>

      </div>
    </div>
  );
}

export default WorkerLogin;
