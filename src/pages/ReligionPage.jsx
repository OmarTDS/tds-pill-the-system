import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function ReligionPage() {
  return (
    <PageLayout title="🕌 Religion & Purpose">
      <blockquote className={s.callout}>
        A man without purpose is not resting. He is stagnating. The decay is just slow enough that he mistakes it for comfort.
      </blockquote>
      <p className={s.p}>
        Every man who has built anything meaningful was driven by something beyond himself. That force is purpose. Without it, no amount
        of discipline, training, or money will sustain you — because you will always be building toward nothing. This page ties everything else together.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>Why You Exist</h2>
        <p className={s.p}>For the Muslim man, ultimate purpose is answered with clarity:</p>
        <div className={s.arabicBlock}>
          <p className={s.arabic}>وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ</p>
          <p className={s.arabicTranslation}>"And I did not create the jinn and mankind except to worship Me."</p>
          <p className={s.arabicSource}>— Quran 51:56</p>
        </div>
        <p className={s.p}>
          But worship in Islam is not confined to salah and Quran. Worship is any righteous action done with sincere intention within
          halal limits: earning halal income, building your health, pursuing knowledge, being a trustworthy friend, building a business
          that serves others honestly.
        </p>
        <div className={s.highlight}>
          <p>Your entire life can be an act of worship when approached with intention. Islam is not a ritual you perform for one hour on Friday. It is the operating system you run 24/7.</p>
        </div>
      </div>

      <div className={s.section}>
        <h2>What Islam Provides the Man Who Submits</h2>
        <ul className={s.ul}>
          <li className={s.li}><strong>Structure</strong> — Salah organizes your day into five non-negotiable anchor points. No matter how chaotic things get, you have five scheduled moments of return and recalibration.</li>
          <li className={s.li}><strong>Accountability</strong> — You are accountable to Allah before anyone else. He knows your intention. He sees your private moments. This awareness — truly internalized — makes you a better man in every area.</li>
          <li className={s.li}><strong>Meaning in difficulty</strong> — The Muslim understands that trials are tests, and passing tests elevates your rank with Allah. Pain is not punishment. It is refinement. This reframe converts suffering into fuel.</li>
          <li className={s.li}><strong>Brotherhood</strong> — The ummah connects men from every background around shared values and shared commitment.</li>
          <li className={s.li}><strong>Hope that cannot be taken</strong> — No matter how far you have fallen, tawbah is always open. Allah is Al-Tawwab and Al-Ghafur.</li>
        </ul>
        <div className={s.arabicBlock}>
          <p className={s.arabic}>قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ</p>
          <p className={s.arabicSource}>— سورة الزمر 39:53</p>
        </div>
      </div>

      <div className={s.section}>
        <h2>Salah — The Pillar Everything Rests On</h2>
        <p className={s.p}>If there is one practice that anchors everything else, it is the five daily prayers, prayed on time with presence.</p>
        <blockquote className={s.quote}>
          "أول ما يحاسب عليه العبد يوم القيامة الصلاة، فإن صلحت صلح سائر عمله."
          <span className={s.quoteAttrib}>— النبي محمد ﷺ</span>
        </blockquote>
        <ul className={s.ul}>
          <li className={s.li}><strong>Fajr before sunrise</strong> forces you to win the first battle of every day. Before most men have opened their eyes, you have already submitted to Allah and begun your day with intention.</li>
          <li className={s.li}><strong>The five prayers create rhythm</strong> that interrupts your day before you lose yourself in it. Business, work, social life — they work around the salah. Not the other way around.</li>
          <li className={s.li}><strong>Praying in the masjid</strong> adds brotherhood. The men you see at Fajr consistently — those are men worth knowing.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Finding Your Worldly Mission</h2>
        <p className={s.p}>Within the framework of your deen, Allah gave you specific gifts, interests, and experiences. Your worldly mission is how you channel those into service.</p>
        <p className={s.p}>A mission is not a vague dream. <em>"I want to be successful"</em> is a feeling, not a mission.</p>
        <p className={s.p}><strong>A real mission is specific and serves others:</strong></p>
        <ul className={s.ul}>
          <li className={s.li}>"I am building a content brand that helps young Muslim men rebuild their lives."</li>
          <li className={s.li}>"I am building a service business that generates financial freedom for my family."</li>
          <li className={s.li}>"I am becoming a doctor who uses his platform to educate the community on health."</li>
        </ul>
        <p className={s.p}>Your mission should have three qualities:</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Bigger than you.</strong> Real missions serve people. Who does your work make better off?</li>
          <li className={s.li}><strong>Challenging enough to require Allah's help.</strong> The right mission should push you. That tension keeps you in tawakkul and continuous dua.</li>
          <li className={s.li}><strong>Aligned with your deen.</strong> Halal income, honest dealings, ethical conduct. These are not limitations — they are the conditions for barakah.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Tawakkul — Working Hard and Trusting Allah</h2>
        <blockquote className={s.quote}>
          The Prophet ﷺ said to the man who asked whether to tie his camel or trust Allah: "Tie it, then put your trust in Allah."
        </blockquote>
        <p className={s.p}>
          Do your absolute maximum. Then release the outcome to Allah. Attach your peace to the quality of your effort and sincerity,
          not to the result. This produces effort without anxiety, action without attachment, and consistency without burnout.
        </p>
      </div>

      <div className={s.section}>
        <h2>Daily Alignment — Two Minutes Every Morning</h2>
        <p className={s.p}><strong>Before your phone, ask:</strong></p>
        <ol className={s.ol}>
          <li className={s.oli}>Am I living today in a way pleasing to Allah?</li>
          <li className={s.oli}>What is the one move today that advances my mission?</li>
          <li className={s.oli}>Who am I becoming through the choices I make today?</li>
        </ol>
        <p className={s.p} style={{marginTop:'16px'}}><strong>Every night before sleep:</strong></p>
        <ol className={s.ol}>
          <li className={s.oli}>Did I pray all five prayers on time?</li>
          <li className={s.oli}>Did I do the work my mission required?</li>
          <li className={s.oli}>What am I grateful for? What do I improve tomorrow?</li>
        </ol>
      </div>
    </PageLayout>
  )
}
