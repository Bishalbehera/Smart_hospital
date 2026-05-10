import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to Smart Hospital",
      "symptom_checker": "AI Symptom Checker",
      "book_appointment": "Book Appointment",
      "emergency": "Emergency Alert",
      "logout": "Logout",
      "dashboard": "Dashboard"
    }
  },
  hi: {
    translation: {
      "welcome": "स्मार्ट अस्पताल में आपका स्वागत है",
      "symptom_checker": "एआई लक्षण जांचकर्ता",
      "book_appointment": "अपॉइंटमेंट बुक करें",
      "emergency": "आपातकालीन अलर्ट",
      "logout": "लॉग आउट",
      "dashboard": "डैशबोर्ड"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
