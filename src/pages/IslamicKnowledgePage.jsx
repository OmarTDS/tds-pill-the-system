import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <div className={s.arabicBlock} style={{marginBottom: '32px'}}>
      <p className={s.arabic}>أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ</p>
      <p className={s.arabicTranslation}>"Verily, in the remembrance of Allah do hearts find rest."</p>
      <p className={s.arabicSource}>— القرآن 13:28</p>
    </div>
    <p className={s.p}>For a Muslim man, spiritual development is not a supplement to self-improvement — it IS self-improvement. The deen provides the framework, the purpose, the accountability, and the fuel for everything else in this system.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>The Foundation: The Five Pillars</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Shahada</strong> — Your declaration of faith must be lived, not just stated. Every decision should be filtered through it.</li>
        <li className={s.li}><strong>Salah</strong> — The cornerstone of your day. Five mandatory interruptions that force you to stop and recalibrate. Pray on time, in the masjid when possible, with full presence.</li>
        <li className={s.li}><strong>Zakat</strong> — Giving purifies wealth and ego. It breaks the grip of materialism.</li>
        <li className={s.li}><strong>Sawm</strong> — Ramadan is the ultimate annual discipline reset. 30 days of controlling hunger, thirst, and desire. Use it intentionally: deepen your Quran connection, reset habits, increase worship.</li>
        <li className={s.li}><strong>Hajj</strong> — Make it a life goal. Begin saving for it now if you are able.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Daily Spiritual Practices</h2>
      <p className={s.p}><strong>Morning Adhkar (10–15 minutes after Fajr)</strong></p>
      <p className={s.p}>Recite the morning remembrances. They are a shield for your day.</p>
      <ul className={s.ul}>
        <li className={s.li}>Ayat al-Kursi (Quran 2:255)</li>
        <li className={s.li}>Surah Al-Ikhlas, Al-Falaq, An-Nas (3x each)</li>
        <li className={s.li}>Subhanallah (33x), Alhamdulillah (33x), Allahu Akbar (34x)</li>
      </ul>
      <p className={s.p} style={{marginTop: '20px'}}><strong>Quran (15–30 minutes daily)</strong></p>
      <p className={s.p}>Read every single day, even if it's just one page. One page a day finishes the Quran in under 2 years. Go further: learn the meaning of what you recite.</p>
      <p className={s.p} style={{marginTop: '20px'}}><strong>Evening Adhkar (before sleep)</strong></p>
      <p className={s.p}>Seal your day with remembrance. Ask Allah for forgiveness. Sleep in wudu when possible.</p>
      <p className={s.p} style={{marginTop: '20px'}}><strong>Tahajjud (optional but powerful)</strong></p>
      <p className={s.p}>The Prophet ﷺ said the best prayer after the obligatory ones is the night prayer. Even 2 rakaat in the last third of the night carries immense closeness to Allah.</p>
    </div>
    <div className={s.section}><h2>Quran Study Plan</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Phase 1: Recitation</strong> — Ensure correct recitation. Learn tajweed basics through an app or teacher.</li>
        <li className={s.li}><strong>Phase 2: Tafsir</strong> — Dive deeper. Recommended: Ibn Kathir (detailed) or Tafsir Al-Sa'di (clear and practical).</li>
        <li className={s.li}><strong>Phase 3: Memorization (Hifz)</strong> — Memorize what you can. Start with short surahs if you haven't already.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Islamic Knowledge Priorities</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Aqeedah (Creed)</strong> — Know what you believe and why. Understand the names and attributes of Allah.</li>
        <li className={s.li}><strong>Fiqh (Islamic Law)</strong> — Know the rulings governing your daily life: prayer, fasting, transactions, marriage.</li>
        <li className={s.li}><strong>Seerah (The Prophet's Biography)</strong> — Study his life deeply. He is the model of the man this system is building toward: disciplined, purposeful, strong, emotionally intelligent, generous, just, and deeply connected to Allah.</li>
        <li className={s.li}><strong>Hadith</strong> — Start with Riyad as-Salihin or Forty Hadith of Imam Nawawi.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Tawbah — The Power of Repentance</h2>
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
  </>)
}

