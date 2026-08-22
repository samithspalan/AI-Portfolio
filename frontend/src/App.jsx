import { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Code2, 
  Terminal, 
  Database, 
  Cpu, 
  Layers,
  ArrowRight,
  RefreshCw,
  Moon,
  Sun,
  Trash2,
  Briefcase,
  GraduationCap,
  Award,
  Mail
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const Github = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterX = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const Instagram = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Leetcode = ({ size = 16, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.77 9.77a1.375 1.375 0 0 0 0 1.942l4 4a1.375 1.375 0 0 0 1.942 0l9.77-9.77a1.375 1.375 0 0 0 0-1.942l-4-4A1.374 1.374 0 0 0 13.483 0zm-6.18 10.732a.573.573 0 0 1 .81 0l3.242 3.243a.573.573 0 1 1-.81.81l-3.242-3.243a.573.573 0 0 1 0-.81zM22 13.629c0-.756-.613-1.37-1.37-1.37H10.873a.047.047 0 0 0-.036.015l-1.077 1.078c-.534.534-1.397.534-1.93 0L4.316 9.839c-.533-.534-.533-1.4 0-1.933L8.03 4.19c.534-.534 1.398-.534 1.931 0l1.077 1.078a.047.047 0 0 0 .036.015h9.757c.757 0 1.37-.614 1.37-1.37v-2.54z"/>
  </svg>
);

const GeeksforGeeks = ({ size = 16, className = "" }) => (
  <svg
    role="img"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-2.135-2.078 3.571 3.571 0 0 1-.13-.353h7.418a4.26 4.26 0 0 1-.368 1.008zm-11.99-.654a3.793 3.793 0 0 1-2.134 2.078 4.51 4.51 0 0 1-3.117.016 3.7 3.7 0 0 1-1.104-.695 2.652 2.652 0 0 1-.564-.745 4.221 4.221 0 0 1-.368-1.006H9.59c-.038.12-.08.238-.13.352zm14.501-1.758a3.849 3.849 0 0 0-.082-.475l-9.634-.008a3.932 3.932 0 0 1 1.143-2.348c.363-.35.79-.625 1.26-.809a3.97 3.97 0 0 1 4.484.957l1.521-1.49a5.7 5.7 0 0 0-1.922-1.357 6.283 6.283 0 0 0-2.544-.49 6.35 6.35 0 0 0-2.405.457 6.007 6.007 0 0 0-1.963 1.276 6.142 6.142 0 0 0-1.325 1.94 5.862 5.862 0 0 0-.466 1.864h-.063a5.857 5.857 0 0 0-.467-1.865 6.13 6.13 0 0 0-1.325-1.939A6 6 0 0 0 8.21 6.34a6.698 6.698 0 0 0-4.949.031A5.708 5.708 0 0 0 1.34 7.73l1.52 1.49a4.166 4.166 0 0 1 4.484-.958c.47.184.898.46 1.26.81.368.36.66.792.859 1.268.146.344.242.708.285 1.08l-9.635.008A4.714 4.714 0 0 0 0 12.457a6.493 6.493 0 0 0 .345 2.127 4.927 4.927 0 0 0 1.08 1.783c.528.56 1.17 1 1.88 1.293a6.454 6.454 0 0 0 2.504.457c.824.005 1.64-.15 2.404-.457a5.986 5.986 0 0 0 1.964-1.277 6.116 6.116 0 0 0 1.686-3.076h.273a6.13 6.13 0 0 0 1.686 3.077 5.99 5.99 0 0 0 1.964 1.276 6.345 6.345 0 0 0 2.405.457 6.45 6.45 0 0 0 2.502-.457 5.42 5.42 0 0 0 1.882-1.293 4.928 4.928 0 0 0 1.08-1.783A6.52 6.52 0 0 0 24 12.457a4.757 4.757 0 0 0-.039-.554z"/>
  </svg>
);

const getProjectIcon = (category, title) => {
  const cat = (category || '').toLowerCase();
  const tit = (title || '').toLowerCase();
  
  if (cat.includes('ai') || cat.includes('automation') || cat.includes('security') || tit.includes('ai') || tit.includes('agent') || tit.includes('guard')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600 dark:text-purple-400">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      bgClass: 'bg-purple-100/70 dark:bg-purple-950/30',
      badgeClass: 'bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-300 border-purple-100/50 dark:border-purple-900/30',
      cardBorderClass: 'border-purple-200 dark:border-purple-950/40 shadow-purple-500/5'
    };
  }
  
  if (cat.includes('web3') || cat.includes('blockchain') || cat.includes('decentralized') || cat.includes('crypt') || tit.includes('chain') || tit.includes('cred')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-sky-600 dark:text-sky-400">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      ),
      bgClass: 'bg-sky-100/70 dark:bg-sky-950/30',
      badgeClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/20 dark:text-sky-300 border-sky-100/50 dark:border-sky-900/30',
      cardBorderClass: 'border-sky-200 dark:border-sky-950/40 shadow-sky-500/5'
    };
  }

  if (cat.includes('vision') || cat.includes('eye') || tit.includes('eye') || tit.includes('vision') || tit.includes('olivia')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600 dark:text-indigo-400">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
      bgClass: 'bg-indigo-100/70 dark:bg-indigo-950/30',
      badgeClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/20 dark:text-indigo-300 border-indigo-100/50 dark:border-indigo-900/30',
      cardBorderClass: 'border-indigo-200 dark:border-indigo-950/40 shadow-indigo-500/5'
    };
  }
  
  if (cat.includes('browser') || cat.includes('extension') || tit.includes('blocker') || tit.includes('stealth')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-600 dark:text-amber-400">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
      bgClass: 'bg-amber-100/70 dark:bg-amber-950/30',
      badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-300 border-amber-100/50 dark:border-amber-900/30',
      cardBorderClass: 'border-amber-200 dark:border-amber-950/40 shadow-amber-500/5'
    };
  }
  
  if (cat.includes('web') || cat.includes('app') || tit.includes('kisan') || tit.includes('setu') || tit.includes('dashboard')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-655 dark:text-emerald-400">
          <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-2-4-3.5c-.5 1.5-2 2-4 3.5S5 13 5 15a7 7 0 0 0 7 7z" />
        </svg>
      ),
      bgClass: 'bg-emerald-100/70 dark:bg-emerald-950/30',
      badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300 border-emerald-100/50 dark:border-emerald-900/30',
      cardBorderClass: 'border-emerald-200 dark:border-emerald-950/40 shadow-emerald-500/5'
    };
  }

  if (cat.includes('data') || cat.includes('pipeline') || tit.includes('pipeline') || tit.includes('spark') || tit.includes('airflow')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-rose-600 dark:text-rose-400">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      bgClass: 'bg-rose-100/70 dark:bg-rose-950/30',
      badgeClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-300 border-rose-100/50 dark:border-rose-900/30',
      cardBorderClass: 'border-rose-200 dark:border-rose-950/40 shadow-rose-500/5'
    };
  }

  return {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-sky-600 dark:text-sky-400">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    bgClass: 'bg-sky-100/70 dark:bg-sky-950/30',
    badgeClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/20 dark:text-sky-300 border-sky-100/50 dark:border-sky-900/30',
    cardBorderClass: 'border-sky-200 dark:border-sky-950/40 shadow-sky-500/5'
  };
};

