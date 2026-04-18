import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function IslamicKnowledgePage() {
  return (
    <PageLayout title="📖 Islamic Knowledge & Spiritual Development">
      <div className={s.arabicBlock} style={{marginBottom: '32px'}}>
        <p className={s.arabic}>أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ</p>
        <p className={s.arabicTranslation}>"Verily, in the remembrance of Allah do hearts find rest."</p>
        <p className={s.arabicSource}>— القرآن 13:28</p>
      </div>
      <p className={s.p}>
        For a Muslim man, spiritual development is not a supplement to self-improvement — it IS self-improvement. The deen provides the
        framework, the purpose, the accountability, and the fuel for everything else in this system.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>The Foundation: The Five Pillars</h2>
        <ul className={s.ul}>
          <li className={s.li}><strong>Shahada</strong> — Your declaration of faith must be lived, not just stated. Every decision should be filtered through it.</li>
          <li className={s.li}><strong>Salah</strong> — The cornerstone of your day. Five mandatory interruptions that force you to stop and recalibrate. Pray on time, in the masjid when possible, with full presence.</li>
          <li className={s.li}><strong>Zakat</strong> — Giving purifies wealth and ego. It breaks the grip of materialism.</li>
          <li className={s.li}><strong>Sawm</strong> — Ramadan is the ultimate annual discipline reset. 30 days of controlling hunger, thirst, and desire. Use it intentionally: deepen your Quran connection, reset habits, increase worship.</li>
          <li className={s.li}><strong>Hajj</strong> — Make it a life goal. Begin saving for it now if you are able.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Daily Spiritual Practices</h2>

        <p className={s.p}><strong>Morning Adhkar (10–15 minutes after Fajr)</strong></p>
        <p className={s.p}>Recite the morning remembrances. They are a shield for your day.</p>
        <ul className={s.ul}>
          <li className={s.li}>Ayat al-Kursi (Quran 2:255)</li>
          <li className={s.li}>Surah Al-Ikhlas, Al-Falaq, An-Nas (3x each)</li>
          <li className={s.li}>Subhanallah (33x), Alhamdulillah (33x), Allahu Akbar (34x)</li>
        </ul>

        <p className={s.p} style={{marginTop: '20px'}}><strong>Quran (15–30 minutes daily)</strong></p>
        <p className={s.p}>
          Read every single day, even if it's just one page. One page a day finishes the Quran in under 2 years.
          Go further: learn the meaning of what you recite.
        </p>

        <p className={s.p} style={{marginTop: '20px'}}><strong>Evening Adhkar (before sleep)</strong></p>
        <p className={s.p}>Seal your day with remembrance. Ask Allah for forgiveness. Sleep in wudu when possible.</p>

        <p className={s.p} style={{marginTop: '20px'}}><strong>Tahajjud (optional but powerful)</strong></p>
        <p className={s.p}>
          The Prophet ﷺ said the best prayer after the obligatory ones is the night prayer. Even 2 rakaat in the last third of the
          night carries immense closeness to Allah.
        </p>
      </div>

      <div className={s.section}>
        <h2>Quran Study Plan</h2>
        <ul className={s.ul}>
          <li className={s.li}><strong>Phase 1: Recitation</strong> — Ensure correct recitation. Learn tajweed basics through an app or teacher.</li>
          <li className={s.li}><strong>Phase 2: Tafsir</strong> — Dive deeper. Recommended: Ibn Kathir (detailed) or Tafsir Al-Sa'di (clear and practical).</li>
          <li className={s.li}><strong>Phase 3: Memorization (Hifz)</strong> — Memorize what you can. Start with short surahs if you haven't already.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Islamic Knowledge Priorities</h2>
        <ul className={s.ul}>
          <li className={s.li}><strong>Aqeedah (Creed)</strong> — Know what you believe and why. Understand the names and attributes of Allah.</li>
          <li className={s.li}><strong>Fiqh (Islamic Law)</strong> — Know the rulings governing your daily life: prayer, fasting, transactions, marriage.</li>
          <li className={s.li}><strong>Seerah (The Prophet's Biography)</strong> — Study his life deeply. He is the model of the man this system is building toward: disciplined, purposeful, strong, emotionally intelligent, generous, just, and deeply connected to Allah.</li>
          <li className={s.li}><strong>Hadith</strong> — Start with Riyad as-Salihin or Forty Hadith of Imam Nawawi.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Tawbah — The Power of Repentance</h2>
        <p className={s.p}>No matter what you have done, the door of tawbah is open as long as you are alive.</p>
        <div className={s.arabicBlock}>
          <p className={s.arabic}>قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا</p>
          <p className={s.arabicSource}>— القرآن 39:53</p>
        </div>
        <p className={s.p}>When you fall into sin, do not let guilt push you further from Allah. Make tawbah immediately:</p>
        <ol className={s.ol}>
          <li className={s.oli}>Genuine remorse</li>
          <li className={s.oli}>Stop the sin immediately</li>
          <li className={s.oli}>Firm resolve not to return</li>
          <li className={s.oli}>Make right any wrongs done to others (if applicable)</li>
        </ol>
      </div>
    </PageLayout>
  )
}
