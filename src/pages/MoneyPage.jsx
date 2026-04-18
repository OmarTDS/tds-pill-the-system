import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>Broke is a temporary situation. Poor is a mindset. You can fix the first one. The second one takes longer — but it must come first.</blockquote>
    <p className={s.p}>Money is not the goal. Freedom is. Money is the tool that converts your effort into options — to leave a situation that disrespects you, to provide without anxiety, to build a life on your terms.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>Rewiring How You Think About Money</h2>
      <div className={s.tableWrapper}><table className={s.table}><thead><tr><th>❌ Scarcity Thinking</th><th>✅ Abundance Thinking</th></tr></thead><tbody>
        <tr><td>"Money is evil"</td><td>Money is a neutral tool and a measure of value created</td></tr>
        <tr><td>"The system is rigged"</td><td>Opportunity exists for anyone willing to solve problems</td></tr>
        <tr><td>"I'll start saving when I earn more"</td><td>I invest from what I have now</td></tr>
        <tr><td>"I can't afford it"</td><td>How do I create enough value to make this possible?</td></tr>
      </tbody></table></div>
      <div className={s.highlight}><p>The most important reframe: <strong>you are a value-creation engine.</strong> The market pays in proportion to the value you provide and the number of people you provide it to.</p></div>
    </div>
    <div className={s.section}><h2>Phase 1: Develop a High-Income Skill</h2>
      <p className={s.p}>A skill is the only asset that cannot be taken from you. Choose one and go deep:</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>Copywriting & Sales Writing</strong> — $2,000–$10,000+ per project</li>
        <li className={s.li}><strong>Video Editing</strong> — Permanent, growing demand. Start with DaVinci Resolve.</li>
        <li className={s.li}><strong>Sales & Closing</strong> — No income ceiling. If you can close, you'll never go hungry.</li>
        <li className={s.li}><strong>Digital Marketing & Paid Ads</strong> — Meta, Google, TikTok Ads</li>
        <li className={s.li}><strong>Web Design & Development</strong> — No-code (Webflow, Framer) or full-stack</li>
        <li className={s.li}><strong>Social Media Management</strong> — Low barrier to entry, highly scalable</li>
      </ul>
      <div className={s.highlight}><p><strong>The rule:</strong> Pick one. Spend 3–6 months becoming genuinely skilled. Then monetize.</p></div>
    </div>
    <div className={s.section}><h2>Phase 2: Generate Your First Income</h2>
      <p className={s.p}><strong>Path A: Freelancing / Agency (Fastest)</strong> — Zero to $1,000–$5,000/month</p>
      <ol className={s.ol}>
        <li className={s.oli}>Define your service and target audience</li>
        <li className={s.oli}>Build a simple portfolio (even 2–3 pieces)</li>
        <li className={s.oli}>Outreach: 20–30 cold DMs or emails per day</li>
        <li className={s.oli}>Land your first client (even at a discount)</li>
        <li className={s.oli}>Deliver exceptional results. Get a testimonial. Raise your price. Repeat.</li>
      </ol>
      <div className={s.importantNote}>The bottleneck is outreach volume. Most men send 10 messages and give up. The ones who succeed send 200.</div>
      <p className={s.p} style={{marginTop:'16px'}}><strong>Path B: Personal Brand / Content</strong> — Build an audience over 12–24 months. Monetize through coaching, courses, or products.</p>
      <p className={s.p}><strong>Path C: E-Commerce / Products</strong> — Dropshipping, print-on-demand, branded or digital products.</p>
    </div>
    <div className={s.section}><h2>Phase 3: Wealth Principles</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Live below your means — always.</strong> Lifestyle inflation is the silent killer of wealth.</li>
        <li className={s.li}><strong>Pay yourself first.</strong> Allocate savings and investment before touching the rest.</li>
        <li className={s.li}><strong>Your money must work.</strong> Index funds, real estate, or reinvest in your business.</li>
        <li className={s.li}><strong>Assets vs. liabilities.</strong> Before any purchase: does this generate value or consume it?</li>
        <li className={s.li}><strong>Avoid lifestyle debt.</strong> Credit cards and buy-now-pay-later are financial servitude traps.</li>
        <li className={s.li}><strong>Track everything.</strong> Run a full financial audit on the first of every month.</li>
      </ul>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"The price of anything is the amount of life you exchange for it."</span><span className={s.closingQuoteAttrib}>— Henry David Thoreau</span></blockquote>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>الإفلاس وضع مؤقت. الفقر عقلية. الأول ممكن تصلحه. التاني بياخد وقت أطول — بس لازم يتصلح الأول.</blockquote>
    <p className={s.p}>الفلوس مش الهدف. الحرية هي الهدف. الفلوس هي الأداة اللي بتحوّل مجهودك لخيارات — تترك موقف بيهينك، تصرف على أهلك من غير قلق، وتبني حياة بشروطك.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>إزاي تغيّر طريقة تفكيرك في الفلوس</h2>
      <div className={s.tableWrapper}><table className={s.table}><thead><tr><th>❌ تفكير الشُّح</th><th>✅ تفكير الوفرة</th></tr></thead><tbody>
        <tr><td>"الفلوس شر"</td><td>الفلوس أداة محايدة وقياس للقيمة اللي بتقدّمها</td></tr>
        <tr><td>"النظام مضروب"</td><td>الفرصة موجودة لأي حد مستعد يحل مشاكل</td></tr>
        <tr><td>"هفضّل لما أكسب أكتر"</td><td>بستثمر من اللي عندي دلوقتي</td></tr>
        <tr><td>"مش قادر أتحملها"</td><td>إزاي أقدّم قيمة كفاية تخليها ممكنة؟</td></tr>
      </tbody></table></div>
      <div className={s.highlight}><p>أهم إعادة صياغة: <strong>إنت محرّك لإنتاج القيمة.</strong> السوق بيدفع لك بنسبة القيمة اللي بتقدّمها وعدد الناس اللي بتقدّمها لهم.</p></div>
    </div>
    <div className={s.section}><h2>المرحلة 1: طوّر مهارة دخل عالي</h2>
      <p className={s.p}>المهارة هي الأصل الوحيد اللي مش ممكن يتاخد منك. إختار واحدة وإتعمّق فيها:</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>الكوبي رايتينج والكتابة التسويقية</strong> — 2,000–10,000 دولار أو أكتر للمشروع الواحد</li>
        <li className={s.li}><strong>مونتاج الفيديو</strong> — طلب دايم ومتزايد. إبدأ بـ DaVinci Resolve مجاناً.</li>
        <li className={s.li}><strong>المبيعات والإقفال</strong> — مش ليه سقف للدخل. لو تقدر تقفّل صفقة، مش هتجوع.</li>
        <li className={s.li}><strong>التسويق الرقمي والإعلانات</strong> — إعلانات ميتا وجوجل وتيك توك</li>
        <li className={s.li}><strong>تصميم وتطوير المواقع</strong> — نو كود (Webflow، Framer) أو فول ستاك</li>
        <li className={s.li}><strong>إدارة السوشال ميديا</strong> — دخول سهل وقابل للتوسع</li>
      </ul>
      <div className={s.highlight}><p><strong>القاعدة:</strong> إختار واحدة. إقضي 3–6 شهور تبقى فيها ماهر فعلاً. بعدين إكسب منها.</p></div>
    </div>
    <div className={s.section}><h2>المرحلة 2: اكسب أول دخل ليك</h2>
      <p className={s.p}><strong>مسار A: فريلانس / ايجنسي (الأسرع)</strong> — من صفر لـ 1,000–5,000 دولار في الشهر</p>
      <ol className={s.ol}>
        <li className={s.oli}>حدّد خدمتك والجمهور المستهدف</li>
        <li className={s.oli}>إبني بورتفوليو بسيط (حتى 2–3 قطع)</li>
        <li className={s.oli}>تواصل: 20–30 رسالة باردة يومياً</li>
        <li className={s.oli}>إجيب أول عميل (حتى بسعر أرخص)</li>
        <li className={s.oli}>قدّم نتيجة ممتازة. اجيب توصية. ارفع سعرك. كرّر.</li>
      </ol>
      <div className={s.importantNote}>نقطة الاختناق هي عدد التواصل. معظم الناس بيبعتوا 10 رسايل وبيوقفوا. اللي بينجحوا بيبعتوا 200.</div>
      <p className={s.p} style={{marginTop:'16px'}}><strong>مسار B: البراند الشخصي</strong> — إبني جمهور على مدى 12–24 شهر. إكسب من الكوتشينج أو الكورسات أو المنتجات.</p>
      <p className={s.p}><strong>مسار C: التجارة الإلكترونية</strong> — دروبشيبينج، برينت أون ديماند، منتجات مادية أو رقمية.</p>
    </div>
    <div className={s.section}><h2>المرحلة 3: مبادئ بناء الثروة</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>عيش تحت مستوى دخلك — دايماً.</strong> التضخم في أسلوب الحياة هو القاتل الصامت للثروة.</li>
        <li className={s.li}><strong>ادفع لنفسك الأول.</strong> خصّص نسبة للادخار والاستثمار قبل ما تلمس الباقي.</li>
        <li className={s.li}><strong>فلوسك لازم تشتغل.</strong> صناديق المؤشرات، العقارات، أو أعد الاستثمار في بيزنسك.</li>
        <li className={s.li}><strong>أصول مقابل خصوم.</strong> قبل أي شراء: ده بيجيب فلوس ولا بياخد فلوس؟</li>
        <li className={s.li}><strong>ابعد عن ديون أسلوب الحياة.</strong> الكريدت كارد وبيع بالتقسيط فخاخ مالية.</li>
        <li className={s.li}><strong>تابع كل حاجة.</strong> عمل مراجعة مالية كاملة في أول كل شهر.</li>
      </ul>
    </div>
    <blockquote className={s.closingQuote}><span className={s.closingQuoteText}>"سعر أي حاجة هو مقدار الحياة اللي بتبادلها عشانها."</span><span className={s.closingQuoteAttrib}>— هنري ديفيد ثورو</span></blockquote>
  </>)
}

export default function MoneyPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'الفلوس والحرية المالية 💰' : '💰 Money & Financial Freedom'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
