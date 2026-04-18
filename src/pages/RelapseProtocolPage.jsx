import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function RelapseProtocolPage() {
  return (
    <PageLayout title="🔄 The Relapse Protocol">
      <blockquote className={s.callout}>
        You will fall off. This is not pessimism — it is a guarantee. The difference between men who transform their lives and men who
        don't is not that winners never fall. It's that winners have a system for getting back up.
      </blockquote>
      <p className={s.p}>
        Without a protocol, relapse becomes identity: <em>"I always fall off. I can't change. This is just who I am."</em> With a protocol,
        relapse becomes data: <em>"I fell off. Here's why. Here's what I do now."</em>
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <span className={s.stepBadge}>Step 1</span>
        <h2>Stop the Spiral — The 24-Hour Rule</h2>
        <p className={s.p}>
          When you fall off — miss a week at the gym, binge social media, lose your discipline — your brain will try to use it as proof
          that you are a failure. <strong>Do not let one bad day become two. Do not let one bad week become a month.</strong>
        </p>
        <div className={s.highlight}>
          <p>
            The moment you realize you've fallen off, activate this rule: you have <strong>24 hours to reset</strong>. Not next week.
            Not Monday. Within 24 hours, do at least one thing that represents the man you're building yourself into. One workout.
            One prayer on time. One cold shower. One hour of focused work.
          </p>
        </div>
        <p className={s.p}>This breaks the spiral. It sends a signal to your brain: <em>I am still on my path.</em></p>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 2</span>
        <h2>Process, Then Move — The 5-Minute Rule</h2>
        <p className={s.p}>You are allowed to feel disappointed for 5 minutes. Acknowledge it. Then redirect.</p>
        <p className={s.p}>
          Self-pity is a trap. It feels like reflection but it is self-indulgence. Men who wallow in guilt after falling off use that
          guilt as a substitute for action — they feel so bad about not going to the gym that they forget to actually go.
        </p>
        <div className={s.highlight}>
          <p>Feel it. Process it. Let it go. <strong>Move.</strong></p>
        </div>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 3</span>
        <h2>The Honest Post-Mortem</h2>
        <p className={s.p}>Once you've stabilized, do a brief audit. Be a scientist, not a judge.</p>
        <ul className={s.ul}>
          <li className={s.li}>When exactly did I start falling off? What triggered it?</li>
          <li className={s.li}>Was it a specific event, emotion, or environment?</li>
          <li className={s.li}>Was I sleep-deprived, stressed, or isolated?</li>
          <li className={s.li}>Was my environment set up for success or failure?</li>
          <li className={s.li}>What warning signs did I ignore?</li>
        </ul>
        <p className={s.p}>This is about <strong>pattern recognition</strong>, not blame. You need to know your weak points so you can defend against them.</p>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 4</span>
        <h2>Fix the Environment Before Relying on Willpower</h2>
        <p className={s.p}>Most relapses are not failures of willpower — they are failures of environment design. Before trusting yourself to "just try harder," change the environment:</p>
        <ul className={s.ul}>
          <li className={s.li}>Delete the apps that pulled you in</li>
          <li className={s.li}>Remove the bad food from your home</li>
          <li className={s.li}>Rearrange your room so your gym bag is the first thing you see</li>
          <li className={s.li}>Put your phone in another room when you sleep</li>
          <li className={s.li}>Tell someone what happened and what you're doing about it</li>
        </ul>
        <div className={s.highlight}>
          <p>Willpower is finite. Environment is always on. <strong>Design your surroundings for the man you want to be.</strong></p>
        </div>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 5</span>
        <h2>Lower the Bar Temporarily</h2>
        <p className={s.p}>When coming back, do not go from 0 to 100. That is how men burn out and relapse again. Lower the bar for 1 week:</p>
        <ul className={s.ul}>
          <li className={s.li}>Instead of 1 hour at the gym → go for 30 minutes</li>
          <li className={s.li}>Instead of a perfect diet → just cut junk food</li>
          <li className={s.li}>Instead of 2 hours of deep work → do 1 focused hour</li>
        </ul>
        <p className={s.p}>The goal is to rebuild momentum, not make up for lost time. <strong>Consistency at 60% beats perfection attempted and abandoned at 100%.</strong></p>
      </div>

      <div className={s.section}>
        <span className={s.stepBadge}>Step 6</span>
        <h2>Recommit to Identity</h2>
        <p className={s.p}>The deepest version of recovery is not behavioral — it is identity-level.</p>
        <p className={s.p}>Remind yourself of who you are becoming. Read your goals. Read this system. Look at how far you've come. Reconnect with your purpose.</p>
        <div className={s.highlight}>
          <p><em>"This slip does not define me. My pattern defines me. I choose to make the pattern good."</em></p>
        </div>
      </div>

      <div className={s.section}>
        <h2>Common Relapse Triggers & Solutions</h2>
        <div className={s.tableWrapper}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Trigger</th>
                <th>Why It Happens</th>
                <th>The Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Emotional stress</strong></td>
                <td>You use old habits to cope</td>
                <td>Build healthy coping: walk, pray, journal</td>
              </tr>
              <tr>
                <td><strong>Social environment</strong></td>
                <td>Friends normalize bad habits</td>
                <td>Limit time with people who pull you backward</td>
              </tr>
              <tr>
                <td><strong>Sleep deprivation</strong></td>
                <td>Willpower collapses when tired</td>
                <td>Protect sleep ruthlessly</td>
              </tr>
              <tr>
                <td><strong>All-or-nothing thinking</strong></td>
                <td>One miss becomes total failure</td>
                <td>Adopt the "never miss twice" rule</td>
              </tr>
              <tr>
                <td><strong>Isolation</strong></td>
                <td>No accountability</td>
                <td>Check in with someone weekly</td>
              </tr>
              <tr>
                <td><strong>Boredom</strong></td>
                <td>No mission or purpose</td>
                <td>Reconnect with your goals and get to work</td>
              </tr>
              <tr>
                <td><strong>Overconfidence</strong></td>
                <td>"I've got this, I can relax"</td>
                <td>Never relax your systems</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className={s.section}>
        <h2>The Golden Rule: Never Miss Twice</h2>
        <p className={s.p}>You will miss days. That is acceptable. Missing twice in a row is where the slide begins.</p>
        <div className={s.highlight}>
          <p><strong>Never miss twice.</strong> Miss once — get back immediately. That's the whole rule.</p>
        </div>
        <p className={s.p}>The strongest trees are the ones that have weathered the most storms. Every time you fall and come back, you learn something and get stronger.</p>
      </div>

      <blockquote className={s.closingQuote}>
        <span className={s.closingQuoteText}>"Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins."</span>
        <span className={s.closingQuoteAttrib}>— Quran 39:53</span>
      </blockquote>
    </PageLayout>
  )
}
