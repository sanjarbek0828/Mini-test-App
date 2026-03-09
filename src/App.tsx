import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Calculator, Landmark, BookOpen, Monitor, 
  LogOut, User, ChevronRight, CheckCircle2, 
  XCircle, Trophy, ArrowLeft, Play, Globe, Zap, Clock, Award, Star
} from 'lucide-react';
import { subjects, Subject } from './data';

// --- Types ---
type ViewState = 'auth' | 'dashboard' | 'quiz' | 'result';

interface UserData {
  username: string;
  scores: Record<string, number>;
}

// --- Icons Map ---
const iconMap: Record<string, React.ElementType> = {
  Calculator,
  Landmark,
  BookOpen,
  Monitor,
  Globe,
  Zap
};

const QUESTION_TIME = 15; // seconds per question

export default function App() {
  const [view, setView] = useState<ViewState>('auth');
  const [user, setUser] = useState<UserData | null>(null);
  
  // Auth state
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [authError, setAuthError] = useState('');

  // Quiz state
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  // Check local storage on mount
  useEffect(() => {
    const loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
      setView('dashboard');
    }
  }, []);

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (view === 'quiz' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (view === 'quiz' && timeLeft === 0) {
      handleNextQuestion(true);
    }
    return () => clearInterval(timer);
  }, [view, timeLeft]);

  useEffect(() => {
    if (view === 'quiz') {
      setTimeLeft(QUESTION_TIME);
    }
  }, [currentQuestionIndex, view]);

  // --- Handlers ---
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!usernameInput.trim() || !passwordInput.trim()) {
      setAuthError('Iltimos, barcha maydonlarni to\'ldiring');
      return;
    }

    const usersStr = localStorage.getItem('users') || '{}';
    const users = JSON.parse(usersStr);

    if (isLogin) {
      if (users[usernameInput] && users[usernameInput].password === passwordInput) {
        const userData = { username: usernameInput, scores: users[usernameInput].scores || {} };
        setUser(userData);
        localStorage.setItem('currentUser', JSON.stringify(userData));
        setView('dashboard');
      } else {
        setAuthError('Login yoki parol noto\'g\'ri');
      }
    } else {
      if (users[usernameInput]) {
        setAuthError('Bu foydalanuvchi nomi band');
      } else {
        const newUser = { password: passwordInput, scores: {} };
        users[usernameInput] = newUser;
        localStorage.setItem('users', JSON.stringify(users));
        
        const userData = { username: usernameInput, scores: {} };
        setUser(userData);
        localStorage.setItem('currentUser', JSON.stringify(userData));
        setView('dashboard');
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    setView('auth');
    setUsernameInput('');
    setPasswordInput('');
  };

  const startQuiz = (subject: Subject) => {
    setActiveSubject(subject);
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setScore(0);
    setView('quiz');
  };

  const handleAnswerSelect = (index: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = index;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = (isTimeout = false) => {
    let currentAnswer = selectedAnswers[currentQuestionIndex];
    
    if (isTimeout && currentAnswer === undefined) {
      currentAnswer = -1; // -1 indicates timeout/no answer
      const newAnswers = [...selectedAnswers];
      newAnswers[currentQuestionIndex] = currentAnswer;
      setSelectedAnswers(newAnswers);
    }

    if (currentQuestionIndex < (activeSubject?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz(currentAnswer);
    }
  };

  const finishQuiz = (lastAnswerOverride?: number) => {
    if (!activeSubject || !user) return;

    const finalAnswers = [...selectedAnswers];
    if (lastAnswerOverride !== undefined) {
      finalAnswers[currentQuestionIndex] = lastAnswerOverride;
      setSelectedAnswers(finalAnswers);
    }

    let calculatedScore = 0;
    activeSubject.questions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctAnswerIndex) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);

    // Update user scores
    const updatedScores = { ...user.scores };
    if ((updatedScores[activeSubject.id] || 0) < calculatedScore) {
      updatedScores[activeSubject.id] = calculatedScore;
    }

    const updatedUser = { ...user, scores: updatedScores };
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Update users DB
    const usersStr = localStorage.getItem('users') || '{}';
    const users = JSON.parse(usersStr);
    if (users[user.username]) {
      users[user.username].scores = updatedScores;
      localStorage.setItem('users', JSON.stringify(users));
    }

    // Confetti for good score
    const percentage = (calculatedScore / activeSubject.questions.length) * 100;
    if (percentage >= 80) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#4f46e5', '#10b981', '#f59e0b']
      });
    }

    setView('result');
  };

  // --- Views ---
  const renderAuth = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20"
    >
      <div className="p-10">
        <div className="text-center mb-10">
          <motion.div 
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg mb-6"
          >
            <Award size={40} />
          </motion.div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Mini Testlar</h2>
          <p className="text-slate-500 mt-2 font-medium">
            {isLogin ? "Tizimga kiring va bilimingizni sinang" : "Yangi hisob yarating"}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Login</label>
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="Foydalanuvchi nomi"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Parol</label>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <AnimatePresence>
            {authError && (
              <motion.p 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-red-500 text-sm font-medium"
              >
                {authError}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            {isLogin ? "Kirish" : "Ro'yxatdan o'tish"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setAuthError('');
            }}
            className="text-slate-500 hover:text-indigo-600 text-sm font-semibold transition-colors"
          >
            {isLogin ? "Hisobingiz yo'qmi? Ro'yxatdan o'ting" : "Hisobingiz bormi? Tizimga kiring"}
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderDashboard = () => {
    const totalScore = Object.values(user?.scores || {}).reduce((a, b) => a + b, 0);
    const completedQuizzes = Object.keys(user?.scores || {}).length;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="w-full max-w-6xl"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Xush kelibsiz, {user?.username}! 👋</h1>
            <p className="text-slate-500 mt-2 text-lg">O'zingizni sinab ko'rmoqchi bo'lgan fanni tanlang</p>
          </div>
          <div className="flex items-center gap-4 bg-white/80 backdrop-blur-md px-5 py-2.5 rounded-full shadow-sm border border-slate-200/60">
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <Star size={18} className="text-amber-500 fill-amber-500" />
              <span>Jami ball: {totalScore}</span>
            </div>
            <div className="w-px h-5 bg-slate-200"></div>
            <button
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-500 transition-colors flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider"
            >
              <LogOut size={16} />
              Chiqish
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm"><Award size={32} /></div>
              <div>
                <p className="text-indigo-100 font-medium">Tugatilgan testlar</p>
                <h3 className="text-3xl font-bold">{completedQuizzes} / {subjects.length}</h3>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm"><CheckCircle2 size={32} /></div>
              <div>
                <p className="text-emerald-100 font-medium">To'g'ri javoblar</p>
                <h3 className="text-3xl font-bold">{totalScore} ta</h3>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm"><Star size={32} /></div>
              <div>
                <p className="text-amber-100 font-medium">O'rtacha natija</p>
                <h3 className="text-3xl font-bold">
                  {completedQuizzes > 0 ? Math.round((totalScore / (completedQuizzes * 5)) * 100) : 0}%
                </h3>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, idx) => {
            const Icon = iconMap[subject.icon] || BookOpen;
            const bestScore = user?.scores[subject.id];
            const totalQuestions = subject.questions.length;
            
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 + 0.3 }}
                key={subject.id}
                className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-sm border border-slate-200/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white ${subject.color} shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {subject.name}
                    </h3>
                    <p className="text-slate-500 text-sm mt-1.5 line-clamp-2 leading-relaxed">
                      {subject.description}
                    </p>
                  </div>
                </div>
                
                <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-sm font-semibold">
                    {bestScore !== undefined ? (
                      <span className="text-emerald-600 flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-lg">
                        <Trophy size={16} />
                        {bestScore}/{totalQuestions} ball
                      </span>
                    ) : (
                      <span className="text-slate-400 bg-slate-50 px-3 py-1 rounded-lg">Boshlanmagan</span>
                    )}
                  </div>
                  <button
                    onClick={() => startQuiz(subject)}
                    className="flex items-center gap-1.5 text-white font-bold bg-slate-900 hover:bg-indigo-600 px-5 py-2.5 rounded-xl transition-colors shadow-md"
                  >
                    Boshlash <Play size={16} className="ml-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    );
  };

  const renderQuiz = () => {
    if (!activeSubject) return null;
    const question = activeSubject.questions[currentQuestionIndex];
    const hasSelected = selectedAnswers[currentQuestionIndex] !== undefined;
    const isLastQuestion = currentQuestionIndex === activeSubject.questions.length - 1;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-3xl bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col border border-slate-100"
      >
        {/* Header */}
        <div className={`${activeSubject.color} p-6 sm:p-8 text-white flex items-center justify-between relative overflow-hidden`}>
          {/* Decorative background circles */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-black opacity-10 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <button 
              onClick={() => setView('dashboard')}
              className="p-2.5 bg-white/20 hover:bg-white/30 rounded-full transition-colors backdrop-blur-md"
              title="Ortga"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">{activeSubject.name}</h2>
              <p className="text-white/80 text-sm font-medium mt-0.5">Savol {currentQuestionIndex + 1} / {activeSubject.questions.length}</p>
            </div>
          </div>
          
          <div className="relative z-10 flex items-center gap-2 bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-md font-bold">
            <Clock size={20} className={timeLeft <= 5 ? 'text-red-300 animate-pulse' : ''} />
            <span className={`text-xl ${timeLeft <= 5 ? 'text-red-300' : ''}`}>00:{timeLeft.toString().padStart(2, '0')}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 w-full bg-slate-100">
          <div 
            className={`h-full ${activeSubject.color} transition-all duration-500 ease-out`}
            style={{ width: `${((currentQuestionIndex) / activeSubject.questions.length) * 100}%` }}
          />
        </div>

        {/* Question Content */}
        <div className="p-6 sm:p-10 flex-1 bg-slate-50/50">
          <motion.h3 
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl sm:text-3xl font-bold text-slate-800 mb-10 leading-tight"
          >
            {question.text}
          </motion.h3>

          <div className="space-y-4">
            {question.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQuestionIndex] === idx;
              return (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={`${currentQuestionIndex}-${idx}`}
                  onClick={() => handleAnswerSelect(idx)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group ${
                    isSelected 
                      ? 'border-indigo-500 bg-indigo-50/80 text-indigo-900 shadow-md transform scale-[1.02]' 
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50 text-slate-700 hover:shadow-sm'
                  }`}
                >
                  <span className="font-semibold text-lg">{option}</span>
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isSelected ? 'border-indigo-500 bg-indigo-500' : 'border-slate-300 group-hover:border-indigo-400'
                  }`}>
                    {isSelected && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2.5 h-2.5 rounded-full bg-white" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 sm:p-8 border-t border-slate-100 bg-white flex justify-end">
          <button
            onClick={() => handleNextQuestion(false)}
            disabled={!hasSelected}
            className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
              hasSelected 
                ? 'bg-slate-900 hover:bg-indigo-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isLastQuestion ? 'Yakunlash' : 'Keyingi savol'}
            {!isLastQuestion && <ChevronRight size={24} />}
          </button>
        </div>
      </motion.div>
    );
  };

  const renderResult = () => {
    if (!activeSubject) return null;
    
    const total = activeSubject.questions.length;
    const percentage = Math.round((score / total) * 100);
    
    let message = '';
    let colorClass = '';
    
    if (percentage >= 80) {
      message = "Ajoyib natija! Siz haqiqiy eksertsiz.";
      colorClass = "text-emerald-500";
    } else if (percentage >= 50) {
      message = "Yaxshi, lekin yanada yaxshilash mumkin.";
      colorClass = "text-amber-500";
    } else {
      message = "Ko'proq o'qish kerak. Taslim bo'lmang!";
      colorClass = "text-red-500";
    }

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-3xl bg-white rounded-[2rem] shadow-2xl p-8 sm:p-12 text-center border border-slate-100"
      >
        <motion.div 
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
          className="w-28 h-28 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-8 shadow-inner border-4 border-white"
        >
          <Trophy size={56} className={colorClass} />
        </motion.div>
        
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Test yakunlandi!</h2>
        <p className="text-xl text-slate-500 mb-10 font-medium">{activeSubject.name} fani bo'yicha natijangiz</p>
        
        <div className="flex justify-center items-center gap-10 mb-12 bg-slate-50 py-8 rounded-3xl">
          <div className="text-center">
            <div className="text-6xl font-black text-slate-900 mb-2">{score}</div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">To'g'ri</div>
          </div>
          <div className="w-px h-20 bg-slate-200"></div>
          <div className="text-center">
            <div className="text-6xl font-black text-slate-300 mb-2">{total}</div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Jami</div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`inline-block px-8 py-4 rounded-2xl font-bold text-xl mb-12 shadow-sm ${colorClass.replace('text-', 'bg-').replace('500', '50')} ${colorClass}`}
        >
          {message}
        </motion.div>

        <div className="space-y-4 text-left mb-12">
          <h3 className="font-extrabold text-slate-900 text-2xl mb-6 flex items-center gap-2">
            <CheckCircle2 className="text-indigo-500" /> Javoblar tahlili
          </h3>
          {activeSubject.questions.map((q, idx) => {
            const userAnswer = selectedAnswers[idx];
            const isCorrect = userAnswer === q.correctAnswerIndex;
            const isTimeout = userAnswer === -1 || userAnswer === undefined;

            return (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                key={idx} 
                className={`flex gap-5 items-start p-6 rounded-2xl border ${isCorrect ? 'bg-emerald-50/50 border-emerald-100' : 'bg-red-50/50 border-red-100'}`}
              >
                <div className="mt-1 bg-white rounded-full p-1 shadow-sm">
                  {isCorrect ? (
                    <CheckCircle2 className="text-emerald-500" size={28} />
                  ) : (
                    <XCircle className="text-red-500" size={28} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800 mb-2 text-lg">{q.text}</p>
                  <p className="text-slate-600 font-medium">
                    Sizning javobingiz: <span className={`font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {isTimeout ? "Vaqt tugagan" : q.options[userAnswer]}
                    </span>
                  </p>
                  {!isCorrect && (
                    <p className="text-slate-600 font-medium mt-2">
                      To'g'ri javob: <span className="font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">{q.options[q.correctAnswerIndex]}</span>
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <button
          onClick={() => setView('dashboard')}
          className="bg-slate-900 hover:bg-indigo-600 text-white font-extrabold text-lg py-5 px-10 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 shadow-xl hover:shadow-2xl w-full sm:w-auto"
        >
          Bosh sahifaga qaytish
        </button>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 font-sans flex items-center justify-center p-4 sm:p-8 selection:bg-indigo-200 selection:text-indigo-900 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/30 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-200/30 blur-3xl pointer-events-none"></div>
      
      <div className="w-full h-full flex items-center justify-center relative z-10">
        <AnimatePresence mode="wait">
          {view === 'auth' && renderAuth()}
          {view === 'dashboard' && renderDashboard()}
          {view === 'quiz' && renderQuiz()}
          {view === 'result' && renderResult()}
        </AnimatePresence>
      </div>
    </div>
  );
}
