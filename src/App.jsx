import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MapPin, Clock, ShieldPlus, Activity, Sparkles, 
  Smile, Star, Stethoscope, ChevronRight, CheckCircle2, 
  Award, Heart, MessageCircle, X, Send, BrainCircuit, User,
  HelpCircle, ThumbsUp
} from 'lucide-react';
import './index.css';

// --- COMPONENTS ---

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay }}> {children} </motion.div>
);

const JivanAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'ai', content: "Hello! I am the clinical assistant for Dr. Nilesh. How can I help you today?" }]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.toLowerCase();
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setTimeout(() => {
      let r = "Dr. Nilesh specializes in Oral & Maxillofacial surgery. Would you like to book a clinical consultation to discuss your specific case?";
      if (userMsg.includes('hi') || userMsg.includes('hello')) r = "Namaste! Welcome to Jivan Dental. Are you looking for information on facial surgery, implants, or a routine checkup?";
      if (userMsg.includes('surgery') || userMsg.includes('fracture')) r = "Dr. Nilesh J. Bagde is a specialist from PGIMS Rohtak for Facial Fracture management and Maxillofacial surgeries. This requires a formal hospital visit.";
      setMessages(prev => [...prev, { role: 'ai', content: r }]);
    }, 800);
  };

  return (
    <>
      <div className="chatbot-trigger pulse-primary" onClick={() => setIsOpen(!isOpen)} style={{ right: '110px' }}> {isOpen ? <X /> : <BrainCircuit />} </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="chatbot-window glass" initial={{ opacity: 0, scale: 0.8, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: 50 }}>
            <div className="chat-header"> <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '50%' }}><BrainCircuit size={20} color="white" /></div> <div><div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Clinic Assistant</div><div style={{ fontSize: '0.7rem', opacity: 0.8 }}>Online Support</div></div> </div>
            <div className="chat-messages">{messages.map((m, i) => <div key={i} className={`msg msg-${m.role}`}>{m.content}</div>)}</div>
            <div className="chat-input-box">
              <input type="text" className="form-input" placeholder="Type your doubt..." value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} />
              <button className="btn btn-primary" onClick={handleSend}><Send size={18} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const SmileQuiz = () => {
  const [step, setStep] = useState(0);
  const questions = [
    { q: "What is your primary clinical concern?", options: ["Surgical (Fracture/Jaw)", "Alignment (Braces)", "Pain (Root Canal)", "Gaps (Implants)"] },
    { q: "Are you currently experiencing any severe pain?", options: ["Yes, continuous", "Only when eating", "No, just aesthetic", "Occasional sensitivity"] },
    { q: "How soon are you looking for a specialist opinion?", options: ["Immediately (Urgent)", "Within this week", "Next 15 days", "Just researching"] }
  ];

  if (step >= questions.length) return (
    <div className="quiz-result glass">
      <Sparkles color="var(--primary)" size={40} />
      <h3>Diagnostic Recommended</h3>
      <p>Based on your inputs, we recommend a **Personalized Consultation** with Dr. Nilesh (Oral & Maxillofacial Surgeon).</p>
      <button className="btn btn-primary" onClick={() => window.open('https://wa.me/918208648508?text=Hello Doctor, I just completed the smile quiz and need a consultation.', '_blank')}>Claim Your Slot</button>
      <button className="btn-text" onClick={() => setStep(0)} style={{marginTop:'1rem'}}>Restart Quiz</button>
    </div>
  );

  return (
    <div className="quiz-box glass">
      <div className="quiz-step">Step {step + 1} of 3</div>
      <h3>{questions[step].q}</h3>
      <div className="quiz-options">
        {questions[step].options.map((opt, i) => (
          <button key={i} className="quiz-opt" onClick={() => setStep(step + 1)}>{opt}</button>
        ))}
      </div>
    </div>
  );
};

const ComparisonSlider = ({ before, after, title, treatment, description }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX || (e.touches && e.touches[0].clientX);
    const pos = ((x - rect.left) / rect.width) * 100;
    setPosition(Math.min(Math.max(pos, 0), 100));
  };
  return (
    <div className="transformation-case glass">
      <div ref={containerRef} className="slider-container" onMouseMove={handleMove} onTouchMove={handleMove}>
        <img src={after} className="slider-img" alt="After" />
        <div className="slider-overlay" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}> <img src={before} className="slider-img" alt="Before" /> </div>
        <div className="slider-handle" style={{ left: `${position}%` }}> <div className="handle-line"></div> <div className="handle-circle">↔</div> </div>
        <div className="slider-label before">Pre-Visit</div>
        <div className="slider-label after">After Specialist Care</div>
      </div>
      <div className="case-content">
        <span className="case-tag">{treatment}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

