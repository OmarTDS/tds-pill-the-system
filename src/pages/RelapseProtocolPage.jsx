import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>You will fall off. This is not pessimism — it is a guarantee. The difference between men who transform their lives and men who don't is not that winners never fall. It's that winners have a system for getting back up.</blockquote>
    <p className={s.p}>Without a protocol, relapse becomes identity: <em>"I always fall off. I can't change. This is just who I am."</em> With a protocol, relapse becomes data: <em>"I fell off. Here's why. Here's what I do now."</em></p>
    <hr className={s.divider} />
    <div className={s.section}>
      <span className={s.stepBadge}>Step 1</span>
      <h2>Stop the Spiral — The 24-Hour Rule</h2>
      <p className={s.p}>When you fall off — miss a week at the gym, binge social media, lose your discipline — your brain will try to use it as proof that you are a failure. <strong>Do not let one bad day become two. Do not let one bad week become a month.</strong></p>
      <div className={s.highlight}><p>The moment you realize you've fallen off, activate this rule: you have <strong>24 hours to reset</strong>. Not next week. Not Monday. Within 24 hours, do at least one thing that represents the man you're building yourself into. One workout. One prayer on time. One cold shower. One hour of focused work.</p></div>
      <p className={s.p}>This breaks the spiral. It sends a signal to your brain: <em>I am still on my path.</em></p>
    </div>
    <div className={s.section}>
      <span className={s.stepBadge}>Step 2</span>
      <h2>Process, Then Move — The 5-Minute Rule</h2>
      <p className={s.p}>You are allowed to feel disappointed for 5 minutes. Acknowledge it. Then redirect.</p>
      <p className={s.p}>Self-pity is a trap. It feels like reflection but it is self-indulgence. Men who wallow in guilt after falling off use that guilt as a substitute for action — they feel so bad about not going to the gym that they forget to actually go.</p>
      <div className={s.highlight}><p>Feel it. Process it. Let it go. <strong>Move.</strong></p></div>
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
      <div className={s.highlight}><p>Willpower is finite. Environment is always on. <strong>Design your surroundings for the man you want to be.</strong></p></div>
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
      <div className={s.highlight}><p><em>"This slip does not define me. My pattern defines me. I choose to make the pattern good."</em></p></div>
    </div>
    <div className={s.section}><h2>Common Relapse Triggers &amp; Solutions</h2>
      <div className={s.tableWrapper}>
        <table className={s.table}>
          <thead><tr><th>Trigger</th><th>Why It Happens</th><th>The Fix</th></tr></thead>
          <tbody>
            <tr><td><strong>Emotional stress</strong></td><td>You use old habits to cope</td><td>Build healthy coping: walk, pray, journal</td></tr>
            <tr><td><strong>Social environment</strong></td><td>Friends normalize bad habits</td><td>Limit time with people who pull you backward</td></tr>
            <tr><td><strong>Sleep deprivation</strong></td><td>Willpower collapses when tired</td><td>Protect sleep ruthlessly</td></tr>
            <tr><td><strong>All-or-nothing thinking</strong></td><td>One miss becomes total failure</td><td>Adopt the "never miss twice" rule</td></tr>
            <tr><td><strong>Isolation</strong></td><td>No accountability</td><td>Check in with someone weekly</td></tr>
            <tr><td><strong>Boredom</strong></td><td>No mission or purpose</td><td>Reconnect with your goals and get to work</td></tr>
            <tr><td><strong>Overconfidence</strong></td><td>"I've got this, I can relax"</td><td>Never relax your systems</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div className={s.section}><h2>The Golden Rule: Never Miss Twice</h2>
      <p className={s.p}>You will miss days. That is acceptable. Missing twice in a row is where the slide begins.</p>
      <div className={s.highlight}><p><strong>Never miss twice.</strong> Miss once — get back immediately. That's the whole rule.</p></div>
      <p className={s.p}>The strongest trees are the ones that have weathered the most storms. Every time you fall and come back, you learn something and get stronger.</p>
    </div>
    <blockquote className={s.closingQuote}>
      <span className={s.closingQuoteText}>"Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins."</span>
      <span className={s.closingQuoteAttrib}>— Quran 39:53</span>
    </blockquote>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>هتوقع. ده مش تشاؤم — ده ضمان. الفرق بين الرجالة اللي بتغيّر حياتها والرجالة اللي ما بتغيّرش مش إن الناجحين ما بيوقعوش. الفرق إن الناجحين عندهم نظام يقوموا بيه.</blockquote>
    <p className={s.p}>من غير بروتوكول، الوقوع بيبقى هوية: <em>"أنا دايماً بوقع. ما أقدرش أتغيّر. ده أنا."</em> مع بروتوكول، الوقوع بيبقى بيانات: <em>"وقعت. ده ليه. ده اللي بعمله دلوقتي."</em></p>
    <hr className={s.divider} />
    <div className={s.section}>
      <span className={s.stepBadge}>الخطوة 1</span>
      <h2>إيقاف الدوّامة — قاعدة الـ 24 ساعة</h2>
      <p className={s.p}>لما توقع — تفوّت أسبوع في الجيم أو تبلع في السوشال ميديا أو تفقد انضباطك — دماغك هيحاول يستخدمه كدليل إنك فاشل. <strong>متسيبش يوم وحيش يبقى اتنين. متسيبش أسبوع وحيش يبقى شهر.</strong></p>
      <div className={s.highlight}><p>اللحظة اللي تعرف فيها إنك وقعت، فعّل القاعدة دي: عندك <strong>24 ساعة عشان تعيد الضبط</strong>. مش الأسبوع الجاي. مش الاثنين. في 24 ساعة، عمل على الأقل حاجة واحدة تمثّل الراجل اللي بتبنيه. تمرين واحد. صلاة في وقتها. دوش بارد. ساعة شغل مركّز.</p></div>
      <p className={s.p}>ده بيكسر الدوّامة. بيبعت إشارة لدماغك: <em>أنا لسه في مساري.</em></p>
    </div>
    <div className={s.section}>
      <span className={s.stepBadge}>الخطوة 2</span>
      <h2>استوعب وبعدين تحرّك — قاعدة الـ 5 دقايق</h2>
      <p className={s.p}>مسموح إنك تحس بخيبة أمل 5 دقايق. اعترف بيها. بعدين وجّه طاقتك.</p>
      <p className={s.p}>شفقة النفس فخ. بتحسّسك إنك بتتفكّر بس هي دلال على النفس. الرجالة اللي بيغرقوا في الذنب بعد الوقوع بيستخدموا الذنب ده بديلاً عن الفعل — بيحسوا بألم شديد لإنهم ما راحوش الجيم لدرجة إنهم بينسوا يروحوا فعلاً.</p>
      <div className={s.highlight}><p>حسّها. استوعبها. سيّبها. <strong>تحرّك.</strong></p></div>
    </div>
    <div className={s.section}>
      <span className={s.stepBadge}>الخطوة 3</span>
      <h2>التحليل الصادق</h2>
      <p className={s.p}>لما استقريت، عمل مراجعة سريعة. بقى عالِم مش قاضي.</p>
      <ul className={s.ul}>
        <li className={s.li}>إمتى بالظبط بدأت أوقع؟ إيه اللي أدّى ليه؟</li>
        <li className={s.li}>كان حدث معيّن ولا مشاعر ولا بيئة؟</li>
        <li className={s.li}>كنت محروم من النوم ولا متضغّط ولا معزول؟</li>
        <li className={s.li}>بيئتي كانت معدّة للنجاح ولا للفشل؟</li>
        <li className={s.li}>إيه علامات التحذير اللي تجاهلتها؟</li>
      </ul>
      <p className={s.p}>الموضوع ده عن <strong>التعرف على الأنماط</strong>، مش اللوم. محتاج تعرف نقاط ضعفك عشان تقدر تدافع عنها.</p>
    </div>
    <div className={s.section}>
      <span className={s.stepBadge}>الخطوة 4</span>
      <h2>صلّح البيئة قبل ما تعتمد على الإرادة</h2>
      <p className={s.p}>معظم الوقوع مش فشل في الإرادة — ده فشل في تصميم البيئة. قبل ما تثق في نفسك إنك "هتحاول أكتر"، غيّر البيئة:</p>
      <ul className={s.ul}>
        <li className={s.li}>امسح التطبيقات اللي شدّتك</li>
        <li className={s.li}>شيل الأكل الوحيش من بيتك</li>
        <li className={s.li}>رتّب أوضتك عشان شنطة الجيم تبقى أول حاجة تشوفها</li>
        <li className={s.li}>حطّ تليفونك في أوضة تانية لما بتنام</li>
        <li className={s.li}>قول لحد إيه اللي حصل وإيه اللي بتعمله في الموضوع</li>
      </ul>
      <div className={s.highlight}><p>الإرادة محدودة. البيئة دايماً شغّالة. <strong>صمّم محيطك للراجل اللي عايز تبقاه.</strong></p></div>
    </div>
    <div className={s.section}>
      <span className={s.stepBadge}>الخطوة 5</span>
      <h2>نزّل السقف مؤقتاً</h2>
      <p className={s.p}>لما بتيجي ترجع، متروحش من 0 لـ 100. ده اللي بيخلّي الرجالة تحترق وتوقع تاني. نزّل السقف لأسبوع واحد:</p>
      <ul className={s.ul}>
        <li className={s.li}>بدل ساعة في الجيم ← روح 30 دقيقة</li>
        <li className={s.li}>بدل نظام غذائي مثالي ← بس شيل الأكل السريع</li>
        <li className={s.li}>بدل ساعتين شغل عميق ← عمل ساعة مركّزة</li>
      </ul>
      <p className={s.p}>الهدف بناء الزخم من جديد، مش تعويض الوقت الضايع. <strong>الاستمرارية على 60% أحسن من الكمالية اللي بتتجرب وبتتترك على 100%.</strong></p>
    </div>
    <div className={s.section}>
      <span className={s.stepBadge}>الخطوة 6</span>
      <h2>إعادة الالتزام بالهوية</h2>
      <p className={s.p}>أعمق نسخة من الاسترداد مش سلوكية — هي على مستوى الهوية.</p>
      <p className={s.p}>فكّر نفسك بمين بتوصل ليه. اقرأ أهدافك. اقرأ النظام ده. شوف قد إيه وصلت. إتصل بهدفك من جديد.</p>
      <div className={s.highlight}><p><em>"الانزلاق ده مش بيعرّفني. نمطي هو اللي بيعرّفني. بختار أعمل النمط كويس."</em></p></div>
    </div>
    <div className={s.section}><h2>أسباب الوقوع الشائعة وحلولها</h2>
      <div className={s.tableWrapper}>
        <table className={s.table}>
          <thead><tr><th>السبب</th><th>ليه بيحصل</th><th>الحل</th></tr></thead>
          <tbody>
            <tr><td><strong>ضغط عاطفي</strong></td><td>بتستخدم عادات قديمة للتعامل</td><td>إبني تعامل صحي: امشي، صلّي، إكتب</td></tr>
            <tr><td><strong>البيئة الاجتماعية</strong></td><td>الأصحاب بيطبّعوا العادات الوحيشة</td><td>قلّل الوقت مع اللي بيسحبك للخلف</td></tr>
            <tr><td><strong>الحرمان من النوم</strong></td><td>الإرادة بتانهار لما تكون تعبان</td><td>احمي نومك بلا رحمة</td></tr>
            <tr><td><strong>تفكير كل أو لا شيء</strong></td><td>تفويتة واحدة تبقى فشل كامل</td><td>طبّق قاعدة "ما تفوّتش مرتين"</td></tr>
            <tr><td><strong>العزلة</strong></td><td>مفيش محاسبة</td><td>تواصل مع حد أسبوعياً</td></tr>
            <tr><td><strong>الملل</strong></td><td>مفيش مهمة أو هدف</td><td>إتصل بأهدافك وإشتغل</td></tr>
            <tr><td><strong>الثقة الزيادة</strong></td><td>"أنا تمام، أقدر أسترخي"</td><td>ما ترخّيش أنظمتك أبداً</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div className={s.section}><h2>القاعدة الذهبية: ما تفوّتش مرتين</h2>
      <p className={s.p}>هتفوّت أيام. ده مقبول. التفويت مرتين متتاليتين هو بداية الانزلاق.</p>
      <div className={s.highlight}><p><strong>ما تفوّتش مرتين.</strong> فوّت مرة — ارجع فوراً. دي القاعدة كلها.</p></div>
      <p className={s.p}>أقوى الأشجار هي اللي صمدت في أشد العواصف. كل مرة توقع وترجع، بتتعلم حاجة وبتبقى أقوى.</p>
    </div>
    <blockquote className={s.closingQuote}>
      <span className={s.closingQuoteText}>"قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا"</span>
      <span className={s.closingQuoteAttrib}>— القرآن 39:53</span>
    </blockquote>
  </>)
}

export default function RelapseProtocolPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'بروتوكول الوقوع 🔄' : '🔄 The Relapse Protocol'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
