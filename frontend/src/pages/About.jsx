import { ShieldCheck, Target, TrendingUp, Leaf } from 'lucide-react';

function About() {
  return (
    <div className="min-h-screen relative pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Background Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-lightgreen/20 rounded-full blur-[120px] pointer-events-none animate-blob"></div>
      <div className="fixed bottom-[-10%] right-[10%] w-[30%] h-[30%] bg-brand-gold/10 rounded-full blur-[100px] pointer-events-none animate-blob" style={{animationDelay: '2s'}}></div>

      <div className="max-w-4xl mx-auto relative z-10 animate-fade-in-up">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white border-solid text-brand-green font-semibold text-sm mb-6 shadow-sm">
            <Leaf size={16} /> Our Mission
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tight mb-6">
            About <span className="gradient-text">AI Powered Agricultural Platform</span>
          </h1>
          <p className="text-xl text-slate-600 font-medium max-w-2xl mx-auto">
            Bridging the gap between agricultural potential and vital capital.
          </p>
        </div>

        <div className="glass-card rounded-[2.5rem] p-8 md:p-14 border border-white/60 relative overflow-hidden group">
          {/* Decorative blur */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-brand-green/5 blur-3xl rounded-full group-hover:bg-brand-green/10 transition-all duration-700"></div>
          
          <div className="relative z-10 text-lg leading-relaxed text-slate-600 space-y-6">
            <p className="font-medium text-slate-700 text-xl text-center mb-12">
              <strong className="text-slate-800 font-black">AI Powered Agricultural Platform</strong> is a sophisticated two-sided marketplace designed to solve one of agriculture's biggest hurdles: access to tailored funding.
            </p>
            
            <div className="my-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/60 shadow-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-2">
                <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="text-brand-green" size={32} />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-3">Smart Matching</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">Proprietary Scikit-Learn Matchmaking algorithm pairs the right investors with the right farms.</p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/60 shadow-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-2">
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-3">Risk Mitigated</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">We analyze historical yield, environmental impact, and crop types to protect investments.</p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/60 shadow-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-2">
                <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center mb-6">
                  <TrendingUp className="text-brand-gold" size={32} />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-3">Sustainable Returns</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">Promoting long-term growth and stability in the global agricultural sector.</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-[2rem] border border-slate-100 mt-12 text-center">
              <p className="mb-4">
                By leveraging advanced AI, our system ensures that investors are only paired with projects that match their specific risk tolerance and sector preferences.
              </p>
              <p>
                Whether you're a farmer looking to expand your organic soybean harvest, or an investor seeking stable, sustainable returns, AI Powered Agricultural Platform provides the transparency and intelligence you need to succeed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
