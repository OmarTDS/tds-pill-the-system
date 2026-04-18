import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function BodyPage() {
  return (
    <PageLayout title="💪 Body — Health, Physique & Style">
      <blockquote className={s.callout}>
        Your body is the loudest statement you make before you open your mouth. It tells everyone — including yourself — how much you respect your own standards.
      </blockquote>
      <p className={s.p}>
        Every man reading this knows whether he has taken care of his body or neglected it. There is no middle ground, and no excuse changes
        the reality in the mirror. But here is what most men miss: building your body is not primarily about aesthetics. It is about
        discipline, identity, capability, and the signal it sends to the world about the kind of man you are choosing to become.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>🔥 Why Every Man Must Build His Body</h2>
        <p className={s.p}>Training is not optional. It is maintenance. A man who does not train is choosing slow decay — not immediately visible, but inevitable.</p>
        <ul className={s.ul}>
          <li className={s.li}>
            <strong>It builds transferable discipline.</strong> Every rep you complete when you do not want to is a vote for the version of you
            that does hard things anyway. That willpower transfers to every area of your life.
          </li>
          <li className={s.li}>
            <strong>It rebuilds your brain chemistry.</strong> Exercise is the most effective natural antidepressant available to you right now —
            free, accessible, and with zero side effects. It floods your brain with dopamine, serotonin, and endorphins.
          </li>
          <li className={s.li}>
            <strong>It optimizes your testosterone.</strong> Heavy compound lifting is one of the most reliable natural testosterone optimizers.
            Higher testosterone means higher energy, higher drive, higher focus, better sleep, and better body composition.
          </li>
          <li className={s.li}>
            <strong>It makes you capable.</strong> A physically strong man moves through the world differently. He stands differently.
            Physical strength is not just about muscles — it is about knowing you can handle things.
          </li>
          <li className={s.li}>
            <strong>It demands presence.</strong> You cannot train with full intensity while thinking about something else. This mental reset,
            repeated regularly, is deeply stabilizing.
          </li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>🏋️ Training — The Non-Negotiable Plan</h2>
        <div className={s.highlight}>
          <p><strong>The minimum standard:</strong> Train 4 days per week. This is not a goal. It is the floor. More is better if recovery allows.</p>
        </div>

        <p className={s.p}><strong>The Foundational Movements</strong></p>
        <p className={s.p}>Before you worry about any advanced technique — master these:</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Squat</strong> — the king of all lower body movements. Non-negotiable.</li>
          <li className={s.li}><strong>Deadlift</strong> — the most complete full-body strength exercise. Develops the posterior chain.</li>
          <li className={s.li}><strong>Bench Press</strong> — the primary horizontal push. Chest, shoulders, triceps.</li>
          <li className={s.li}><strong>Overhead Press</strong> — the vertical push. Builds shoulder width and core stability under load.</li>
          <li className={s.li}><strong>Barbell Row</strong> — the primary horizontal pull. Develops back thickness and posture.</li>
          <li className={s.li}><strong>Pull-ups / Lat Pulldown</strong> — the vertical pull. Develops the V-taper and bicep strength.</li>
        </ul>

        <p className={s.p} style={{marginTop: '24px'}}><strong>Progressive Overload — The Only Secret</strong></p>
        <p className={s.p}>
          Consistently demand more from your body than it is currently capable of, and it will adapt. Add weight. Add reps. Reduce rest time.
          Without progressive overload, you can train for years and look exactly the same.
        </p>

        <p className={s.p} style={{marginTop: '24px'}}><strong>Beginner Protocol</strong></p>
        <p className={s.p}>If you are new to training, run a structured program for a minimum of 6 months before changing anything:</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Starting Strength</strong> (linear progression, 3x per week) — the gold standard for raw strength</li>
          <li className={s.li}><strong>GZCLP</strong> (4 days, volume and intensity balanced) — excellent for beginners who want more frequency</li>
          <li className={s.li}><strong>PPL</strong> (Push/Pull/Legs, 6 days) — higher volume, ideal once basic movement patterns are solid</li>
        </ul>
        <p className={s.p}>Pick one. Commit fully. Do not switch programs when progress feels slow.</p>

        <p className={s.p} style={{marginTop: '24px'}}><strong>Cardio</strong></p>
        <p className={s.p}>
          <strong>Walk daily.</strong> 30–60 minutes, ideally outside in natural light. This single habit does more for your mental health,
          cardiovascular health, and longevity than most people realize. Add 2–3 cardio sessions per week beyond that.
        </p>
      </div>

      <div className={s.section}>
        <h2>🍗 Nutrition — Building the Body From the Inside</h2>
        <p className={s.p}>You cannot out-train a consistently poor diet. The gym is where you apply the stimulus. Food is what your body uses to respond to it.</p>

        <p className={s.p}><strong>The Priority Stack (In Order of Importance)</strong></p>
        <ol className={s.ol}>
          <li className={s.oli}>
            <strong>Protein — The Non-Negotiable.</strong> Target 1g of protein per pound of bodyweight daily. Without adequate protein,
            muscle growth is physiologically impossible. Best sources: chicken, beef, eggs, fish, Greek yogurt, legumes.
          </li>
          <li className={s.oli}>
            <strong>Caloric Balance — Know Your Goal.</strong> Losing fat? Eat in a 300–500 calorie deficit. Building muscle? Eat in a 200–300
            calorie surplus. Pick a phase, run it for 12–16 weeks, then adjust.
          </li>
          <li className={s.oli}>
            <strong>Whole Foods First.</strong> Build your diet from: rice, oats, potatoes, vegetables, fruits, meat, eggs, fish, nuts,
            and legumes. The closer your diet is to these, the better your body will function.
          </li>
          <li className={s.oli}>
            <strong>Eliminate Sugar.</strong> Sugar spikes insulin, drives fat storage, crashes energy, and provides zero nutritional value.
            Remove: soft drinks (entirely), packaged sweets, pastries, flavored yogurts.
          </li>
          <li className={s.oli}>
            <strong>Hydration.</strong> Drink 2–3 liters of water daily. Chronic dehydration causes fatigue, brain fog, and reduced physical performance.
          </li>
          <li className={s.oli}>
            <strong>Meal Timing.</strong> Eat protein within 1–2 hours post-workout. Avoid large meals late at night. Space meals 3–5 hours apart.
          </li>
        </ol>
      </div>

      <div className={s.section}>
        <h2>😴 Sleep — The Most Underrated Variable</h2>
        <p className={s.p}>Every training session and nutrition choice is undermined by inadequate sleep. Sleep is when:</p>
        <ul className={s.ul}>
          <li className={s.li}>Growth hormone is secreted (primarily during deep sleep stages)</li>
          <li className={s.li}>Muscle tissue is repaired and rebuilt</li>
          <li className={s.li}>90% of daily testosterone production happens</li>
          <li className={s.li}>Cortisol is regulated and willpower is restored</li>
        </ul>
        <div className={s.highlight}>
          <p><strong>The minimum: 7 hours. The optimal: 7.5–8.5 hours.</strong> Less than 6 hours reduces testosterone measurably and impairs cognitive function to the equivalent of being legally drunk.</p>
        </div>
        <p className={s.p}><strong>Sleep hygiene non-negotiables:</strong></p>
        <ul className={s.ul}>
          <li className={s.li}>Consistent sleep and wake time every day including weekends</li>
          <li className={s.li}>Room temperature 18–20°C (cool)</li>
          <li className={s.li}>Complete darkness — even small amounts of light disrupt melatonin</li>
          <li className={s.li}>No screens for 30–60 minutes before bed</li>
          <li className={s.li}>No caffeine after 2pm — caffeine has a 5–6 hour half-life</li>
          <li className={s.li}>Morning sunlight within 30 minutes of waking</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>👔 Style & Appearance — Looking Like the Man You Are Becoming</h2>
        <p className={s.p}>You do not need money to look good. You need intentionality. A man who understands fit, grooming, and personal presentation can look sharp on any budget.</p>

        <p className={s.p}><strong>Fit Over Brand — Always</strong></p>
        <p className={s.p}>A $20 shirt that fits perfectly will look better than a $200 shirt that doesn't. Fit is the single most important variable. Key fit rules:</p>
        <ul className={s.ul}>
          <li className={s.li}>Shoulders of shirts sit on the edge of your actual shoulder</li>
          <li className={s.li}>No excess fabric pooling at the waist or chest</li>
          <li className={s.li}>Trousers have a clean break at the shoe</li>
          <li className={s.li}>Sleeves end at the wrist bone</li>
        </ul>

        <p className={s.p} style={{marginTop:'20px'}}><strong>Build a Signature — Don't Chase Trends</strong></p>
        <p className={s.p}>
          Fashion trends are designed to make you spend money. A man with a signature style does not need to chase trends.
          Start with your aesthetic direction: classic and clean, streetwear, smart casual, minimalist, athletic. Build around it
          with a small number of high-quality pieces rather than many low-quality ones.
        </p>
        <p className={s.p}>
          <strong>The neutral foundation:</strong> Build your wardrobe around white, black, navy, grey, camel, olive.
          These all work together and allow one statement piece to carry an outfit without clashing.
        </p>

        <p className={s.p} style={{marginTop:'20px'}}><strong>Grooming — The Floor, Not the Ceiling</strong></p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Haircut:</strong> Find one good barber. Go every 3–4 weeks. A fresh cut changes your energy more than almost anything else.</li>
          <li className={s.li}><strong>Beard/Facial hair:</strong> Either keep a clean shave or a well-maintained beard. There is no middle ground.</li>
          <li className={s.li}><strong>Skincare (3-step, 3 minutes):</strong> Cleanser morning and night → Moisturize → SPF during daylight hours.</li>
          <li className={s.li}><strong>Body:</strong> Shower daily. Deodorant. Nails trimmed and clean. These are the absolute baseline.</li>
          <li className={s.li}><strong>Scent:</strong> A signature fragrance is memorable in a way no visual element can match. Invest in one quality fragrance.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>🪞 The Identity Principle</h2>
        <p className={s.p}>
          The man who succeeds does not train to look better. He trains because <strong>he is a man who takes care of his body</strong> —
          and that is simply what such a man does. It is not negotiated with. It is not dependent on motivation. It is identity.
        </p>
        <p className={s.p}>
          The man who fails treats training and health as goals he is trying to reach. When motivation disappears — he stops.
          Because it was never about who he is. It was about what he wanted.
        </p>
        <p className={s.p}>Decide who you are. Let the habits follow from that decision.</p>
      </div>

      <blockquote className={s.closingQuote}>
        <span className={s.closingQuoteText}>"Take care of your body. It's the only place you have to live."</span>
        <span className={s.closingQuoteAttrib}>— Jim Rohn</span>
      </blockquote>
    </PageLayout>
  )
}
