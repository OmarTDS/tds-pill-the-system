import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>The mind is not something you have. It is something you build — or neglect. Most men neglect it.</blockquote>
    <p className={s.p}>Your mind is the engine behind every result in your life. Fix the mind first. Everything else becomes easier.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>🌱 The Garden Metaphor</h2>
      <p className={s.p}>Think of your mind as a garden. Every thought you entertain is a seed. Feed it and it grows into conviction and capability. Leave it untended and weeds take over: self-doubt, excuses, limiting beliefs.</p>
      <p className={s.p}>The gardener does two things: <strong>he pulls weeds, and he plants flowers.</strong> You don't wait for good thoughts to arrive. You cultivate them intentionally.</p>
    </div>
    <div className={s.section}><h2>🔍 What Mindset Actually Is</h2>
      <p className={s.p}>Mindset is not a mood. It is a <strong>skill built through learning, reflection, and application.</strong> Unlike fitness or money, mindset has <strong>no ceiling.</strong></p>
      <p className={s.p}><strong>The four pillars of a strong mindset:</strong></p>
      <ul className={s.ul}>
        <li className={s.li}><strong>Stoicism</strong> — You do not react emotionally to things outside your control. You observe, assess, respond. Stoicism is not suppressing emotion — it is refusing to be controlled by it.</li>
        <li className={s.li}><strong>Earned Optimism</strong> — The belief that you have the capability to figure this out, even when you can't see how yet.</li>
        <li className={s.li}><strong>Confidence</strong> — Not arrogance. True confidence is quiet — built through doing hard things repeatedly.</li>
        <li className={s.li}><strong>Growth Orientation</strong> — Every failure is data. Every hard day is training. Ask "What is this teaching me?" not "Why is this happening to me?"</li>
      </ul>
    </div>
    <div className={s.section}><h2>🧠 The Two Minds</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Prefrontal cortex</strong> — rational, long-term, goal-directed. Wants to go to the gym, build a business, honor commitments.</li>
        <li className={s.li}><strong>Limbic system</strong> — primal, short-term, comfort-seeking. Says "just one more episode," "I'll start tomorrow."</li>
      </ul>
      <p className={s.p}>In Islamic tradition, this is the battle with the <strong>nafs</strong>:</p>
      <div className={s.arabicBlock}>
        <p className={s.arabic}>إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ</p>
        <p className={s.arabicTranslation}>"Indeed, the soul is a persistent enjoiner of evil."</p>
        <p className={s.arabicSource}>— Quran 12:53</p>
      </div>
      <div className={s.highlight}><p><strong>The Rule:</strong> When the thought "I don't feel like it" appears — that is the signal to do it. Not tomorrow. <strong>Now.</strong></p></div>
    </div>
    <div className={s.section}><h2>🪞 Identity-Level Thinking</h2>
      <p className={s.p}>Move from <strong>goal-based thinking</strong> to <strong>identity-based thinking.</strong></p>
      <div className={s.tableWrapper}><table className={s.table}><thead><tr><th>❌ Goal-Based</th><th>✅ Identity-Based</th></tr></thead><tbody>
        <tr><td>I want to go to the gym</td><td>I am someone who trains — this is what I do</td></tr>
        <tr><td>I want to stop wasting time</td><td>I am someone who protects his time fiercely</td></tr>
        <tr><td>I want to make more money</td><td>I am a man who creates value and is compensated for it</td></tr>
        <tr><td>I want to read more</td><td>I am a student — I always have a book open</td></tr>
      </tbody></table></div>
    </div>
    <div className={s.section}><h2>📚 How to Feed the Mind</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Read books</strong> — 15–30 pages a day. Start with: Meditations (Marcus Aurelius), Atomic Habits (James Clear), Man's Search for Meaning (Viktor Frankl).</li>
        <li className={s.li}><strong>Reflect daily</strong> — 10 minutes of journaling every morning forces clarity that wandering thoughts never produce.</li>
        <li className={s.li}><strong>Audit your inputs</strong> — If your daily input is news, drama, and social media, your mind will reflect that. Curate aggressively.</li>
        <li className={s.li}><strong>Seek discomfort</strong> — The mind grows under pressure. Seek difficult conversations, hard training, new skills, public speaking.</li>
      </ul>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"As a man thinketh in his heart, so is he."</span><span className={s.closingQuoteAttrib}>The mind leads. Everything else follows. Fix this first.</span></blockquote>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>العقل مش حاجة عندك. ده حاجة بتبنيها — أو بتهملها. معظم الرجالة بيهملوا عقولهم.</blockquote>
    <p className={s.p}>عقلك هو المحرك وراء كل نتيجة في حياتك. صلّح العقل الأول. كل حاجة تانية هتبقى أسهل.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>🌱 مثال الجنينة</h2>
      <p className={s.p}>فكّر في عقلك كجنينة. كل فكرة بتسمح لها تدخل هي بذرة. اديها ميّة وشمس — من خلال القراءة والتأمل والتجربة — وهتكبر وتبقى قناعة وقدرة. اسيبها من غير اهتمام، والحشائش هتاخد مكانها: شك في النفس، أعذار، معتقدات محدودة.</p>
      <p className={s.p}>البستاني بيعمل حاجتين: <strong>بيشيل الحشائش، وبيزرع الورد.</strong> إنت مش بتستنّى الأفكار الكويسة تيجي. إنت بتزرعها بشكل متعمد.</p>
    </div>
    <div className={s.section}><h2>🔍 الطريقة الصح في التفكير إيه؟</h2>
      <p className={s.p}>الطريقة الصح في التفكير مش مزاج. دي <strong>مهارة بتتبني من خلال التعلم والتأمل والتطبيق.</strong> مش زي اللياقة اللي بتوصل لحد معين أو الفلوس اللي فيها تناقص في العوايد — طريقة التفكير <strong>مالهاش سقف.</strong></p>
      <p className={s.p}><strong>أربع أعمدة للعقلية القوية:</strong></p>
      <ul className={s.ul}>
        <li className={s.li}><strong>الرواقية</strong> — مش بتتفاعل بانفعال مع الحاجات اللي مش في إيدك. بتلاحظ، بتقيّم، بتتصرف. الرواقية مش كبت المشاعر — دي رفض إنها تتحكم فيك.</li>
        <li className={s.li}><strong>التفاؤل المكتسب</strong> — مش التفاؤل الساذج. ده الإيمان إنك عندك القدرة إنك تفهم وتحل المشكلة، حتى لو مش شايف الطريق دلوقتي.</li>
        <li className={s.li}><strong>الثقة بالنفس</strong> — مش الغرور. الثقة الحقيقية هادية — بتتبني من خلال إنك تعمل حاجات صعبة بشكل متكرر.</li>
        <li className={s.li}><strong>توجّه النمو</strong> — كل فشل بيانات. كل يوم صعب تدريب. اسأل "إيه اللي ده بيعلّمني؟" مش "ليه ده بيحصلي؟"</li>
      </ul>
    </div>
    <div className={s.section}><h2>🧠 العقلين — المعركة الداخلية الحقيقية</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>قشرة الفص الجبهي</strong> — عقلاني، بيفكر على المدى البعيد، موجّه للأهداف. ده الجزء اللي عايز يروح الجيم ويبني مشروع ويلتزم بكلامه.</li>
        <li className={s.li}><strong>الجهاز الحوفي</strong> — غريزي، قصير المدى، بيدور على الراحة. بيقول "حلقة تانية بس"، "هبدأ بكره".</li>
      </ul>
      <p className={s.p}>في التراث الإسلامي، دي هي المعركة مع <strong>النفس</strong>:</p>
      <div className={s.arabicBlock}>
        <p className={s.arabic}>إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ</p>
        <p className={s.arabicSource}>— القرآن الكريم 12:53</p>
      </div>
      <div className={s.highlight}><p><strong>القاعدة:</strong> لما الفكرة "مش نفسي" تيجي — دي هي الإشارة إنك تعمل الحاجة. مش بكره. مش لما تحس بالاستعداد. <strong>دلوقتي.</strong></p></div>
    </div>
    <div className={s.section}><h2>🪞 التفكير على مستوى الهوية</h2>
      <p className={s.p}>إنتقل من <strong>التفكير القايم على الأهداف</strong> للـ <strong>التفكير القايم على الهوية.</strong></p>
      <div className={s.tableWrapper}><table className={s.table}><thead><tr><th>❌ تفكير قايم على الأهداف</th><th>✅ تفكير قايم على الهوية</th></tr></thead><tbody>
        <tr><td>عايز أروح الجيم</td><td>أنا واحد بيتدرب — دي طبيعتي</td></tr>
        <tr><td>عايز أبطل تضييع الوقت</td><td>أنا واحد بيحافظ على وقته بشدة</td></tr>
        <tr><td>عايز أكسب فلوس أكتر</td><td>أنا راجل بيقدّم قيمة وبياخد مقابلها</td></tr>
        <tr><td>عايز أقرأ أكتر</td><td>أنا طالب علم — دايماً عندي كتاب مفتوح</td></tr>
      </tbody></table></div>
    </div>
    <div className={s.section}><h2>📚 إزاي تغذّي عقلك</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>اقرأ كتب</strong> — 15–30 صفحة في اليوم. إبدأ بـ: تأملات ماركوس أوريليوس، العادات الذرية لجيمس كلير، البحث عن المعنى لفيكتور فرانكل.</li>
        <li className={s.li}><strong>فكّر يومياً</strong> — 10 دقايق كتابة كل الصبح بتجيب وضوح ما بتجيش عليه الأفكار التايهة.</li>
        <li className={s.li}><strong>راجع مدخلاتك</strong> — لو مدخلاتك اليومية أخبار وفضايح وسوشال ميديا، عقلك هيعكس ده. إنتقي بجدية.</li>
        <li className={s.li}><strong>دور على عدم الراحة</strong> — العقل بينمو تحت الضغط مش في الراحة. دور على المواقف الصعبة: محادثات صعبة، تمرين شاق، تعلم مهارات جديدة.</li>
      </ul>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"إيه اللي بيفكر فيه الإنسان في قلبه، كده هو بيبقى."</span><span className={s.closingQuoteAttrib}>العقل بيقود. كل حاجة تانية بتتبع. صلّح ده الأول.</span></blockquote>
  </>)
}

export default function MindsetPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'طريقة التفكير 🧠' : '🧠 Mindset'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
