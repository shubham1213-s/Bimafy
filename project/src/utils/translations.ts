export type SupportedLanguage = 'en' | 'hi' | 'bn' | 'ta' | 'te';

export interface TranslationKeys {
  // Hero Section
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  getStarted: string;
  tryAiChat: string;
  aiRecommendations: string;
  aiRecommendationsDesc: string;
  regionalLanguages: string;
  regionalLanguagesDesc: string;
  riskAnalysis: string;
  riskAnalysisDesc: string;
  communityPools: string;
  
  // Insurance Recommendations
  personalizedPlan: string;
  personalizedPlanDesc: string;
  tellUsAbout: string;
  age: string;
  monthlyIncome: string;
  selectIncome: string;
  dependents: string;
  familyMembers: string;
  occupation: string;
  selectOccupation: string;
  region: string;
  selectRegion: string;
  existingPolicies: string;
  getAiRecommendations: string;
  aiRecommendedPlans: string;

  // Risk Assessment
  riskAssessment: string;
  riskAssessmentDesc: string;
  yourRiskScore: string;
  lowRisk: string;
  mediumRisk: string;
  highRisk: string;
  riskBreakdown: string;
  aiInsights: string;
  retakeAssessment: string;

  // Policy Comparison
  comparePlans: string;
  comparePlansDesc: string;
  selectPolicies: string;
  policyComparison: string;
  downloadPdf: string;
  monthlyPremium: string;
  coverageAmount: string;
  rating: string;
  keyFeatures: string;
  notIncluded: string;

  // Community Pools
  communityInsurancePools: string;
  communityPoolsDesc: string;
  lowerPremiums: string;
  lowerPremiumsDesc: string;
  betterCoverage: string;
  betterCoverageDesc: string;
  communitySupport: string;
  communitySupportDesc: string;
  joinPool: string;
  learnMore: string;

  // WhatsApp Integration
  stayConnected: string;
  whatsappDesc: string;
  policyReminders: string;
  claimUpdates: string;
  policyUpdatesTitle: string;
  quickSupport: string;
  getStartedWhatsapp: string;
  whatsappNumber: string;
  subscribeWhatsapp: string;

  // Footer
  footerDescription: string;
  quickLinks: string;
  recommendations: string;
  riskProfile: string;
  comparePlansLink: string;
  community: string;
  support: string;
  helpCenter: string;
  contactUs: string;
  privacyPolicy: string;
  termsOfService: string;
  footerCopyright: string;

  // Common
  features: string;
  coverage: string;
  premium: string;
  selectPlan: string;
  loading: string;
  submit: string;
  cancel: string;
  close: string;
  next: string;
  previous: string;
}

