import { Link } from 'react-router-dom'
import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function WeeklyReviewPage() {
  return (
    <PageLayout title="📅 Weekly Review & Accountability System">
      <blockquote className={s.callout}>
        What gets measured gets managed. What gets managed gets improved.
      </blockquote>
      <p className={s.p}>
        Most men drift. They have good intentions but no system to catch themselves when they fall off. The weekly review is that system.
        It is the meeting you have with yourself every week to assess, recalibrate, and recommit.
        This is not optional. This is what separates men who actually change from men who just talk about changing.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>The Daily Check-In (5 minutes, every night)</h2>
        <p className={s.p}>Before bed, answer these questions in your journal:</p>

        <p className={s.p}><strong>Did I do my non-negotiables today?</strong></p>
        <ul className={s.checklist}>
          {[
            'Prayed all 5 prayers on time',
            'Trained / moved my body',
            'Ate well (no junk food)',
            'No pornography',
            'Limited social media to intentional use only',
            'Read or learned something',
            'Did my most important work task',
          ].map((item) => (
            <li key={item} className={s.checkItem}>
              <span className={s.checkBox} />
              {item}
            </li>
          ))}
        </ul>

        <p className={s.p} style={{marginTop: '20px'}}><strong>What was today's win?</strong></p>
        <p className={s.p}>Write one thing you did well or are proud of.</p>

        <p className={s.p}><strong>What was today's lesson?</strong></p>
        <p className={s.p}>Write one thing that didn't go as planned and what you'll do differently.</p>

        <p className={s.p}><strong>Score your day: 1–10</strong></p>
        <p className={s.p}>Be honest. A 10 means you executed at the highest level. Most days will be 6–7. That's fine. The goal is to trend upward over time.</p>
      </div>

      <div className={s.section}>
        <h2>The Weekly Review (30–45 minutes, every Sunday)</h2>
        <p className={s.p}>Block this time in your schedule. It is a non-negotiable appointment with yourself.</p>

        <p className={s.p}><strong>Part 1: Look Back (Last Week)</strong></p>
        <p className={s.p}>Score the week overall: 1–10</p>
        <p className={s.p}><em>Areas of life — rate each 1–10 and explain why:</em></p>
        <ul className={s.ul}>
          <li className={s.li}>Mind &amp; Mindset</li>
          <li className={s.li}>Body &amp; Health</li>
          <li className={s.li}>Work &amp; Career</li>
          <li className={s.li}>Money &amp; Finances</li>
          <li className={s.li}>Relationships</li>
          <li className={s.li}>Spirituality &amp; Deen</li>
        </ul>
        <p className={s.p}><em>What were my 3 biggest wins this week?</em></p>
        <p className={s.p}><em>Where did I fall short? Be specific, not general.</em> (Not "I was lazy" — "I skipped the gym Tuesday and Wednesday because I went to bed too late.")</p>
        <p className={s.p}><em>What habit or pattern kept showing up that I need to address?</em></p>

        <p className={s.p} style={{marginTop: '20px'}}><strong>Part 2: Look Forward (Next Week)</strong></p>
        <ul className={s.ul}>
          <li className={s.li}>What are my 3 most important goals for next week?</li>
          <li className={s.li}>What is the ONE thing that, if I do it this week, will make the biggest difference?</li>
          <li className={s.li}>What obstacles might come up? How will I handle them?</li>
          <li className={s.li}>What do I need to STOP doing next week?</li>
          <li className={s.li}>What do I need to START doing next week?</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>The Monthly Audit (1 hour, first day of each month)</h2>
        <p className={s.p}><strong>Life Scorecard</strong></p>
        <div className={s.tableWrapper}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Area</th>
                <th>Score (1–10)</th>
                <th>Trend vs Last Month</th>
                <th>Key Action</th>
              </tr>
            </thead>
            <tbody>
              {['Mind & Mindset','Body & Health','Work & Career','Money & Finances','Social Life','Relationships','Deen & Purpose'].map((area) => (
                <tr key={area}>
                  <td>{area}</td>
                  <td style={{color:'var(--text-muted)'}}>—</td>
                  <td style={{color:'var(--text-muted)'}}>—</td>
                  <td style={{color:'var(--text-muted)'}}>—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={s.p} style={{marginTop: '24px'}}><strong>Monthly Questions</strong></p>
        <ul className={s.ul}>
          <li className={s.li}>What was this month's biggest achievement?</li>
          <li className={s.li}>What was this month's biggest failure or regret? What did I learn?</li>
          <li className={s.li}>Am I becoming the man I want to be? What's the gap?</li>
          <li className={s.li}>What skill did I develop this month?</li>
          <li className={s.li}>Am I moving closer to my financial goals? What's the next step?</li>
          <li className={s.li}>Who in my life is making me better? Who is making me worse?</li>
          <li className={s.li}>What is one belief I held last month that I now think is wrong or limiting?</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>The Accountability Framework</h2>
        <p className={s.p}>Self-accountability is powerful but has limits. Level up your accountability:</p>
        <ol className={s.ol}>
          <li className={s.oli}><strong>Public commitment.</strong> Tell someone your goal. Announce it. The fear of public failure is a powerful motivator.</li>
          <li className={s.oli}><strong>Accountability partner.</strong> Find one person (not a yes-man) who will ask you every week: "Did you do what you said you would?"</li>
          <li className={s.oli}><strong>Allah as the ultimate witness.</strong> For a Muslim, this is the most powerful accountability tool available. Allah sees every action, every intention, every moment.</li>
          <li className={s.oli}><strong>Streak tracking.</strong> Track your non-negotiable habits with a streak. Streaks create psychological momentum. Breaking a streak hurts. Use that pain as motivation.</li>
        </ol>
        <blockquote className={s.quote}>
          "And He is with you wherever you are."
          <span className={s.quoteAttrib}>— Quran 57:4</span>
        </blockquote>
      </div>

      <div className={s.section}>
        <h2>When You Fall Off</h2>
        <p className={s.p}>
          See the <Link to="/relapse-protocol" style={{color:'var(--beige-mid)', fontWeight: 600}}>Relapse Protocol</Link> for what to do when things go wrong.
        </p>
      </div>
    </PageLayout>
  )
}
