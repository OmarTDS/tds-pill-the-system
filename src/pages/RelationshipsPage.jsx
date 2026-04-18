import PageLayout from './PageLayout'
import s from './ContentPage.module.css'
import { useLanguage } from '../context/LanguageContext'

function EnContent() {
  return (<>
    <blockquote className={s.callout}>"Do not pursue the right person. Become the right person — and the right relationship becomes possible."</blockquote>
    <p className={s.p}>Relationships are one of the most powerful forces in a man's life — they can elevate you or quietly hold you back. The wrong relationship at the wrong time costs you years. The right relationship with the right foundation multiplies everything you are building. But here is what most men get backwards: they try to find the right partner before they become the right partner.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>Build Yourself First</h2>
      <p className={s.p}>A man who has not developed himself has little to offer beyond his need. And need — the energy of requiring someone else's presence and validation to feel okay — is not an attractive foundation for any relationship.</p>
      <p className={s.p}>Before pursuing a serious relationship, your foundation should be real:</p>
      <ul className={s.ul}>
        <li className={s.li}>You have a purpose and mission you are actively working toward — not just a plan, but actual steps being taken today.</li>
        <li className={s.li}>You are financially moving forward. You don't need to be rich. You need to be building.</li>
        <li className={s.li}>Your mental health is stable. You've done the work. You are not asking a partner to be your therapist.</li>
        <li className={s.li}>You have standards for yourself and you enforce them.</li>
      </ul>
      <div className={s.highlight}><p>When you have these things, you don't chase. <strong>You attract.</strong></p></div>
    </div>
    <div className={s.section}><h2>What to Look For — Character Over Everything</h2>
      <p className={s.p}>Physical attraction matters, but it fades. Character does not.</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>Deen first.</strong> The Prophet ﷺ advised to choose the one with deen. A woman who fears Allah will treat you, your children, and your home with integrity.</li>
        <li className={s.li}><strong>Mutual respect.</strong> She values your time, your word, your mission. She does not mock what you are building. And you extend the same respect to her — her goals, her growth, her perspective.</li>
        <li className={s.li}><strong>Character under pressure.</strong> Watch how she handles anger, disappointment, and stress. Does she communicate like an adult? Does she take accountability? Pressure reveals character.</li>
        <li className={s.li}><strong>She is not a project.</strong> Do not enter a relationship thinking you will fix someone. You can inspire growth by being a high-quality person, but you cannot drag someone into becoming better.</li>
        <li className={s.li}><strong>She brings peace, not chaos.</strong> If the relationship is already exhausting before real commitment, that is not a preview — that IS the relationship.</li>
      </ul>
    </div>
    <div className={s.section}><h2>Being a Good Partner</h2>
      <p className={s.p}>A healthy relationship requires mutual respect, clear communication, and shared values.</p>
      <blockquote className={s.quote}>"The best of you are the best to their families, and I am the best of you to my family."<span className={s.quoteAttrib}>— Prophet Muhammad ﷺ</span></blockquote>
      <ul className={s.ul}>
        <li className={s.li}><strong>Be decisive.</strong> Have a direction in life and communicate it clearly. Make decisions with confidence and take responsibility when things go wrong.</li>
        <li className={s.li}><strong>Be safe harbor.</strong> She should feel safe with you — physically and emotionally. She should know she can be vulnerable without it being used against her.</li>
        <li className={s.li}><strong>Be a genuine partner.</strong> A real relationship is a partnership between two whole people building together with mutual respect, honesty, and shared purpose.</li>
        <li className={s.li}><strong>Keep your standards.</strong> Do not drop your mission, your training, your habits, or your deen for a relationship. She was attracted to the man who has a life. Keep having one.</li>
        <li className={s.li}><strong>Be a provider.</strong> Not just financially. Provide direction, presence, security, and peace.</li>
      </ul>
    </div>
    <div className={s.section}><h2>What Slowly Destroys Relationships</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>Emotional dependency.</strong> When your peace depends entirely on her responses and validation, you have made her responsible for your emotional state. Build your own stability first.</li>
        <li className={s.li}><strong>Making the relationship your entire identity.</strong> When a man has no mission outside the relationship, the relationship becomes the mission. That is suffocating. She is meant to be your companion on the journey, not the journey itself.</li>
        <li className={s.li}><strong>Letting yourself go.</strong> The man she committed to trained, had ambition, had standards. Do not stop being that man.</li>
        <li className={s.li}><strong>Dishonesty.</strong> Small lies become big ones. A relationship without truth is built on sand.</li>
        <li className={s.li}><strong>Avoiding hard conversations.</strong> Conflict avoided is conflict deferred with interest. Say the difficult thing, respectfully and directly.</li>
      </ul>
    </div>
    <div className={s.section}><h2>On Commitment and Loyalty</h2>
      <p className={s.p}>If you commit, commit fully. Your word is the most valuable currency you have.</p>
      <p className={s.p}>Loyalty is not something you perform when tested. It is something you decide before it is tested. Make the decision once and let everything follow.</p>
      <p className={s.p}>And if a relationship is genuinely, unfixably broken — after honest effort and real communication — leaving is not failure. Staying out of fear of being alone is. Leave with dignity. No bitterness, no blame. Be a man about it, even at the end.</p>
    </div>
  </>)
}