export const translations: Record<SupportedLanguage, TranslationKeys> = {
  en: {
    heroTitle: "AI-Powered Insurance",
    heroSubtitle: "Made Simple",
    heroDescription: "Get personalized insurance recommendations tailored to your age, budget, and family needs. Available in your regional language with AI-powered explanations.",
    getStarted: "Get Started",
    tryAiChat: "Try AI Chat",
    aiRecommendations: "AI Recommendations",
    aiRecommendationsDesc: "Smart suggestions based on your profile",
    regionalLanguages: "Regional Languages",
    regionalLanguagesDesc: "Hindi, Bengali, Tamil, Telugu support",
    riskAnalysis: "Risk Analysis",
    riskAnalysisDesc: "Visual insights and scoring",
    communityPools: "Community Pools",
    communityPoolsDesc: "Group discounts for better rates",

    personalizedPlan: "Get Your Personalized Insurance Plan",
    personalizedPlanDesc: "Our AI analyzes your profile to recommend the perfect insurance coverage for your needs and budget.",
    tellUsAbout: "Tell us about yourself",
    age: "Age",
    monthlyIncome: "Monthly Income",
    selectIncome: "Select income range",
    dependents: "Number of Dependents",
    familyMembers: "Family members",
    occupation: "Occupation",
    selectOccupation: "Select occupation",
    region: "Region",
    selectRegion: "Select your region",
    existingPolicies: "Existing Insurance Policies (if any)",
    getAiRecommendations: "Get AI Recommendations",
    aiRecommendedPlans: "Your AI-Recommended Plans",

    riskAssessment: "Risk Assessment & Analysis",
    riskAssessmentDesc: "Get a comprehensive risk profile with visual insights to understand your insurance needs better.",
    yourRiskScore: "Your Risk Score",
    lowRisk: "Low Risk Profile",
    mediumRisk: "Medium Risk Profile",
    highRisk: "High Risk Profile",
    riskBreakdown: "Risk Breakdown",
    aiInsights: "AI Insights & Recommendations",
    retakeAssessment: "Retake Assessment",

    comparePlans: "Compare Insurance Plans",
    comparePlansDesc: "Side-by-side comparison of coverage, premiums, and benefits with downloadable reports.",
    selectPolicies: "Select policies to compare (up to 3):",
    policyComparison: "Policy Comparison",
    downloadPdf: "Download PDF Report",
    monthlyPremium: "Monthly Premium",
    coverageAmount: "Coverage Amount",
    rating: "Rating",
    keyFeatures: "Key Features",
    notIncluded: "Not Included",

    communityInsurancePools: "Community Insurance Pools",
    lowerPremiums: "Lower Premiums",
    lowerPremiumsDesc: "Save 30-45% on insurance premiums through collective bargaining",
    betterCoverage: "Better Coverage",
    betterCoverageDesc: "Access specialized coverage designed for your profession",
    communitySupport: "Community Support",
    communitySupportDesc: "Share experiences and get help from peers in similar situations",
    joinPool: "Join Pool",
    learnMore: "Learn More",

    stayConnected: "Stay Connected via WhatsApp",
    whatsappDesc: "Get instant policy updates, claim notifications, and support through WhatsApp - the app you already use every day.",
    policyReminders: "Policy Reminders",
    claimUpdates: "Claim Updates",
    policyUpdatesTitle: "Policy Updates",
    quickSupport: "Quick Support",
    getStartedWhatsapp: "Get Started with WhatsApp Notifications",
    whatsappNumber: "WhatsApp Number",
    subscribeWhatsapp: "Subscribe to WhatsApp",

    footerDescription: "Democratizing insurance access for all Indians through AI-powered recommendations, simplified explanations, and community-driven solutions.",
    quickLinks: "Quick Links",
    recommendations: "Recommendations",
    riskProfile: "Risk Assessment",
    comparePlansLink: "Compare Plans",
    community: "Community Pools",
    support: "Support",
    helpCenter: "Help Center",
    contactUs: "Contact Us",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    footerCopyright: "© 2024 BimaFy. All rights reserved. Empowering every Indian with smart insurance decisions.",

    features: "Features",
    coverage: "Coverage",
    premium: "Premium",
    selectPlan: "Select This Plan",
    loading: "Loading...",
    submit: "Submit",
    cancel: "Cancel",
    close: "Close",
    next: "Next",
    previous: "Previous"
  },
  
  hi: {
    // Hero Section
    heroTitle: "एआई-संचालित बीमा",
    heroSubtitle: "सरल बनाया गया",
    heroDescription: "आपकी उम्र, बजट और परिवार की जरूरतों के अनुसार व्यक्तिगत बीमा सिफारिशें प्राप्त करें। एआई-संचालित व्याख्या के साथ आपकी क्षेत्रीय भाषा में उपलब्ध।",
    getStarted: "शुरू करें",
    tryAiChat: "एआई चैट आज़माएं",
    aiRecommendations: "एआई सिफारिशें",
    aiRecommendationsDesc: "आपकी प्रोफ़ाइल के आधार पर स्मार्ट सुझाव",
    regionalLanguages: "क्षेत्रीय भाषाएं",
    regionalLanguagesDesc: "हिंदी, बंगाली, तमिल, तेलुगु समर्थन",
    riskAnalysis: "जोखिम विश्लेषण",
    riskAnalysisDesc: "दृश्य अंतर्दृष्टि और स्कोरिंग",
    communityPools: "समुदायिक पूल",
    communityPoolsDesc: "बेहतर दरों के लिए समूह छूट",
    
    // Insurance Recommendations
    personalizedPlan: "अपना व्यक्तिगत बीमा प्लान प्राप्त करें",
    personalizedPlanDesc: "हमारा एआई आपकी जरूरतों और बजट के लिए सही बीमा कवरेज की सिफारिश करने के लिए आपकी प्रोफ़ाइल का विश्लेषण करता है।",
    tellUsAbout: "अपने बारे में बताएं",
    age: "उम्र",
    monthlyIncome: "मासिक आय",
    selectIncome: "आय सीमा चुनें",
    dependents: "आश्रितों की संख्या",
    familyMembers: "परिवार के सदस्य",
    occupation: "व्यवसाय",
    selectOccupation: "व्यवसाय चुनें",
    region: "क्षेत्र",
    selectRegion: "अपना क्षेत्र चुनें",
    existingPolicies: "मौजूदा बीमा पॉलिसियां (यदि कोई हो)",
    getAiRecommendations: "एआई सिफारिशें प्राप्त करें",
    aiRecommendedPlans: "आपकी एआई-अनुशंसित योजनाएं",
    
    // Risk Assessment
    riskAssessment: "जोखिम मूल्यांकन और विश्लेषण",
    riskAssessmentDesc: "अपनी बीमा जरूरतों को बेहतर ढंग से समझने के लिए दृश्य अंतर्दृष्टि के साथ एक व्यापक जोखिम प्रोफ़ाइल प्राप्त करें।",
    yourRiskScore: "आपका जोखिम स्कोर",
    lowRisk: "कम जोखिम प्रोफ़ाइल",
    mediumRisk: "मध्यम जोखिम प्रोफ़ाइल",
    highRisk: "उच्च जोखिम प्रोफ़ाइल",
    riskBreakdown: "जोखिम विवरण",
    aiInsights: "एआई अंतर्दृष्टि और सिफारिशें",
    retakeAssessment: "मूल्यांकन दोबारा करें",
    
    // Policy Comparison
    comparePlans: "बीमा योजनाओं की तुलना करें",
    comparePlansDesc: "डाउनलोड करने योग्य रिपोर्ट के साथ कवरेज, प्रीमियम और लाभों की साइड-बाई-साइड तुलना।",
    selectPolicies: "तुलना के लिए पॉलिसियां चुनें (अधिकतम 3):",
    policyComparison: "पॉलिसी तुलना",
    downloadPdf: "पीडीएफ रिपोर्ट डाउनलोड करें",
    monthlyPremium: "मासिक प्रीमियम",
    coverageAmount: "कवरेज राशि",
    rating: "रेटिंग",
    keyFeatures: "मुख्य विशेषताएं",
    notIncluded: "शामिल नहीं",
    
    // Community Pools
    communityInsurancePools: "समुदायिक बीमा पूल",
    lowerPremiums: "कम प्रीमियम",
    lowerPremiumsDesc: "सामूहिक सौदेबाजी के माध्यम से बीमा प्रीमियम पर 30-45% की बचत करें",
    betterCoverage: "बेहतर कवरेज",
    betterCoverageDesc: "अपने व्यवसाय के लिए डिज़ाइन किए गए विशेष कवरेज तक पहुंच",
    communitySupport: "समुदायिक सहायता",
    communitySupportDesc: "अनुभव साझा करें और समान स्थितियों में साथियों से सहायता प्राप्त करें",
    joinPool: "पूल में शामिल हों",
    learnMore: "और जानें",
    
    // WhatsApp Integration
    stayConnected: "व्हाट्सऐप के माध्यम से जुड़े रहें",
    whatsappDesc: "व्हाट्सऐप के माध्यम से तत्काल पॉलिसी अपडेट, क्लेम नोटिफिकेशन और सहायता प्राप्त करें - वह ऐप जिसका आप पहले से ही रोज़ाना उपयोग करते हैं।",
    policyReminders: "पॉलिसी रिमाइंडर",
    claimUpdates: "क्लेम अपडेट",
    policyUpdatesTitle: "पॉलिसी अपडेट",
    quickSupport: "त्वरित सहायता",
    getStartedWhatsapp: "व्हाट्सऐप नोटिफिकेशन के साथ शुरुआत करें",
    whatsappNumber: "व्हाट्सऐप नंबर",
    subscribeWhatsapp: "व्हाट्सऐप की सदस्यता लें",
    
    // Footer
    footerDescription: "एआई-संचालित सिफारिशों, सरलीकृत व्याख्याओं और समुदाय-संचालित समाधानों के माध्यम से सभी भारतीयों के लिए बीमा पहुंच का लोकतंत्रीकरण।",
    quickLinks: "त्वरित लिंक",
    recommendations: "सिफारिशें",
    riskProfile: "जोखिम मूल्यांकन",
    comparePlansLink: "योजनाओं की तुलना करें",
    community: "समुदायिक पूल",
    support: "सहायता",
    helpCenter: "सहायता केंद्र",
    contactUs: "संपर्क करें",
    privacyPolicy: "गोपनीयता नीति",
    termsOfService: "सेवा की शर्तें",
    footerCopyright: "© 2024 BimaFy। सभी अधिकार सुरक्षित। स्मार्ट बीमा निर्णयों के साथ हर भारतीय को सशक्त बनाना।",
    
    // Common
    features: "विशेषताएं",
    coverage: "कवरेज",
    premium: "प्रीमियम",
    selectPlan: "यह योजना चुनें",
    loading: "लोड हो रहा है...",
    submit: "जमा करें",
    cancel: "रद्द करें",
    close: "बंद करें",
    next: "अगला",
    previous: "पिछला"
  },
  
  bn: {
    // Hero Section
    heroTitle: "এআই চালিত বীমা",
    heroSubtitle: "সহজ করে তোলা হয়েছে",
    heroDescription: "আপনার বয়স, বাজেট এবং পরিবারের প্রয়োজন অনুযায়ী ব্যক্তিগত বীমা পরামর্শ পান। এআই-চালিত ব্যাখ্যা সহ আপনার আঞ্চলিক ভাষায় উপলব্ধ।",
    getStarted: "শুরু করুন",
    tryAiChat: "এআই চ্যাট চেষ্টা করুন",
    aiRecommendations: "এআই সুপারিশ",
    aiRecommendationsDesc: "আপনার প্রোফাইল অনুযায়ী স্মার্ট পরামর্শ",
    regionalLanguages: "আঞ্চলিক ভাষা",
    regionalLanguagesDesc: "হিন্দি, বাংলা, তামিল, তেলুগু সমর্থন",
    riskAnalysis: "ঝুঁকি বিশ্লেষণ",
    riskAnalysisDesc: "দৃশ্যমান অন্তর্দৃষ্টি এবং স্কোরিং",
    communityPools: "কমিউনিটি পুল",
    communityPoolsDesc: "ভালো হারের জন্য গ্রুপ ছাড়",
    
    // Insurance Recommendations
    personalizedPlan: "আপনার ব্যক্তিগত বীমা পরিকল্পনা পান",
    personalizedPlanDesc: "আমাদের এআই আপনার প্রয়োজন এবং বাজেটের জন্য নিখুঁত বীমা কভারেজ সুপারিশ করতে আপনার প্রোফাইল বিশ্লেষণ করে।",
    tellUsAbout: "আপনার সম্পর্কে বলুন",
    age: "বয়স",
    monthlyIncome: "মাসিক আয়",
    selectIncome: "আয়ের পরিসীমা নির্বাচন করুন",
    dependents: "নির্ভরশীলদের সংখ্যা",
    familyMembers: "পরিবারের সদস্যরা",
    occupation: "পেশা",
    selectOccupation: "পেশা নির্বাচন করুন",
    region: "অঞ্চল",
    selectRegion: "আপনার অঞ্চল নির্বাচন করুন",
    existingPolicies: "বিদ্যমান বীমা পলিসি (যদি থাকে)",
    getAiRecommendations: "এআই সুপারিশ পান",
    aiRecommendedPlans: "আপনার এআই-প্রস্তাবিত পরিকল্পনা",
    
    // Risk Assessment
    riskAssessment: "ঝুঁকি মূল্যায়ন এবং বিশ্লেষণ",
    riskAssessmentDesc: "আপনার বীমার প্রয়োজনগুলি আরও ভালভাবে বুঝতে দৃশ্যমান অন্তর্দৃষ্টি সহ একটি বিস্তৃত ঝুঁকি প্রোফাইল পান।",
    yourRiskScore: "আপনার ঝুঁকি স্কোর",
    lowRisk: "কম ঝুঁকি প্রোফাইল",
    mediumRisk: "মাঝারি ঝুঁকি প্রোফাইল",
    highRisk: "উচ্চ ঝুঁকি প্রোফাইল",
    riskBreakdown: "ঝুঁকি বিভাজন",
    aiInsights: "এআই অন্তর্দৃষ্টি এবং সুপারিশ",
    retakeAssessment: "মূল্যায়ন পুনরায় নিন",
    
    // Policy Comparison
    comparePlans: "বীমা পরিকল্পনা তুলনা করুন",
    comparePlansDesc: "ডাউনলোডযোগ্য রিপোর্ট সহ কভারেজ, প্রিমিয়াম এবং সুবিধার পাশাপাশি তুলনা।",
    selectPolicies: "তুলনার জন্য পলিসি নির্বাচন করুন (সর্বোচ্চ ৩টি):",
    policyComparison: "পলিসি তুলনা",
    downloadPdf: "পিডিএফ রিপোর্ট ডাউনলোড করুন",
    monthlyPremium: "মাসিক প্রিমিয়াম",
    coverageAmount: "কভারেজ পরিমাণ",
    rating: "রেটিং",
    keyFeatures: "মূল বৈশিষ্ট্য",
    notIncluded: "অন্তর্ভুক্ত নয়",
    
    // Community Pools
    communityInsurancePools: "কমিউনিটি বীমা পুল",
    lowerPremiums: "কম প্রিমিয়াম",
    lowerPremiumsDesc: "সম্মিলিত দর কষাকষির মাধ্যমে বীমা প্রিমিয়ামে ৩০-৪৫% সাশ্রয় করুন",
    betterCoverage: "ভাল কভারেজ",
    betterCoverageDesc: "আপনার পেশার জন্য ডিজাইন করা বিশেষায়িত কভারেজ অ্যাক্সেস করুন",
    communitySupport: "কমিউনিটি সাপোর্ট",
    communitySupportDesc: "অভিজ্ঞতা ভাগ করুন এবং অনুরূপ পরিস্থিতিতে সহকর্মীদের কাছ থেকে সাহায্য পান",
    joinPool: "পুলে যোগ দিন",
    learnMore: "আরও জানুন",
    
    // WhatsApp Integration
    stayConnected: "হোয়াটসঅ্যাপের মাধ্যমে সংযুক্ত থাকুন",
    whatsappDesc: "হোয়াটসঅ্যাপের মাধ্যমে তাৎক্ষণিক পলিসি আপডেট, দাবি বিজ্ঞপ্তি এবং সহায়তা পান - যে অ্যাপটি আপনি ইতিমধ্যে প্রতিদিন ব্যবহার করেন।",
    policyReminders: "পলিসি রিমাইন্ডার",
    claimUpdates: "দাবি আপডেট",
    policyUpdatesTitle: "পলিসি আপডেট",
    quickSupport: "দ্রুত সহায়তা",
    getStartedWhatsapp: "হোয়াটসঅ্যাপ বিজ্ঞপ্তি দিয়ে শুরু করুন",
    whatsappNumber: "হোয়াটসঅ্যাপ নম্বর",
    subscribeWhatsapp: "হোয়াটসঅ্যাপে সাবস্ক্রাইব করুন",
    
    // Footer
    footerDescription: "এআই-চালিত সুপারিশ, সরলীকৃত ব্যাখ্যা এবং কমিউনিটি-চালিত সমাধানের মাধ্যমে সমস্ত ভারতীয়দের জন্য বীমা অ্যাক্সেসের গণতন্ত্রীকরণ।",
    quickLinks: "দ্রুত লিঙ্ক",
    recommendations: "সুপারিশ",
    riskProfile: "ঝুঁকি মূল্যায়ন",
    comparePlansLink: "পরিকল্পনা তুলনা করুন",
    community: "কমিউনিটি পুল",
    support: "সহায়তা",
    helpCenter: "সহায়তা কেন্দ্র",
    contactUs: "যোগাযোগ করুন",
    privacyPolicy: "গোপনীয়তা নীতি",
    termsOfService: "সেবার শর্তাবলী",
    footerCopyright: "© ২০২৪ BimaFy। সমস্ত অধিকার সংরক্ষিত। স্মার্ট বীমা সিদ্ধান্তের সাথে প্রতিটি ভারতীয়কে ক্ষমতায়ন।",
    
    // Common
    features: "বৈশিষ্ট্য",
    coverage: "কভারেজ",
    premium: "প্রিমিয়াম",
    selectPlan: "এই পরিকল্পনা নির্বাচন করুন",
    loading: "লোড হচ্ছে...",
    submit: "জমা দিন",
    cancel: "বাতিল",
    close: "বন্ধ",
    next: "পরবর্তী",
    previous: "পূর্ববর্তী"
  },
  
  ta: {
    // Hero Section
    heroTitle: "ஏஐ இயக்கப்படும் காப்பீடு",
    heroSubtitle: "எளிமையாக்கப்பட்டது",
    heroDescription: "உங்கள் வயது, பட்ஜெட் மற்றும் குடும்ப தேவைகளுக்கு ஏற்ப தனிப்பயன் காப்பீட்டு பரிந்துரைகளைப் பெறுங்கள். ஏஐ-இயக்கப்படும் விளக்கங்களுடன் உங்கள் பிராந்திய மொழியில் கிடைக்கும்।",
    getStarted: "தொடங்கவும்",
    tryAiChat: "ஏஐ அரட்டை முயற்சி செய்யவும்",
    aiRecommendations: "ஏஐ பரிந்துரைகள்",
    aiRecommendationsDesc: "உங்கள் சுயவிவரத்தின் அடிப்படையில் ஸ்மார்ட் பரிந்துரைகள்",
    regionalLanguages: "பிராந்திய மொழிகள்",
    regionalLanguagesDesc: "இந்தி, பெங்காலி, தமிழ், தெலுங்கு ஆதரவு",
    riskAnalysis: "அபாய பகுப்பாய்வு",
    riskAnalysisDesc: "காட்சி நுண்ணறிவு மற்றும் மதிப்பீடு",
    communityPools: "சமூக குளங்கள்",
    communityPoolsDesc: "சிறந்த விலைகளுக்கான குழு தள்ளுபடிகள்",
    
    // Insurance Recommendations
    personalizedPlan: "உங்கள் தனிப்பயன் காப்பீட்டு திட்டத்தைப் பெறுங்கள்",
    personalizedPlanDesc: "உங்கள் தேவைகள் மற்றும் பட்ஜெட்டுக்கு சரியான காப்பீட்டு கவரேஜை பரிந்துரைக்க எங்கள் ஏஐ உங்கள் சுயவிவரத்தை பகுப்பாய்வு செய்கிறது।",
    tellUsAbout: "உங்களைப் பற்றி சொல்லுங்கள்",
    age: "வயது",
    monthlyIncome: "மாதாந்திர வருமானம்",
    selectIncome: "வருமான வரம்பைத் தேர்ந்தெடுக்கவும்",
    dependents: "சார்ந்திருப்பவர்களின் எண்ணிக்கை",
    familyMembers: "குடும்ப உறுப்பினர்கள்",
    occupation: "தொழில்",
    selectOccupation: "தொழிலைத் தேர்ந்தெடுக்கவும்",
    region: "பகுதி",
    selectRegion: "உங்கள் பகுதியைத் தேர்ந்தெடுக்கவும்",
    existingPolicies: "தற்போதுள்ள காப்பீட்டு பாலிசிகள் (ஏதேனும் இருந்தால்)",
    getAiRecommendations: "ஏஐ பரிந்துரைகளைப் பெறுங்கள்",
    aiRecommendedPlans: "உங்கள் ஏஐ-பரிந்துரைக்கப்பட்ட திட்டங்கள்",
    
    // Risk Assessment
    riskAssessment: "அபாய மதிப்பீடு மற்றும் பகுப்பாய்வு",
    riskAssessmentDesc: "உங்கள் காப்பீட்டு தேவைகளை நன்கு புரிந்துகொள்ள காட்சி நுண்ணறிவுடன் விரிவான அபாய சுயவிவரத்தைப் பெறுங்கள்.",
    yourRiskScore: "உங்கள் அபாய மதிப்பெண்",
    lowRisk: "குறைந்த அபாய சுயவிவரம்",
    mediumRisk: "நடுத்தர அபாய சுயவிவரம்",
    highRisk: "உயர் அபாய சுயவிவரம்",
    riskBreakdown: "அபாய பிரிவு",
    aiInsights: "ஏஐ நுண்ணறிவு மற்றும் பரிந்துரைகள்",
    retakeAssessment: "மதிப்பீட்டை மீண்டும் எடுக்கவும்",
    
    // Policy Comparison
    comparePlans: "காப்பீட்டு திட்டங்களை ஒப்பிடுங்கள்",
    comparePlansDesc: "பதிவிறக்கம் செய்யக்கூடிய அறிக்கைகளுடன் கவரேஜ், பிரீமியம் மற்றும் நன்மைகளின் பக்கவாட்டு ஒப்பீடு।",
    selectPolicies: "ஒப்பிடுவதற்கு பாலிசிகளைத் தேர்ந்தெடுக்கவும் (அதிகபட்சம் 3):",
    policyComparison: "பாலிசி ஒப்பீடு",
    downloadPdf: "பிடிஎஃப் அறிக்கையைப் பதிவிறக்கவும்",
    monthlyPremium: "மாதாந்திர பிரீமியம்",
    coverageAmount: "கவரேஜ் தொகை",
    rating: "மதிப்பீடு",
    keyFeatures: "முக்கிய அம்சங்கள்",
    notIncluded: "சேர்க்கப்படவில்லை",
    
    // Community Pools
    communityInsurancePools: "சமூக காப்பீட்டு குளங்கள்",
    lowerPremiums: "குறைந்த பிரீமியங்கள்",
    lowerPremiumsDesc: "கூட்டு பேரம் பேசுதல் மூலம் காப்பீட்டு பிரீமியங்களில் 30-45% சேமிக்கவும்",
    betterCoverage: "சிறந்த கவரேஜ்",
    betterCoverageDesc: "உங்கள் தொழிலுக்காக வடிவமைக்கப்பட்ட சிறப்பு கவரேஜை அணுகவும்",
    communitySupport: "சமூக ஆதரவு",
    communitySupportDesc: "அனுபவங்களைப் பகிர்ந்து கொள்ளுங்கள் மற்றும் ஒத்த சூழ்நிலைகளில் உள்ள சகாக்களிடமிருந்து உதவி பெறுங்கள்",
    joinPool: "குளத்தில் சேரவும்",
    learnMore: "மேலும் அறிக",
    
    // WhatsApp Integration
    stayConnected: "வாட்ஸ்அப் மூலம் இணைந்திருங்கள்",
    whatsappDesc: "வாட்ஸ்அப் மூலம் உடனடி பாலிசி புதுப்பிப்புகள், கோரிக்கை அறிவிப்புகள் மற்றும் ஆதரவைப் பெறுங்கள் - நீங்கள் ஏற்கனவே தினமும் பயன்படுத்தும் பயன்பாடு.",
    policyReminders: "பாலிசி நினைவூட்டல்கள்",
    claimUpdates: "கோரிக்கை புதுப்பிப்புகள்",
    policyUpdatesTitle: "பாலிசி புதுப்பிப்புகள்",
    quickSupport: "விரைவான ஆதரவு",
    getStartedWhatsapp: "வாட்ஸ்அப் அறிவிப்புகளுடன் தொடங்குங்கள்",
    whatsappNumber: "வாட்ஸ்அப் எண்",
    subscribeWhatsapp: "வாட்ஸ்அப்பில் குழுசேரவும்",
    
    // Footer
    footerDescription: "ஏஐ-இயக்கப்படும் பரிந்துரைகள், எளிமைப்படுத்தப்பட்ட விளக்கங்கள் மற்றும் சமூக-உந்துதல் தீர்வுகள் மூலம் அனைத்து இந்தியர்களுக்கும் காப்பீட்டு அணுகலை ஜனநாயகமாக்குதல்.",
    quickLinks: "விரைவான இணைப்புகள்",
    recommendations: "பரிந்துரைகள்",
    riskProfile: "அபாய மதிப்பீடு",
    comparePlansLink: "திட்டங்களை ஒப்பிடுங்கள்",
    community: "சமூக குளங்கள்",
    support: "ஆதரவு",
    helpCenter: "உதவி மையம்",
    contactUs: "எங்களைத் தொடர்பு கொள்ளுங்கள்",
    privacyPolicy: "தனியுரிமைக் கொள்கை",
    termsOfService: "சேவை விதிமுறைகள்",
    footerCopyright: "© 2024 BimaFy. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. ஸ்மார்ட் காப்பீட்டு முடிவுகளுடன் ஒவ்வொரு இந்தியரையும் மேம்படுத்துதல்.",
    
    // Common
    features: "அம்சங்கள்",
    coverage: "கவரேஜ்",
    premium: "பிரீமியம்",
    selectPlan: "இந்த திட்டத்தைத் தேர்ந்தெடுக்கவும்",
    loading: "ஏற்றுகிறது...",
    submit: "சமர்ப்பிக்கவும்",
    cancel: "ரத்து செய்",
    close: "மூடு",
    next: "அடுத்தது",
    previous: "முந்தைய"
  },
  
  te: {
    // Hero Section
    heroTitle: "ఏఐ ఆధారిత బీమా",
    heroSubtitle: "సులభతరం చేయబడింది",
    heroDescription: "మీ వయస్సు, బడ్జెట్ మరియు కుటుంబ అవసరాలకు అనుగుణంగా వ్యక్తిగత బీమా సిఫార్సులు పొందండి. ఏఐ-ఆధారిత వివరణలతో మీ ప్రాంతీయ భాషలో అందుబాటులో ఉంది.",
    getStarted: "ప్రారంభించండి",
    tryAiChat: "ఏఐ చాట్ ప్రయత్నించండి",
    aiRecommendations: "ఏఐ సిఫార్సులు",
    aiRecommendationsDesc: "మీ ప్రొఫైల్ ఆధారంగా స్మార్ట్ సలహాలు",
    regionalLanguages: "ప్రాంతీయ భాషలు",
    regionalLanguagesDesc: "హిందీ, బెంగాలీ, తమిళం, తెలుగు మద్దతు",
    riskAnalysis: "రిస్క్ విశ్లేషణ",
    riskAnalysisDesc: "దృశ్య అంతర్దృష్టులు మరియు స్కోరింగ్",
    communityPools: "కమ్యూనిటీ పూల్స్",
    communityPoolsDesc: "మంచి రేట్లకు గ్రూప్ డిస్కౌంట్లు",
    
    // Insurance Recommendations
    personalizedPlan: "మీ వ్యక్తిగత బీమా ప్రణాళికను పొందండి",
    personalizedPlanDesc: "మీ అవసరాలు మరియు బడ్జెట్ కోసం సరైన బీమా కవరేజీని సిఫార్సు చేయడానికి మా ఏఐ మీ ప్రొఫైల్ను విశ్లేషిస్తుంది.",
    tellUsAbout: "మీ గురించి చెప్పండి",
    age: "వయస్సు",
    monthlyIncome: "నెలవారీ ఆదాయం",
    selectIncome: "ఆదాయ పరిధిని ఎంచుకోండి",
    dependents: "ఆధారపడిన వారి సంఖ్య",
    familyMembers: "కుటుంబ సభ్యులు",
    occupation: "వృత్తి",
    selectOccupation: "వృత్తిని ఎంచుకోండి",
    region: "ప్రాంతం",
    selectRegion: "మీ ప్రాంతాన్ని ఎంచుకోండి",
    existingPolicies: "ప్రస్తుత బీమా పాలసీలు (ఏవైనా ఉంటే)",
    getAiRecommendations: "ఏఐ సిఫార్సులను పొందండి",
    aiRecommendedPlans: "మీ ఏఐ-సిఫార్సు చేయబడిన ప్రణాళికలు",
    
    // Risk Assessment
    riskAssessment: "రిస్క్ అసెస్మెంట్ మరియు విశ్లేషణ",
    riskAssessmentDesc: "మీ బీమా అవసరాలను బాగా అర్థం చేసుకోవడానికి దృశ్య అంతర్దృష్టులతో సమగ్ర రిస్క్ ప్రొఫైల్ను పొందండి.",
    yourRiskScore: "మీ రిస్క్ స్కోర్",
    lowRisk: "తక్కువ రిస్క్ ప్రొఫైల్",
    mediumRisk: "మధ్యస్థ రిస్క్ ప్రొఫైల్",
    highRisk: "అధిక రిస్క్ ప్రొఫైల్",
    riskBreakdown: "రిస్క్ విభజన",
    aiInsights: "ఏఐ అంతర్దృష్టులు మరియు సిఫార్సులు",
    retakeAssessment: "అసెస్మెంట్ను మళ్లీ తీసుకోండి",
    
    // Policy Comparison
    comparePlans: "బీమా ప్రణాళికలను పోల్చండి",
    comparePlansDesc: "డౌన్‌లోడ్ చేయగల రిపోర్ట్‌లతో కవరేజీ, ప్రీమియంలు మరియు ప్రయోజనాల పక్కన పోలిక.",
    selectPolicies: "పోల్చడానికి పాలసీలను ఎంచుకోండి (గరిష్టంగా 3):",
    policyComparison: "పాలసీ పోలిక",
    downloadPdf: "పిడిఎఫ్ రిపోర్ట్ డౌన్‌లోడ్ చేయండి",
    monthlyPremium: "నెలవారీ ప్రీమియం",
    coverageAmount: "కవరేజీ మొత్తం",
    rating: "రేటింగ్",
    keyFeatures: "ముఖ్య లక్షణాలు",
    notIncluded: "చేర్చబడలేదు",
    
    // Community Pools
    communityInsurancePools: "కమ్యూనిటీ బీమా పూల్స్",
    lowerPremiums: "తక్కువ ప్రీమియంలు",
    lowerPremiumsDesc: "సామూహిక బేరసారాల ద్వారా బీమా ప్రీమియంలపై 30-45% ఆదా చేయండి",
    betterCoverage: "మంచి కవరేజీ",
    betterCoverageDesc: "మీ వృత్తి కోసం రూపొందించిన ప్రత్యేక కవరేజీని యాక్సెస్ చేయండి",
    communitySupport: "కమ్యూనిటీ మద్దతు",
    communitySupportDesc: "అనుభవాలను పంచుకోండి మరియు ఇలాంటి పరిస్థితుల్లో ఉన్న సహోద్యోగుల నుండి సహాయం పొందండి",
    joinPool: "పూల్‌లో చేరండి",
    learnMore: "మరింత తెలుసుకోండి",
    
    // WhatsApp Integration
    stayConnected: "వాట్సాప్ ద్వారా కనెక్ట్ అయి ఉండండి",
    whatsappDesc: "వాట్సాప్ ద్వారా తక్షణ పాలసీ అప్‌డేట్లు, క్లెయిమ్ నోటిఫికేషన్లు మరియు మద్దతును పొందండి - మీరు ఇప్పటికే ప్రతిరోజూ ఉపయోగించే యాప్.",
    policyReminders: "పాలసీ రిమైండర్లు",
    claimUpdates: "క్లెయిమ్ అప్‌డేట్లు",
    policyUpdatesTitle: "పాలసీ అప్‌డేట్లు",
    quickSupport: "త్వరిత మద్దతు",
    getStartedWhatsapp: "వాట్సాప్ నోటిఫికేషన్లతో ప్రారంభించండి",
    whatsappNumber: "వాట్సాప్ నంబర్",
    subscribeWhatsapp: "వాట్సాప్‌కు సబ్‌స్క్రైబ్ చేయండి",
    
    // Footer
    footerDescription: "ఏఐ-ఆధారిత సిఫార్సులు, సరళీకృత వివరణలు మరియు కమ్యూనిటీ-ఆధారిత పరిష్కారాల ద్వారా అన్ని భారతీయులకు బీమా యాక్సెస్‌ను ప్రజాస్వామ్యీకరించడం.",
    quickLinks: "త్వరిత లింక్‌లు",
    recommendations: "సిఫార్సులు",
    riskProfile: "రిస్క్ అసెస్మెంట్",
    comparePlansLink: "ప్రణాళికలను పోల్చండి",
    community: "కమ్యూనిటీ పూల్స్",
    support: "మద్దతు",
    helpCenter: "సహాయ కేంద్రం",
    contactUs: "మమ్మల్ని సంప్రదించండి",
    privacyPolicy: "గోప్యతా విధానం",
    termsOfService: "సేవా నిబంధనలు",
    footerCopyright: "© 2024 BimaFy. అన్ని హక్కులు రక్షించబడ్డాయి. స్మార్ట్ బీమా నిర్ణయాలతో ప్రతి భారతీయుడిని శక్తివంతం చేయడం.",
    
    // Common
    features: "లక్షణాలు",
    coverage: "కవరేజీ",
    premium: "ప్రీమియం",
    selectPlan: "ఈ ప్రణాళికను ఎంచుకోండి",
    loading: "లోడ్ అవుతోంది...",
    submit: "సమర్పించండి",
    cancel: "రద్దు చేయండి",
    close: "మూసివేయండి",
    next: "తదుపరి",
    previous: "మునుపటి"
  }
};

export function getTranslation(lang: SupportedLanguage, key: keyof TranslationKeys): string {
  return translations[lang]?.[key] || translations['en'][key] || key;
}

export function getCurrentLanguageData(lang: SupportedLanguage): TranslationKeys {
  return translations[lang] || translations['en'];
}