// --- MAIN APP (V11: ULTIMATE INTERACTIVE HOSPITAL) ---

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  const services = [
    { title: "Oral & Maxillofacial Surgery", subtitle: "Facial Fracture Specialist", icon: <Activity />, img: "https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg", desc: "Expert surgical management of jaw fractures, facial bone injuries and complex trauma cases." },
    { title: "Advanced Dental Implantology", subtitle: "Osseointegrated Implants", icon: <ShieldPlus />, img: "https://images.pexels.com/photos/3779697/pexels-photo-3779697.jpeg", desc: "Permanent tooth replacement using high-grade titanium implants with surgical-level precision." },
    { title: "Root Canal Treatment", subtitle: "Endodontic Micro-Surgery", icon: <Stethoscope />, img: "https://images.pexels.com/photos/3845722/pexels-photo-3845722.jpeg", desc: "Complete biomechanical cleaning and hermetic seal of infected teeth to prevent extraction." },
    { title: "Orthodontic Treatment", subtitle: "Braces & Aligner Therapy", icon: <Sparkles />, img: "https://images.pexels.com/photos/298611/pexels-photo-298611.jpeg", desc: "Specialized alignment of misaligned teeth using metal, ceramic, or invisible aligner systems." },
    { title: "Fixed Crowns & Bridges", subtitle: "Ceramic & Zirconia Restoration", icon: <Award />, img: "https://images.pexels.com/photos/3845811/pexels-photo-3845811.jpeg", desc: "Durable tooth protection using CAD-CAM designed porcelain and zirconia bridge restorations." },
    { title: "Surgical Consultations", subtitle: "Hospital Grade Diagnostics", icon: <Heart />, img: "https://images.pexels.com/photos/4270002/pexels-photo-4270002.jpeg", desc: "Comprehensive clinical screenings for oral pathologies and specialized dental assessments." }
  ];

  return (
    <div className="app-shell">
      <JivanAI />
      <a href="https://wa.me/918208648508" target="_blank" className="whatsapp-bubble pulse-primary"><MessageCircle size={32} /></a>

      <header className="header glass">
        <div className="container nav-container">
          <div className="hospital-logo" onClick={() => { setLogoClicks(c => (c+1)%4); if(logoClicks===2) setIsAdmin(true); }} style={{ cursor: 'pointer' }}>
            <ShieldPlus size={35} color="var(--primary)" />
            <div className="logo-text"> <span className="name">Jivan Hospital</span> <span className="tag">Multispeciality Maxillofacial Care</span> </div>
          </div>
          <nav className="hospital-nav">
            <a href="#home">Home</a><a href="#about">The Specialist</a><a href="#services">Clinical Services</a><a href="#gallery">Case Records</a><a href="#book" className="btn btn-primary">Book Now</a>
          </nav>
        </div>
      </header>
      
      {/* PAGE 1: HERO (THE CINEMATIC HOSPITAL) */}
      <section id="home" className="hero-section">
        <video autoPlay loop muted playsInline className="hero-video" poster="https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg">
          <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27dc36901869389e879031d68378627346890d7&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <FadeIn>
            <span className="medical-badge">MAXILLOFACIAL SURGERY HUB · NAGPUR</span>
            <h1 className="hospital-title">Clinical Expertise. <br/><span>Surgical Trust.</span></h1>
            <p className="hospital-subtitle">Specialized Multispeciality Dental Hospital led by <strong>Dr. Nilesh J. Bagde</strong> (MDS Oral and Maxillofacial Surgery, PGIMS Rohtak).</p>
            <div className="hero-btns">
              <a href="#book" className="btn btn-primary btn-large">Book Clinical Slot</a>
              <a href="#about" className="btn btn-white btn-large">Meet the Surgeon</a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PAGE 2: THE SPECIALIST */}
      <section id="about" className="section bg-white">
        <div className="container specialist-grid">
          <FadeIn direction="left">
            <div className="specialist-img-box glass">
              <img src="/doctor_portrait_1776274331506.png" alt="Dr. Nilesh" />
              <div className="mds-badge">Specialist Surgeon</div>
            </div>
          </FadeIn>
          <div className="specialist-info">
            <span className="section-label">THE CHIEF SURGEON</span>
            <h2 className="section-title">Dr. Nilesh J. Bagde</h2>
            <h3 className="specialist-creds">MDS Oral and Maxillofacial Surgery <br/><span>PGIMS, Rohtak</span></h3>
            <p className="section-para">Dr. Nilesh J. Bagde is an expert in the surgical management of complex maxillofacial trauma, facial fractures, and specialized dental implantology. He brings rigorous clinical training from PGIMS Rohtak to the people of Nagpur, ensuring world-class hospital care for every dental and facial records.</p>
            <div className="timing-box-v11 glass">
              <div className="timing-item"><Clock size={22} color="var(--primary)" /> <div><strong>Morning:</strong> 09:30 AM – 02:30 PM</div></div>
              <div className="timing-item"><Clock size={22} color="var(--primary)" /> <div><strong>Evening:</strong> 05:30 PM – 09:30 PM</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: SMILE ASSESSMENT QUIZ (PAGE 2.5) */}
      <section className="section bg-soft">
        <div className="container text-center">
          <span className="section-label">INTERACTIVE DIAGNOSIS</span>
          <h2 className="section-title">Initial Smile Assessment</h2>
          <p className="section-para" style={{margin:'0 auto 4rem auto'}}>Answer 3 quick questions for a specialized treatment recommendation.</p>
          <SmileQuiz />
        </div>
      </section>

      {/* PAGE 3: CLINICAL SERVICES */}
      <section id="services" className="section bg-white">
        <div className="container text-center">
          <span className="section-label">HOSPITAL STANDARDS</span>
          <h2 className="section-title">Clinical Specializations</h2>
          <div className="services-grid-v11">
            {services.map((s, i) => (
              <div key={i} className="service-card-v11 glass">
                <div className="s-img-v11"><img src={s.img} alt={s.title}/></div>
                <div className="s-content-v11">
                  <div className="s-icon-v11">{s.icon}</div>
                  <h4>{s.title}</h4>
                  <span className="s-sub-v11">{s.subtitle}</span>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 4: TRANSFORMATION RECORDS */}
      <section id="gallery" className="section bg-soft">
        <div className="container text-center mb-4">
          <span className="section-label">CLINICAL EVIDENCE</span>
          <h2 className="section-title">Case Transformation Hub</h2>
          <p className="section-para" style={{margin:'0 auto'}}>Drag to witness the surgical outcomes under Dr. Nilesh's expert care.</p>
        </div>
        <div className="container transformation-grid">
          <ComparisonSlider before="/dental_decay_before_1776274446038_1776334055756.png" after="/dental_crown_after_1776274446039_1776334089249.png" title="Surgical Restoration" treatment="Root Canal Treatment" description="Complex decay managed and restored with zirconia crown." />
          <ComparisonSlider before="https://images.pexels.com/photos/6544654/pexels-photo-6544654.jpeg" after="https://images.pexels.com/photos/298611/pexels-photo-298611.jpeg" title="Orthodontic Result" treatment="Teeth Alignment" description="Successful correction of crowding using advanced braces." />
        </div>
      </section>

      {/* PAGE 5: PATIENT VOICES (REVIEWS) */}
      <section id="reviews" className="section bg-secondary text-white">
        <div className="container text-center">
          <Heart size={40} color="var(--primary-light)" style={{marginBottom:'2rem'}} />
          <h2 className="section-title" style={{color:'white'}}>Patient Confidence Records</h2>
          <div className="reviews-grid-v11">
            {[1, 2].map(i => (
              <div key={i} className="review-box glass">
                <div style={{display:'flex', justifyContent:'center', gap:'0.25rem', marginBottom:'1rem'}}>{[...Array(5)].map((_,j)=><Star key={j} size={18} fill="var(--accent)" color="var(--accent)"/>)}</div>
                <p>"{i === 1 ? "Dr. Nilesh managed my jaw fracture perfectly. His surgical skills and hospital ethics are unparalleled in Nagpur." : "The best root canal experience. Painless treatment in a completely sterile hospital environment. Highly recommended."}"</p>
                <div style={{marginTop:'1.5rem', fontWeight:800}}>- {i === 1 ? "Vijay R." : "Madhav P."} (Verified Patient)</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 6: BOOKING HUB */}
      <section id="book" className="section bg-white container">
        <div className="booking-card-v11 glass">
          <div className="booking-info-v11">
            <h2 className="section-title">Request Hospital Slot</h2>
            <p className="section-para">Official clinical appointment hub for Dr. Nilesh J. Bagde. Please provide accurate phone for clinical call-back.</p>
            <div className="location-v11"><MapPin size={22} color="var(--primary)" /> <span>Plot no-3, Hingna Road, Nagpur.</span></div>
          </div>
          <form className="booking-form-v11" onSubmit={(e) => { e.preventDefault(); window.open('https://wa.me/918208648508?text=Hello Doctor, I want to book a specialized consultation.', '_blank'); }}>
            <div className="form-split"><input type="text" className="form-input" required placeholder="Patient Full Name" /><input type="tel" className="form-input" required placeholder="WhatsApp Number" /></div>
            <select className="form-input" required>
              <option value="">Select Treatment Field</option>
              <option>Maxillofacial Surgery (Facial Fracture)</option>
              <option>Dental Implantology</option>
              <option>Orthodontic Teeth Alignment</option>
              <option>Root Canal Treatment</option>
            </select>
            <input type="date" className="form-input" required />
            <button className="btn btn-primary" style={{width:'100%', padding:'1.5rem'}}>Confirm Hospital Visit</button>
          </form>
        </div>
      </section>

      <footer className="footer-v11">
        <div className="container text-center">
          <div className="hospital-logo" style={{justifyContent:'center', marginBottom:'2rem'}}><ShieldPlus size={35} color="var(--primary)" /> Jivan Dental Care</div>
          <p>© 2026 Specialized Oral & Maxillofacial Hospital | Clinical Excellence in Nagpur</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