function ArContent() {
  return (<>
    <blockquote className={s.callout}>"متدورش على الشخص الصح. إبقى إنت الشخص الصح — وعلاقة الصح هتبقى ممكنة."</blockquote>
    <p className={s.p}>العلاقات من أقوى القوى في حياة الراجل — ممكن ترفعك أو تسحبك للخلف بهدوء. العلاقة الغلط في الوقت الغلط بتكلّفك سنين. العلاقة الصح على أساس صح بتضاعف كل حاجة بتبنيها. بس اللي معظم الرجالة بيعملوه بالعكس: بيدوروا على الشريك الصح قبل ما يبقوا هم الشخص الصح.</p>
    <hr className={s.divider} />
    <div className={s.section}><h2>إبني نفسك الأول</h2>
      <p className={s.p}>الراجل اللي ما طوّرش نفسه معندوش حاجة كتير يقدّمها غير احتياجه. والاحتياج — طاقة إنك محتاج تواجد حد تاني وتأكيده عشان تحس بالكويس — ده مش أساس جذّاب لأي علاقة.</p>
      <p className={s.p}>قبل ما تدخل علاقة جادة، أساسك لازم يكون حقيقي:</p>
      <ul className={s.ul}>
        <li className={s.li}>عندك هدف ورسالة بتشتغل عليها فعلاً — مش بس خطة، بل خطوات بتتعملها النهارده.</li>
        <li className={s.li}>مالياً بتتحرك للأمام. مش محتاج تكون غني. محتاج تكون بتبني.</li>
        <li className={s.li}>صحتك النفسية مستقرة. عملت الشغل ده. مش بتطلب من الشريك يبقى معالجك النفسي.</li>
        <li className={s.li}>عندك معايير لنفسك وبتطبّقها.</li>
      </ul>
      <div className={s.highlight}><p>لما عندك الحاجات دي، مش بتطاردش. <strong>بتجذب.</strong></p></div>
    </div>
    <div className={s.section}><h2>بتدور على إيه — الطابع فوق كل حاجة</h2>
      <p className={s.p}>الجاذبية الجسدية مهمة، بس بتبهت. الطابع مش بيبهت.</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>الدين الأول.</strong> النبي ﷺ نصح إنك تختار صاحبة الدين. البنت اللي بتخاف الله هتعاملك وتعامل أولادك وبيتك بأمانة.</li>
        <li className={s.li}><strong>احترام متبادل.</strong> بتقدّر وقتك وكلامك ومهمتك. مش بتسخر مما بتبنيه. وإنت بترد نفس الاحترام — أهدافها ونموّها ووجهة نظرها.</li>
        <li className={s.li}><strong>الطابع تحت الضغط.</strong> شوف بتتصرف إزاي وقت الغضب والخيبة والضغط. بتتكلم زي بالغة؟ بتتحمل مسؤولية؟ الضغط بيكشف الطابع.</li>
        <li className={s.li}><strong>مش مشروع إصلاح.</strong> متدخلش علاقة وإنت فاكر هتصلحها. تقدر تلهم النمو بإنك تبقى شخص بمستوى عالي، بس مش تقدر تسحب حد يتحسن.</li>
        <li className={s.li}><strong>بتجيب سلام مش فوضى.</strong> لو العلاقة متعبة قبل أي التزام حقيقي، ده مش معاينة — ده هو العلاقة.</li>
      </ul>
    </div>
    <div className={s.section}><h2>إزاي تبقى شريك كويس</h2>
      <p className={s.p}>العلاقة الصحية بتحتاج احترام متبادل وتواصل واضح وقيم مشتركة.</p>
      <blockquote className={s.quote}>"خيركم خيركم لأهله، وأنا خيركم لأهلي."<span className={s.quoteAttrib}>— النبي محمد ﷺ</span></blockquote>
      <ul className={s.ul}>
        <li className={s.li}><strong>بقى حاسم.</strong> عندك اتجاه في الحياة وبتوصّله بوضوح. اتخذ قرارات بثقة وتحمّل مسؤولية لما الأمور بتغلط.</li>
        <li className={s.li}><strong>بقى ملجأ آمن.</strong> لازم تحس بالأمان معاك — جسدياً ونفسياً. تعرف إنها تقدر تبقى ضعيفة من غير ما يتستخدم ضدّها.</li>
        <li className={s.li}><strong>بقى شريك حقيقي.</strong> العلاقة الحقيقية شراكة بين شخصين مكتملين بيبنوا مع بعض باحترام متبادل وصدق وهدف مشترك.</li>
        <li className={s.li}><strong>خلّي معاييرك.</strong> متترمّش مهمتك وتدريبك وعاداتك ودينك عشان علاقة. هي اتجذبت للراجل اللي عنده حياة. فضّل عندك حياة.</li>
        <li className={s.li}><strong>بقى عائل.</strong> مش بس مالياً. وفّر اتجاه وحضور وأمان وسلام.</li>
      </ul>
    </div>
    <div className={s.section}><h2>اللي بيدمّر العلاقات ببطء</h2>
      <ul className={s.ul}>
        <li className={s.li}><strong>الاعتماد العاطفي.</strong> لما سلامك بيعتمد بالكامل على ردودها وتأكيدها، بتكون خلّيتها مسؤولة عن حالتك العاطفية. إبني استقرارك الأول.</li>
        <li className={s.li}><strong>تحويل العلاقة لهويتك كلها.</strong> لما الراجل ما عندوش مهمة خارج العلاقة، العلاقة بتبقى هي المهمة. ده بيخنق. هي المفروض تكون رفيقتك في الرحلة مش الرحلة نفسها.</li>
        <li className={s.li}><strong>إهمال نفسك.</strong> الراجل اللي هي التزمت بيه كان بيتدرب وعنده طموح ومعايير. متبطّلش تبقى الراجل ده.</li>
        <li className={s.li}><strong>الكدب.</strong> الكدبات الصغيرة بتبقى كبيرة. العلاقة من غير صدق مبنية على رمل.</li>
        <li className={s.li}><strong>هروب من المحادثات الصعبة.</strong> الصراع اللي بتتجنّبه صراع مؤجل بفايدة. قول الحاجة الصعبة، باحترام وبشكل مباشر.</li>
      </ul>
    </div>
    <div className={s.section}><h2>في الالتزام والوفاء</h2>
      <p className={s.p}>لو إلتزمت، إلتزم بالكامل. كلامك أغلى عملة عندك.</p>
      <p className={s.p}>الوفاء مش حاجة بتعملها لما تتاختبر. ده قرار بتاخده قبل الاختبار. اتخذ القرار مرة وخلّي كل حاجة تتبعه.</p>
      <p className={s.p}>ولو علاقة انكسرت فعلاً بشكل ما يتصلحش — بعد جهد حقيقي وتواصل صادق — المشي مش فشل. البقاء خوفاً من الوحدة هو الفشل. إمشي بكرامة. من غير مرارة، من غير لوم. إبقى راجل في النهاية كمان.</p>
    </div>
  </>)
}

export default function RelationshipsPage() {
  const { lang } = useLanguage()
  return (
    <PageLayout title={lang === 'ar' ? 'العلاقات ❤️' : '❤️ Relationships'}>
      {lang === 'ar' ? <ArContent /> : <EnContent />}
    </PageLayout>
  )
}
