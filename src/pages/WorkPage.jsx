import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function WorkPage() {
  return (
    <PageLayout title="💼 Work Life & Career">
      <blockquote className={s.callout}>
        Your career is not just how you pay bills. It is where you develop mastery, create value, and prove to yourself daily that you are capable of hard things.
      </blockquote>
      <p className={s.p}>
        Most men sleepwalk through their work lives — doing the minimum, trading time for money, never investing in the skills that would
        give them options. Then they wonder why they feel stuck, resentful, and underpaid. Your work life is a domain of self-improvement,
        not separate from it.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>The Deep Work Principle</h2>
        <p className={s.p}>
          The ability to focus without distraction on a cognitively demanding task is becoming both increasingly rare and increasingly
          valuable. The man who can sit down and produce concentrated work for 2–4 hours has a massive competitive advantage.
        </p>
        <p className={s.p}><strong>How to build deep work capacity:</strong></p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Time-block your most important work.</strong> Schedule 2–4 hours daily for deep, focused work. No phone. No email. No interruptions.</li>
          <li className={s.li}><strong>Eliminate context-switching.</strong> Every time you check a notification mid-task, it takes 20+ minutes to return to full concentration. Batch your shallow tasks into designated windows.</li>
          <li className={s.li}><strong>Start with the hardest task.</strong> Your willpower and focus are highest in the morning. Use that window for your most important work.</li>
          <li className={s.li}><strong>Track your deep work hours.</strong> Keep a simple log of genuine, undistracted focus each week. Most people are shocked at how low the number actually is.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Skill Development — Your Career Insurance</h2>
        <p className={s.p}>A job is temporary. Skills are permanent. The man who continuously develops valuable skills will never be at the mercy of a single employer.</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Identify the skill that matters most in your field.</strong> Every career has a core skill that drives 80% of the results. In sales, it's closing. In marketing, it's copywriting. Find yours and become exceptional at it.</li>
          <li className={s.li}><strong>Dedicate time weekly to deliberate practice.</strong> Not just doing the work, but intentionally improving — read books, take courses, study the best in your field, seek feedback.</li>
          <li className={s.li}><strong>Build a T-shaped skill set.</strong> Go deep in one core area and develop working knowledge across adjacent areas. A marketer who understands data. A developer who can communicate clearly.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Building a Career vs. Having a Job</h2>
        <p className={s.p}>A job is something you do for money. A career is something you build toward mastery and increasing value.</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Think in 5-year arcs.</strong> Where do you want to be in 5 years? What skills, experience, and relationships do you need? Work backward and build a plan.</li>
          <li className={s.li}><strong>Make yourself indispensable.</strong> The men who get promoted are the ones who solve problems others avoid. Be the person who steps up.</li>
          <li className={s.li}><strong>Document your wins.</strong> Keep a running list of accomplishments, projects completed, and value created. Update it monthly. This is your leverage in every salary negotiation.</li>
          <li className={s.li}><strong>Network intentionally.</strong> Your career opportunities are directly proportional to the quality of your professional network. Attend industry events. Reach out to people you admire. Help others before asking for help.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Entrepreneurship — The Highest Leverage Path</h2>
        <p className={s.p}>Not everyone should start a business. But every man should understand business — the principles of creating value, solving problems, managing risk, and building systems make you better at everything.</p>
        <p className={s.p}>If you choose the entrepreneurial path:</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Start while you still have income.</strong> Build your side project evenings and weekends before quitting your job. Validate demand before going all-in.</li>
          <li className={s.li}><strong>Solve a real problem.</strong> The best businesses start with a genuine need. What are people struggling with? What would they pay to have solved?</li>
          <li className={s.li}><strong>Focus on revenue, not branding.</strong> Many aspiring entrepreneurs spend months on logos before making their first sale. Sell first. Polish later.</li>
          <li className={s.li}><strong>Accept it will be harder and longer than you think.</strong> Most successful businesses took 2–5 years to become stable. If you're not willing to grind for that long, you're not serious.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>The Professional Man's Daily Standard</h2>
        <ul className={s.ul}>
          <li className={s.li}>Show up on time, every time. Reliability is the most underrated professional trait.</li>
          <li className={s.li}>Deliver what you promised, when you promised it.</li>
          <li className={s.li}>Communicate clearly and proactively. Don't make people chase you for updates.</li>
          <li className={s.li}>Take ownership of mistakes. Blame-shifting destroys trust faster than any error.</li>
          <li className={s.li}>Always be learning something new. Stagnation is the beginning of irrelevance.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Weekly Career Check-In</h2>
        <p className={s.p}>Every Sunday, ask yourself:</p>
        <ul className={s.ul}>
          <li className={s.li}>What was my most impactful work this week?</li>
          <li className={s.li}>How many hours of genuine deep work did I complete?</li>
          <li className={s.li}>What skill did I develop or practice?</li>
          <li className={s.li}>What is the one thing I'm avoiding at work that would make the biggest difference?</li>
          <li className={s.li}>Am I moving closer to where I want to be in 5 years?</li>
        </ul>
      </div>

      <blockquote className={s.closingQuote}>
        <span className={s.closingQuoteText}>"Work hard in silence. Let your results make the noise."</span>
      </blockquote>
    </PageLayout>
  )
}
