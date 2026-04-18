import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>Your body is the loudest statement you make before you open your mouth. It tells everyone — including yourself — how much you respect your own standards.</blockquote>
    <div className={s.section}><h2>🔥 Why Every Man Must Build His Body</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>It builds transferable discipline.</strong> Every rep you complete when you don't want to transfers to every area of your life.</li>
        <li className={s.li}><strong>It rebuilds your brain chemistry.</strong> Exercise is the most effective natural antidepressant — free and with zero side effects.</li>
        <li className={s.li}><strong>It optimizes your testosterone.</strong> Heavy compound lifting is one of the most reliable natural testosterone optimizers.</li>
        <li className={s.li}><strong>It makes you capable.</strong> Physical strength changes how you carry yourself in every environment.</li>
        <li className={s.li}><strong>It demands presence.</strong> You cannot train with full intensity while thinking about something else.</li>
      </ul>
    </div>
    <div className={s.section}><h2>🏋️ Training — The Non-Negotiable Plan</h2>
      <div className={s.highlight}><p><strong>The minimum standard:</strong> Train 4 days per week. This is the floor, not the goal.</p></div>
      <p className={s.p}><strong>The Foundational Movements:</strong></p>
      <ul className={s.ul}>
        <li className={s.li}><strong>Squat</strong> — the king of all lower body movements</li>
        <li className={s.li}><strong>Deadlift</strong> — the most complete full-body strength exercise</li>
        <li className={s.li}><strong>Bench Press</strong> — primary horizontal push</li>
        <li className={s.li}><strong>Overhead Press</strong> — vertical push, builds shoulder width</li>
        <li className={s.li}><strong>Barbell Row</strong> — primary horizontal pull, develops back thickness</li>
        <li className={s.li}><strong>Pull-ups / Lat Pulldown</strong> — vertical pull, develops the V-taper</li>
      </ul>
      <p className={s.p} style={{marginTop:'16px'}}><strong>Progressive Overload</strong> is the only secret: consistently demand more from your body than it is currently capable of.</p>
      <p className={s.p}><strong>Beginner Programs:</strong> Starting Strength (3x/week) · GZCLP (4 days) · PPL (6 days). Pick one. Commit fully for 6 months minimum.</p>
      <p className={s.p}><strong>Cardio:</strong> Walk daily 30–60 min. Add 2–3 cardio sessions per week.</p>
    </div>
    <div className={s.section}><h2>🍗 Nutrition Priority Stack</h2>
      <ol className={s.ol}>
        <li className={s.oli}><strong>Protein — Non-Negotiable.</strong> 1g per pound of bodyweight daily. Build every meal around protein.</li>
        <li className={s.oli}><strong>Caloric Balance.</strong> Deficit (−300–500 cal) to lose fat. Surplus (+200–300 cal) to build muscle. Pick one phase at a time.</li>
        <li className={s.oli}><strong>Whole Foods First.</strong> Rice, oats, potatoes, vegetables, meat, eggs, fish, nuts.</li>
        <li className={s.oli}><strong>Eliminate Sugar.</strong> Soft drinks entirely. Packaged sweets. Flavored yogurts. All of it.</li>
        <li className={s.oli}><strong>Hydration.</strong> 2–3 liters of water daily. Non-negotiable.</li>
      </ol>
    </div>
    <div className={s.section}><h2>😴 Sleep — The Most Underrated Variable</h2>
      <div className={s.highlight}><p><strong>Minimum: 7 hours. Optimal: 7.5–8.5 hours.</strong> Less than 6 hours reduces testosterone measurably and impairs cognitive function to the equivalent of being legally drunk.</p></div>
      <ul className={s.ul}>
        <li className={s.li}>Consistent sleep and wake time every day</li>
        <li className={s.li}>Room temperature 18–20°C</li>
        <li className={s.li}>Complete darkness</li>
        <li className={s.li}>No screens 30–60 minutes before bed</li>
        <li className={s.li}>No caffeine after 2pm</li>
        <li className={s.li}>Morning sunlight within 30 minutes of waking</li>
      </ul>
    </div>
    <div className={s.section}><h2>👔 Style & Appearance</h2>
      <p className={s.p}><strong>Fit over brand — always.</strong> A $20 shirt that fits perfectly beats a $200 shirt that doesn't. Shoulders sit at the edge of your actual shoulder. No excess fabric. Sleeves end at the wrist.</p>
      <p className={s.p}><strong>Build a signature — don't chase trends.</strong> Neutrals first: white, black, navy, grey, camel, olive. These all work together.</p>
      <p className={s.p}><strong>Grooming essentials:</strong> Fresh haircut every 3–4 weeks. Beard well-kept or clean shave — no middle ground. Skincare: cleanser + moisturizer + SPF. Signature fragrance.</p>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"Take care of your body. It's the only place you have to live."</span><span className={s.closingQuoteAttrib}>— Jim Rohn</span></blockquote>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>جسمك هو أعلى تصريح بتعمله قبل ما تفتح بقّك. بيقول لكل الناس — وليك إنت كمان — قد إيه بتحترم معاييرك.</blockquote>
    <div className={s.section}><h2>🔥 ليه كل راجل لازم يبني جسمه</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>بيبني انضباط قابل للنقل.</strong> كل تكرار بتعمله وإنت مش نفسك هو صوت لصالح النسخة منك اللي بتعمل الحاجات الصعبة. ده الانضباط بينتقل لكل جانب في حياتك.</li>
        <li className={s.li}><strong>بيعيد بناء كيمياء مخك.</strong> الرياضة هي أفضل مضاد اكتئاب طبيعي — مجاني ومن غير أي آثار جانبية.</li>
        <li className={s.li}><strong>بيحسّن التستوستيرون.</strong> رفع الأثقال هو من أفضل طرق رفع التستوستيرون بشكل طبيعي.</li>
        <li className={s.li}><strong>بيخليك قادر.</strong> الراجل القوي جسدياً بيتحرك في الدنيا بطريقة مختلفة — بيوقف مختلف، بيرد مختلف.</li>
        <li className={s.li}><strong>بيطلب حضور كامل.</strong> مش هتقدر تتدرب بكل طاقتك وإنت بتفكر في حاجة تانية.</li>
      </ul>
    </div>
    <div className={s.section}><h2>🏋️ التدريب — الخطة اللازمة</h2>
      <div className={s.highlight}><p><strong>الحد الأدنى:</strong> تدرّب 4 أيام في الأسبوع. ده مش هدف. ده الأرضية.</p></div>
      <p className={s.p}><strong>التمارين الأساسية:</strong></p>
      <ul className={s.ul}>
        <li className={s.li}><strong>السكوات</strong> — ملك تمارين الجزء السفلي من الجسم</li>
        <li className={s.li}><strong>الديدليفت</strong> — أشمل تمرين لقوة الجسم كله</li>
        <li className={s.li}><strong>بنش بريس</strong> — الدفع الأفقي الأساسي</li>
        <li className={s.li}><strong>الضغط فوق الرأس</strong> — الدفع العمودي، بيبني عرض الكتف</li>
        <li className={s.li}><strong>البارلرو</strong> — السحب الأفقي، بيبني سماكة الظهر</li>
        <li className={s.li}><strong>العقلة / لات بولداون</strong> — السحب العمودي، بيبني الشكل الـ V</li>
      </ul>
      <p className={s.p} style={{marginTop:'16px'}}><strong>الحمل التدريجي</strong> هو السر الوحيد: دايماً اطلب من جسمك أكتر مما هو قادر عليه دلوقتي.</p>
      <p className={s.p}><strong>برامج للمبتدئين:</strong> Starting Strength (3 أيام) · GZCLP (4 أيام) · PPL (6 أيام). إختار واحد. إلتزم به 6 شهور على الأقل.</p>
    </div>
    <div className={s.section}><h2>🍗 أولويات التغذية</h2>
      <ol className={s.ol}>
        <li className={s.oli}><strong>البروتين — غير قابل للتفاوض.</strong> 1 جرام لكل باوند من وزنك يومياً. إبني كل وجبة حوالين البروتين.</li>
        <li className={s.oli}><strong>التوازن في السعرات.</strong> عجز (ناقص 300–500 سعر) لتخسيس الدهون. فائض (زيادة 200–300 سعر) لبناء العضلات. إختار مرحلة وإمشي فيها.</li>
        <li className={s.oli}><strong>أكل حقيقي الأول.</strong> أرز، شوفان، بطاطس، خضار، لحوم، بيض، سمك، مكسرات.</li>
        <li className={s.oli}><strong>ابعد عن السكر.</strong> المشروبات الغازية بالكامل. الحلويات المعلبة. اليوغارت المحلّى. كلها.</li>
        <li className={s.oli}><strong>الترطيب.</strong> 2–3 لتر ميّة يومياً. مش اختياري.</li>
      </ol>
    </div>
    <div className={s.section}><h2>😴 النوم — المتغير الأكتر إهمالاً</h2>
      <div className={s.highlight}><p><strong>الحد الأدنى: 7 ساعات. المثالي: 7.5–8.5 ساعات.</strong> أقل من 6 ساعات بيخفّض التستوستيرون بشكل واضح وبيضعّف قدرتك المعرفية.</p></div>
      <ul className={s.ul}>
        <li className={s.li}>أوقات نوم وصحيان ثابتة كل يوم</li>
        <li className={s.li}>درجة حرارة الأوضة 18–20 درجة</li>
        <li className={s.li}>ظلام كامل</li>
        <li className={s.li}>من غير شاشات 30–60 دقيقة قبل النوم</li>
        <li className={s.li}>من غير كافيين بعد الساعة 2 بعد الضهر</li>
        <li className={s.li}>ضوء الشمس في أول 30 دقيقة بعد الصحيان</li>
      </ul>
    </div>
    <div className={s.section}><h2>👔 الستايل والمظهر</h2>
      <p className={s.p}><strong>المقاس فوق البراند — دايماً.</strong> هدوم بمقاسك الصح هتبيّن أحسن من أي هدوم غالية مش بمقاسك.</p>
      <p className={s.p}><strong>ابني ستايل ثابت.</strong> إبدأ بالألوان المحايدة: أبيض، أسود، كحلي، رمادي، جملي، زيتوني. دول بيتماشوا مع بعض.</p>
      <p className={s.p}><strong>العناية الأساسية:</strong> حلاقة كل 3–4 أسابيع. دقن منظّمة أو حلاقة نضيفة — مفيش وسط. روتين للبشرة: غسول + مرطّب + واقي شمس. عطر ثابت.</p>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"اعتنِ بجسمك. ده المكان الوحيد اللي لازم تعيش فيه."</span><span className={s.closingQuoteAttrib}>— جيم رون</span></blockquote>
  </>)
}

export default function BodyPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'الجسم — الصحة، الشكل والستايل 💪' : '💪 Body — Health, Physique & Style'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
