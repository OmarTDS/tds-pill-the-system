import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function MindsetPage() {
  return (
    <PageLayout title="🧠 Mindset">
      <blockquote className={s.callout}>
        The mind is not something you have. It is something you build — or neglect. Most men neglect it.
      </blockquote>

      <p className={s.p}>
        Your mind is the engine behind every result in your life. Your bank account, your body, your relationships, your daily output —
        all of it flows from the quality of your thinking. Fix the mind first. Everything else becomes easier.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>🌱 The Garden Metaphor</h2>
        <p className={s.p}>
          Think of your mind as a garden. Every thought you entertain is a seed. Feed it water and sunlight — through reading, reflection,
          and experience — and it grows into conviction and capability. Leave it untended, and weeds take over: self-doubt, excuses,
          limiting beliefs, negative self-talk.
        </p>
        <p className={s.p}>The gardener does two things: <strong>he pulls weeds, and he plants flowers.</strong></p>
        <p className={s.p}>
          Pulling weeds means catching and dismissing thoughts like <em>"I'm not ready yet," "I'm not smart enough," "What if I fail?," "I'll start Monday."</em>
        </p>
        <p className={s.p}>
          Planting flowers means deliberately installing beliefs like <em>"Every problem has a solution," "I am capable of hard things," "Failure is feedback, not a verdict," "I am becoming better every single day."</em>
        </p>
        <p className={s.p}>You don't wait for good thoughts to arrive. You cultivate them intentionally.</p>
      </div>

      <div className={s.section}>
        <h2>🔍 What Mindset Actually Is</h2>
        <p className={s.p}>
          Mindset is not a mood. It is not something you have on good days and lose on bad ones. It is a <strong>skill built through
          learning, reflection, and application</strong> — through reading, testing ideas against reality, and updating your beliefs
          when you're wrong. Unlike fitness (which plateaus) or money (which has diminishing returns), mindset has <strong>no ceiling</strong>.
        </p>
        <p className={s.p}><strong>The four pillars of a strong mindset:</strong></p>
        <ul className={s.ul}>
          <li className={s.li}>
            <strong>Stoicism</strong> — You do not react emotionally to things outside your control. You observe, you assess, you respond.
            Marcus Aurelius governed an empire by this principle. The Prophet Muhammad ﷺ endured years of persecution in Makkah with
            patience and clarity. Stoicism is not suppressing emotion — it is refusing to be controlled by it.
          </li>
          <li className={s.li}>
            <strong>Earned Optimism</strong> — Not the naive optimism of pretending problems don't exist. Earned optimism is the belief
            that <em>you have the capability to figure this out</em>, even when you can't see how yet. The man who believes the problem
            is solvable will keep looking for a solution. The man who doesn't will stop.
          </li>
          <li className={s.li}>
            <strong>Confidence</strong> — Not arrogance. Arrogance is insecurity wearing a costume. True confidence is quiet. It is the
            knowledge — built through doing hard things repeatedly — that you can handle what comes at you.
          </li>
          <li className={s.li}>
            <strong>Growth Orientation</strong> — Every failure is data. Every hard day is training. Every setback is a setup. The
            growth-oriented man does not ask <em>"Why is this happening to me?"</em> He asks <em>"What is this teaching me, and what do I do next?"</em>
          </li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>🧠 The Two Minds — Your Real Internal Battle</h2>
        <p className={s.p}>Your brain has two primary modes:</p>
        <ul className={s.ul}>
          <li className={s.li}>
            <strong>The prefrontal cortex</strong> — rational, long-term, goal-directed. This is the part that wants to go to the gym,
            build a business, and honor your commitments.
          </li>
          <li className={s.li}>
            <strong>The limbic system</strong> — primal, short-term, comfort-seeking. This is the part that says <em>"just one more episode," "I'll start tomorrow," "you deserve a break."</em>
          </li>
        </ul>
        <p className={s.p}>
          Every time you obey the comfort-seeking mind, you reinforce it. Every time you override it, you weaken it.
          The discipline of self-improvement is largely the ongoing project of letting the rational mind win.
        </p>
        <p className={s.p}>In Islamic tradition, this is the battle with the <strong>nafs</strong> — the lower self. The Quran names it directly:</p>
        <div className={s.arabicBlock}>
          <p className={s.arabic}>إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ</p>
          <p className={s.arabicTranslation}>"Indeed, the soul is a persistent enjoiner of evil."</p>
          <p className={s.arabicSource}>— Quran 12:53</p>
        </div>
        <p className={s.p}>
          Your inner voice is not your ally by default. The man who masters his own mind is more powerful than the man who masters armies.
        </p>
        <div className={s.highlight}>
          <p><strong>The Rule:</strong> When the thought <em>"I don't feel like it"</em> appears — that is the signal to do it. Not tomorrow. Not after you feel ready. <strong>Now.</strong></p>
        </div>
      </div>

      <div className={s.section}>
        <h2>🪞 Identity-Level Thinking</h2>
        <p className={s.p}>
          Most men operate from goals. <em>"I want to lose 10kg." "I want to make $5,000 a month."</em> Goals are fine, but they are fragile.
          They depend on motivation, and motivation is weather.
        </p>
        <p className={s.p}>The shift that changes everything: <strong>move from goal-based thinking to identity-based thinking.</strong></p>

        <div className={s.tableWrapper}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>❌ Goal-Based</th>
                <th>✅ Identity-Based</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>I want to go to the gym</td>
                <td>I am someone who trains — this is what I do</td>
              </tr>
              <tr>
                <td>I want to stop wasting time</td>
                <td>I am someone who protects his time fiercely</td>
              </tr>
              <tr>
                <td>I want to make more money</td>
                <td>I am a man who creates value and is compensated for it</td>
              </tr>
              <tr>
                <td>I want to read more</td>
                <td>I am a student — I always have a book open</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className={s.p}>
          When a behavior is tied to your identity, you stop negotiating with yourself about it. A man who identifies as a Muslim
          does not debate whether to pray. A man who identifies as an athlete does not debate whether to train. The decision was
          already made at the identity level.
        </p>
      </div>

      <div className={s.section}>
        <h2>⚔️ The Daily Mental Battles</h2>
        <p className={s.p}>
          Every day, your mindset is tested through small moments: the alarm goes off and you want to snooze, you sit down to work
          and reach for your phone, something goes wrong and you blame someone else, you feel tired and tell yourself you'll train tomorrow.
        </p>
        <p className={s.p}>
          Each of these is a battlefield. Win them consistently and you build an unshakeable mind. Lose them consistently and you
          become someone who cannot be trusted by others — or by yourself.
        </p>
        <div className={s.highlight}>
          <p><strong>The practice:</strong> At the end of each day, ask — <em>How many of today's small battles did I win? How many did I surrender?</em> Increase your win rate every week. That is the game.</p>
        </div>
      </div>

      <div className={s.section}>
        <h2>📚 How to Feed the Mind</h2>
        <p className={s.p}>A strong mindset is not built on motivational content alone. It is built on real input:</p>
        <ul className={s.ul}>
          <li className={s.li}>
            <strong>Read books</strong> — not summaries, not clips. Full books. 15–30 pages a day minimum. Focus on biography,
            philosophy, and your specific field. Start with: <em>Meditations</em> by Marcus Aurelius, <em>Atomic Habits</em> by James Clear,
            <em>Man's Search for Meaning</em> by Viktor Frankl.
          </li>
          <li className={s.li}>
            <strong>Reflect daily</strong> — journaling is not weakness. It is thinking on paper. 10 minutes of writing every morning
            forces clarity that wandering thoughts never produce.
          </li>
          <li className={s.li}>
            <strong>Audit your inputs</strong> — what you watch, listen to, and read is programming your mind. If your daily input is
            news, drama, and social media, your mind will reflect that. Curate aggressively.
          </li>
          <li className={s.li}>
            <strong>Seek discomfort</strong> — the mind grows under pressure, not comfort. Deliberately seek situations that challenge
            you: difficult conversations, hard physical training, learning new skills, public speaking. Each one expands what your
            mind considers possible.
          </li>
        </ul>
      </div>

      <blockquote className={s.closingQuote}>
        <span className={s.closingQuoteText}>"As a man thinketh in his heart, so is he."</span>
        <span className={s.closingQuoteAttrib}>The mind leads. Everything else follows. Fix this first.</span>
      </blockquote>
    </PageLayout>
  )
}
