import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>Your career is not just how you pay bills. It is where you develop mastery, create value, and prove to yourself daily that you are capable of hard things.</blockquote>
    <div className={s.section}><h2>The Deep Work Principle</h2>
      <p className={s.p}>The ability to focus without distraction on cognitively demanding tasks is becoming rare and valuable. The man who can produce 2–4 hours of concentrated work daily has a massive competitive advantage.</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>Time-block your most important work.</strong> 2–4 hours daily, no phone, no email, no interruptions.</li>
        <li className={s.li}><strong>Eliminate context-switching.</strong> Every notification mid-task costs 20+ minutes of full concentration.</li>
        <li className={s.li}><strong>Start with the hardest task.</strong> Your willpower is highest in the morning — use it for deep work, not email.</li>
        <li className={s.li}><strong>Track your deep work hours.</strong> Most people are shocked at how low the actual number is.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Skill Development — Your Career Insurance</h2>
      <p className={s.p}>A job is temporary. Skills are permanent. The man who develops valuable skills will never be at the mercy of a single employer.</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>Identify the skill that drives 80% of results</strong> in your field. Find yours and become exceptional at it.</li>
        <li className={s.li}><strong>Deliberate practice weekly</strong> — read books, take courses, study the best, seek feedback.</li>
        <li className={s.li}><strong>Build a T-shaped skill set</strong> — deep in one core area, working knowledge across adjacent areas.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Building a Career vs. Having a Job</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Think in 5-year arcs.</strong> Work backward from where you want to be.</li>
        <li className={s.li}><strong>Make yourself indispensable.</strong> Be the person who steps up, not the one who does the minimum.</li>
        <li className={s.li}><strong>Document your wins.</strong> Keep a running list of accomplishments. Update monthly. This is your leverage in every negotiation.</li>
        <li className={s.li}><strong>Network intentionally.</strong> Help others before asking for help. Genuine relationships compound over years.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Entrepreneurship — The Highest Leverage Path</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Start while you still have income.</strong> Validate demand before going all-in.</li>
        <li className={s.li}><strong>Solve a real problem.</strong> What are people struggling with? What would they pay to have solved?</li>
        <li className={s.li}><strong>Focus on revenue, not branding.</strong> Sell first. Polish later.</li>
        <li className={s.li}><strong>Accept it will take longer than you think.</strong> Most successful businesses took 2–5 years to stabilize.</li>
      </ul>
    </div>
    <div className={s.section}><h2>The Professional Man's Daily Standard</h2>
      <ul className={s.ul}>
        <li className={s.li}>Show up on time, every time</li>
        <li className={s.li}>Deliver what you promised, when you promised it</li>
        <li className={s.li}>Communicate clearly and proactively</li>
        <li className={s.li}>Take ownership of mistakes — blame-shifting destroys trust</li>
        <li className={s.li}>Always be learning something new</li>
      </ul>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"Work hard in silence. Let your results make the noise."</span></blockquote>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>مسيرتك المهنية مش بس الطريقة اللي بتدفع بيها الفواتير. دي المكان اللي بتطوّر فيه إتقانك، بتقدّم قيمة، وبتثبت لنفسك كل يوم إنك قادر على الحاجات الصعبة.</blockquote>
    <div className={s.section}><h2>مبدأ العمل العميق</h2>
      <p className={s.p}>القدرة على التركيز من غير تشتيت على مهام صعبة عقلياً بتندر وبتتمن بشكل متزايد. الراجل اللي يقدر يشتغل 2–4 ساعات تركيز يومياً عنده ميزة تنافسية ضخمة.</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>خصّص وقت لأهم شغلك.</strong> 2–4 ساعات يومياً، من غير تليفون، من غير إيميل، من غير مقاطعة.</li>
        <li className={s.li}><strong>إمنع التنقل بين المهام.</strong> كل إشعار في نص مهمة بيكلّفك أكتر من 20 دقيقة لترجع لتركيزك الكامل.</li>
        <li className={s.li}><strong>إبدأ بأصعب مهمة.</strong> طاقتك وتركيزك بيكونوا في أعلاهم الصبح — استخدمهم في الشغل العميق مش في الإيميل.</li>
        <li className={s.li}><strong>تابع ساعات الشغل العميق.</strong> معظم الناس بيتفاجأوا قد إيه الرقم الفعلي قليل.</li>
      </ul>
    </div>
    <div className={s.section}><h2>تطوير المهارات — تأمينك الوظيفي</h2>
      <p className={s.p}>الوظيفة مؤقتة. المهارات دايمة. الراجل اللي بيطوّر مهارات قيّمة مش هيبقى تحت رحمة صاحب شغل واحد.</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>إعرف المهارة اللي بتحرّك 80% من النتايج</strong> في مجالك. إوصل فيها لمستوى استثنائي.</li>
        <li className={s.li}><strong>تمرين مقصود أسبوعياً</strong> — إقرأ كتب، خد كورسات، ادرس الأفضلين في مجالك.</li>
        <li className={s.li}><strong>إبني مهارات على شكل T</strong> — عمق في مجال أساسي واحد، ومعرفة عملية في المجالات المجاورة.</li>
      </ul>
    </div>
    <div className={s.section}><h2>بناء مسيرة مقابل امتلاك وظيفة</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>فكّر في 5 سنين.</strong> إبدأ من المكان اللي عايز توصله وإرجع للوراء.</li>
        <li className={s.li}><strong>إبقى لا غنى عنك.</strong> كن الشخص اللي بيتقدّم مش اللي بيعمل الأدنى.</li>
        <li className={s.li}><strong>وثّق إنجازاتك.</strong> إمسك قايمة بيجازاتك وإنجازاتك. حدّثها كل شهر. دي ورقة ضغطك في كل تفاوض.</li>
        <li className={s.li}><strong>كوّن علاقات بشكل متعمد.</strong> ساعد قبل ما تطلب. العلاقات الحقيقية بتتراكم مع السنين.</li>
      </ul>
    </div>
    <div className={s.section}><h2>ريادة الأعمال — مسار الرافعة الأعلى</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>إبدأ وإنت لسه عندك دخل.</strong> تحقّق من الطلب قبل ما تقفز.</li>
        <li className={s.li}><strong>حلّ مشكلة حقيقية.</strong> إيه اللي الناس بتعاني منه؟ إيه اللي هيدفعوا عشانه؟</li>
        <li className={s.li}><strong>ركّز على الإيرادات مش البراندينج.</strong> بيع الأول. إتجمّل بعدين.</li>
        <li className={s.li}><strong>إتقبّل إنه هياخد وقت أطول مما بتفكر.</strong> معظم الأعمال الناجحة اخدت 2–5 سنين تستقر.</li>
      </ul>
    </div>
    <div className={s.section}><h2>المعيار اليومي للراجل المحترف</h2>
      <ul className={s.ul}>
        <li className={s.li}>حضّر في وقتك، كل وقت</li>
        <li className={s.li}>سلّم اللي وعدت بيه، في الميعاد اللي وعدت بيه</li>
        <li className={s.li}>تواصل بوضوح وبشكل استباقي</li>
        <li className={s.li}>تحمّل مسؤولية الغلطات — التهرب بيخرّب الثقة أسرع من أي غلطة</li>
        <li className={s.li}>دايماً بتتعلم حاجة جديدة</li>
      </ul>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"إشتغل بصمت. خلّي نتايجك هي اللي بتتكلم."</span></blockquote>
  </>)
}

export default function WorkPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'الشغل والمسيرة المهنية 💼' : '💼 Work Life & Career'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
