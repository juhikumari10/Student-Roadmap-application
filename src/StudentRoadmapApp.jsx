import React, { useState, useEffect } from 'react';

// --- DATABASE ENGINE ---
const careerData = {
  'Software Engineer': {
    roadmap: ['Data Structures', 'Algorithms', 'System Design', 'API Architecture', 'Cloud Infrastructure'],
    books: ['Cracking the Coding Interview', 'Clean Code', 'Designing Data-Intensive Applications'],
    youtube: ['https://youtube.com/@neetcode', 'https://youtube.com/@frontendmasters'],
    interviewQuestions: Array.from({ length: 20 }, (_, i) => `Software Engineering Question ${i + 1}: Technical concept deep dive.`)
  },
  'Data Scientist': {
    roadmap: ['Linear Algebra', 'Statistics', 'Pandas & NumPy', 'Machine Learning', 'Deep Learning'],
    books: ['Hands-On Machine Learning', 'Python for Data Analysis', 'Deep Learning with PyTorch'],
    youtube: ['https://youtube.com/@statquest', 'https://youtube.com/@krishnaik06'],
    interviewQuestions: Array.from({ length: 20 }, (_, i) => `Data Science Question ${i + 1}: Modeling and data strategy.`)
  },
  'Cybersecurity Analyst': {
    roadmap: ['Network Security', 'Cryptography', 'Vulnerability Assessment', 'Incident Response', 'IAM'],
    books: ['Security+ Certification Guide', 'The Web Application Hacker\'s Handbook'],
    youtube: ['https://youtube.com/@NetworkChuck', 'https://youtube.com/@DavidBombal'],
    interviewQuestions: Array.from({ length: 20 }, (_, i) => `Cybersecurity Question ${i + 1}: Threat mitigation and defense.`)
  }
};

const StudentRoadmapApp = () => {
  // --- STATE ---
  const [user, setUser] = useState(null); // null = logged out
  const [goal, setGoal] = useState('Software Engineer');
  const [activeTab, setActiveTab] = useState('roadmap');
  const [progress, setProgress] = useState({}); // { 'Software Engineer': { 'Data Structures': true } }
  
  // Interview State
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showReport, setShowReport] = useState(false);

  // --- LOGIC ---
  const toggleStep = (step) => {
    setProgress(prev => ({
      ...prev,
      [goal]: { ...prev[goal], [step]: !prev[goal]?.[step] }
    }));
  };

  const handleFinishInterview = () => setShowReport(true);

  const calculateScore = () => {
    const total = careerData[goal].interviewQuestions.length;
    const answered = Object.keys(answers).length;
    return Math.round((answered / total) * 100);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
            <span className="text-xl font-bold tracking-tight">Student<span className="text-indigo-600">Path</span></span>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <button onClick={() => setUser(null)} className="text-sm font-semibold text-slate-600 hover:text-red-600">Logout</button>
            ) : (
              <button onClick={() => setUser({ name: 'Student' })} className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition">Login</button>
            )}
          </div>
        </div>
      </nav>

      {!user ? (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
          <h1 className="text-5xl font-extrabold mb-6">Your career starts here.</h1>
          <p className="text-xl text-slate-500 mb-8">Access 30+ mock questions, roadmaps, and project guides.</p>
          <button onClick={() => setUser({ name: 'Student' })} className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-600 transition">Get Started Now</button>
        </div>
      ) : (
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1 space-y-6">
              <select onChange={(e) => { setGoal(e.target.value); setShowReport(false); }} className="w-full p-4 bg-white border border-slate-200 rounded-2xl font-bold shadow-sm outline-none focus:ring-2 focus:ring-indigo-500">
                {Object.keys(careerData).map(job => <option key={job}>{job}</option>)}
              </select>
              <nav className="space-y-2">
                {['roadmap', 'interview', 'projects', 'resources'].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === tab ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-100'}`}>
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </aside>

            <section className="lg:col-span-3 bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
              {activeTab === 'roadmap' && (
                <div>
                  <h3 className="text-2xl font-bold mb-6">Learning Path: {goal}</h3>
                  <div className="space-y-4">
                    {careerData[goal].roadmap.map((step) => (
                      <div key={step} onClick={() => toggleStep(step)} className={`flex items-center p-4 rounded-2xl border cursor-pointer transition ${progress[goal]?.[step] ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50 border-slate-100'}`}>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 ${progress[goal]?.[step] ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300'}`}>
                          {progress[goal]?.[step] && '✓'}
                        </div>
                        <span className="font-semibold">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'interview' && (
                <div>
                  {!showReport ? (
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold text-indigo-700">Mock Interview</h3>
                        <span className="text-sm font-mono bg-slate-100 px-3 py-1 rounded-full">{currentQIndex + 1} / {careerData[goal].interviewQuestions.length}</span>
                      </div>
                      <p className="text-lg mb-6 p-6 bg-slate-900 text-white rounded-2xl">{careerData[goal].interviewQuestions[currentQIndex]}</p>
                      <textarea 
                        onChange={(e) => setAnswers({...answers, [currentQIndex]: e.target.value})} 
                        className="w-full p-4 border border-slate-200 rounded-2xl h-32 focus:ring-2 focus:ring-indigo-500 outline-none" 
                        placeholder="Type your answer here..."
                      />
                      <div className="flex gap-4 mt-6">
                        {currentQIndex > 0 && <button onClick={() => setCurrentQIndex(prev => prev - 1)} className="px-6 py-2 rounded-full border border-slate-200">Previous</button>}
                        {currentQIndex < careerData[goal].interviewQuestions.length - 1 ? (
                          <button onClick={() => setCurrentQIndex(prev => prev + 1)} className="bg-indigo-600 text-white px-6 py-2 rounded-full">Next Question</button>
                        ) : (
                          <button onClick={handleFinishInterview} className="bg-emerald-600 text-white px-6 py-2 rounded-full">Finish Interview</button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <h3 className="text-3xl font-bold mb-4">Interview Report</h3>
                      <div className="text-6xl font-black text-indigo-600 mb-4">{calculateScore()}%</div>
                      <p className="text-slate-500 mb-8">Overall performance score based on structured responses.</p>
                      <button onClick={() => setShowReport(false)} className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold">Retry Interview</button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'resources' && (
                <div>
                  <h3 className="text-2xl font-bold mb-6">Curated Resources</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-2xl">
                      <h4 className="font-bold mb-4">📚 Recommended Books</h4>
                      <ul className="space-y-2 text-indigo-600">
                        {careerData[goal].books.map(book => <li key={book} className="hover:underline cursor-pointer">{book}</li>)}
                      </ul>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-2xl">
                      <h4 className="font-bold mb-4">▶️ YouTube Channels</h4>
                      <ul className="space-y-2 text-indigo-600">
                        {careerData[goal].youtube.map(link => <li key={link}><a href={link} target="_blank" rel="noreferrer" className="hover:underline">{link.split('/').pop()}</a></li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      )}
    </div>
  );
};

export default StudentRoadmapApp;