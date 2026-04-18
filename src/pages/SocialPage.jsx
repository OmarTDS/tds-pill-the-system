import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function SocialPage() {
  return (
    <PageLayout title="🤝 Social Life, Friends & Brotherhood">
      <blockquote className={s.callout}>
        Your social environment shapes you more than your willpower ever will. The people you spend the most time with set the standard
        for what feels normal — their habits, beliefs, and ambitions quietly become your own.
      </blockquote>
      <p className={s.p}>This is not a weakness. It is human psychology. The question is whether you are using this force intentionally or letting it shape you by default.</p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>The Circle Audit</h2>
        <p className={s.p}>Write the names of the five people you spend the most time with. For each, answer honestly:</p>
        <ul className={s.ul}>
          <li className={s.li}>Do they have goals and are they actively pursuing them?</li>
          <li className={s.li}>Do they challenge you to be better, or validate you staying the same?</li>
          <li className={s.li}>Do they engage in behaviors you are trying to eliminate?</li>
          <li className={s.li}>Are they growing, or are they the same person they were two years ago?</li>
          <li className={s.li}>When you leave their company, do you feel energized or drained?</li>
          <li className={s.li}>Would they genuinely celebrate your biggest success?</li>
        </ul>
        <p className={s.p}>This is not about judging people. It is about taking responsibility for your environment.</p>
        <blockquote className={s.quote}>
          "You are the average of the five people you spend the most time with."
          <span className={s.quoteAttrib}>— Jim Rohn</span>
        </blockquote>
        <p className={s.p}><strong>Two paths forward:</strong></p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Change the circle.</strong> Find higher-quality people and invest in those relationships. Reduce time with people who pull you backward — gradually, without drama.</li>
          <li className={s.li}><strong>Outgrow the circle.</strong> If you can't change your environment overnight, outgrow it. Keep building. Over time, you'll naturally find yourself in different rooms with different people.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>What Real Friendship Looks Like</h2>
        <p className={s.p}>Most men have never had a real friend. They have companions — people who share their humor and habits. That is not the same thing.</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>A real friend tells you the truth.</strong> Not to hurt you, but because he respects you enough not to let you lie to yourself.</li>
          <li className={s.li}><strong>A real friend holds you accountable.</strong> If you said you were going to the gym every day and haven't gone in a week, he calls it out.</li>
          <li className={s.li}><strong>A real friend does not need you to be small.</strong> Insecure men subtly undermine those around them. Real friends want to see you succeed.</li>
          <li className={s.li}><strong>A real friend has his own life in order.</strong> A man with no direction cannot show you direction.</li>
          <li className={s.li}><strong>A real friend celebrates your wins without resentment.</strong> His happiness for you costs him nothing because he is building alongside you.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Brotherhood</h2>
        <p className={s.p}>Beyond individual friendship, there is brotherhood — men aligned in values, faith, and mission who sharpen each other.</p>
        <div className={s.arabicBlock}>
          <p className={s.arabic}>الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا</p>
          <p className={s.arabicSource}>— النبي محمد ﷺ</p>
        </div>
        <p className={s.p}><strong>What brotherhood looks like:</strong></p>
        <ul className={s.ul}>
          <li className={s.li}>You train together and push each other</li>
          <li className={s.li}>You share ideas, feedback, and opportunities</li>
          <li className={s.li}>You remind each other of Allah when one of you drifts</li>
          <li className={s.li}>You check on each other during difficult periods</li>
          <li className={s.li}>You are honest about mistakes and blind spots</li>
        </ul>
        <p className={s.p}><strong>Where to find these men:</strong></p>
        <ul className={s.ul}>
          <li className={s.li}><strong>The masjid</strong> — particularly men who attend Fajr consistently. They've demonstrated character before you've exchanged a word.</li>
          <li className={s.li}><strong>The gym</strong> — men who train seriously have proven self-discipline that tends to carry into other areas.</li>
          <li className={s.li}><strong>Productive communities</strong> — groups organized around building businesses, skills, and self-improvement. Be selective.</li>
          <li className={s.li}><strong>Courses and workshops</strong> — when you invest in development, you end up alongside people who do the same.</li>
        </ul>
        <p className={s.p}>Do not try to force brotherhood. It is built through consistent shared experience. Show up to the right places. Be someone worth knowing.</p>
      </div>

      <div className={s.section}>
        <h2>Building Social Skills</h2>
        <p className={s.p}>If you struggle socially — awkwardness, overthinking, nerves in groups — this is a skill gap, not a personality trait. Skills can be built.</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Eye contact.</strong> Hold eye contact slightly longer than feels comfortable. This single change shifts how people perceive you.</li>
          <li className={s.li}><strong>Listen to understand, not to respond.</strong> Real listening is rare and magnetic. Be fully present with what someone is saying.</li>
          <li className={s.li}><strong>Ask better questions.</strong> Follow the thread of what someone seems most energized talking about. Be genuinely curious.</li>
          <li className={s.li}><strong>Let go of approval-seeking.</strong> When you stop needing people to like you, you become relaxed. Relaxed people are naturally more engaging.</li>
          <li className={s.li}><strong>Develop yourself first.</strong> A man with a mission, informed opinions, and genuine expertise is inherently interesting.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Solitude vs. Isolation</h2>
        <p className={s.p}>A man who cannot be alone with his thoughts is running from himself.</p>
        <p className={s.p}>
          <strong>Solitude</strong> is a skill — the ability to sit with yourself, think without entertainment, enjoy your own company. This is where clarity comes from.
          Walk 30 minutes daily without earphones. Journal for 10 minutes. Spend evenings alone with no content occasionally.
        </p>
        <div className={s.highlight}>
          <p><strong>The warning:</strong> Do not confuse healthy solitude with unhealthy isolation. Human connection is essential. Brotherhood is essential. Be complete alone. Be powerful together. Both.</p>
        </div>
      </div>
    </PageLayout>
  )
}
