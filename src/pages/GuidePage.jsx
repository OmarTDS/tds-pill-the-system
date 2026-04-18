import { Link } from 'react-router-dom'
import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <p className={s.p}>Self-improvement is not a trend. It is the most important project of your life. And like any real project, it needs a plan. The reason most people fail is not a lack of information — it is a lack of structure. This guide gives you the actual steps, in the right order.</p>
    <hr className={s.divider} />
    <div className={s.section}><span className={s.stepBadge}>Step 0</span><h2>Self-Awareness — The Honest Audit</h2>
      <p className={s.p}>Before you change anything, you need to see clearly. Audit your life honestly across these areas:</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>Body</strong> — Am I in good physical shape? Do I take care of my health?</li>
        <li className={s.li}><strong>Mind</strong> — Am I focused and clear, or anxious, distracted, and directionless?</li>
        <li className={s.li}><strong>Money</strong> — Am I building toward financial stability, or just surviving month to month?</li>
        <li className={s.li}><strong>Relationships</strong> — Do the people around me make me better or worse?</li>
        <li className={s.li}><strong>Purpose</strong> — Do I have a clear direction, or am I drifting?</li>
      </ul>
      <p className={s.p}>Write it down. The truth may be uncomfortable, but it is the starting point for everything that follows.</p>
    </div>
    <div className={s.section}><span className={s.stepBadge}>Step 1</span><h2>Taking Action</h2>
      <p className={s.p}>Taking action is a skill. Start with small, concrete actions: make your bed, go for a walk, drink water first thing, put your phone down for an hour. These are votes for the identity of someone who follows through.</p>
      <div className={s.highlight}><p>The key distinction: <strong>Motion</strong> is planning and preparing — it feels productive but produces no results. <strong>Action</strong> is doing the thing. Only action creates outcomes.</p></div>
    </div>
    <div className={s.section}><span className={s.stepBadge}>Step 2</span><h2>Building Discipline</h2>
      <p className={s.p}>Discipline is doing what needs to be done when you do not feel like doing it. Every time you override the voice that says "not today," you strengthen it.</p>
    </div>
    <div className={s.section}><span className={s.stepBadge}>Step 3</span><h2>Mental Health</h2>
      <p className={s.p}>For many young men, mental health is the invisible barrier. Your habits, sleep, screen time, diet, and social environment all have measurable effects on your brain chemistry. Addressing these factors is not weakness — it is intelligence.</p>
      <div className={s.importantNote}><strong>Important:</strong> If you are experiencing persistent depression or anxiety, the habits in this system are powerful <em>supplements</em> to professional support, not replacements for it. There is no shame in seeking help.</div>
    </div>
    <div className={s.section}><span className={s.stepBadge}>Step 4</span><h2>Build Your Life</h2>
      <p className={s.p}>With your foundation set, navigate to each pillar:</p>
      <ul className={s.ul}>
        <li className={s.li}><Link to="/mindset" style={{color:'var(--beige-mid)'}}>🧠 Mindset</Link></li>
        <li className={s.li}><Link to="/body" style={{color:'var(--beige-mid)'}}>💪 Body — Health, Physique & Style</Link></li>
        <li className={s.li}><Link to="/work" style={{color:'var(--beige-mid)'}}>💼 Work & Career</Link></li>
        <li className={s.li}><Link to="/money" style={{color:'var(--beige-mid)'}}>💰 Money & Financial Freedom</Link></li>
        <li className={s.li}><Link to="/religion" style={{color:'var(--beige-mid)'}}>🕌 Religion & Purpose</Link></li>
        <li className={s.li}><Link to="/islamic-knowledge" style={{color:'var(--beige-mid)'}}>📖 Islamic Knowledge</Link></li>
        <li className={s.li}><Link to="/social" style={{color:'var(--beige-mid)'}}>🤝 Social Life & Brotherhood</Link></li>
        <li className={s.li}><Link to="/relationships" style={{color:'var(--beige-mid)'}}>❤️ Relationships</Link></li>
      </ul>
    </div>
    <div className={s.section}><h2>The Compound Effect</h2>
      <div className={s.highlight}><p>If you improve by just <strong>1% every day</strong>, in one year you are <strong>37 times better</strong> than you were. The work you do today will not feel like much today. But in 6 months, the compound effect will be undeniable.</p></div>
      <p className={s.p}>Show up. Be consistent. Trust the process. Start today.</p>
    </div>
    <div className={s.section}><h2>Track It & Stay Accountable</h2>
      <ul className={s.ul}>
        <li className={s.li}><Link to="/weekly-review" style={{color:'var(--beige-mid)'}}>📅 Weekly Review & Accountability System</Link></li>
        <li className={s.li}><Link to="/relapse-protocol" style={{color:'var(--beige-mid)'}}>🔄 The Relapse Protocol</Link></li>
      </ul>
    </div>
  </>)
}

