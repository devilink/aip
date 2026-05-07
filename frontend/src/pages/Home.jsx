import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, Sprout, TrendingUp, ShieldCheck, Smartphone, Leaf } from 'lucide-react';

function Home() {
    const navigate = useNavigate();
    const [role, setRole] = useState('farmer');
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('mobile');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (mobile.length < 10) {
            setError('Please enter a valid mobile number');
            setLoading(false);
            return;
        }

        setTimeout(() => {
            setStep('otp');
            setLoading(false);
        }, 1000);
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (otp.length < 6) {
            setError('Please enter a valid OTP');
            setLoading(false);
            return;
        }

        setTimeout(() => {
            setLoading(false);
            if (role === 'farmer') {
                navigate('/farmer');
            } else {
                navigate('/investor');
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 pt-24 pb-12">
            {/* Animated Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-lightgreen/20 rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[100px] animate-blob" style={{animationDelay: '2s'}}></div>
            <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-brand-gold/10 rounded-full blur-[80px] animate-blob" style={{animationDelay: '4s'}}></div>

            <div className="w-full max-w-5xl z-10 animate-fade-in-up">
                
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white border-solid text-brand-green font-semibold text-sm mb-6 shadow-sm">
                        <Leaf size={16} className="animate-pulse-slow" /> Sustainable Agriculture Platform
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight mb-6 leading-tight">
                        Cultivating the <br className="hidden md:block"/>
                        <span className="gradient-text">Future of Farming</span>
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
                        Connect directly with investors, secure funding for your crops, and join a community dedicated to sustainable agricultural growth.
                    </p>
                </div>

                    <div className="glass-card rounded-[2.5rem] flex flex-col lg:flex-row shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/60">
                    {/* Left Side: Visuals & Info */}
                    <div className={`w-full lg:w-1/2 p-8 md:p-12 text-white flex flex-col justify-between transition-all duration-700 relative overflow-hidden ${role === 'farmer' ? 'bg-gradient-to-br from-brand-green to-brand-darkgreen' : 'bg-gradient-to-br from-slate-800 to-slate-900'}`}>
                        {/* Overlay pattern */}
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[size:32px_32px]"></div>
                        
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold mb-8 border border-white/30 shadow-lg">
                                {role === 'farmer' ? <Sprout size={16} /> : <TrendingUp size={16} />}
                                {role === 'farmer' ? 'For Farmers' : 'For Investors'}
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
                                {role === 'farmer' ? 'Grow Your Legacy' : 'Invest in Impact'}
                            </h2>
                            <p className="text-white/80 leading-relaxed text-base font-medium">
                                {role === 'farmer'
                                    ? 'Access the capital you need to scale operations, implement sustainable practices, and maximize your yield.'
                                    : 'Discover high-potential agricultural projects and build a portfolio that empowers the next generation of farming.'}
                            </p>
                        </div>

                        <div className="relative z-10 mt-12 space-y-4">
                            <div className="flex items-center gap-4 text-sm font-medium text-white/90 bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10">
                                <div className="bg-white/20 p-2.5 rounded-xl shadow-inner shrink-0"><ShieldCheck size={20} /></div>
                                <span>Bank-grade secure transactions</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm font-medium text-white/90 bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10">
                                <div className="bg-white/20 p-2.5 rounded-xl shadow-inner shrink-0"><Smartphone size={20} /></div>
                                <span>Seamless mobile experience</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="w-full lg:w-1/2 p-8 md:p-12 bg-white/40 backdrop-blur-sm relative">

                        {/* Role Toggle */}
                        <div className="flex bg-slate-200/50 p-1.5 rounded-2xl mb-10 backdrop-blur-md border border-white/50 shadow-inner">
                            <button
                                onClick={() => { setRole('farmer'); setStep('mobile'); setOtp(''); }}
                                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${role === 'farmer' ? 'bg-white text-brand-green shadow-md scale-[1.02]' : 'text-slate-500 hover:text-brand-green'}`}
                            >
                                I am a Farmer
                            </button>
                            <button
                                onClick={() => { setRole('investor'); setStep('mobile'); setOtp(''); }}
                                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${role === 'investor' ? 'bg-white text-slate-800 shadow-md scale-[1.02]' : 'text-slate-500 hover:text-slate-800'}`}
                            >
                                I am an Investor
                            </button>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-3xl font-black text-slate-800 mb-3 tracking-tight">
                                {step === 'mobile' ? 'Welcome Back.' : 'Verify Access'}
                            </h3>
                            <p className="text-slate-500 font-medium">
                                {step === 'mobile'
                                    ? 'Enter your mobile number to securely sign in or create an account.'
                                    : `We sent a secure code to +91 ${mobile}`}
                            </p>
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 font-medium text-sm p-4 rounded-2xl mb-6 flex items-center gap-3 border border-red-100 shadow-sm animate-fade-in-up">
                                <ShieldCheck className="text-red-500" size={20}/> {error}
                            </div>
                        )}

                        {step === 'mobile' ? (
                            <form onSubmit={handleSendOtp} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Mobile Number</label>
                                    <div className="relative">
                                        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold bg-slate-100 px-2 py-1 rounded-md">+91</span>
                                        <input
                                            type="tel"
                                            placeholder="98765 43210"
                                            value={mobile}
                                            onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                            className="w-full pl-20 pr-5 py-4 glass-input rounded-2xl text-lg font-medium text-slate-800 placeholder:text-slate-400"
                                            required
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading || mobile.length < 10}
                                    className={`w-full py-4 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${loading || mobile.length < 10
                                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                        : role === 'farmer' ? 'btn-primary' : 'btn-investor'
                                        }`}
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : 'Continue securely'}
                                    {!loading && <ArrowRight size={20} />}
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleVerifyOtp} className="space-y-6 animate-fade-in-up">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Enter Secure OTP</label>
                                    <input
                                        type="text"
                                        placeholder="• • • • • •"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                        className="w-full text-center text-3xl tracking-[0.5em] font-black py-4 glass-input rounded-2xl text-slate-800 placeholder:text-slate-300"
                                        autoFocus
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={loading || otp.length < 6}
                                    className={`w-full py-4 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${loading || otp.length < 6
                                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                                        : role === 'farmer' ? 'btn-primary' : 'btn-investor'
                                        }`}
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : 'Verify & Access Portal'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStep('mobile')}
                                    className="w-full text-sm font-semibold text-slate-500 hover:text-slate-800 mt-4 transition-colors"
                                >
                                    Change Mobile Number
                                </button>
                            </form>
                        )}

                        <div className="mt-10 text-center">
                            <p className="text-xs text-slate-400 font-medium">
                                By proceeding, you agree to AI Powered Agricultural Platform's <br/>
                                <a href="#" className="text-brand-green hover:underline">Terms of Service</a> and <a href="#" className="text-brand-green hover:underline">Privacy Policy</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
