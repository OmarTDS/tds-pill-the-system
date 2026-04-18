import { Link } from 'react-router-dom'
import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function GuidePage() {
  return (
    <PageLayout title="🧠 Self Improvement Guide">
      <p className={s.p}>
        Self-improvement is not a trend. It is the most important project of your life. And like any real project, it needs a plan.
        The reason most people fail at self-improvement is not a lack of information — it is a lack of structure. Watching motivational content
        and feeling inspired for a day is not a strategy. It is entertainment. This guide gives you the actual steps, in the right order.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <span className={s.stepBadge}>Step 0</span>
        <h2>Self-Awareness — The Honest Audit</h2>
        <p className={s.p}>
          Before you change anything, you need to see clearly. Most people overestimate where they are because honesty is uncomfortable.
          Sit down. Be honest with yourself. Audit your life across these areas:
        </p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Body</strong> — Am I in good physical shape? Do I take care of my health?</li>
          <li className={s.li}><strong>Mind</strong> — Am I focused and clear, or anxious, distracted, and directionless?</li>
          <li className={s.li}><strong>Money</strong> — Am I building toward financial stability, or just surviving month to month?</li>
          <li className={s.li}><strong>Relationships</strong> — Do the people around me make me better or worse?</li>
          <li className={s.li}><strong>Purpose</strong> — Do I have a clear direction, or am I drifting?</li>
        </ul>
        <p className={s.p}>Write it down. The truth may be uncomfortable, but it is the starting point for everything that follows.</p>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 1</span>
        <h2>Taking Action</h2>
        <p className={s.p}>
          Taking action is a skill. If you have been living passively, your skill level is low — but it can be built like any other.
          Start with small, concrete actions: make your bed, go for a walk, drink water first thing, put your phone down for an hour.
          These sound trivial, but they are votes for the identity of someone who follows through.
        </p>
        <div className={s.highlight}>
          <p>The key distinction: <strong>Motion</strong> is planning, researching, and preparing. It feels productive but produces no results. <strong>Action</strong> is doing the thing. Only action creates outcomes.</p>
        </div>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 2</span>
        <h2>Building Discipline</h2>
        <p className={s.p}>
          Discipline is doing what needs to be done when you do not feel like doing it. This is the engine of all long-term progress.
          Motivation is a feeling that comes and goes. Discipline is a skill built through consistent action against resistance.
          Every time you override the voice that says "not today," you strengthen it. Every time you obey that voice, you weaken it.
        </p>
        <p className={s.p}>
          Once you start building action and discipline into your daily life, improvement in every other area becomes dramatically easier.
        </p>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 3</span>
        <h2>Mental Health</h2>
        <p className={s.p}>
          For many young men, mental health is the invisible barrier. They try to take action and build discipline but cannot sustain it
          because their mental foundation is compromised. This is not about willpower. Your habits, sleep, screen time, diet, and social
          environment all have measurable effects on your brain chemistry and emotional state. Understanding and addressing these factors
          is not weakness — it is intelligence.
        </p>
        <div className={s.importantNote}>
          <strong>Important:</strong> If you are experiencing persistent depression, anxiety, or other mental health challenges, the habits
          in this system are powerful <em>supplements</em> to professional support, not replacements for it. There is no shame in seeking
          help from a therapist or counsellor. The strongest people are the ones who use every resource available to them.
        </div>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 4</span>
        <h2>Build Your Life</h2>
        <p className={s.p}>With your foundation set, you can now construct the pillars of your life. Navigate to each pillar from this system:</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Mind</strong> — <Link to="/mindset" style={{color:'var(--beige-mid)'}}>Mindset &amp; Mental Health</Link></li>
          <li className={s.li}><strong>Body</strong> — <Link to="/body" style={{color:'var(--beige-mid)'}}>Health, Physique, Style, Grooming</Link></li>
          <li className={s.li}><strong>Work &amp; Career</strong> — <Link to="/work" style={{color:'var(--beige-mid)'}}>Deep work, skills, entrepreneurship</Link></li>
          <li className={s.li}><strong>Money &amp; Financial Freedom</strong> — <Link to="/money" style={{color:'var(--beige-mid)'}}>High-income skills, business paths, investing</Link></li>
          <li className={s.li}><strong>Religion &amp; Purpose</strong> — <Link to="/religion" style={{color:'var(--beige-mid)'}}>Your mission rooted in deen</Link></li>
          <li className={s.li}><strong>Islamic Knowledge</strong> — <Link to="/islamic-knowledge" style={{color:'var(--beige-mid)'}}>Quran, salah, adhkar, scholars</Link></li>
          <li className={s.li}><strong>Social Life &amp; Brotherhood</strong> — <Link to="/social" style={{color:'var(--beige-mid)'}}>Your circle, social skills, real friendship</Link></li>
          <li className={s.li}><strong>Relationships</strong> — <Link to="/relationships" style={{color:'var(--beige-mid)'}}>Standards, partnership, loyalty</Link></li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>The Compound Effect</h2>
        <p className={s.p}>None of this happens overnight. This is the most important thing to understand.</p>
        <div className={s.highlight}>
          <p>
            If you improve by just <strong>1% every day</strong>, in one year you are <strong>37 times better</strong> than you were.
            The work you do today will not feel like much today. But in 6 months, the compound effect will be undeniable.
          </p>
        </div>
        <p className={s.p}>
          Show up. Be consistent. Trust the process. The version of you that you want to become was not built in a day — and neither was
          the version you are trying to leave behind. Give it time, but start today.
        </p>
      </div>

      <div className={s.section}>
        <h2>Track It &amp; Stay Accountable</h2>
        <p className={s.p}>Knowledge means nothing without execution, and execution drifts without a system. Use these to stay on track:</p>
        <ul className={s.ul}>
          <li className={s.li}><Link to="/weekly-review" style={{color:'var(--beige-mid)'}}>📅 Weekly Review &amp; Accountability System</Link> — Your weekly check-in</li>
          <li className={s.li}><Link to="/relapse-protocol" style={{color:'var(--beige-mid)'}}>🔄 The Relapse Protocol</Link> — For when you fall off</li>
        </ul>
      </div>
    </PageLayout>
  )
}