function ArContent() {
  return (<>
    <p className={s.p}>تطوير الذات مش تريند. ده أهم مشروع في حياتك. وزي أي مشروع حقيقي، محتاج خطة. السبب إن معظم الناس بتفشل مش عشان المعلومات ناقصة — عشان مفيش بنية. الدليل ده بيديلك الخطوات الفعلية، بالترتيب الصح.</p>
    <hr className={s.divider} />
    <div className={s.section}><span className={s.stepBadge}>خطوة 0</span><h2>الوعي بالنفس — المراجعة الصادقة</h2>
      <p className={s.p}>قبل ما تغير أي حاجة، لازم تشوف نفسك بوضوح. قيّم حياتك بصدق في الجوانب دي:</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>الجسم</strong> — جسمي في حالة كويسة؟ بتاخد بالك من صحتك؟</li>
        <li className={s.li}><strong>العقل</strong> — أنا مركّز وواضح، ولا قلقان، مشتت، ومش عارف أنا رايح فين؟</li>
        <li className={s.li}><strong>الفلوس</strong> — بتبني استقرار مالي، ولا بس بتعدّي الشهر بالشهر؟</li>
        <li className={s.li}><strong>العلاقات</strong> — الناس اللي حواليّا بتحسّنني ولا بتردّيني؟</li>
        <li className={s.li}><strong>الهدف</strong> — عندي اتجاه واضح، ولا تايه؟</li>
      </ul>
      <p className={s.p}>اكتبها. الحقيقة ممكن تكون صعبة، بس هي نقطة البداية لكل حاجة جاية.</p>
    </div>
    <div className={s.section}><span className={s.stepBadge}>خطوة 1</span><h2>الأخذ بالأسباب</h2>
      <p className={s.p}>الأخذ بالأسباب مهارة. إبدأ بأفعال صغيرة وملموسة: رتّب سريرك، امشي، اشرب ميّة أول الصبح، حطّ تليفونك جنب. دي أصوات لصالح النسخة اللي بتلتزم بكلامها.</p>
      <div className={s.highlight}><p>الفرق المهم: <strong>الحركة</strong> هي التخطيط والتحضير — بتحس إنك شاغل بس مش بتنتج حاجة. <strong>الفعل</strong> هو إنك تعمل الحاجة فعلياً. النتايج بتيجي من الفعل بس.</p></div>
    </div>
    <div className={s.section}><span className={s.stepBadge}>خطوة 2</span><h2>بناء الانضباط</h2>
      <p className={s.p}>الانضباط هو إنك تعمل اللي لازم تعمله حتى لو مش نفسك. كل مرة بتتغلب على الصوت اللي بيقولك "مش دلوقتي"، بتقوّيه. وكل مرة بتطيعه، بتضعّفه.</p>
    </div>
    <div className={s.section}><span className={s.stepBadge}>خطوة 3</span><h2>الصحة النفسية</h2>
      <p className={s.p}>لكتير من الشباب، الصحة النفسية هي الحاجز الخفي. عاداتك، نومك، وقتك على الشاشات، أكلك، وبيئتك الاجتماعية كلهم بيأثروا على مخك وحالتك النفسية. التعامل مع ده مش ضعف — ده ذكاء.</p>
      <div className={s.importantNote}><strong>ملاحظة مهمة:</strong> لو بتحس باكتئاب أو قلق مستمر، العادات دي بتكمّل العلاج المتخصص مش بتحل محله. مفيش عيب إنك تطلب مساعدة متخصص.</div>
    </div>
    <div className={s.section}><span className={s.stepBadge}>خطوة 4</span><h2>إبني حياتك</h2>
      <p className={s.p}>بعد ما عملت الأساس، إنتقل لكل ركيزة:</p>
      <ul className={s.ul}>
        <li className={s.li}><Link to="/mindset" style={{color:'var(--beige-mid)'}}>🧠 طريقة التفكير</Link></li>
        <li className={s.li}><Link to="/body" style={{color:'var(--beige-mid)'}}>💪 الجسم — الصحة والشكل والستايل</Link></li>
        <li className={s.li}><Link to="/work" style={{color:'var(--beige-mid)'}}>💼 الشغل والمسيرة المهنية</Link></li>
        <li className={s.li}><Link to="/money" style={{color:'var(--beige-mid)'}}>💰 الفلوس والحرية المالية</Link></li>
        <li className={s.li}><Link to="/religion" style={{color:'var(--beige-mid)'}}>🕌 الدين والهدف</Link></li>
        <li className={s.li}><Link to="/islamic-knowledge" style={{color:'var(--beige-mid)'}}>📖 العلم الشرعي</Link></li>
        <li className={s.li}><Link to="/social" style={{color:'var(--beige-mid)'}}>🤝 الحياة الاجتماعية والأخوّة</Link></li>
        <li className={s.li}><Link to="/relationships" style={{color:'var(--beige-mid)'}}>❤️ العلاقات</Link></li>
      </ul>
    </div>
    <div className={s.section}><h2>التأثير التراكمي</h2>
      <div className={s.highlight}><p>لو تحسّنت بـ <strong>1% كل يوم</strong>، في سنة هتبقى <strong>أحسن بـ 37 ضعف</strong>. الشغل اللي بتعمله النهارده مش هيحسّسك بحاجة كبيرة دلوقتي. بس بعد 6 شهور، الفرق هيبقى واضح جداً.</p></div>
      <p className={s.p}>حضّر نفسك. فضّل ثابت. وثّق في العملية. إبدأ النهارده.</p>
    </div>
    <div className={s.section}><h2>تابع وحاسب نفسك</h2>
      <ul className={s.ul}>
        <li className={s.li}><Link to="/weekly-review" style={{color:'var(--beige-mid)'}}>📅 نظام المراجعة الأسبوعية والمحاسبة</Link></li>
        <li className={s.li}><Link to="/relapse-protocol" style={{color:'var(--beige-mid)'}}>🔄 بروتوكول الانتكاسة</Link></li>
      </ul>
    </div>
  </>)
}

export default function GuidePage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'دليل تطوير الذات 🧠' : '🧠 Self Improvement Guide'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
