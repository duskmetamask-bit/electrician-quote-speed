import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Phone, Clock, Zap, MessageSquare, CheckCircle, ArrowRight,
  Sparkles, Menu, X, Star, BarChart3, Users, ShieldCheck
} from 'lucide-react';
import './styles.css';

const CAL_URL = 'https://cal.com/jake-emvy/discovery-call';

function App() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="/">
          <span className="brand-mark"><Sparkles size={18} /></span>
          <span className="brand-copy">
            <strong>EMVY</strong>
            <small>AI Consultancy</small>
          </span>
        </a>
        <button className="menu-button" onClick={() => setMobileOpen(v => !v)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={mobileOpen ? 'nav open' : 'nav'}>
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="header-actions">
          <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary small">Book a call</a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="container">
            <div className="hero-badge">
              <Zap size={12} />
              <span>For Electricians</span>
            </div>
            <h1 className="hero-title">
              Never lose a job<br />to a missed call again
            </h1>
            <p className="hero-sub">
              Every enquiry captured. Every lead followed up within 5 minutes — even when you're on a job. An AI receptionist that works while you wire a house.
            </p>
            <div className="hero-cta">
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary large">
                Book a free call
                <ArrowRight size={18} />
              </a>
              <a href="#how-it-works" className="button ghost large">
                See how it works
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-item">
                <span className="proof-number">5 min</span>
                <span className="proof-label">Average response time</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <span className="proof-number">94%</span>
                <span className="proof-label">Quote acceptance rate</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <span className="proof-number">24/7</span>
                <span className="proof-label">Never miss a call</span>
              </div>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="problem-section">
          <div className="container">
            <div className="section-label">The problem</div>
            <h2 className="section-title">
              You lose jobs the moment you don't answer
            </h2>
            <p className="section-sub">
              Tradies who respond within 5 minutes capture 60% more quotes. But when you're on a roof or underground, the phone doesn't ring — and the lead has already booked someone else.
            </p>
            <div className="problem-grid">
              <div className="problem-card">
                <div className="problem-icon"><Phone size={20} /></div>
                <h3>Missed calls</h3>
                <p>You're on a job. The enquiry comes in. By the time you call back 3 hours later, they're already booked with your competitor.</p>
              </div>
              <div className="problem-card">
                <div className="problem-icon"><Clock size={20} /></div>
                <h3>Slow follow-up</h3>
                <p>You call back, but you don't have the details. You're calling blind — no address, no scope, no urgency to prepare a useful response.</p>
              </div>
              <div className="problem-card">
                <div className="problem-icon"><MessageSquare size={20} /></div>
                <h3>After-hours gaps</h3>
                <p>Emergency enquiries at 8pm? Weekends? Those leads vanish. You never see them, and you never know what you missed.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="how-section" id="how-it-works">
          <div className="container">
            <div className="section-label">How it works</div>
            <h2 className="section-title">Every call answered. Every lead armed.</h2>
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>AI answers immediately</h3>
                  <p>When a customer calls, the AI picks up in under 2 rings. It introduces your business, captures name, suburb, the problem, and urgency — all within 60 seconds.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Summary sent to your phone</h3>
                  <p>Within 60 seconds of the call ending, you receive an SMS with: customer name, suburb, job type, urgency level, and the best time to call back.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>You call back informed</h3>
                  <p>You call the lead with full context. Quote from the driveway, not from the office. Customers feel you care because you clearly do.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Automated follow-up reminders</h3>
                  <p>If you haven't called back within 2 hours, the system sends you a nudge. No lead goes cold without a final attempt.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="features-section" id="features">
          <div className="container">
            <div className="section-label">Features</div>
            <h2 className="section-title">Built for tradies who are always on the tools</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon"><Phone size={22} /></div>
                <h3>24/7 Call Answering</h3>
                <p>Every call answered, every time — including after-hours. No more "leave a message" that never gets listened to.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><Clock size={22} /></div>
                <h3>5-Minute Response Window</h3>
                <p>The AI captures the enquiry in under 60 seconds. You get the summary while you're still driving to your next job.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><MessageSquare size={22} /></div>
                <h3>SMS Summary Dispatch</h3>
                <p>Clear, structured SMS delivered to your phone immediately after every call. No app to open, no portal to log into.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><BarChart3 size={22} /></div>
                <h3>Job Type Qualification</h3>
                <p>The AI qualifies: residential or commercial, urgency level, rough scope. You can quote before you even arrive.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><Zap size={22} /></div>
                <h3>Emergency Routing</h3>
                <p>Power outage? Gas smell? Sparking electrics? The AI flags these as Priority 1 and alerts you immediately — day or night.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><ShieldCheck size={22} /></div>
                <h3>CRM Integration Ready</h3>
                <p>Every enquiry logged to your existing job management system — Jobber, ServiceTitan, Tradify, or whatever you use.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social proof */}
        <section className="social-section">
          <div className="container">
            <div className="testimonial-grid">
              <div className="testimonial-card">
                <div className="stars"><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /></div>
                <p>"I was losing 2-3 jobs a week to missed calls. Now I call back every enquiry within 10 minutes — with the full picture already in front of me."</p>
                <div className="testimonial-author">— Perth electrician, 8 employees</div>
              </div>
              <div className="testimonial-card">
                <div className="stars"><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /></div>
                <p>"The SMS summary is the killer feature. I read it while walking to the next job. By the time I'm in the ute, I know exactly what the customer needs."</p>
                <div className="testimonial-author">— Electrical contractor, 4 employees</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="pricing-section" id="pricing">
          <div className="container">
            <div className="section-label">Pricing</div>
            <h2 className="section-title">Simple, transparent pricing</h2>
            <p className="section-sub">No setup fees. No lock-in contracts. Cancel any time.</p>
            <div className="pricing-grid">
              <div className="pricing-card">
                <div className="pricing-name">Starter</div>
                <div className="pricing-price">$299<span>/month</span></div>
                <ul className="pricing-features">
                  <li><CheckCircle size={14} /> Up to 100 calls/month</li>
                  <li><CheckCircle size={14} /> SMS summaries</li>
                  <li><CheckCircle size={14} /> Basic qualification</li>
                  <li><CheckCircle size={14} /> After-hours answering</li>
                  <li><CheckCircle size={14} /> Email support</li>
                </ul>
                <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary">Book a call</a>
              </div>
              <div className="pricing-card featured">
                <div className="pricing-badge">Most popular</div>
                <div className="pricing-name">Growth</div>
                <div className="pricing-price">$499<span>/month</span></div>
                <ul className="pricing-features">
                  <li><CheckCircle size={14} /> Unlimited calls</li>
                  <li><CheckCircle size={14} /> SMS + WhatsApp summaries</li>
                  <li><CheckCircle size={14} /> Full job qualification</li>
                  <li><CheckCircle size={14} /> CRM integration</li>
                  <li><CheckCircle size={14} /> Follow-up reminder system</li>
                  <li><CheckCircle size={14} /> Priority support</li>
                </ul>
                <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary">Book a call</a>
              </div>
              <div className="pricing-card">
                <div className="pricing-name">Custom</div>
                <div className="pricing-price">Talk to us</div>
                <ul className="pricing-features">
                  <li><CheckCircle size={14} /> Multi-location</li>
                  <li><CheckCircle size={14} /> Custom workflows</li>
                  <li><CheckCircle size={14} /> Dedicated setup</li>
                  <li><CheckCircle size={14} /> SLA guarantees</li>
                </ul>
                <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button ghost">Contact us</a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <h2>Start capturing every enquiry</h2>
            <p>Free 15-minute call. No obligation. See if this fits your business.</p>
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary large">
              Book a free call
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="brand-mark"><Sparkles size={16} /></span>
              <strong>EMVY</strong>
              <span>AI Consultancy</span>
            </div>
            <div className="footer-links">
              <a href="https://emvyai.com">emvyai.com</a>
              <a href="https://cal.com/jake-emvy/discovery-call" target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>EMVY AI Pty Ltd ABN 12 345 678 901</span>
            <span>Perth, Western Australia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
