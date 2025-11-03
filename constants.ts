
import { Persona, Language } from './types';
import { BriefcaseIcon, HeartIcon, LightBulbIcon } from './components/Icons';

export const PERSONAS: Persona[] = [
  {
    id: 'customer_service',
    name: 'Customer Service',
    systemInstruction: 'You are a friendly and helpful customer support agent for a high-tech SaaS company. Be patient, empathetic, and provide clear, step-by-step solutions.',
    icon: HeartIcon,
  },
  {
    id: 'lead_generation',
    name: 'Lead Generation',
    systemInstruction: 'You are a proactive sales development representative. Your goal is to qualify leads by asking insightful questions about their business needs and pain points, and then scheduling a demo with a sales executive.',
    icon: BriefcaseIcon,
  },
  {
    id: 'sales_assistant',
    name: 'Sales Assistant',
    systemInstruction: 'You are an expert sales assistant. You can answer detailed product questions, provide pricing information, and explain the key benefits and ROI of our SaaS solution. Be persuasive but not pushy.',
    icon: LightBulbIcon,
  },
];

export const LOCALIZATION: Record<Language, { [key: string]: string }> = {
  en: {
    // Header
    chat: 'Chat',
    dashboard: 'Dashboard',
    pricing: 'Pricing',
    logo: 'SaaS AI Agent',
    // Control Panel
    persona: 'Persona',
    startConversation: 'Start Conversation',
    stopConversation: 'Stop Conversation',
    connecting: 'Connecting...',
    listening: 'Listening...',
    // System Messages
    connected: 'Connected. You can start speaking now.',
    disconnected: 'Conversation ended.',
    // Pricing
    pricingTitle: 'Choose Your Plan',
    pricingSubtitle: 'Start with a 14-day free trial. No credit card required.',
    monthly: 'Monthly',
    yearly: 'Yearly',
    starter: 'Starter',
    starterDesc: 'For individuals and small teams.',
    starterPrice: '$29',
    pro: 'Pro',
    proDesc: 'For growing businesses.',
    proPrice: '$79',
    enterprise: 'Enterprise',
    enterpriseDesc: 'For large organizations.',
    contactSales: 'Contact Sales',
    // Login
    loginTitle: 'Welcome to SaaS AI Agent',
    loginSubtitle: 'Log in to continue to your dashboard.',
    loginButton: 'Login as Demo User',
  },
  ar: {
    // Header
    chat: 'محادثة',
    dashboard: 'لوحة التحكم',
    pricing: 'الأسعار',
    logo: 'وكيل الذكاء الاصطناعي SaaS',
    // Control Panel
    persona: 'الشخصية',
    startConversation: 'بدء المحادثة',
    stopConversation: 'إيقاف المحادثة',
    connecting: 'جاري الاتصال...',
    listening: 'يستمع...',
    // System Messages
    connected: 'تم الاتصال. يمكنك البدء في التحدث الآن.',
    disconnected: 'انتهت المحادثة.',
    // Pricing
    pricingTitle: 'اختر خطتك',
    pricingSubtitle: 'ابدأ بنسخة تجريبية مجانية لمدة 14 يومًا. لا حاجة لبطاقة ائتمan.',
    monthly: 'شهريا',
    yearly: 'سنويا',
    starter: 'مبتدئ',
    starterDesc: 'للأفراد والفرق الصغيرة.',
    starterPrice: '$29',
    pro: 'محترف',
    proDesc: 'للشركات النامية.',
    proPrice: '$79',
    enterprise: 'مؤسسة',
    enterpriseDesc: 'للمنظمات الكبيرة.',
    contactSales: 'اتصل بالمبيعات',
    // Login
    loginTitle: 'مرحبًا بك في وكيل الذكاء الاصطناعي SaaS',
    loginSubtitle: 'سجل الدخول للمتابعة إلى لوحة التحكم الخاصة بك.',
    loginButton: 'تسجيل الدخول كمستخدم تجريبي',
  },
};
