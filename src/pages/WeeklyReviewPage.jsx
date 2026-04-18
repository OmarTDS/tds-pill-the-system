import { Link } from 'react-router-dom'
import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>What gets measured gets managed. What gets managed gets improved.</blockquote>
    <p className={s.p}>Most men drift. They have good intentions but no system to catch themselves when they fall off. The weekly review is that system. It is the meeting you have with yourself every week to assess, recalibrate, and recommit. This is not optional. This is what separates men who actually change from men who just talk about changing.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>The Daily Check-In (5 minutes, every night)</h2>
      <p className={s.p}>Before bed, answer these questions in your journal:</p>
      <p className={s.p}><strong>Did I do my non-negotiables today?</strong></p>
      <ul className={s.checklist}>
        {['Prayed all 5 prayers on time','Trained / moved my body','Ate well (no junk food)','No pornography','Limited social media to intentional use only','Read or learned something','Did my most important work task'].map((item) => (
          <li key={item} className={s.checkItem}><span className={s.checkBox} />{item}</li>
        ))}
      </ul>
      <p className={s.p} style={{marginTop: '20px'}}><strong>What was today's win?</strong></p>
      <p className={s.p}>Write one thing you did well or are proud of.</p>
      <p className={s.p}><strong>What was today's lesson?</strong></p>
      <p className={s.p}>Write one thing that didn't go as planned and what you'll do differently.</p>
      <p className={s.p}><strong>Score your day: 1–10</strong></p>
      <p className={s.p}>Be honest. A 10 means you executed at the highest level. Most days will be 6–7. That's fine. The goal is to trend upward over time.</p>
    </div>
    <div className={s.section}><h2>The Weekly Review (30–45 minutes, every Sunday)</h2>
      <p className={s.p}>Block this time in your schedule. It is a non-negotiable appointment with yourself.</p>
      <p className={s.p}><strong>Part 1: Look Back (Last Week)</strong></p>
      <p className={s.p}>Score the week overall: 1–10</p>
      <p className={s.p}><em>Areas of life — rate each 1–10 and explain why:</em></p>
      <ul className={s.ul}>
        <li className={s.li}>Mind &amp; Mindset</li>
        <li className={s.li}>Body &amp; Health</li>
        <li className={s.li}>Work &amp; Career</li>
        <li className={s.li}>Money &amp; Finances</li>
        <li className={s.li}>Relationships</li>
        <li className={s.li}>Spirituality &amp; Deen</li>
      </ul>
      <p className={s.p}><em>What were my 3 biggest wins this week?</em></p>
      <p className={s.p}><em>Where did I fall short? Be specific, not general.</em> (Not "I was lazy" — "I skipped the gym Tuesday and Wednesday because I went to bed too late.")</p>
      <p className={s.p}><em>What habit or pattern kept showing up that I need to address?</em></p>
      <p className={s.p} style={{marginTop: '20px'}}><strong>Part 2: Look Forward (Next Week)</strong></p>
      <ul className={s.ul}>
        <li className={s.li}>What are my 3 most important goals for next week?</li>
        <li className={s.li}>What is the ONE thing that, if I do it this week, will make the biggest difference?</li>
        <li className={s.li}>What obstacles might come up? How will I handle them?</li>
        <li className={s.li}>What do I need to STOP doing next week?</li>
        <li className={s.li}>What do I need to START doing next week?</li>
      </ul>
    </div>
    <div className={s.section}><h2>The Monthly Audit (1 hour, first day of each month)</h2>
      <p className={s.p}><strong>Life Scorecard</strong></p>
      <div className={s.tableWrapper}>
        <table className={s.table}>
          <thead><tr><th>Area</th><th>Score (1–10)</th><th>Trend vs Last Month</th><th>Key Action</th></tr></thead>
          <tbody>
            {['Mind & Mindset','Body & Health','Work & Career','Money & Finances','Social Life','Relationships','Deen & Purpose'].map((area) => (
              <tr key={area}>
                <td>{area}</td>
                <td style={{color:'var(--text-muted)'}}>—</td>
                <td style={{color:'var(--text-muted)'}}>—</td>
                <td style={{color:'var(--text-muted)'}}>—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.p} style={{marginTop: '24px'}}><strong>Monthly Questions</strong></p>
      <ul className={s.ul}>
        <li className={s.li}>What was this month's biggest achievement?</li>
        <li className={s.li}>What was this month's biggest failure or regret? What did I learn?</li>
        <li className={s.li}>Am I becoming the man I want to be? What's the gap?</li>
        <li className={s.li}>What skill did I develop this month?</li>
        <li className={s.li}>Am I moving closer to my financial goals? What's the next step?</li>
        <li className={s.li}>Who in my life is making me better? Who is making me worse?</li>
        <li className={s.li}>What is one belief I held last month that I now think is wrong or limiting?</li>
      </ul>
    </div>
    <div className={s.section}><h2>The Accountability Framework</h2>
      <p className={s.p}>Self-accountability is powerful but has limits. Level up your accountability:</p>
      <ol className={s.ol}>
        <li className={s.oli}><strong>Public commitment.</strong> Tell someone your goal. Announce it. The fear of public failure is a powerful motivator.</li>
        <li className={s.oli}><strong>Accountability partner.</strong> Find one person (not a yes-man) who will ask you every week: "Did you do what you said you would?"</li>
        <li className={s.oli}><strong>Allah as the ultimate witness.</strong> For a Muslim, this is the most powerful accountability tool available. Allah sees every action, every intention, every moment.</li>
        <li className={s.oli}><strong>Streak tracking.</strong> Track your non-negotiable habits with a streak. Streaks create psychological momentum. Breaking a streak hurts. Use that pain as motivation.</li>
      </ol>
      <blockquote className={s.quote}>"And He is with you wherever you are."<span className={s.quoteAttrib}>— Quran 57:4</span></blockquote>
    </div>
    <div className={s.section}><h2>When You Fall Off</h2>
      <p className={s.p}>See the <Link to="/relapse-protocol" style={{color:'var(--beige-mid)', fontWeight: 600}}>Relapse Protocol</Link> for what to do when things go wrong.</p>
    </div>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>اللي بيتقاس بيتدار. واللي بيتدار بيتحسّن.</blockquote>
    <p className={s.p}>معظم الرجالة بتانهم بتتسرّب. عندهم نوايا كويسة بس مش عندهم نظام يمسكهم لما بيوقعوا. المراجعة الأسبوعية هي النظام ده. هي الاجتماع اللي بتعمله مع نفسك كل أسبوع عشان تقيّم وتعيد معايرة وتلتزم من جديد. ده مش اختياري. ده اللي بيفرق بين الرجالة اللي بتتغيّر فعلاً والرجالة اللي بس بتتكلم عن التغيير.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>المتابعة اليومية (5 دقايق، كل ليلة)</h2>
      <p className={s.p}>قبل النوم، إجاوب الأسئلة دي في دفتر يومياتك:</p>
      <p className={s.p}><strong>عملت الحاجات اللازمة النهارده؟</strong></p>
      <ul className={s.checklist}>
        {['صلّيت الصلوات الخمسة في وقتها','اتدرّبت / حرّكت جسمي','أكلت كويس (من غير أكل سريع)','من غير إباحية','سوشال ميديا بشكل مقصود بس','قرأت أو تعلّمت حاجة','عملت أهم مهمة في شغلي'].map((item) => (
          <li key={item} className={s.checkItem}><span className={s.checkBox} />{item}</li>
        ))}
      </ul>
      <p className={s.p} style={{marginTop: '20px'}}><strong>إيه كان نجاح النهارده؟</strong></p>
      <p className={s.p}>إكتب حاجة واحدة عملتها كويس أو فخور بيها.</p>
      <p className={s.p}><strong>إيه كان درس النهارده؟</strong></p>
      <p className={s.p}>إكتب حاجة واحدة ما مشيتش كما خططت وإيه اللي هتعمله بشكل مختلف.</p>
      <p className={s.p}><strong>قيّم يومك: 1–10</strong></p>
      <p className={s.p}>كن صادق. 10 يعني نفّذت على أعلى مستوى. معظم الأيام هتبقى 6–7. ده كويس. الهدف إنك تتحسن مع الوقت.</p>
    </div>
    <div className={s.section}><h2>المراجعة الأسبوعية (30–45 دقيقة، كل أحد)</h2>
      <p className={s.p}>حجّز الوقت ده في جدولك. ده موعد ثابت مع نفسك.</p>
      <p className={s.p}><strong>الجزء 1: نظرة للخلف (الأسبوع اللي فات)</strong></p>
      <p className={s.p}>قيّم الأسبوع كله: 1–10</p>
      <p className={s.p}><em>مجالات الحياة — قيّم كل واحدة 1–10 واشرح ليه:</em></p>
      <ul className={s.ul}>
        <li className={s.li}>العقل وطريقة التفكير</li>
        <li className={s.li}>الجسم والصحة</li>
        <li className={s.li}>الشغل والمسيرة</li>
        <li className={s.li}>الفلوس والمال</li>
        <li className={s.li}>العلاقات</li>
        <li className={s.li}>الروحانية والدين</li>
      </ul>
      <p className={s.p}><em>إيه كانت أكبر 3 انتصارات في الأسبوع ده؟</em></p>
      <p className={s.p}><em>فين قصّرت؟ كن محدد مش عام.</em> (مش "كنت كسلان" — "فاتتني الجيم الثلاثاء والأربعاء عشان نمت متأخر.")</p>
      <p className={s.p}><em>إيه العادة أو النمط اللي بيظهر باستمرار ومحتاج أتعامل معاه؟</em></p>
      <p className={s.p} style={{marginTop: '20px'}}><strong>الجزء 2: نظرة للأمام (الأسبوع الجاي)</strong></p>
      <ul className={s.ul}>
        <li className={s.li}>إيه أهم 3 أهداف للأسبوع الجاي؟</li>
        <li className={s.li}>إيه الحاجة الواحدة اللي لو عملتها الأسبوع ده هتحدث أكبر فرق؟</li>
        <li className={s.li}>إيه العقبات اللي ممكن تطلع؟ هتتعامل معاها إزاي؟</li>
        <li className={s.li}>إيه اللي محتاج أوقف عمله الأسبوع الجاي؟</li>
        <li className={s.li}>إيه اللي محتاج أبدأ عمله الأسبوع الجاي؟</li>
      </ul>
    </div>
    <div className={s.section}><h2>المراجعة الشهرية (ساعة، أول يوم في الشهر)</h2>
      <p className={s.p}><strong>بطاقة تقييم الحياة</strong></p>
      <div className={s.tableWrapper}>
        <table className={s.table}>
          <thead><tr><th>المجال</th><th>التقييم (1–10)</th><th>الاتجاه مقارنة بالشهر الفات</th><th>الإجراء الرئيسي</th></tr></thead>
          <tbody>
            {['العقل وطريقة التفكير','الجسم والصحة','الشغل والمسيرة','الفلوس والمال','الحياة الاجتماعية','العلاقات','الدين والهدف'].map((area) => (
              <tr key={area}>
                <td>{area}</td>
                <td style={{color:'var(--text-muted)'}}>—</td>
                <td style={{color:'var(--text-muted)'}}>—</td>
                <td style={{color:'var(--text-muted)'}}>—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.p} style={{marginTop: '24px'}}><strong>أسئلة الشهر</strong></p>
      <ul className={s.ul}>
        <li className={s.li}>إيه كان أكبر إنجاز الشهر ده؟</li>
        <li className={s.li}>إيه كان أكبر فشل أو ندم الشهر ده؟ إيه اللي اتعلمته؟</li>
        <li className={s.li}>بوصل للراجل اللي عايز أبقاه؟ إيه الفجوة؟</li>
        <li className={s.li}>إيه المهارة اللي طوّرتها الشهر ده؟</li>
        <li className={s.li}>بتقرّب من أهدافي المالية؟ إيه الخطوة الجاية؟</li>
        <li className={s.li}>مين في حياتي بيخليني أحسن؟ ومين بيخليني أوحش؟</li>
        <li className={s.li}>إيه معتقد كنت ماسكه الشهر الفات وبقيت فاكر إنه غلط أو محدود؟</li>
      </ul>
    </div>
    <div className={s.section}><h2>إطار المحاسبة</h2>
      <p className={s.p}>محاسبة الذات قوية بس ليها حدود. ارفع مستوى محاسبتك:</p>
      <ol className={s.ol}>
        <li className={s.oli}><strong>التزام علني.</strong> قول لحد هدفك. اعلنه. الخوف من الفشل العلني محرّك قوي.</li>
        <li className={s.oli}><strong>شريك محاسبة.</strong> لاقي شخص واحد (مش شخص بيقول آه لكل حاجة) هيسألك كل أسبوع: "عملت اللي قلت عليه؟"</li>
        <li className={s.oli}><strong>الله كشاهد أعلى.</strong> للمسلم، ده أقوى أداة محاسبة موجودة. الله بيشوف كل فعل وكل نية وكل لحظة.</li>
        <li className={s.oli}><strong>تتبع السلاسل.</strong> تابع عاداتك اللازمة في سلسلة. السلاسل بتعمل زخم نفسي. كسر السلسلة بيأثّر. استخدم الألم ده كتحفيز.</li>
      </ol>
      <blockquote className={s.quote}>"وهو معكم أين ما كنتم."<span className={s.quoteAttrib}>— القرآن 57:4</span></blockquote>
    </div>
    <div className={s.section}><h2>لما توقع</h2>
      <p className={s.p}>شوف <Link to="/relapse-protocol" style={{color:'var(--beige-mid)', fontWeight: 600}}>بروتوكول الوقوع</Link> عشان تعرف تعمل إيه لما الأمور بتغلط.</p>
    </div>
  </>)
}

export default function WeeklyReviewPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'المراجعة الأسبوعية ونظام المحاسبة 📅' : '📅 Weekly Review & Accountability System'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
