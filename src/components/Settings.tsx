import { useState, useRef, ChangeEvent } from 'react';
import { 
  User, 
  ChevronRight, 
  Bell, 
  Lock, 
  ShieldCheck, 
  Moon, 
  HelpCircle, 
  Info, 
  LogOut,
  Camera,
  Bot,
  Heart,
  Phone,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SettingsProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  profileImage: string | null;
  onProfileImageChange: (val: string | null) => void;
}

export default function Settings({ 
  isDarkMode, 
  setIsDarkMode, 
  profileImage, 
  onProfileImageChange 
}: SettingsProps) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showFoundation, setShowFoundation] = useState(false);
  const [showDonationOptions, setShowDonationOptions] = useState(false);
  const [foundationLang, setFoundationLang] = useState<'en' | 'ur' | 'sd'>('en');
  const [aboutLang, setAboutLang] = useState<'en' | 'ur' | 'sd'>('en');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onProfileImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    alert('Session Logged Out (Demo Mode)');
    window.location.reload();
  };

  const menuSections = [
    {
      title: 'Account',
      items: [
        { icon: <User size={18} />, label: 'Profile', value: 'Ahsan Chandio', color: 'text-blue-500' },
        { icon: <Lock size={18} />, label: 'Security', value: '', color: 'text-slate-400' },
        { 
          icon: <Bell size={18} />, 
          label: 'Notifications', 
          badge: notificationsEnabled ? '3' : null, 
          color: 'text-indigo-500', 
          onClick: () => setNotificationsEnabled(!notificationsEnabled) 
        }
      ]
    },
    {
      title: 'Preferences',
      items: [
        { 
          icon: <Moon size={18} />, 
          label: 'Dark Mode', 
          toggle: true, 
          checked: isDarkMode, 
          onChange: () => setIsDarkMode(!isDarkMode), 
          color: 'text-purple-500' 
        },
        { 
          icon: <ShieldCheck size={18} />, 
          label: 'Privacy', 
          value: '', 
          color: 'text-emerald-500',
          onClick: () => setShowPrivacy(true)
        },
        { 
          icon: <Info size={18} />, 
          label: 'About Us', 
          value: '', 
          color: 'text-blue-500',
          onClick: () => setShowAbout(true)
        }
      ]
    },
    {
      title: 'Foundations & Support',
      items: [
        { 
          icon: <Heart size={18} />, 
          label: 'Alvi Welfare Foundation', 
          value: 'Madd/Donation', 
          color: 'text-rose-500',
          onClick: () => setShowFoundation(true)
        },
        { icon: <HelpCircle size={18} />, label: 'Help Center', value: '', color: 'text-amber-500' },
        { icon: <Bot size={18} />, label: 'Magic Assistant Help', value: '', color: 'text-indigo-600' }
      ]
    }
  ];

  return (
    <div className={`space-y-8 py-4 transition-colors duration-500 ${isDarkMode ? 'bg-slate-900 text-white' : ''}`}>
      {/* Privacy Modal */}
      <AnimatePresence>
        {showPrivacy && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrivacy(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] p-8 z-[110] max-h-[85vh] overflow-y-auto ${
                isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
              }`}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <ShieldCheck className="text-emerald-500" />
                  Privacy Policy
                </h3>
                <button onClick={() => setShowPrivacy(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <ChevronRight size={20} className="rotate-90" />
                </button>
              </div>

              <div className="space-y-6 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <section>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">1. Information We Collect</h4>
                  <p>TaskFlow collects your tasks, notes, and profile settings to provide a personalized experience. Your profile picture and account details are stored securely.</p>
                </section>

                <section>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">2. How We Use Data</h4>
                  <p>Your data is used exclusively to sync your productivity across devices and improve our Magic AI Assistant's suggestions. We never sell your data to third parties.</p>
                </section>

                <section>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">3. AI Assistant Privacy</h4>
                  <p>Interactions with TaskFlow's AI Assistant are processed securely. Your task content is analyzed only to provide relevant automation and formatting help.</p>
                </section>

                <section>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">4. Security</h4>
                  <p>We use industry-standard encryption for all data at rest and in transit. Your productivity flow is protected by modern security guardrails.</p>
                </section>

                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-100 dark:border-emerald-900/50">
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium italic">
                    By using TaskFlow, you agree to optimize your time and protect your focus. We are committed to keeping your digital workspace private.
                  </p>
                </div>

                <button 
                  onClick={() => setShowPrivacy(false)}
                  className="w-full py-4 mt-4 rounded-2xl bg-slate-900 dark:bg-indigo-600 text-white font-bold"
                >
                  I Understand
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* About Us Modal */}
      <AnimatePresence>
        {showAbout && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAbout(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] p-8 z-[110] max-h-[85vh] overflow-y-auto ${
                isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
              }`}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Info className="text-blue-500" />
                  {aboutLang === 'en' && "About Us"}
                  {aboutLang === 'ur' && "ہمارے بارے میں"}
                  {aboutLang === 'sd' && "اسان جي باري ۾"}
                </h3>
                <button onClick={() => setShowAbout(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <ChevronRight size={20} className="rotate-90" />
                </button>
              </div>

              {/* Language Switcher */}
              <div className="flex gap-2 mb-6 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                {['en', 'ur', 'sd'].map((lang) => (
                  <button 
                    key={lang}
                    onClick={() => setAboutLang(lang as any)}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${aboutLang === lang ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500'}`}
                  >
                    {lang === 'en' ? 'English' : lang === 'ur' ? 'اردو' : 'سنڌي'}
                  </button>
                ))}
              </div>

              <div className={`space-y-6 text-sm leading-relaxed ${aboutLang !== 'en' ? 'text-right font-medium' : 'text-left'} text-slate-500 dark:text-slate-400`}>
                <section>
                  <h4 className={`font-bold text-slate-900 dark:text-white mb-2 ${aboutLang !== 'en' ? 'text-lg' : ''}`}>Hussaini Apps Creator</h4>
                  <p>
                    {aboutLang === 'en' && "TaskFlow is a premium productivity suite designed and developed by Hussaini Apps Creator. Our mission is to provide powerful, AI-driven tools that help users stay organized and focused in a beautiful interface."}
                    {aboutLang === 'ur' && "ٹاسک فلو (TaskFlow) ایک پریمیم پروڈکٹیویٹی سوٹ ہے جسے حسینی ایپس کریئیٹر (Hussaini Apps Creator) نے ڈیزائن اور تیار کیا ہے۔ ہمارا مشن طاقتور، AI سے چلنے والے ٹولز فراہم کرنا ہے جو صارفین کو ایک خوبصورت انٹرفیس میں منظم اور توجہ مرکوز رکھنے میں مدد دیتے ہیں۔"}
                    {aboutLang === 'sd' && "ٽاسڪ فلو (TaskFlow) هڪ پريميئم پروڊڪٽيوٽي سوٽ آهي جنهن کي حسيني ايپس ڪريئيٽر (Hussaini Apps Creator) پاران ڊيزائن ۽ تيار ڪيو ويو آهي. اسان جو مشن طاقتور، AI سان هلندڙ اوزار مهيا ڪرڻ آهي جيڪي صارفين کي هڪ خوبصورت انٽرفيس ۾ منظم ۽ باقاعدي رکڻ ۾ مدد ڪن ٿا. "}
                  </p>
                </section>

                <section>
                  <h4 className={`font-bold text-slate-900 dark:text-white mb-2 ${aboutLang !== 'en' ? 'text-lg' : ''}`}>
                    {aboutLang === 'en' && "Key Features"}
                    {aboutLang === 'ur' && "اہم خصوصیات"}
                    {aboutLang === 'sd' && "اهم خاصيتون"}
                  </h4>
                  <ul className={`space-y-1 ${aboutLang === 'en' ? 'list-disc pl-5' : 'pr-5'}`}>
                    <li className={aboutLang !== 'en' ? 'relative before:content-["•"] before:absolute before:-right-4' : ''}>
                      {aboutLang === 'en' && "Intelligent Task Management"}
                      {aboutLang === 'ur' && "ذہین ٹاسک مینجمنٹ"}
                      {aboutLang === 'sd' && "ذهين ٽاسڪ مئنيجمينٽ"}
                    </li>
                    <li className={aboutLang !== 'en' ? 'relative before:content-["•"] before:absolute before:-right-4' : ''}>
                      {aboutLang === 'en' && "Magic AI Assistant for automation"}
                      {aboutLang === 'ur' && "آٹومیشن کے لیے میجک AI اسسٹنٹ"}
                      {aboutLang === 'sd' && "آٽوميشن لاءِ ميجڪ AI اسسٽنٽ"}
                    </li>
                    <li className={aboutLang !== 'en' ? 'relative before:content-["•"] before:absolute before:-right-4' : ''}>
                      {aboutLang === 'en' && "Secure Note Taking with color coding"}
                      {aboutLang === 'ur' && "کلر کوڈنگ کے ساتھ محفوظ نوٹ لینا"}
                      {aboutLang === 'sd' && "ڪلر ڪوڊنگ سان محفوظ نوٽس لکڻ"}
                    </li>
                    <li className={aboutLang !== 'en' ? 'relative before:content-["•"] before:absolute before:-right-4' : ''}>
                      {aboutLang === 'en' && "Interactive Calendar & Focus Timer"}
                      {aboutLang === 'ur' && "انٹرایکٹو کیلنڈر اور فوکس ٹائمر"}
                      {aboutLang === 'sd' && "انٽرايڪٽو ڪئلينڊر ۽ فوڪس ٽائمر"}
                    </li>
                    <li className={aboutLang !== 'en' ? 'relative before:content-["•"] before:absolute before:-right-4' : ''}>
                      {aboutLang === 'en' && "Stunning dark & light themes"}
                      {aboutLang === 'ur' && "شاندار ڈارک اور لائٹ تھیمز"}
                      {aboutLang === 'sd' && "شاندار ڊارڪ ۽ لائٽ ٿيمز"}
                    </li>
                  </ul>
                </section>

                <section>
                  <h4 className={`font-bold text-slate-900 dark:text-white mb-2 ${aboutLang !== 'en' ? 'text-lg' : ''}`}>
                    {aboutLang === 'en' && "Contact Creator"}
                    {aboutLang === 'ur' && "تخلیق کار سے رابطہ کریں"}
                    {aboutLang === 'sd' && "تخليق ڪار سان رابطو ڪريو"}
                  </h4>
                  <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/50 text-left">
                    <Phone className="text-blue-600 dark:text-blue-400" size={18} />
                    <span className="font-bold text-slate-900 dark:text-white">03448094761</span>
                  </div>
                </section>

                <button 
                  onClick={() => setShowAbout(false)}
                  className="w-full py-4 mt-4 rounded-2xl bg-slate-900 dark:bg-blue-600 text-white font-bold"
                >
                  {aboutLang === 'en' && "Close"}
                  {aboutLang === 'ur' && "بند کریں"}
                  {aboutLang === 'sd' && "بند ڪريو"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Alvi Welfare Foundation Modal */}
      <AnimatePresence>
        {showFoundation && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowFoundation(false);
                setShowDonationOptions(false);
              }}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] p-8 z-[110] max-h-[85vh] overflow-y-auto ${
                isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
              }`}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Heart className="text-rose-500" />
                  Alvi Welfare Foundation
                </h3>
                <button 
                  onClick={() => {
                    setShowFoundation(false);
                    setShowDonationOptions(false);
                  }} 
                  className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full"
                >
                  <ChevronRight size={20} className="rotate-90" />
                </button>
              </div>

              {/* Language Switcher */}
              <div className="flex gap-2 mb-6 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                {['en', 'ur', 'sd'].map((lang) => (
                  <button 
                    key={lang}
                    onClick={() => setFoundationLang(lang as any)}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${foundationLang === lang ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500'}`}
                  >
                    {lang === 'en' ? 'English' : lang === 'ur' ? 'اردو' : 'سنڌي'}
                  </button>
                ))}
              </div>

              <div className={`space-y-6 text-sm leading-relaxed ${foundationLang !== 'en' ? 'text-right font-medium' : 'text-left'} text-slate-500 dark:text-slate-400`}>
                {!showDonationOptions ? (
                  <>
                    <section>
                      <h4 className={`font-bold text-slate-900 dark:text-white mb-2 ${foundationLang !== 'en' ? 'text-lg' : ''}`}>
                        {foundationLang === 'en' && "Founder: Ghullam Akbar Chandio"}
                        {foundationLang === 'ur' && "بانی: غلام اکبر چانڈیو"}
                        {foundationLang === 'sd' && "باني: غلام اڪبر چانڊيو"}
                      </h4>
                      <p>
                        {foundationLang === 'en' && "Alvi Welfare Foundation, led by Ghullam Akbar Chandio, is dedicated to supporting differently-abled persons (Mazoor Afraad). We facilitate medical assistance and equipment whenever donations and support are received."}
                        {foundationLang === 'ur' && "علوی ویلفیئر فاؤنڈیشن، غلام اکبر چانڈیو کی قیادت میں معذور افراد کی مدد کے لیے وقف ہے۔ ہم ضرورت مندوں کو طبی امداد اور سامان فراہم کرتے ہیں جب ہمیں کوئی عطیہ یا مدد ملتی ہے۔"}
                        {foundationLang === 'sd' && "علوي ويلفيئر فائونڊيشن، غلام اڪبر چانڊيو جي اڳواڻي ۾ معذور ماڻهن جي مدد لاءِ وقف آهي. اسان ضرورت مندن کي طبي مدد ۽ سامان فراهم ڪندا آهيون جڏهن اسان کي ڪو عطيو يا مدد ملندي آهي."}
                      </p>
                    </section>

                    <section className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <h4 className={`font-bold text-slate-900 dark:text-white mb-3 ${foundationLang !== 'en' ? 'text-lg' : ''}`}>
                        {foundationLang === 'en' && "Our Services"}
                        {foundationLang === 'ur' && "ہماری خدمات"}
                        {foundationLang === 'sd' && "اسان جون خدمتون"}
                      </h4>
                      <ul className={`space-y-2 ${foundationLang === 'en' ? 'list-disc pl-4' : 'pr-4'}`}>
                        <li className={foundationLang !== 'en' ? 'relative before:content-["•"] before:absolute before:-right-4' : ''}>
                          {foundationLang === 'en' && "Free Wheelchairs for Deserving Persons"}
                          {foundationLang === 'ur' && "مستحق افراد کے لیے مفت وہیل چیئرز"}
                          {foundationLang === 'sd' && "مستحق ماڻهن لاءِ مفت وهيل چيئرز"}
                        </li>
                        <li className={foundationLang !== 'en' ? 'relative before:content-["•"] before:absolute before:-right-4' : ''}>
                          {foundationLang === 'en' && "Financial Aid for Medical Operations"}
                          {foundationLang === 'ur' && "طبی آپریشنز کے لیے مالی امداد"}
                          {foundationLang === 'sd' && "طبي آپريشنز لاءِ مالي مدد"}
                        </li>
                      </ul>
                    </section>

                    <section>
                      <h4 className={`font-bold text-slate-900 dark:text-white mb-2 ${foundationLang !== 'en' ? 'text-lg' : ''}`}>
                        {foundationLang === 'en' && "Support & Donation"}
                        {foundationLang === 'ur' && "تعاون اور عطیہ"}
                        {foundationLang === 'sd' && "مدد ۽ عطيو"}
                      </h4>
                      <p>
                        {foundationLang === 'en' && "If you would like to help or contribute to our cause, please contact us directly on the following numbers:"}
                        {foundationLang === 'ur' && "اگر آپ ہماری مدد کرنا چاہتے ہیں یا ہمارے مقصد میں حصہ ڈالنا چاہتے ہیں تو براہ کرم درج ذیل نمبروں پر ہم سے براہ راست رابطہ کریں:"}
                        {foundationLang === 'sd' && "جيڪڏهن توهان اسان جي مدد ڪرڻ چاهيون ٿا يا اسان جي مقصد ۾ حصو وٺڻ چاهيو ٿا ته مهرباني ڪري هيٺ ڏنل نمبرن تي اسان سان سڌو رابطہ ڪريو:"}
                      </p>
                      
                      <div className="space-y-3 mt-4 text-left">
                        <div className="flex flex-col gap-2 p-4 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-100 dark:border-rose-900/50">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Phone className="text-rose-600 dark:text-rose-400" size={18} />
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-900 dark:text-white">03408605924</span>
                                <span className="text-[10px] text-rose-600 dark:text-rose-400 font-bold uppercase tracking-wider">Ghullam Akbar Chandio (Easypaisa)</span>
                              </div>
                            </div>
                            <a 
                              href="https://wa.me/923408605924" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-[10px] font-bold shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                            >
                              <MessageCircle size={14} />
                              WhatsApp
                            </a>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-100 dark:border-rose-900/50">
                          <Phone className="text-rose-600 dark:text-rose-400" size={18} />
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 dark:text-white">03222950274</span>
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ghullam Akbar Chandio</span>
                          </div>
                        </div>
                      </div>
                    </section>

                    <div className="p-4 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-dashed border-rose-200 dark:border-rose-800">
                      <p className={`text-xs text-rose-700 dark:text-rose-400 font-medium italic text-center ${foundationLang !== 'en' ? 'text-sm leading-relaxed' : ''}`}>
                        {foundationLang === 'en' && '"Helping one person might not change the world, but it could change the world for that one person."'}
                        {foundationLang === 'ur' && '"ایک شخص کی مدد شاید دنیا کو نہ بدل سکے، لیکن یہ اس ایک شخص کی دنیا بدل سکتی ہے۔"'}
                        {foundationLang === 'sd' && '"هڪ شخص جي مدد شايد دنيا کي نه بدلائي، پر اها ان هڪ شخص جي دنيا بدلائي سگهي ٿي."'}
                      </p>
                    </div>

                    <button 
                      onClick={() => setShowDonationOptions(true)}
                      className="w-full py-4 mt-4 rounded-2xl bg-slate-900 dark:bg-rose-600 text-white font-bold"
                    >
                      {foundationLang === 'en' && "I want to help"}
                      {foundationLang === 'ur' && "میں مدد کرنا چاہتا ہوں"}
                      {foundationLang === 'sd' && "مان مدد ڪرڻ چاهيان ٿو"}
                    </button>
                    
                    <button 
                      onClick={() => {
                        setShowFoundation(false);
                      }}
                      className="w-full py-3 text-slate-400 font-bold text-xs uppercase tracking-[2px]"
                    >
                      {foundationLang === 'en' && "Cancel"}
                      {foundationLang === 'ur' && "کینسل"}
                      {foundationLang === 'sd' && "منسوخ ڪريو"}
                    </button>
                  </>
                ) : (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <section>
                      <h4 className={`font-bold text-slate-900 dark:text-white mb-2 ${foundationLang !== 'en' ? 'text-lg' : ''}`}>
                        {foundationLang === 'en' && "Donation Methods"}
                        {foundationLang === 'ur' && "عطیہ کے طریقے"}
                        {foundationLang === 'sd' && "عطيو ڏيڻ جا طريقا"}
                      </h4>
                      <p className="mb-4">
                        {foundationLang === 'en' && "You can contribute via Easypaisa directly using the details below:"}
                        {foundationLang === 'ur' && "آپ درج ذیل تفصیلات کا استعمال کرتے ہوئے براہ راست ایزی پیسہ کے ذریعے حصہ ڈال سکتے ہیں:"}
                        {foundationLang === 'sd' && "توهان هيٺ ڏنل تفصيل استعمال ڪندي سڌو سنئون ايزي پئسا ذريعي مدد ڪري سگهو ٿا:"}
                      </p>
                      
                      <div className="p-6 bg-slate-100 dark:bg-slate-800 rounded-[24px] border border-rose-200/50 dark:border-rose-900/30 text-left">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/20">
                            <Phone size={24} />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Easypaisa Number</p>
                            <p className="text-xl font-bold dark:text-white">03408605924</p>
                          </div>
                        </div>
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Account Holder Name</p>
                          <p className="font-bold dark:text-white">Alvi Welfare Foundation</p>
                        </div>
                      </div>
                    </section>

                    <p className="text-xs text-slate-400 italic">
                      {foundationLang === 'en' && "After donation, you can send a screenshot on WhatsApp for confirmation."}
                      {foundationLang === 'ur' && "عطیہ دینے کے بعد، آپ تصدیق کے لیے واٹس ایپ پر اسکرین شاٹ بھیج سکتے ہیں۔"}
                      {foundationLang === 'sd' && "عطيو ڏيڻ کان پوءِ، توهان تصديق لاءِ واٽس اپ تي اسڪرين شاٽ موڪلي سگهو ٿا."}
                    </p>

                    <div className="space-y-3">
                      <a 
                        href="https://wa.me/923408605924" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full py-4 flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 text-white font-bold shadow-xl shadow-emerald-500/20"
                      >
                        <MessageCircle size={20} />
                        {foundationLang === 'en' && "Send Receipt on WhatsApp"}
                        {foundationLang === 'ur' && "واٹس ایپ پر رسید بھیجیں"}
                        {foundationLang === 'sd' && "واٽس اپ تي رسيد موڪليو"}
                      </a>
                      
                      <button 
                        onClick={() => setShowDonationOptions(false)}
                        className="w-full py-4 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
                      >
                        {foundationLang === 'en' && "Go Back"}
                        {foundationLang === 'ur' && "واپس جائیں"}
                        {foundationLang === 'sd' && "واپس وڃو"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Profile Header */}
      <section className="flex items-center gap-4 px-2">
        <div className="relative group">
          <div className={`w-20 h-20 rounded-[28px] flex items-center justify-center text-2xl font-bold overflow-hidden shadow-xl border-4 transition-all group-hover:scale-105 ${
            isDarkMode ? 'bg-indigo-600 border-slate-800 shadow-indigo-950' : 'bg-indigo-600 border-white shadow-indigo-100'
          }`}>
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              'AC'
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <Camera className="text-white" size={24} />
            </div>
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full border-2 flex items-center justify-center text-white shadow-md active:scale-95 transition-all ${
              isDarkMode ? 'bg-slate-800 border-slate-900' : 'bg-slate-900 border-white'
            }`}
          >
            <Camera size={14} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
        <div>
          <h2 className={`text-xl font-bold transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Ahsan Chandio</h2>
          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-lg w-fit mt-1 transition-colors ${
            isDarkMode ? 'bg-indigo-950/40 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
          }`}>
            <div className={`w-1 h-1 rounded-full ${isDarkMode ? 'bg-indigo-400' : 'bg-indigo-600'}`}></div>
            <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Premium Member</span>
          </div>
        </div>
      </section>

      {/* Settings Grid */}
      <div className="space-y-6">
        {menuSections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-3">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[2px] px-2">{section.title}</h3>
            <div className="card overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 p-0 border-none shadow-md">
              {section.items.map((item, iIdx) => (
                <button 
                  key={iIdx} 
                  onClick={item.toggle ? item.onChange : item.onClick}
                  className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 bg-slate-50 dark:bg-slate-800 rounded-xl group-hover:bg-white dark:group-hover:bg-slate-700 transition-all ${item.color}`}>
                      {item.icon}
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {item.value && <span className="text-xs text-slate-400 font-medium">{item.value}</span>}
                    {item.badge && (
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center shadow-md shadow-indigo-100">
                        {item.badge}
                      </span>
                    )}
                    {item.toggle ? (
                      <div className={`w-11 h-6 rounded-full transition-all relative ${item.checked ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}>
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${item.checked ? 'translate-x-5' : ''}`}></div>
                      </div>
                    ) : (
                      <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Logout Row */}
      <button 
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 py-4 text-rose-500 font-bold hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-2xl transition-all active:scale-95 group"
      >
        <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span>Logout Session</span>
      </button>

      <div className="text-center pb-8 opacity-40">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[4px]">TaskFlow v1.0.1</p>
      </div>
    </div>
  );
}