function ArContent() {
  return (<>
    <div className={s.arabicBlock} style={{marginBottom: '32px'}}>
      <p className={s.arabic}>أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ</p>
      <p className={s.arabicTranslation}>"ألا بذكر الله تطمئن القلوب."</p>
      <p className={s.arabicSource}>— القرآن 13:28</p>
    </div>
    <p className={s.p}>للراجل المسلم، التطوير الروحي مش إضافة للتطوير الذاتي — هو نفسه التطوير الذاتي. الدين بيوفّر الإطار والهدف والمحاسبة والوقود لكل حاجة تانية في النظام ده.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>الأساس: أركان الإسلام الخمسة</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>الشهادة</strong> — إقرارك بالإيمان لازم يتعاش مش بس يتقال. كل قرار لازم يتفلتر منه.</li>
        <li className={s.li}><strong>الصلاة</strong> — حجر الأساس في يومك. خمس وقفات إجبارية بتجبرك توقف وتعيد معايرة نفسك. صلّي في وقتها، في المسجد لو أمكن، بحضور كامل.</li>
        <li className={s.li}><strong>الزكاة</strong> — العطاء بيطهّر الثروة والنفس. بيكسر قبضة المادية.</li>
        <li className={s.li}><strong>الصوم</strong> — رمضان هو أقوى إعادة ضبط سنوية للانضباط. 30 يوم تتحكم في الجوع والعطش والشهوة. استخدمه بوعي: عمّق علاقتك بالقرآن، إعادة ضبط عاداتك، زوّد عبادتك.</li>
        <li className={s.li}><strong>الحج</strong> — إعمله هدف في حياتك. إبدأ تادّخر له دلوقتي لو قادر.</li>
      </ul>
    </div>
    <div className={s.section}><h2>الممارسات الروحية اليومية</h2>
      <p className={s.p}><strong>أذكار الصباح (10–15 دقيقة بعد الفجر)</strong></p>
      <p className={s.p}>قول أذكار الصباح. دي درع ليومك.</p>
      <ul className={s.ul}>
        <li className={s.li}>آية الكرسي (البقرة 255)</li>
        <li className={s.li}>سورة الإخلاص والفلق والناس (3 مرات لكل واحدة)</li>
        <li className={s.li}>سبحان الله (33 مرة)، الحمد لله (33 مرة)، الله أكبر (34 مرة)</li>
      </ul>
      <p className={s.p} style={{marginTop: '20px'}}><strong>القرآن (15–30 دقيقة يومياً)</strong></p>
      <p className={s.p}>اقرأ كل يوم، حتى لو صفحة واحدة. صفحة في اليوم تخلّص القرآن في أقل من سنتين. روّح أعمق: تعلم معنى اللي بتقرأه.</p>
      <p className={s.p} style={{marginTop: '20px'}}><strong>أذكار المساء (قبل النوم)</strong></p>
      <p className={s.p}>إختم يومك بالذكر. اطلب المغفرة من الله. نام على وضوء لو أمكن.</p>
      <p className={s.p} style={{marginTop: '20px'}}><strong>قيام الليل (اختياري بس قوي جداً)</strong></p>
      <p className={s.p}>النبي ﷺ قال أفضل صلاة بعد الفريضة هي صلاة الليل. حتى ركعتين في الثلث الأخير من الليل فيهم قرب هائل من الله.</p>
    </div>
    <div className={s.section}><h2>خطة دراسة القرآن</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>المرحلة 1: التلاوة</strong> — تأكد من صحة التلاوة. تعلم أساسيات التجويد من تطبيق أو معلم.</li>
        <li className={s.li}><strong>المرحلة 2: التفسير</strong> — تعمّق أكتر. الموصى بيه: ابن كثير (مفصّل) أو تفسير السعدي (واضح وعملي).</li>
        <li className={s.li}><strong>المرحلة 3: الحفظ</strong> — احفظ ما تقدر عليه. إبدأ بالسور القصيرة لو لسه ما حفظتهاش.</li>
      </ul>
    </div>
    <div className={s.section}><h2>أولويات المعرفة الإسلامية</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>العقيدة</strong> — اعرف إيه اللي بتؤمن بيه وليه. إفهم أسماء الله وصفاته.</li>
        <li className={s.li}><strong>الفقه</strong> — اعرف الأحكام اللي بتنظّم حياتك اليومية: الصلاة، الصيام، المعاملات، الزواج.</li>
        <li className={s.li}><strong>السيرة النبوية</strong> — ادرس حياته بعمق. هو النموذج للراجل اللي النظام ده بيبنيه: منضبط، هادف، قوي، ذكي عاطفياً، كريم، عادل، ومتصل بالله بعمق.</li>
        <li className={s.li}><strong>الحديث</strong> — إبدأ برياض الصالحين أو الأربعين النووية.</li>
      </ul>
    </div>
    <div className={s.section}><h2>التوبة — قوة الرجوع لله</h2>
      <p className={s.p}>مهما عملت، باب التوبة مفتوح طول ما إنت حيّ.</p>
      <div className={s.arabicBlock}>
        <p className={s.arabic}>قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا</p>
        <p className={s.arabicSource}>— القرآن 39:53</p>
      </div>
      <p className={s.p}>لما تقع في ذنب، متسيبش الذنب يبعّدك عن الله. تُب فوراً:</p>
      <ol className={s.ol}>
        <li className={s.oli}>ندم حقيقي</li>
        <li className={s.oli}>وقف الذنب فوراً</li>
        <li className={s.oli}>عزم أكيد على عدم الرجوع</li>
        <li className={s.oli}>إصلاح أي ظلم وقع على غيرك (لو ينطبق)</li>
      </ol>
    </div>
  </>)
}

export default function IslamicKnowledgePage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'العلم الشرعي والتطوير الروحي 📖' : '📖 Islamic Knowledge & Spiritual Development'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
