import styles from './App.module.css'
import Header from './components/Header'
import SectionHeader from './components/SectionHeader'
import StartHereCard from './components/StartHereCard'
import PageCard from './components/PageCard'
import Divider from './components/Divider'
import { useLanguage } from './context/LanguageContext'

const t = {
  en: {
    startTitle: 'Start Here', startIcon: '🗺️',
    startBody: <>If you are new, begin with the self-improvement guide. It walks you through the foundational steps in the right order — because <strong>the order matters.</strong></>,
    startCard: 'Self Improvement Guide',
    coreTitle: 'The Core Idea', coreIcon: '🧩',
    corePara1: 'Think of yourself as a system made of interconnected parts. Your habits, beliefs, relationships, and routines all fit together. You cannot just swap one bad piece for a good one — it will not fit with the rest.',
    corePara2: <><strong>You rebuild the whole system.</strong> Deliberately, piece by piece, in the right sequence. Good habits, a strong mindset, a healthy body, meaningful relationships, and a clear purpose — all reinforcing each other.</>,
    corePara3: <>This is not self-improvement as a hobby. This is <strong>self-reconstruction as a project.</strong></>,
    innerTitle: 'You — Inner Foundation', innerIcon: '🧠',
    innerBody: <>Your mind and body are the foundation everything else is built on. <strong>Fix these first.</strong></>,
    externalTitle: 'Your Life — External Pillars', externalIcon: '🌍',
    toolsTitle: 'Systems & Tools', toolsIcon: '🔧',
    toolsBody: 'Knowledge without execution is entertainment. These systems keep you on track:',
    quote: '"We are what we repeatedly do. Excellence, then, is not an act, but a habit."',
    quoteAttrib: '— Aristotle',
    footer: 'Built by',
    inner: [
      { icon: '🧠', title: 'Mindset', subtitle: 'Mental frameworks & beliefs', to: '/mindset' },
      { icon: '💪', title: 'Body — Health, Physique & Style', subtitle: 'Physical foundation & appearance', to: '/body' },
    ],
    pillars: [
      { icon: '💼', title: 'Work Life & Career', subtitle: 'Purpose-driven work & growth', to: '/work' },
      { icon: '💰', title: 'Money & Financial Freedom', subtitle: 'Wealth-building systems', to: '/money' },
      { icon: '🤝', title: 'Social Life, Friends & Brotherhood', subtitle: 'Community & connection', to: '/social' },
      { icon: '❤️', title: 'Relationships', subtitle: 'Meaningful bonds & family', to: '/relationships' },
      { icon: '🕌', title: 'Religion & Purpose', subtitle: 'Deen, direction & meaning', to: '/religion' },
      { icon: '📖', title: 'Islamic Knowledge & Spiritual Development', subtitle: 'Quranic growth & tarbiyah', to: '/islamic-knowledge' },
    ],
    tools: [
      { icon: '📅', title: 'Weekly Review & Accountability System', subtitle: 'Track, reflect, and stay consistent', to: '/weekly-review' },
      { icon: '🔄', title: 'The Relapse Protocol', subtitle: 'How to recover when you fall off', to: '/relapse-protocol' },
    ],
  },
  ar: {
    startTitle: 'إبدأ من هنا', startIcon: '🗺️',
    startBody: <>لو إنت جديد، إبدأ بدليل تطوير الذات. هيمشيك على الخطوات الأساسية بالترتيب الصح — عشان <strong>الترتيب مهم أوي.</strong></>,
    startCard: 'دليل تطوير الذات',
    coreTitle: 'الفكرة الأساسية', coreIcon: '🧩',
    corePara1: 'فكّر في نفسك كنظام من أجزاء متداخلة. عاداتك، معتقداتك، علاقاتك، وروتينك كلهم بيكملوا بعض. مش هتقدر تستبدل جزء وحش بجزء كويس — هيبقى غلط مع الباقي.',
    corePara2: <><strong>إنت بتبني النظام كله.</strong> بتدريج، جزء جزء، بالترتيب الصح. عادات كويسة، تفكير قوي، جسم صحي، علاقات حقيقية، وهدف واضح — كلهم بيقوّوا بعض.</>,
    corePara3: <>ده مش تطوير ذات كهواية. ده <strong>إعادة بناء لنفسك كمشروع.</strong></>,
    innerTitle: 'إنت — الأساس الداخلي', innerIcon: '🧠',
    innerBody: <>عقلك وجسمك هما الأساس اللي كل حاجة بتتبني عليه. <strong>صلّح دول الأول.</strong></>,
    externalTitle: 'حياتك — الأعمدة الخارجية', externalIcon: '🌍',
    toolsTitle: 'الأنظمة والأدوات', toolsIcon: '🔧',
    toolsBody: 'المعرفة من غير تطبيق مجرد ترفيه. الأنظمة دي بتخليك على المسار:',
    quote: '"إحنا إيه اللي بنعمله بشكل متكرر. الامتياز إذن مش فعل — ده عادة."',
    quoteAttrib: '— أرسطو',
    footer: 'من إنتاج',
    inner: [
      { icon: '🧠', title: 'طريقة التفكير', subtitle: 'الأطر الذهنية والمعتقدات', to: '/mindset' },
      { icon: '💪', title: 'الجسم — الصحة، الشكل والستايل', subtitle: 'الأساس الجسدي والمظهر', to: '/body' },
    ],
    pillars: [
      { icon: '💼', title: 'الشغل والمسيرة المهنية', subtitle: 'شغل هادف ونمو حقيقي', to: '/work' },
      { icon: '💰', title: 'الفلوس والحرية المالية', subtitle: 'أنظمة بناء الثروة', to: '/money' },
      { icon: '🤝', title: 'الحياة الاجتماعية والأخوّة', subtitle: 'المجتمع والتواصل الحقيقي', to: '/social' },
      { icon: '❤️', title: 'العلاقات', subtitle: 'روابط حقيقية وعيلة', to: '/relationships' },
      { icon: '🕌', title: 'الدين والهدف', subtitle: 'الدين والاتجاه والمعنى', to: '/religion' },
      { icon: '📖', title: 'العلم الشرعي والتطوير الروحي', subtitle: 'القرآن والنمو الروحي', to: '/islamic-knowledge' },
    ],
    tools: [
      { icon: '📅', title: 'نظام المراجعة الأسبوعية والمحاسبة', subtitle: 'تابع، فكّر، وفضل ثابت', to: '/weekly-review' },
      { icon: '🔄', title: 'بروتوكول الانتكاسة', subtitle: 'إزاي ترجع لو وقعت', to: '/relapse-protocol' },
    ],
  },
}