const ProjectCard = ({ project }) => {
  const { title, subtitle, description, skills, category, github_url, live_demo_url } = project;
  const config = getProjectIcon(category, title);
  
  return (
    <div className={`w-full relative p-5 md:p-6 bg-white dark:bg-[#0f172a]/60 border ${config.cardBorderClass} rounded-[28px] md:rounded-[32px] shadow-sm hover:shadow-md transition-all duration-350 flex flex-col gap-4 text-left overflow-hidden`}>
      {category && (
        <div className={`absolute top-4 right-4 text-[10px] md:text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${config.badgeClass}`}>
          {category}
        </div>
      )}
      
      <div className="flex gap-4 items-start pr-24">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${config.bgClass}`}>
          {config.icon}
        </div>
        <div>
          <h3 className="text-base md:text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium italic">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
        {description}
      </p>
      
      {skills && skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-1">
          {skills.map((skill, index) => (
            <span 
              key={index} 
              className="text-[10px] md:text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100/60 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border border-slate-200/20 dark:border-slate-800/80"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
      
      <div className="flex flex-wrap gap-2 mt-2">
        {github_url && (
          <a
            href={github_url}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-black dark:bg-slate-950 dark:hover:bg-slate-900 text-white flex items-center gap-1.5 transition-all shadow-sm cursor-pointer border border-slate-850 dark:border-slate-900"
          >
            <Github size={13} className="text-white" />
            GitHub
          </a>
        )}
        {live_demo_url && (
          <a
            href={live_demo_url}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

function App() {
  const [messages, setMessages] = useState([
    {
      id: 'init',
      sender: 'ai',
      text: "Hello! I am Samith S Palan's AI Resume Assistant. I've parsed Samith's resume and can answer any questions you have about his professional experience, technical skills, education, or projects. Ask me anything!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [theme, setTheme] = useState('light');
  
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const presetQuestions = [
    { label: 'About', query: 'Tell me about yourself and your professional journey.', colorClass: 'bg-[#fdf2f8] text-[#db2777] border-[#fbcfe8] hover:bg-[#fce7f3] dark:bg-[#50123c]/20 dark:text-[#f472b6] dark:border-[#9d174d]/30', icon: <User size={14} /> },
    { label: 'Skills', query: 'What are your core technical skills and expertise?', colorClass: 'bg-[#ecfeff] text-[#0891b2] border-[#c5f6fa] hover:bg-[#cffafe] dark:bg-[#083344]/20 dark:text-[#22d3ee] dark:border-[#155e75]/30', icon: <Code2 size={14} /> },
    { label: 'Projects', query: 'Could you describe some of your key software engineering projects?', colorClass: 'bg-[#fefce8] text-[#ca8a04] border-[#fef08a] hover:bg-[#fef9c3] dark:bg-[#422006]/20 dark:text-[#facc15] dark:border-[#713f12]/30', icon: <Terminal size={14} /> },
    { label: 'Education', query: 'Where did you study, and what are your educational qualifications?', colorClass: 'bg-[#f0fdf4] text-[#16a34a] border-[#bbf7d0] hover:bg-[#dcfce7] dark:bg-[#064e3b]/20 dark:text-[#4ade80] dark:border-[#065f46]/30', icon: <GraduationCap size={14} /> },
    { label: 'Awards', query: 'What professional awards, certifications, or achievements do you have?', colorClass: 'bg-[#fff7ed] text-[#ea580c] border-[#ffedd5] hover:bg-[#ffe5d9] dark:bg-[#431407]/20 dark:text-[#fb923c] dark:border-[#7c2d12]/30', icon: <Award size={14} /> },
    { label: 'Contact', query: 'How can someone reach out to you or contact you?', colorClass: 'bg-[#faf5ff] text-[#9333ea] border-[#e9d5ff] hover:bg-[#f3e8ff] dark:bg-[#3b0764]/20 dark:text-[#c084fc] dark:border-[#581c87]/30', icon: <Mail size={14} /> }
  ];

  const handleSendMessage = async (text) => {
    if (!text.trim() || isLoading) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setStatusMessage('Consulting resume cache...');

    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: text.trim() }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      
      const aiMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.answer,
        projects: data.projects
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: `Sorry, I encountered an error while processing your request: "${error.message}". Please make sure the backend is running at ${API_BASE_URL} and the GROQ_API_KEY is configured in your backend .env file.`
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setStatusMessage('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'init',
        sender: 'ai',
        text: "Hello! I am Samith S Palan's AI Resume Assistant. I've parsed Samith's resume and can answer any questions you have about his professional experience, technical skills, education, or projects. Ask me anything!"
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] flex items-center justify-center p-0 lg:p-6 transition-colors duration-300">
      <div className="w-full lg:max-w-6xl xl:max-w-7xl h-full lg:h-[calc(100vh-3rem)] bg-white dark:bg-[#0d1222] shadow-2xl lg:rounded-3xl border border-slate-200/60 dark:border-slate-800/80 flex flex-col lg:flex-row overflow-hidden transition-all duration-300">
        
        {/* Left Sidebar */}
        <aside className="w-full lg:w-1/3 xl:w-1/4 shrink-0 flex flex-col justify-between p-6 border-b lg:border-b-0 lg:border-r border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-[#0f172a]/40 transition-colors duration-300">
          
          <div className="flex flex-col">
            {/* Header branding */}
            <div className="text-center lg:text-left mb-6 lg:mb-8">
              <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                AI Portfolio
              </h1>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium tracking-wider uppercase mt-1">
                Samith S Palan
              </p>
            </div>

            {/* Profile Avatar & Info Card */}
            <div className="flex flex-col items-center mb-6 lg:mb-8 text-center">
              <div className="relative p-1 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-rose-400 shadow-xl shadow-purple-500/10">
                <img 
                  src="/avatar.jpeg" 
                  alt="Samith S Palan Profile" 
                  className="w-28 h-28 lg:w-32 lg:h-32 rounded-full border-2 border-white dark:border-slate-900 object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop";
                  }}
                />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Samith S Palan</h2>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Software Engineer</p>
              <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-2 text-center max-w-[200px]">
                React.js • Node.js • Express.js • JavaScript • MongoDB
              </p>
            </div>
          </div>

          {/* Socials & Settings Panel */}
          <div className="flex flex-col items-center gap-3 mt-4 lg:mt-0">
            {/* Primary Social Buttons Row */}
            <div className="flex justify-center gap-2 flex-wrap">
              <a 
                href={`${API_BASE_URL}/resume`} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-md shadow-red-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="Resume PDF"
              >
                <FileText size={18} />
              </a>
              <a 
                href="https://github.com/samithspalan" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-black text-white flex items-center justify-center shadow-md shadow-slate-900/10 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a 
                href="https://www.linkedin.com/in/samith-s-palan-695868291/" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center shadow-md shadow-sky-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://leetcode.com/u/Samith_s_palan/" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-md shadow-amber-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="LeetCode (200+ Solved)"
              >
                <Leetcode size={18} />
              </a>
              <a 
                href="https://www.geeksforgeeks.org/profile/samithspalan" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="GeeksforGeeks"
              >
                <GeeksforGeeks size={18} />
              </a>
              <a 
                href="https://x.com/samith17118" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-black hover:bg-slate-900 text-white flex items-center justify-center shadow-md shadow-black/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="Twitter / X"
              >
                <TwitterX size={16} />
              </a>
              <a 
                href="https://www.instagram.com/samith_s_/" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 hover:opacity-90 text-white flex items-center justify-center shadow-md shadow-pink-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>

            {/* Sub/Utility Actions Row */}
            <div className="flex justify-center gap-2">
              <button 
                onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} 
                className="w-12 h-12 rounded-2xl bg-amber-100/80 hover:bg-amber-200/80 text-amber-800 dark:bg-amber-950/40 dark:hover:bg-amber-900/40 dark:text-amber-300 flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer" 
                title="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <button 
                onClick={handleResetChat} 
                className="w-12 h-12 rounded-2xl bg-rose-100/80 hover:bg-rose-200/80 text-rose-800 dark:bg-rose-950/40 dark:hover:bg-rose-900/40 dark:text-rose-300 flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer" 
                title="Reset Chat"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>

        </aside>

        {/* Right Main Chat Frame */}
        <main className="flex-1 flex flex-col justify-between h-full bg-white dark:bg-[#0d1222] overflow-hidden transition-colors duration-300">
          
          {/* Header Panel */}
          <header className="p-6 border-b border-slate-100 dark:border-slate-800/80 bg-white/50 dark:bg-[#0d1222]/50 backdrop-blur-md">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
              Hello <span className="animate-bounce">👋</span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              I'm Samith's AI Assistant. Ask me anything about my education, skills, projects, achievements or experience.
            </p>
          </header>

          {/* Quick-action Preset Pills Scroll View */}
          <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-900/10 border-b border-slate-100 dark:border-slate-850/30 overflow-x-auto whitespace-nowrap scrollbar-thin">
            <div className="flex gap-2 animate-none">
              {presetQuestions.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleSendMessage(item.query)}
                  className={`px-5 py-2.5 rounded-2xl text-[13px] md:text-sm font-semibold border transition-all cursor-pointer shadow-sm hover:-translate-y-0.5 flex items-center gap-2 justify-center shrink-0 ${item.colorClass}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Messages & Instruction List View */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            
            {/* Display Bullet List helper if only the welcome message is present */}
            {messages.length === 1 && (
              <div className="p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 max-w-md my-2">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Ask me anything about:</h3>
                <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                    About Samith's background
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                    Skills & Technical Stack
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                    Projects & Architecture
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Education & Degrees
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                    Experience & Internships
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                    Achievements & Hackathons
                  </li>
                </ul>
              </div>
            )}

            {/* Chat Messages */}
            {messages.map((msg) => (
              <div key={msg.id} className="w-full">
                {msg.sender === 'user' ? (
                  // User Message Style (Light blue bubble box)
                  <div className="flex flex-col items-end max-w-[85%] ml-auto">
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 mr-2 mb-1 uppercase tracking-wider">You</span>
                    <div className="p-3.5 px-4 rounded-2xl rounded-tr-none bg-cyan-50 dark:bg-slate-800 border border-cyan-100/50 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm shadow-sm leading-relaxed">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  // AI Message Style (Plain text with header label)
                  <div className="flex flex-col items-start max-w-[85%] mr-auto">
                    <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 ml-1 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                      <Bot size={11} className="animate-pulse-slow" /> AI Assistant
                    </span>
                    <div className="text-slate-755 dark:text-slate-200 text-sm leading-relaxed pl-1 space-y-1 w-full">
                      {msg.text.split('\n').map((line, i) => (
                        <p key={i} className={i > 0 ? "mt-1.5" : ""}>
                          {line.startsWith('- ') || line.startsWith('* ') || line.startsWith('&bull;') ? (
                            <span className="pl-2 block">
                              • {line.replace(/^(- |\* |&bull;)/, '')}
                            </span>
                          ) : line}
                        </p>
                      ))}
                      
                      {msg.projects && msg.projects.length > 0 && (
                        <div className="mt-4 space-y-4 w-full">
                          {msg.projects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex flex-col items-start max-w-[85%] mr-auto animate-pulse">
                <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 ml-1 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                  <Bot size={11} /> AI Assistant
                </span>
                <div className="flex items-center gap-3 pl-1 py-2">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-purple-500 dark:bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-purple-400 dark:bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-indigo-400 dark:bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  {statusMessage && (
                    <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium animate-pulse">{statusMessage}</span>
                  )}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Input Panel */}
          <footer className="p-6 border-t border-slate-100 dark:border-slate-800/80 bg-white/80 dark:bg-[#0d1222]/80 backdrop-blur-md">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me a question (e.g. 'What is your experience with Java?')..."
                className="w-full pl-5 pr-14 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 focus:border-purple-500/60 dark:focus:border-purple-500/60 rounded-2xl outline-none text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm transition-all shadow-inner focus:ring-1 focus:ring-purple-500/20"
                disabled={isLoading}
              />
              
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-550 hover:to-indigo-550 disabled:from-slate-200 disabled:to-slate-200 dark:disabled:from-slate-800 dark:disabled:to-slate-800 text-white disabled:text-slate-400 dark:disabled:text-slate-600 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1 shadow-md shadow-purple-500/5 hover:shadow-purple-500/15"
                title="Send Message"
              >
                <span className="text-xs font-semibold hidden md:inline">Send</span>
                <Send size={12} />
              </button>
            </form>
            
            <div className="flex items-center justify-between mt-3 text-[10px] text-slate-400 dark:text-slate-500 px-1">
              <span>FastAPI + Groq Backend</span>
              <span>Select quick action buttons above for instant queries</span>
            </div>
          </footer>

        </main>

      </div>
    </div>
  );
}

export default App;
