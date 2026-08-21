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

const getProjectIcon = (category, title) => {
  const cat = (category || '').toLowerCase();
  const tit = (title || '').toLowerCase();
  
  if (cat.includes('ai') || cat.includes('automation') || tit.includes('ai') || tit.includes('agent')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-650 dark:text-purple-400">
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
      ),
      bgClass: 'bg-purple-100/70 dark:bg-purple-950/30',
      badgeClass: 'bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-300 border-purple-100/50 dark:border-purple-900/30'
    };
  }
  
  if (cat.includes('browser') || cat.includes('extension') || tit.includes('blocker') || tit.includes('stealth')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-655 dark:text-amber-400">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      bgClass: 'bg-amber-100/70 dark:bg-amber-950/30',
      badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-300 border-amber-100/50 dark:border-amber-900/30'
    };
  }
  
  if (cat.includes('web') || cat.includes('app') || tit.includes('kisan') || tit.includes('dashboard')) {
    return {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-650 dark:text-emerald-455">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" />
        </svg>
      ),
      bgClass: 'bg-emerald-100/70 dark:bg-emerald-950/30',
      badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300 border-emerald-100/50 dark:border-emerald-900/30'
    };
  }
  
  return {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-600 dark:text-sky-400">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    bgClass: 'bg-sky-100/70 dark:bg-sky-950/30',
    badgeClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/20 dark:text-sky-300 border-sky-100/50 dark:border-sky-900/30'
  };
};

const ProjectCard = ({ project }) => {
  const { title, subtitle, description, skills, category, github_url, live_demo_url } = project;
  const config = getProjectIcon(category, title);
  
  return (
    <div className="w-full relative p-5 md:p-6 bg-white dark:bg-[#0f172a]/60 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl md:rounded-3xl shadow-sm hover:shadow-md transition-all duration-350 flex flex-col gap-4 text-left overflow-hidden">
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
            <p className="text-xs md:text-sm text-slate-400 dark:text-slate-500 font-medium mt-1">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      <p className="text-xs md:text-sm text-slate-655 dark:text-slate-350 leading-relaxed font-normal">
        {description}
      </p>
      
      {skills && skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-1">
          {skills.map((skill, index) => (
            <span 
              key={index} 
              className="text-[10px] md:text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-50 dark:bg-slate-900/60 text-slate-550 dark:text-slate-400 border border-slate-100 dark:border-slate-800/80"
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
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-black dark:bg-slate-950 dark:hover:bg-slate-900 text-white flex items-center gap-1.5 transition-all shadow-sm cursor-pointer border border-slate-800 dark:border-slate-900"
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
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-650 hover:bg-indigo-750 dark:bg-indigo-700 dark:hover:bg-indigo-805 text-white flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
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
    { label: 'About', query: 'Tell me about yourself and your professional journey.', colorClass: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-900/40', icon: <User size={12} /> },
    { label: 'Skills', query: 'What are your core technical skills and expertise?', colorClass: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100 dark:bg-sky-950/30 dark:text-sky-300 dark:border-sky-900/40', icon: <Code2 size={12} /> },
    { label: 'Projects', query: 'Could you describe some of your key software engineering projects?', colorClass: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-900/40', icon: <Terminal size={12} /> },
    { label: 'Education', query: 'Where did you study, and what are your educational qualifications?', colorClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-900/40', icon: <GraduationCap size={12} /> },
    { label: 'Awards', query: 'What professional awards, certifications, or achievements do you have?', colorClass: 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100 dark:bg-orange-950/30 dark:text-orange-300 dark:border-orange-900/40', icon: <Award size={12} /> },
    { label: 'Contact', query: 'How can someone reach out to you or contact you?', colorClass: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-900/40', icon: <Mail size={12} /> }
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
      const response = await fetch('http://localhost:8000/chat', {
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
        text: `Sorry, I encountered an error while processing your request: "${error.message}". Please make sure the backend is running at http://localhost:8000 and the GROQ_API_KEY is configured in your backend .env file.`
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
                React • Java • Python • FastAPI • MongoDB
              </p>
            </div>
          </div>

          {/* Socials & Settings Panel */}
          <div className="flex flex-col items-center gap-3 mt-4 lg:mt-0">
            {/* Primary Social Buttons Row */}
            <div className="flex justify-center gap-2">
              <a 
                href="http://localhost:8000/resume" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-red-500 hover:bg-red-655 text-white flex items-center justify-center shadow-lg shadow-red-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="Resume PDF"
              >
                <FileText size={20} />
              </a>
              <a 
                href="https://github.com/samithspalan" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-slate-900 hover:bg-black text-white flex items-center justify-center shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="GitHub"
              >
                <Github size={20} />
              </a>
              <a 
                href="http://localhost:8000/resume" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="Resume Link"
              >
                <Briefcase size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                title="LinkedIn"
              >
                <Linkedin size={20} />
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
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer shadow-sm hover:-translate-y-0.5 flex items-center gap-1.5 ${item.colorClass}`}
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