export default function Home() {
  const { lang } = useLanguage()
  const c = t[lang]

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>

        <section id="start-here">
          <SectionHeader icon={c.startIcon} title={c.startTitle} />
          <p className={styles.bodyText}>{c.startBody}</p>
          <StartHereCard to="/guide" title={c.startCard} />
        </section>

        <Divider />

        <section id="core-idea">
          <SectionHeader icon={c.coreIcon} title={c.coreTitle} />
          <div className={styles.infoBox}>
            <p>{c.corePara1}</p>
            <p>{c.corePara2}</p>
            <p>{c.corePara3}</p>
          </div>
        </section>

        <Divider />

        <section id="inner-foundation">
          <SectionHeader icon={c.innerIcon} title={c.innerTitle} />
          <p className={styles.bodyText}>{c.innerBody}</p>
          <div className={styles.grid}>
            {c.inner.map((item) => <PageCard key={item.to} {...item} />)}
          </div>
        </section>

        <Divider />

        <section id="external-pillars">
          <SectionHeader icon={c.externalIcon} title={c.externalTitle} />
          <div className={styles.grid}>
            {c.pillars.map((item) => <PageCard key={item.to} {...item} />)}
          </div>
        </section>

        <Divider />

        <section id="systems-tools">
          <SectionHeader icon={c.toolsIcon} title={c.toolsTitle} />
          <p className={styles.bodyText}>{c.toolsBody}</p>
          <div className={styles.list}>
            {c.tools.map((item) => <PageCard key={item.to} {...item} />)}
          </div>
        </section>

        <blockquote className={styles.closingQuote}>
          <span className={styles.quoteText}>{c.quote}</span>
          <span className={styles.attribution}>{c.quoteAttrib}</span>
        </blockquote>

      </main>

      <footer className={styles.footer}>
        <p>{c.footer} <strong>TDS</strong></p>
      </footer>
    </div>
  )
}
