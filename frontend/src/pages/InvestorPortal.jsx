import { useState, useEffect } from 'react';
import { Target, TrendingUp, ShieldAlert, Loader2, DollarSign, Briefcase, ChevronRight, Activity } from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000';

function InvestorPortal() {
  const [investorId] = useState(1);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await fetch(`${API_URL}/matches/${investorId}`);
      if (response.ok) {
        const data = await response.json();
        setMatches(data.recommended_projects || []);
      }
    } catch (error) {
      console.error("Error fetching matches:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInvest = async (projectId) => {
    try {
      const response = await fetch(`${API_URL}/invest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_id: projectId,
          investor_id: investorId,
          amount: 5000 
        })
      });
      
      if (response.ok) {
        alert("Investment successful! Thank you for empowering farmers.");
        fetchMatches(); 
      } else {
        const err = await response.json();
        alert(`Investment failed: ${err.detail}`);
      }
    } catch (error) {
      console.error("Error investing:", error);
      alert("Error processing investment.");
    }
  };

  return (
    <div className="min-h-screen relative pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Background Blobs */}
      <div className="fixed top-[15%] left-[-15%] w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none animate-blob"></div>
      <div className="fixed bottom-[-15%] right-[-15%] w-[50%] h-[50%] bg-slate-800/10 rounded-full blur-[120px] pointer-events-none animate-blob" style={{animationDelay: '3s'}}></div>

      <div className="max-w-7xl mx-auto relative z-10 animate-fade-in-up">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm mb-3 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100 shadow-sm">
              <Briefcase size={16} /> Investor Dashboard
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tight">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-slate-800">Jane.</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
             <div className="text-right">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Portfolio</p>
                <p className="text-2xl font-black text-slate-800">$100,000</p>
             </div>
             <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-slate-800 flex items-center justify-center text-white shadow-lg">
                <Activity size={24} />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Profile */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-[2rem] p-8 border border-white/60 relative overflow-hidden group">
              <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-700"></div>
              
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3 relative z-10">
                <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600 shadow-inner">
                  <Target size={20} />
                </div>
                Your Profile
              </h2>
              
              <div className="space-y-3 relative z-10">
                <div className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-[1.5rem] shadow-[0_15px_30px_rgba(15,23,42,0.2)] text-white transform hover:scale-[1.03] transition-transform duration-300">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Available Budget</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black tracking-tight">$100,000</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-5 bg-white/60 backdrop-blur-sm rounded-[1.5rem] border border-white/80 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                      <TrendingUp size={16} className="text-blue-500" />
                      <span className="text-xs font-bold uppercase tracking-wider">Preferred</span>
                    </div>
                    <span className="font-black text-lg text-slate-800">Wheat</span>
                  </div>

                  <div className="p-5 bg-white/60 backdrop-blur-sm rounded-[1.5rem] border border-white/80 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                      <ShieldAlert size={16} className="text-blue-500" />
                      <span className="text-xs font-bold uppercase tracking-wider">Risk</span>
                    </div>
                    <span className="font-black text-lg text-slate-800">Moderate</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-4 bg-white/80 backdrop-blur-md border border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-600 font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 group/btn relative z-10">
                Edit Preferences <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="bg-blue-600 rounded-[2rem] p-8 text-white shadow-[0_20px_40px_rgba(37,99,235,0.25)] relative overflow-hidden">
              {/* Decorative rings */}
              <div className="absolute top-[-20%] right-[-10%] w-40 h-40 border-4 border-white/20 rounded-full blur-[2px]"></div>
              <div className="absolute bottom-[-20%] left-[-10%] w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
              
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2 relative z-10">
                <DollarSign /> Portfolio Status
              </h2>
              <p className="text-blue-100 text-sm leading-relaxed font-medium relative z-10">
                You currently have active investments matching your preferences. Keep exploring high-yield opportunities to maximize your impact.
              </p>
            </div>
          </aside>

          {/* AI Matches */}
          <main className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-3">AI-Recommended Opportunities</h2>
              <p className="text-slate-500 font-medium max-w-2xl text-lg">
                Our advanced matching engine has analyzed hundreds of projects. Here are your top matches based on your risk profile.
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center py-32">
                <div className="bg-white/80 p-6 rounded-3xl shadow-xl border border-white">
                   <Loader2 className="animate-spin text-blue-600" size={48} />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matches.length > 0 ? (
                  matches.map((match, idx) => {
                    const progress = Math.min(100, (match.project.funding_secured / match.project.funding_required) * 100);
                    const displayScore = Math.max(0, Math.min(100, Math.round(match.match_score)));

                    return (
                      <div key={idx} className="glass-card rounded-[2rem] p-8 flex flex-col h-full group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-white/80 hover:border-blue-200">
                        
                        {/* Match Badge */}
                        <div className="absolute top-6 right-6 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs font-black px-4 py-2 rounded-full z-10 shadow-lg shadow-blue-500/30 border border-blue-400/30 flex items-center gap-1">
                          <Target size={12} /> {displayScore}% MATCH
                        </div>

                        <div className="mb-4 pr-24">
                           <div className="inline-flex px-3 py-1 bg-blue-50/50 text-blue-700 text-[10px] font-black rounded-full border border-blue-100 uppercase tracking-widest mb-3 shadow-inner">
                              {match.project.crop_type}
                            </div>
                           <h3 className="text-2xl font-black text-slate-800 mb-2 leading-tight group-hover:text-blue-600 transition-colors">{match.project.title}</h3>
                        </div>
                        
                        <p className="text-slate-500 text-sm mb-8 line-clamp-3 flex-grow font-medium leading-relaxed">{match.project.description}</p>
                        
                        <div className="grid grid-cols-2 gap-3 mb-8">
                          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100/80 shadow-sm transition-transform hover:scale-105">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Target Goal</span>
                            <span className="font-black text-slate-800 text-xl tracking-tight">${match.project.funding_required.toLocaleString()}</span>
                          </div>
                          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100/80 shadow-sm transition-transform hover:scale-105">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Land Size</span>
                            <span className="font-black text-slate-800 text-xl tracking-tight">{match.project.land_size_acres} <span className="text-sm font-bold text-slate-500">Ac</span></span>
                          </div>
                        </div>

                        <div className="mb-8 bg-slate-50 p-6 rounded-[1.5rem] border border-slate-100 shadow-inner relative overflow-hidden">
                          <div className="flex justify-between items-end mb-3 relative z-10">
                            <div>
                               <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Currently Raised</span>
                               <span className="font-black text-slate-800 text-2xl tracking-tight">${match.project.funding_secured.toLocaleString()}</span>
                            </div>
                            <div className="text-right">
                               <span className="font-black text-blue-600 text-xl">{progress.toFixed(0)}%</span>
                            </div>
                          </div>
                          <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden relative z-10">
                            <div className="bg-gradient-to-r from-blue-500 to-blue-400 h-full rounded-full transition-all duration-1000 ease-out" style={{width: `${progress}%`}}></div>
                          </div>
                        </div>
                        
                        <button 
                          className="w-full py-4.5 btn-investor rounded-[1.25rem] text-lg font-bold shadow-[0_10px_25px_rgba(15,23,42,0.25)] flex justify-center items-center gap-2 group/invest"
                          onClick={() => handleInvest(match.project.id)}
                        >
                          Invest $5,000 <ChevronRight size={20} className="group-hover/invest:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    )
                  })
                ) : (
                  <div className="col-span-2 glass-card rounded-[2.5rem] p-20 text-center border-dashed border-2 border-slate-200 shadow-sm flex flex-col items-center justify-center">
                    <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <Target className="text-blue-500" size={48} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-800 mb-3 tracking-tight">No Matches Found</h3>
                    <p className="text-slate-500 font-medium text-lg max-w-md">We couldn't find any projects matching your criteria at the moment. Please check back later or adjust your preferences.</p>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default InvestorPortal;
