import { Mail, MessageSquare, Phone, HeadphonesIcon } from 'lucide-react';

function Contact() {
  return (
    <div className="min-h-screen relative pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Background Blobs */}
      <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none animate-blob"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-brand-lightgreen/10 rounded-full blur-[100px] pointer-events-none animate-blob" style={{animationDelay: '3s'}}></div>

      <div className="max-w-6xl mx-auto relative z-10 animate-fade-in-up">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white border-solid text-blue-600 font-semibold text-sm mb-6 shadow-sm">
            <HeadphonesIcon size={16} /> 24/7 Support Team
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-800 tracking-tight mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-slate-600 font-medium max-w-2xl mx-auto">
            We're here to help you navigate your agricultural journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-[2rem] p-8 flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-brand-green/10 rounded-3xl flex items-center justify-center text-brand-green mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-2">Email Us</h3>
              <p className="text-slate-500 font-medium">support@farmempower.com</p>
            </div>
            
            <div className="glass-card rounded-[2rem] p-8 flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                <Phone size={32} />
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-2">Call Us</h3>
              <p className="text-slate-500 font-medium">+1 (800) 123-FARM</p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2rem] p-8 text-white shadow-[0_20px_40px_rgba(15,23,42,0.15)] text-center relative overflow-hidden group">
              <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-2xl group-hover:bg-blue-400/30 transition-all"></div>
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-white mb-6 mx-auto border border-white/10 shadow-inner">
                  <MessageSquare size={32} />
                </div>
                <h3 className="text-xl font-black mb-2">Live Chat</h3>
                <p className="text-slate-400 text-sm mb-8 font-medium">Our support team is available 24/7 to assist you.</p>
                <button className="w-full py-4 bg-white text-slate-900 font-bold rounded-xl hover:scale-[1.02] transition-transform shadow-[0_8px_20px_rgba(255,255,255,0.1)]">
                  Start Chat Session
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="glass-card rounded-[2rem] p-8 md:p-12 h-full">
              <h2 className="text-3xl font-black text-slate-800 mb-8">Send us a Message</h2>
              
              <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully! Our team will get back to you shortly.'); }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input type="text" placeholder="Jane Doe" required 
                      className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 placeholder:text-slate-400 font-medium" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input type="email" placeholder="jane@example.com" required 
                      className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 placeholder:text-slate-400 font-medium" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                  <select className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 font-medium appearance-none">
                    <option>General Inquiry</option>
                    <option>Support - Farmer Portal</option>
                    <option>Support - Investor Portal</option>
                    <option>Partnership</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  <textarea rows="6" placeholder="How can we help you?" required 
                    className="w-full px-5 py-4 glass-input rounded-xl text-slate-800 placeholder:text-slate-400 font-medium resize-none"></textarea>
                </div>
                
                <button type="submit" className="w-full py-5 mt-4 btn-primary rounded-2xl text-lg font-bold flex justify-center items-center gap-2">
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;
