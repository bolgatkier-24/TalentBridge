import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const opportunities = [
  { role: 'Product Design Intern', company: 'Nova Labs', skill: 'Product Design', mode: 'Remote', match: 94 },
  { role: 'Frontend Developer', company: 'Kite Systems', skill: 'React', mode: 'Hybrid', match: 89 },
  { role: 'Brand Storyteller', company: 'Maji Studio', skill: 'Storytelling', mode: 'Remote', match: 86 },
]

function Icon({ children, size = 18 }) {
  return <span className="icon" style={{ width: size, height: size }}>{children}</span>
}

function App() {
  const [active, setActive] = useState('home')
  const [showProfile, setShowProfile] = useState(false)
  const [proofSubmitted, setProofSubmitted] = useState(false)
  const [search, setSearch] = useState('')

  const go = (id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const filtered = opportunities.filter(x =>
    `${x.role} ${x.company} ${x.skill}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="nav">
        <button className="brand" onClick={() => go('home')} aria-label="TalentBridge home">
          <span className="brand-mark"><i></i><i></i><i></i></span>
          <span>talent<span>bridge</span></span>
        </button>

        <nav className="nav-links">
          <button onClick={() => go('how')}>How it works</button>
          <button onClick={() => go('talent')}>For talent</button>
          <button onClick={() => go('employers')}>For employers</button>
          <button onClick={() => go('proof')}>Proof of Skill</button>
          <button onClick={() => go('opportunities')}>Opportunities</button>
        </nav>

        <div className="nav-actions">
          <button className="signin" onClick={() => setShowProfile(true)}>Sign in</button>
          <button className="primary small" onClick={() => setShowProfile(true)}>Get started <span>↗</span></button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="dot"></span> A BETTER BRIDGE TO WORK</div>
            <h1>Your talent<br/>deserves <em>to be discovered.</em></h1>
            <p>TalentBridge helps skilled people show what they can actually do — and helps employers find them by ability, not just by résumé.</p>
            <div className="hero-buttons">
              <button className="primary" onClick={() => go('opportunities')}>Find Opportunities <span>→</span></button>
              <button className="secondary" onClick={() => setShowProfile(true)}>Hire Talent</button>
            </div>
            <div className="social-proof">
              <div className="avatars"><span>ET</span><span>EP</span><span>T</span></div>
              <div><strong>Skills take the lead.</strong><small>Your story fills in the rest.</small></div>
            </div>
          </div>

          <div className="hero-art">
            <div className="orb"></div>
            <div className="stamp">SKILLS<br/><b>OVER</b><br/>LABELS ↗</div>
            <div className="profile-card floating">
              <small>EXAMPLE TALENT PROFILE <b>01 / 04</b></small>
              <div className="profile-head"><div className="initials">ET</div><div><strong>Example talent</strong><p>Digital Creative · Remote</p></div><span className="verified">✓</span></div>
              <label>Skills demonstrated <b>04</b></label>
              <div className="progress"><span></span></div>
              <div className="chips"><span>Design</span><span>Storytelling</span><span>+2</span></div>
            </div>
            <div className="proof-card floating-two">
              <span className="check">✓</span>
              <div><strong>Work speaks</strong><small>Example approved proof</small></div>
              <div className="mini-bars"><i></i><i></i><i></i><i></i></div>
            </div>
            <div className="art-caption">A platform for what’s next.<br/><b>Designed for potential.</b></div>
          </div>
        </section>

        <section className="value-strip">
          <div><span>◉</span><strong>Proof over pedigree</strong></div>
          <div><span>♧</span><strong>People before profiles</strong></div>
          <div><span>ϟ</span><strong>Potential made visible</strong></div>
        </section>

        <section id="how" className="section dark-section">
          <div className="section-intro">
            <div className="eyebrow light"><span className="dot"></span> HOW IT WORKS</div>
            <h2>Turn potential into <em>proof.</em></h2>
            <p>TalentBridge connects what someone can do with the opportunities where those skills matter.</p>
          </div>
          <div className="steps">
            {[
              ['01','Build your story','Create a profile around skills, projects and the work you are proud of.'],
              ['02','Prove your skills','Add practical evidence so your ability is visible beyond a résumé.'],
              ['03','Get discovered','Employers find people through demonstrated ability and relevant potential.'],
            ].map(([n,t,d]) => <div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><button onClick={() => setShowProfile(true)}>Explore →</button></div>)}
          </div>
        </section>

        <section id="talent" className="section split">
          <div>
            <div className="eyebrow"><span className="dot"></span> FOR TALENT</div>
            <h2>Make your work<br/><em>the evidence.</em></h2>
            <p>Stop being reduced to a list of job titles. Show the projects, skills and proof that make you different.</p>
            <button className="primary" onClick={() => setShowProfile(true)}>Create my profile →</button>
          </div>
          <div className="feature-panel">
            <div className="feature-line"><span>01</span><div><b>Skills-first profile</b><p>Put capabilities before credentials.</p></div></div>
            <div className="feature-line"><span>02</span><div><b>Proof of Skill</b><p>Attach real work and practical evidence.</p></div></div>
            <div className="feature-line"><span>03</span><div><b>Opportunity matching</b><p>See roles that fit what you can actually do.</p></div></div>
          </div>
        </section>

        <section id="proof" className="section proof-section">
          <div className="proof-header">
            <div>
              <div className="eyebrow"><span className="dot"></span> PROOF OF SKILL</div>
              <h2>Let the work <em>speak.</em></h2>
            </div>
            <button className="secondary" onClick={() => setProofSubmitted(true)}>{proofSubmitted ? 'Proof submitted ✓' : 'Add sample proof +'}</button>
          </div>
          <div className="proof-grid">
            <div className="proof-main">
              <div className="proof-icon">✦</div>
              <h3>Design challenge</h3>
              <p>Redesign a mobile onboarding flow and explain the decisions behind it.</p>
              <div className="proof-meta"><span>Product Design</span><span>20 min</span><span>Intermediate</span></div>
              <button className="primary" onClick={() => setProofSubmitted(true)}>{proofSubmitted ? 'Challenge completed' : 'Start challenge →'}</button>
            </div>
            <div className="proof-side">
              <div><small>SKILL SIGNAL</small><strong>Product thinking</strong><span className="signal">Strong</span></div>
              <div><small>EVIDENCE</small><strong>1 verified project</strong><span className="signal">Added</span></div>
              <div><small>PROFILE STRENGTH</small><strong>82 / 100</strong><div className="progress"><span style={{width:'82%'}}></span></div></div>
            </div>
          </div>
        </section>

        <section id="employers" className="section employer-section">
          <div className="employer-copy">
            <div className="eyebrow light"><span className="dot"></span> FOR EMPLOYERS</div>
            <h2>Hire for what<br/>people <em>can do.</em></h2>
            <p>Search beyond keywords. TalentBridge surfaces evidence, skills and potential so your next hire is based on more than a résumé.</p>
            <button className="primary light-button" onClick={() => go('opportunities')}>Explore talent →</button>
          </div>
          <div className="search-demo">
            <div className="searchbar"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by skill, role or company..." /></div>
            <div className="result-count">{filtered.length} matching opportunities</div>
            {filtered.map(x => <div className="talent-result" key={x.role}><div className="result-avatar">{x.role[0]}</div><div><b>{x.role}</b><p>{x.company} · {x.mode}</p><small>{x.skill}</small></div><strong>{x.match}% match</strong></div>)}
          </div>
        </section>

        <section id="opportunities" className="section opportunities">
          <div className="section-intro">
            <div className="eyebrow"><span className="dot"></span> OPPORTUNITIES</div>
            <h2>Find where your <em>skills fit.</em></h2>
            <p>Realistic demo opportunities to show how the TalentBridge matching experience can work.</p>
          </div>
          <div className="opportunity-grid">
            {opportunities.map(x => <article key={x.role} className="opportunity"><div className="match">{x.match}% match</div><small>{x.skill}</small><h3>{x.role}</h3><p>{x.company}</p><div className="op-foot"><span>{x.mode}</span><button onClick={() => setShowProfile(true)}>View opportunity →</button></div></article>)}
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><span className="brand-mark"><i></i><i></i><i></i></span> talent<span>bridge</span></div>
        <p>Skills take the lead. Your story fills in the rest.</p>
        <span>© 2026 TalentBridge</span>
      </footer>

      {showProfile && <div className="modal-backdrop" onClick={() => setShowProfile(false)}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <button className="close" onClick={() => setShowProfile(false)}>×</button>
          <div className="eyebrow"><span className="dot"></span> GET STARTED</div>
          <h2>Build a profile that <em>proves your potential.</em></h2>
          <p>For this hackathon demo, you can explore the experience without creating an account.</p>
          <div className="demo-options">
            <button onClick={() => {setShowProfile(false); go('proof')}}><b>I'm talent</b><span>Show what I can do →</span></button>
            <button onClick={() => {setShowProfile(false); go('employers')}}><b>I'm an employer</b><span>Find demonstrated skills →</span></button>
          </div>
        </div>
      </div>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
