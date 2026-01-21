"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "hi" | "mr"

interface Translations {
  [key: string]: {
    [key: string]: string
  }
}

const translations: Translations = {
  en: {
    home: "Home",
    reportIssue: "Report Issue",
    viewComplaints: "View Complaints",
    login: "Login",
    logout: "Logout",
    register: "Register",
    allComplaints: "All Complaints",
    myComplaints: "My Complaints",
    searchComplaints: "Search complaints...",
    allCategories: "All Categories",
    allStatus: "All Status",
    issueLocations: "Issue Locations in Pune",
    yourReports: "Your Reports",
    hideMap: "Hide Map",
    showMap: "Show Map",
    noComplaints: "No complaints found.",
    noUserComplaints: "You haven't reported any complaints yet.",
    pothole: "Pothole",
    garbage: "Garbage",
    streetlight: "Streetlight",
    waterLeak: "Water Leak",
    other: "Other",
    reporter: "Reporter",
    date: "Date",
    address: "Address",
    status: "Status",
    open: "Open",
    assigned: "Assigned",
    inProgress: "In Progress",
    resolved: "Resolved",
    closed: "Closed",
    language: "Language",
    trackReportedIssues: "Track reported city issues and their status.",
    complaints: "Complaints",
  },
  hi: {
    home: "होम",
    reportIssue: "समस्या की रिपोर्ट करें",
    viewComplaints: "शिकायतें देखें",
    login: "लॉगिन",
    logout: "लॉगआउट",
    register: "रजिस्टर करें",
    allComplaints: "सभी शिकायतें",
    myComplaints: "मेरी शिकायतें",
    searchComplaints: "शिकायतें खोजें...",
    allCategories: "सभी श्रेणियां",
    allStatus: "सभी स्थिति",
    issueLocations: "पुणे में समस्या के स्थान",
    yourReports: "आपकी रिपोर्टें",
    hideMap: "मानचित्र छुपाएं",
    showMap: "मानचित्र दिखाएं",
    noComplaints: "कोई शिकायत नहीं मिली।",
    noUserComplaints: "आपने अभी तक कोई शिकायत दर्ज नहीं की है।",
    pothole: "गड्ढा",
    garbage: "कचरा",
    streetlight: "सड़क की बत्ती",
    waterLeak: "पानी का रिसाव",
    other: "अन्य",
    reporter: "रिपोर्टर",
    date: "तारीख",
    address: "पता",
    status: "स्थिति",
    open: "खुला",
    assigned: "नियुक्त",
    inProgress: "प्रगति में",
    resolved: "हल",
    closed: "बंद",
    language: "भाषा",
    trackReportedIssues: "रिपोर्ट की गई शहर की समस्याओं और उनकी स्थिति को ट्रैक करें।",
    complaints: "शिकायतें",
  },
  mr: {
    home: "होम",
    reportIssue: "समस्या अहवाल करा",
    viewComplaints: "तक्रारी पहा",
    login: "लॉगिन",
    logout: "लॉगआउट",
    register: "नोंदणी करा",
    allComplaints: "सर्व तक्रारी",
    myComplaints: "माझ्या तक्रारी",
    searchComplaints: "तक्रारी शोधा...",
    allCategories: "सर्व श्रेणी",
    allStatus: "सर्व स्थिती",
    issueLocations: "पुण्यातील समस्या स्थान",
    yourReports: "आपल्या अहवालांनी",
    hideMap: "नकाशा लपवा",
    showMap: "नकाशा दाखवा",
    noComplaints: "कोणतीही तक्रार आढळली नाही।",
    noUserComplaints: "तुम्ही अद्याप कोणतीही तक्रार दाखल केलेली नाही।",
    pothole: "खड्डा",
    garbage: "कचरा",
    streetlight: "रस्त्यावरील दिवा",
    waterLeak: "पाणी गळती",
    other: "इतर",
    reporter: "अहवालकर्ता",
    date: "तारीख",
    address: "पत्ता",
    status: "स्थिती",
    open: "खुले",
    assigned: "नियुक्त",
    inProgress: "प्रगतीमध्ये",
    resolved: "सुटले",
    closed: "बंद",
    language: "भाषा",
    trackReportedIssues: "अहवाल केलेल्या शहर समस्या आणि त्यांची स्थिती ट्रॅक करा।",
    complaints: "तक्रारी",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language | null
    if (savedLanguage && ["en", "hi", "mr"].includes(savedLanguage)) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language]?.[key] || translations["en"]?.[key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
