import { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Github, 
  Linkedin, 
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
  RefreshCw
} from 'lucide-react';

function App() {
  const [messages, setMessages] = useState([
    {
      id: 'init',
      sender: 'ai',
      text: "Hello! I am John Doe's AI Resume Assistant. I've parsed John's resume and can answer any questions you have about his professional experience, technical skills, education, or projects. Ask me anything!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  
  const messagesEndRef = useRef(null);

  // Auto scroll to the bottom of the chat window
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Preset questions for the pill buttons
  const presetQuestions = [
    { label: 'About', query: 'Tell me about yourself and your professional journey.' },
    { label: 'Skills', query: 'What are your core technical skills and expertise?' },
    { label: 'Projects', query: 'Could you describe some of your key software engineering projects?' },
    { label: 'Education', query: 'Where did you study, and what are your educational qualifications?' },
    { label: 'Awards', query: 'What professional awards, certifications, or achievements do you have?' },
    { label: 'Contact', query: 'How can someone reach out to you or contact you?' }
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
        text: data.answer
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
        text: "Hello! I am John Doe's AI Resume Assistant. I've parsed John's resume and can answer any questions you have about his professional experience, technical skills, education, or projects. Ask me anything!"
      }
    ]);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#090d16] text-slate-100">
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex w-full h-full z-10">
        
        {/* Left Sidebar (25% Width) */}
        <aside className="w-1/4 min-w-[280px] max-w-[360px] h-full flex flex-col justify-between p-6 glass-panel border-r border-slate-800/80">
          
          <div className="flex flex-col">
            {/* Logo/Identity */}
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300">
                PORTFOLIO.AI
              </span>
            </div>

            {/* Profile circular image */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <img 
                  src="/avatar.png" 
                  alt="John Doe Profile" 
                  className="w-32 h-32 rounded-full mx-auto border-2 border-purple-500/40 object-cover shadow-xl shadow-purple-500/10 hover:border-purple-400/80 transition-all duration-300"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop";
                  }}
                />
                <span className="absolute bottom-1 right-2 w-4 h-4 bg-emerald-500 border-2 border-[#090d16] rounded-full animate-pulse"></span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-100 tracking-tight">John Doe</h2>
              <p className="text-xs font-medium text-purple-400 tracking-wider uppercase mt-1">Senior Software Engineer</p>
            </div>

            {/* Tech Stack section */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Core Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-slate-800/50 border border-slate-700/50 text-slate-300">
                  <Code2 size={12} className="text-purple-400" /> React
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-slate-800/50 border border-slate-700/50 text-slate-300">
                  <Cpu size={12} className="text-amber-400" /> Java
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-slate-800/50 border border-slate-700/50 text-slate-300">
                  <Terminal size={12} className="text-emerald-400" /> Python
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-slate-800/50 border border-slate-700/50 text-slate-300">
                  <Layers size={12} className="text-blue-400" /> FastAPI
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-slate-800/50 border border-slate-700/50 text-slate-300">
                  <Database size={12} className="text-rose-400" /> MongoDB
                </span>
              </div>
            </div>
            
            {/* Quick Profile Summary */}
            <div className="p-3.5 rounded-lg bg-slate-900/40 border border-slate-800/50 text-xs text-slate-400 leading-relaxed">
              Specializing in scalable backends, high-performance web systems, and responsive interfaces. Based in San Francisco, CA. Available for hybrid or remote opportunities.
            </div>
          </div>

          {/* Social Icons section */}
          <div className="mt-auto border-t border-slate-800/60 pt-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Links & Socials</h3>
            <div className="flex gap-2 justify-between">
              <a 
                href="http://localhost:8000/" 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-xs text-slate-300 hover:text-white border border-slate-700/50 hover:border-slate-600 transition-all"
                title="View Parse Server Status"
              >
                <FileText size={14} className="text-purple-400" />
                <span>Resume PDF</span>
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                className="flex-none p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 hover:border-slate-600 transition-all"
                title="GitHub"
              >
                <Github size={16} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="flex-none p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 hover:border-slate-600 transition-all"
                title="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

        </aside>

        {/* Main Content (75% Width) */}
        <main className="flex-1 h-full flex flex-col justify-between bg-gradient-to-b from-[#090d16] to-[#0d1222]">
          
          {/* Main Top Header */}
          <header className="p-6 border-b border-slate-850 bg-slate-900/20 backdrop-blur-md flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
                Hello, I'm John Doe <span className="animate-bounce">👋</span>
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Explore my portfolio, projects, and skills through my interactive AI assistant.
              </p>
            </div>
            
            <button 
              onClick={handleResetChat}
              className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/50 hover:border-slate-600 transition-all flex items-center gap-1.5 text-xs font-medium cursor-pointer"
              title="Reset Chat History"
            >
              <RefreshCw size={12} />
              <span>Reset</span>
            </button>
          </header>

          {/* Quick-action Pill Buttons Row */}
          <div className="px-6 py-4 bg-slate-900/10 border-b border-slate-850/30 overflow-x-auto whitespace-nowrap scrollbar-thin">
            <div className="flex gap-2">
              {presetQuestions.map((item, index) => {
                // Assign consistent theme colors to make it vibrant and premium
                const colors = [
                  'hover:bg-purple-650 bg-purple-950/40 text-purple-300 border-purple-800/50',
                  'hover:bg-amber-650 bg-amber-950/40 text-amber-300 border-amber-800/50',
                  'hover:bg-emerald-650 bg-emerald-950/40 text-emerald-300 border-emerald-800/50',
                  'hover:bg-blue-650 bg-blue-950/40 text-blue-300 border-blue-800/50',
                  'hover:bg-rose-650 bg-rose-950/40 text-rose-300 border-rose-800/50',
                  'hover:bg-teal-650 bg-teal-950/40 text-teal-300 border-teal-800/50'
                ];
                const colorClass = colors[index % colors.length];

                return (
                  <button
                    key={item.label}
                    onClick={() => handleSendMessage(item.query)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer shadow-sm hover:-translate-y-0.5 ${colorClass}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat Message Window Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-3.5 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {/* Icon Avatar */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                  msg.sender === 'user' 
                    ? 'bg-purple-600/35 border-purple-500/30 text-purple-300 shadow-lg shadow-purple-500/10' 
                    : 'bg-slate-800/85 border-slate-750 text-purple-400'
                }`}>
                  {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>

                {/* Message Bubble */}
                <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-tr-none border border-purple-500/20'
                    : 'bg-slate-900/50 backdrop-blur-md border border-slate-800 text-slate-100 rounded-tl-none'
                }`}>
                  {/* Handle line breaks in response */}
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? "mt-1.5" : ""}>
                      {line.startsWith('- ') || line.startsWith('* ') || line.startsWith('&bull;') ? (
                        <span className="pl-2 block">
                          • {line.replace(/^(- |\* |&bull;)/, '')}
                        </span>
                      ) : line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex gap-3.5 max-w-[85%] mr-auto">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-slate-800/85 border border-slate-750 text-purple-400 animate-pulse-slow">
                  <Bot size={14} />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="px-5 py-4 rounded-2xl rounded-tl-none bg-slate-900/30 border border-slate-800/60 shadow-sm flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                    {statusMessage && (
                      <span className="text-xs text-slate-400 font-medium animate-pulse-slow">{statusMessage}</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Input Form Area */}
          <footer className="p-6 border-t border-slate-850/50 bg-[#070b13]/85 backdrop-blur-md">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me a question (e.g. 'What is your experience with Java?')..."
                className="w-full pl-5 pr-14 py-3.5 bg-slate-900/70 border border-slate-850 focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/50 rounded-xl outline-none text-slate-100 placeholder-slate-500 text-sm transition-all focus:glow-shadow-purple"
                disabled={isLoading}
              />
              
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 px-4 py-2 bg-gradient-to-r from-purple-650 to-indigo-650 hover:from-purple-600 hover:to-indigo-600 disabled:from-slate-800 disabled:to-slate-800 text-white disabled:text-slate-500 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-1 shadow-md shadow-purple-500/5 hover:shadow-purple-500/15"
                title="Send Message"
              >
                <span className="text-xs font-semibold hidden md:inline">Send</span>
                <Send size={12} />
              </button>
            </form>
            
            <div className="flex items-center justify-between mt-3 text-[10px] text-slate-500 px-1">
              <span>FastAPI (Uvicorn) + Groq (LLaMA3-8B) Backend</span>
              <span>Select quick action buttons above for instant queries</span>
            </div>
          </footer>

        </main>

      </div>
    </div>
  );
}

export default App;
