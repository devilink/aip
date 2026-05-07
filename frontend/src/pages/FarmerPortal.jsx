import { useState, useEffect } from 'react';
import { Sprout, MapPin, Briefcase, Plus, Loader2, Leaf, ArrowRight, Activity } from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000';

function FarmerPortal() {
  const [farmerId] = useState(1); 
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', crop_type: 'Wheat', 
    land_size_acres: 50, funding_required: 10000, 
    duration_months: 6, historical_yield_score: 5,
    environmental_score: 5, risk_factor: 3
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch(`${API_URL}/projects`);
      if (response.ok) {
        const data = await response.json();
        setProjects(data.filter(p => p.farmer_id === farmerId));
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, farmer_id: farmerId })
      });
      if (response.ok) {
        alert("Project created successfully!");
        setShowForm(false);
        fetchProjects();
      }
    } catch (error) {
      alert("Error creating project.");
    }
  };

  return (
    <div className="min-h-screen relative pt-28 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Background Blobs */}
      <div className="fixed top-[15%] left-[-15%] w-[60%] h-[60%] bg-brand-lightgreen/10 rounded-full blur-[140px] pointer-events-none animate-blob"></div>
      <div className="fixed bottom-[-15%] right-[-15%] w-[50%] h-[50%] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none animate-blob" style={{animationDelay: '3s'}}></div>

      <div className="max-w-7xl mx-auto relative z-10 animate-fade-in-up">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-brand-green font-bold text-sm mb-3 bg-brand-green/10 px-4 py-1.5 rounded-full border border-brand-green/20 shadow-sm">
              <Leaf size={16} /> Farmer Dashboard
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tight">
              Welcome back, <span className="gradient-text">John.</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
             <div className="text-right">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Active Land</p>
                <p className="text-2xl font-black text-slate-800">120 <span className="text-sm text-slate-500">Acres</span></p>
             </div>
             <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-green to-brand-darkgreen flex items-center justify-center text-white shadow-lg">
                <Activity size={24} />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-[2rem] p-8 border border-white/60 relative overflow-hidden group">
              <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-gradient-to-br from-brand-green/10 to-transparent rounded-full blur-2xl group-hover:bg-brand-green/20 transition-all duration-700"></div>

              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3 relative z-10">
                <div className="p-2.5 bg-brand-green/10 rounded-xl text-brand-green shadow-inner">
                  <Sprout size={20} />
                </div>
                Your Profile
              </h2>
              
              <div className="space-y-3 relative z-10">
                <div className="p-6 bg-gradient-to-br from-brand-green to-brand-darkgreen rounded-[1.5rem] shadow-[0_15px_30px_rgba(16,185,129,0.2)] text-white transform hover:scale-[1.03] transition-transform duration-300">
                  <span className="block text-xs font-bold text-white/80 uppercase tracking-wider mb-2">Total Active Projects</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black tracking-tight">{projects.length}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-5 bg-white/60 backdrop-blur-sm rounded-[1.5rem] border border-white/80 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                      <MapPin size={16} className="text-brand-green"/>
                      <span className="text-xs font-bold uppercase tracking-wider">Location</span>
                    </div>
                    <span className="font-black text-lg text-slate-800 tracking-tight">Iowa, USA</span>
                  </div>

                  <div className="p-5 bg-white/60 backdrop-blur-sm rounded-[1.5rem] border border-white/80 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                      <Briefcase size={16} className="text-brand-green"/>
                      <span className="text-xs font-bold uppercase tracking-wider">Experience</span>
                    </div>
                    <span className="font-black text-lg text-slate-800 tracking-tight">10 Years</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 py-4 bg-white/80 backdrop-blur-md border border-slate-200 hover:border-brand-green hover:text-brand-green text-slate-600 font-bold rounded-xl transition-all shadow-sm relative z-10">
                Edit Profile Settings
              </button>
            </div>
            
            <button 
              className={`w-full py-5 font-bold text-lg rounded-[1.25rem] flex items-center justify-center gap-3 transition-all shadow-[0_10px_25px_rgba(16,185,129,0.25)] hover:scale-[1.02] ${showForm ? 'bg-white border-2 border-rose-200 text-rose-500 hover:bg-rose-50 shadow-none hover:scale-100' : 'btn-primary'}`}
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? "Cancel Project Creation" : <><Plus size={22} /> List New Project</>}
            </button>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-8">
            {showForm ? (
              <div className="glass-card rounded-[2rem] p-8 md:p-12 animate-fade-in-up border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
                <div className="mb-10">
                  <h2 className="text-3xl font-black text-slate-800 mb-3 tracking-tight">Create New Project</h2>
                  <p className="text-slate-500 font-medium text-lg">List your upcoming crop to secure funding from verified investors.</p>
                </div>
                
                <form onSubmit={handleCreateProject} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Project Title</label>
                    <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                      className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 placeholder:text-slate-400 font-medium" placeholder="e.g. Summer Wheat Expansion 2026" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                    <textarea rows="4" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                      className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 placeholder:text-slate-400 font-medium resize-none" placeholder="Describe your farming methods and goals..."></textarea>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Crop Type</label>
                      <select value={formData.crop_type} onChange={e => setFormData({...formData, crop_type: e.target.value})}
                        className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 font-medium appearance-none bg-white">
                        <option>Wheat</option>
                        <option>Corn</option>
                        <option>Soybeans</option>
                        <option>Cotton</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Land Size (Acres)</label>
                      <input type="number" required value={formData.land_size_acres} onChange={e => setFormData({...formData, land_size_acres: Number(e.target.value)})}
                        className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 font-medium" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Funding Goal (USD)</label>
                      <input type="number" required value={formData.funding_required} onChange={e => setFormData({...formData, funding_required: Number(e.target.value)})}
                        className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 font-medium" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Duration (Months)</label>
                      <input type="number" required value={formData.duration_months} onChange={e => setFormData({...formData, duration_months: Number(e.target.value)})}
                        className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 font-medium" />
                    </div>
                  </div>
                  
                  <button type="submit" className="w-full py-5 mt-8 btn-primary rounded-2xl text-lg font-bold flex justify-center items-center gap-2 group">
                    Publish Project <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-8 animate-fade-in-up">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-3xl font-black text-slate-800 tracking-tight">Your Active Projects</h2>
                </div>

                {loading ? (
                  <div className="flex justify-center py-32">
                    <div className="bg-white/80 p-6 rounded-3xl shadow-xl border border-white">
                       <Loader2 className="animate-spin text-brand-green" size={48} />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6">
                    {projects.length > 0 ? (
                      projects.map((proj, idx) => {
                        const progress = Math.max(0, Math.min(100, (proj.funding_secured / proj.funding_required) * 100));
                        return (
                          <div key={idx} className="glass-card rounded-[2rem] p-8 md:p-10 flex flex-col xl:flex-row gap-10 items-center group relative overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-white/80">
                            {/* Decorative background glow inside card */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-lightgreen/5 rounded-full blur-3xl group-hover:bg-brand-lightgreen/10 transition-colors"></div>

                            <div className="flex-grow w-full relative z-10">
                              <div className="flex flex-wrap items-center gap-3 mb-5">
                                <div className="px-4 py-1.5 bg-brand-green/10 border border-brand-green/20 text-brand-green text-[10px] font-black rounded-full uppercase tracking-widest shadow-sm">
                                  {proj.status}
                                </div>
                                <div className="px-4 py-1.5 bg-slate-100 text-slate-600 text-[10px] font-black rounded-full border border-slate-200 uppercase tracking-widest">
                                  {proj.crop_type}
                                </div>
                              </div>

                              <h3 className="text-3xl font-black text-slate-800 mb-4 tracking-tight group-hover:text-brand-green transition-colors">{proj.title}</h3>
                              <p className="text-slate-500 text-base mb-8 font-medium leading-relaxed max-w-2xl">{proj.description}</p>
                              
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100/80 shadow-sm">
                                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Target</span>
                                  <span className="font-black text-slate-800 text-xl">${proj.funding_required.toLocaleString()}</span>
                                </div>
                                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100/80 shadow-sm">
                                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Secured</span>
                                  <span className="font-black text-brand-green text-xl">${proj.funding_secured.toLocaleString()}</span>
                                </div>
                                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100/80 shadow-sm">
                                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Size</span>
                                  <span className="font-black text-slate-800 text-xl">{proj.land_size_acres} <span className="text-sm text-slate-500">Ac</span></span>
                                </div>
                                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100/80 shadow-sm">
                                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Duration</span>
                                  <span className="font-black text-slate-800 text-xl">{proj.duration_months} <span className="text-sm text-slate-500">Mo</span></span>
                                </div>
                              </div>
                            </div>

                            {/* Progress Circle / Bar area for larger screens */}
                            <div className="w-full xl:w-72 bg-gradient-to-br from-slate-50 to-white rounded-[1.5rem] p-8 border border-slate-100 flex flex-col justify-center items-center relative z-10 shadow-inner flex-shrink-0">
                              <div className="text-center mb-6">
                                <span className="block text-5xl font-black text-slate-800 tracking-tighter">{progress.toFixed(0)}%</span>
                                <span className="text-xs font-black text-brand-green uppercase tracking-widest mt-2 block bg-brand-green/10 py-1 px-3 rounded-full">Funded</span>
                              </div>
                              <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden shadow-inner">
                                <div className="bg-gradient-to-r from-brand-green to-brand-lightgreen h-full rounded-full transition-all duration-1000 ease-out" style={{width: `${progress}%`}}></div>
                              </div>
                            </div>

                          </div>
                        )
                      })
                    ) : (
                      <div className="glass-card rounded-[2.5rem] p-20 text-center border-dashed border-2 border-slate-200 shadow-sm flex flex-col items-center justify-center">
                        <div className="w-24 h-24 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                          <Sprout className="text-brand-green" size={48} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-800 mb-3 tracking-tight">No Projects Listed</h3>
                        <p className="text-slate-500 font-medium text-lg mb-8 max-w-md">Create your first project to start receiving investments from our global network.</p>
                        <button onClick={() => setShowForm(true)} className="btn-primary py-4 px-8 rounded-2xl inline-flex items-center gap-2 font-bold text-lg shadow-[0_10px_25px_rgba(16,185,129,0.25)]">
                          <Plus size={20} /> Create Project
                        </button>
                      </div>
                    )}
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

export default FarmerPortal;
