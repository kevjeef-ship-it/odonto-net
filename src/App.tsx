import { motion } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Calendar, 
  Clock, 
  User, 
  CheckCircle2, 
  ChevronRight, 
  Play, 
  Stethoscope, 
  Sparkles, 
  ShieldCheck 
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-medical-blue rounded-xl flex items-center justify-center">
            <Sparkles className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Dr. Smile</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-[14px] font-medium text-slate-600">
          <a href="#home" className="text-medical-blue hover:text-medical-dark transition-colors">Home</a>
          <a href="#about" className="hover:text-medical-blue transition-colors">About Us</a>
          <a href="#services" className="hover:text-medical-blue transition-colors">Services</a>
          <a href="#contact" className="hover:text-medical-blue transition-colors">Contact</a>
        </div>

        <button className="bg-medical-blue text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-medical-dark transition-all shadow-lg shadow-medical-blue/20">
          Book Now
        </button>
      </div>
    </nav>
  );
};

const SectionHeading = ({ badge, title, subtitle, centered = false }: { badge?: string, title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    {badge && (
      <span className="inline-block px-4 py-1.5 rounded-full bg-medical-light text-medical-blue text-xs font-bold mb-4 uppercase tracking-wider italic">
        {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 leading-tight mb-4">{title}</h2>
    {subtitle && <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
  </div>
);

export default function App() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    { title: "General Dentistry", icon: Stethoscope, desc: "Comprehensive checkups and treatments for all ages." },
    { title: "Teeth Whitening", icon: Sparkles, desc: "Professional brightening for a radiant, confident smile." },
    { title: "Dental Implants", icon: ShieldCheck, desc: "Advanced solutions to restore missing teeth permanently." },
    { title: "Dental Sealant", icon: CheckCircle2, desc: "Preventive care to protect teeth from decay and cavities." }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar Info */}
      <div className="bg-medical-blue text-white py-2 px-6 hidden lg:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[12px] font-medium tracking-wide">
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><Phone size={14} /> +1 (555) 000-0000</span>
            <span className="flex items-center gap-2"><Mail size={14} /> contact@drsmile.com</span>
            <span className="flex items-center gap-2"><MapPin size={14} /> 2484 Main St, NJ 45903</span>
          </div>
          <div className="flex gap-4 opacity-80">
            <Facebook size={14} />
            <Twitter size={14} />
            <Instagram size={14} />
          </div>
        </div>
      </div>

      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative pt-12 lg:pt-24 pb-20 overflow-hidden bg-medical-gray">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-medical-blue text-xs font-bold border border-slate-100 shadow-sm">
              <Sparkles size={14} />
              <span>Top-Notch Dental Care, Just for You</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-black text-slate-900 leading-[1] tracking-tight">
              Your <span className="text-medical-blue">Best Dental</span><br />
              Experience <span className="text-medical-dark italic">Awaits</span>
            </h1>

            <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-medical-blue text-white px-8 py-4 rounded-full font-bold text-sm shadow-xl shadow-medical-blue/30 hover:bg-medical-dark transition-all">
                Explore Our Services
              </button>
              <button className="flex items-center gap-3 px-6 py-4 rounded-full font-bold text-sm text-slate-700 hover:bg-white transition-all">
                <div className="w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-medical-blue">
                   <Play size={16} fill="currentColor" />
                </div>
                Watch Video
              </button>
            </div>

            {/* Appointment Widget (Mini Form) */}
            <div className="bg-white p-4 rounded-3xl shadow-xl border border-slate-100 hidden lg:grid grid-cols-4 gap-4 max-w-3xl mt-12">
              <div className="space-y-1 px-4 border-r border-slate-100">
                <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-2">
                  <User size={12} /> Name
                </label>
                <input type="text" placeholder="John Doe" className="text-sm font-semibold w-full focus:outline-none" />
              </div>
              <div className="space-y-1 px-4 border-r border-slate-100">
                <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-2">
                  <Phone size={12} /> Phone
                </label>
                <input type="text" placeholder="+1 (555)" className="text-sm font-semibold w-full focus:outline-none" />
              </div>
              <div className="space-y-1 px-4">
                <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-2">
                  <Calendar size={12} /> Date
                </label>
                <input type="text" placeholder="MM/DD/YYYY" className="text-sm font-semibold w-full focus:outline-none" />
              </div>
              <button className="bg-medical-blue text-white rounded-2xl font-bold text-xs uppercase tracking-wider py-4 hover:bg-medical-dark transition-colors">
                Book Fast
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative lg:block hidden"
          >
            <div className="relative z-10 rounded-[4rem] overflow-hidden aspect-[4/5] shadow-2xl scale-110">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1974&auto=format&fit=crop" 
                alt="Professional Dentist"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Abstract Shapes */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-medical-blue/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-medical-dark/5 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
             {/* Organic tooth-like shapes container for images */}
             <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  className="rounded-[3rem] overflow-hidden aspect-square shadow-xl rotate-[-5deg]"
                >
                  <img src="https://images.unsplash.com/photo-1593022356769-11f09a79a24a?q=80&w=2070&auto=format&fit=crop" alt="Clinic Interior" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
                <motion.div 
                  initial={{ y: -20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                  className="rounded-[3rem] overflow-hidden aspect-[4/5] shadow-xl translate-y-12"
                >
                   <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop" alt="Patient Smiling" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
             </div>
             {/* Stats Badge */}
             <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 z-20">
                <span className="block text-4xl font-black text-medical-blue mb-1">15+</span>
                <span className="text-xs uppercase tracking-widest font-bold text-slate-500">Years of Expertise</span>
             </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <SectionHeading 
              badge="About Us"
              title="A Wide Range of Services for Your Best Smile"
              subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
            />
            
            <div className="space-y-4 mb-10">
              {["Premium Dental Services You Can Trust", "Award-Winning Experts in Dental Care", "Dedicated Experts behind Every Smile"].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-6 h-6 rounded-full bg-medical-light flex items-center justify-center text-medical-blue group-hover:bg-medical-blue group-hover:text-white transition-all">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <button className="px-8 py-4 rounded-full bg-medical-blue text-white font-bold text-sm shadow-xl shadow-medical-blue/20 hover:scale-105 transition-transform">
              Learn More
            </button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-slate-900 text-white rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <SectionHeading 
              badge="Our Services"
              title="The Best Solutions for Your Dental Health"
              centered={false}
            />
            <button className="flex items-center gap-2 text-medical-blue font-bold text-sm bg-white/5 px-6 py-3 rounded-full mb-12 hover:bg-white/10 transition-colors uppercase tracking-widest">
              Explore All <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-[2.5rem] bg-white text-slate-900 shadow-xl hover:bg-medical-blue hover:text-white transition-all duration-500 cursor-pointer h-full flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-medical-light flex items-center justify-center text-medical-blue mb-8 group-hover:bg-white/20 group-hover:text-white transition-colors">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-tight">{service.title}</h3>
                <p className="text-sm opacity-60 leading-relaxed group-hover:opacity-90 transition-opacity flex-grow">
                  {service.desc}
                </p>
                <div className="mt-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                  Book Service <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-[4rem] bg-medical-blue overflow-hidden relative p-8 md:p-20 text-center shadow-3xl">
           <div className="relative z-10 space-y-8">
              <h2 className="text-3xl md:text-5xl font-display font-black text-white leading-tight">
                Ready for your best dental<br />experience? Book Today!
              </h2>
              <p className="text-white/70 max-w-xl mx-auto text-lg">
                Our team is ready to provide you with the professional care you deserve. 
                Don't wait to have the smile you always wanted.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-white">
                <button className="bg-white text-medical-blue px-10 py-5 rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-2xl">
                   Make An Appointment
                </button>
                <button className="border border-white/30 px-10 py-5 rounded-full font-bold text-sm hover:bg-white/10 transition-all">
                   Check Opening Hours
                </button>
              </div>
           </div>
           {/* Abstract Circles Overlay */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-medical-blue rounded-lg flex items-center justify-center">
                  <Sparkles className="text-white" size={16} />
                </div>
                <span className="text-xl font-bold text-slate-900">Dr. Smile</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed italic">
                The faster, easiest way to book and manage your dental treatments. Professional care for your radiant smile.
              </p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-medical-blue hover:border-medical-blue transition-all cursor-pointer">
                    <Icon size={18} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs italic">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-500 font-medium">
                <li><a href="#" className="hover:text-medical-blue transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Our Dentists</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Case Studies</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs italic">Legal</h4>
              <ul className="space-y-4 text-sm text-slate-500 font-medium">
                <li><a href="#" className="hover:text-medical-blue transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Copyright</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Email Address</a></li>
                <li><a href="#" className="hover:text-medical-blue transition-colors">Cookie Settings</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs italic">Newsletter</h4>
              <p className="text-sm text-slate-500">Subscribe for tips on dental health.</p>
              <div className="relative">
                <input 
                   type="email" 
                   placeholder="Your email address" 
                   className="w-full pl-4 pr-12 py-3 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-medical-blue transition-colors"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-medical-blue text-white rounded-xl flex items-center justify-center hover:bg-medical-dark transition-colors">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-slate-200 gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest italic">
            <span>©2024 Dr. Smile. All right reserved</span>
            <div className="flex gap-8">
               <span>Terms & Conditions</span>
               <span>Privacy Policy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

