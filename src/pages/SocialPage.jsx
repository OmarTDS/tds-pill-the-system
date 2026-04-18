import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>Your social environment shapes you more than your willpower ever will. The people you spend the most time with set the standard for what feels normal.</blockquote>
    <div className={s.section}><h2>The Circle Audit</h2>
      <p className={s.p}>Write the names of the five people you spend the most time with. For each, answer honestly:</p>
      <ul className={s.ul}>
        <li className={s.li}>Do they have goals and are they actively pursuing them?</li>
        <li className={s.li}>Do they challenge you to be better, or validate you staying the same?</li>
        <li className={s.li}>Are they growing, or are they the same person they were two years ago?</li>
        <li className={s.li}>When you leave their company, do you feel energized or drained?</li>
        <li className={s.li}>Would they genuinely celebrate your biggest success?</li>
      </ul>
      <blockquote className={s.quote}>"You are the average of the five people you spend the most time with."<span className={s.quoteAttrib}>— Jim Rohn</span></blockquote>
      <ul className={s.ul}>
        <li className={s.li}><strong>Change the circle.</strong> Find higher-quality people. Reduce time with those who pull you backward — gradually, without drama.</li>
        <li className={s.li}><strong>Outgrow the circle.</strong> Keep building. Over time you'll find yourself in different rooms.</li>
      </ul>
    </div>
    <div className={s.section}><h2>What Real Friendship Looks Like</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>A real friend tells you the truth</strong> — because he respects you enough not to let you lie to yourself.</li>
        <li className={s.li}><strong>A real friend holds you accountable</strong> — if you said you'd go to the gym every day, he calls it out.</li>
        <li className={s.li}><strong>A real friend does not need you to be small</strong> — real friends want to see you succeed.</li>
        <li className={s.li}><strong>A real friend has his own life in order</strong> — a man with no direction cannot show you direction.</li>
        <li className={s.li}><strong>A real friend celebrates your wins without resentment</strong> — he's building alongside you, not competing.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Brotherhood</h2>
      <div className={s.arabicBlock}>
        <p className={s.arabic}>الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا</p>
        <p className={s.arabicSource}>— النبي محمد ﷺ</p>
      </div>
      <p className={s.p}><strong>Where to find real brothers:</strong></p>
      <ul className={s.ul}>
        <li className={s.li}><strong>The masjid</strong> — men who attend Fajr consistently have demonstrated character before you've said a word.</li>
        <li className={s.li}><strong>The gym</strong> — men who train seriously have proven self-discipline that tends to carry into other areas.</li>
        <li className={s.li}><strong>Productive communities</strong> — organized around building businesses, skills, and self-improvement.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Building Social Skills</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Eye contact.</strong> Hold it slightly longer than feels comfortable. This alone shifts how people perceive you.</li>
        <li className={s.li}><strong>Listen to understand, not to respond.</strong> Real listening is rare and magnetic.</li>
        <li className={s.li}><strong>Ask better questions.</strong> Follow what someone seems most energized talking about.</li>
        <li className={s.li}><strong>Let go of approval-seeking.</strong> When you stop needing people to like you, you become relaxed. Relaxed people are naturally engaging.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Solitude vs. Isolation</h2>
      <p className={s.p}><strong>Solitude</strong> is a skill — the ability to be alone with your thoughts. Walk 30 minutes without earphones. Journal for 10 minutes. This is where clarity comes from.</p>
      <div className={s.highlight}><p><strong>Warning:</strong> Don't confuse healthy solitude with unhealthy isolation. Brotherhood is essential. Be complete alone. Be powerful together. Both.</p></div>
    </div>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>بيئتك الاجتماعية بتشكّلك أكتر من إرادتك. الناس اللي بتقضي معاهم معظم وقتك بيحدّدوا معيار ما يحسّسك بالطبيعي.</blockquote>
    <div className={s.section}><h2>مراجعة الدايرة الاجتماعية</h2>
      <p className={s.p}>إكتب أسماء الخمسة أشخاص اللي بتقضي معاهم أكتر وقت. لكل واحد، إجاوب بصدق:</p>
      <ul className={s.ul}>
        <li className={s.li}>عندهم أهداف وبيمشوا فيها فعلاً؟</li>
        <li className={s.li}>بيتحدّوك تبقى أحسن، ولا بيأكّدوا لك إنك كويس كده؟</li>
        <li className={s.li}>بينمو، ولا نفس الشخص زي ما كانوا من سنتين؟</li>
        <li className={s.li}>لما بتمشي منهم، بتحس بطاقة ولا تعب؟</li>
        <li className={s.li}>كانوا هيحتفلوا بصدق بأكبر نجاح ليك؟</li>
      </ul>
      <blockquote className={s.quote}>"إنت معدّل الخمسة أشخاص اللي بتقضي معاهم أكتر وقت."<span className={s.quoteAttrib}>— جيم رون</span></blockquote>
      <ul className={s.ul}>
        <li className={s.li}><strong>غيّر الدايرة.</strong> دور على ناس بمستوى أعلى. قلّل الوقت مع اللي بيسحبوك للخلف — بالتدريج، من غير دراما.</li>
        <li className={s.li}><strong>تجاوز الدايرة.</strong> فضّل تبني. مع الوقت هتلاقي نفسك في غرف تانية مع ناس تانية.</li>
      </ul>
    </div>
    <div className={s.section}><h2>الصداقة الحقيقية عاملة إزاي</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>الصاحب الحقيقي بيقولك الحقيقة</strong> — عشان بيحترمك وما يسيبكش تكدب على نفسك.</li>
        <li className={s.li}><strong>الصاحب الحقيقي بيحاسبك</strong> — لو قلت هتروح الجيم كل يوم وماروحتش أسبوع، بيقولك.</li>
        <li className={s.li}><strong>الصاحب الحقيقي مش محتاج إنك تبقى صغير</strong> — الأصحاب الحقيقيين عايزين يشوفوك بتنجح.</li>
        <li className={s.li}><strong>الصاحب الحقيقي عنده حياته مترتّبة</strong> — الراجل اللي مش عنده اتجاه مش يقدر يوريك اتجاه.</li>
        <li className={s.li}><strong>الصاحب الحقيقي بيحتفل بنجاحاتك من غير حسد</strong> — هو بيبني جنبك مش بيتنافس معاك.</li>
      </ul>
    </div>
    <div className={s.section}><h2>الأخوّة</h2>
      <div className={s.arabicBlock}>
        <p className={s.arabic}>الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا</p>
        <p className={s.arabicSource}>— النبي محمد ﷺ</p>
      </div>
      <p className={s.p}><strong>فين بتلاقي إخوان حقيقيين:</strong></p>
      <ul className={s.ul}>
        <li className={s.li}><strong>المسجد</strong> — الناس اللي بتحضر الفجر بانتظام اتبتوا طابعهم قبل ما تتكلمهم.</li>
        <li className={s.li}><strong>الجيم</strong> — الناس اللي بتتدرب بجدية اتبتوا انضباط ذاتي بينتقل لمناحي حياتهم كلها.</li>
        <li className={s.li}><strong>مجتمعات منتجة</strong> — منظّمة حوالين بناء مشاريع ومهارات وتطوير ذات.</li>
      </ul>
    </div>
    <div className={s.section}><h2>بناء المهارات الاجتماعية</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>التواصل بالعينين.</strong> إمسكه لفترة أطول بشوية مما يحسّسك بالراحة. ده وحده بيغيّر طريقة ما الناس بتشوفك.</li>
        <li className={s.li}><strong>إسمع عشان تفهم مش عشان ترد.</strong> الإنصات الحقيقي نادر وجاذب.</li>
        <li className={s.li}><strong>إسأل أسئلة أحسن.</strong> إتابع الحاجة اللي بيحس الشخص بطاقة وهو بيتكلم عنها.</li>
        <li className={s.li}><strong>إبطل البحث عن القبول.</strong> لما تبطل محتاج الناس تحبك، هتبقى مرتاح. الناس المرتاحة طبيعياً بتجذب الناس.</li>
      </ul>
    </div>
    <div className={s.section}><h2>الخلوة مقابل العزلة</h2>
      <p className={s.p}><strong>الخلوة</strong> مهارة — القدرة إنك تبقى مع أفكارك. إمشي 30 دقيقة من غير سماعات. إكتب 10 دقايق يومياً. ده مصدر الوضوح.</p>
      <div className={s.highlight}><p><strong>تحذير:</strong> متخلطش الخلوة الصحية بالعزلة المسمومة. الأخوّة ضرورية. بقى كامل لوحدك. بقى قوي مع غيرك. الاتنين مهمين.</p></div>
    </div>
  </>)
}

export default function SocialPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'الحياة الاجتماعية، الأصحاب والأخوّة 🤝' : '🤝 Social Life, Friends & Brotherhood'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
