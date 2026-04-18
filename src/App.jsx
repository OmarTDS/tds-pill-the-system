import styles from './App.module.css'
import Header from './components/Header'
import SectionHeader from './components/SectionHeader'
import StartHereCard from './components/StartHereCard'
import PageCard from './components/PageCard'
import Divider from './components/Divider'

const innerFoundation = [
  {
    icon: '🧠',
    title: 'Mindset',
    subtitle: 'Mental frameworks & beliefs',
    href: 'https://www.notion.so/30cd5db5891f8149beeee50523086d13',
  },
  {
    icon: '💪',
    title: 'Body — Health, Physique & Style',
    subtitle: 'Physical foundation & appearance',
    href: 'https://www.notion.so/30cd5db5891f81bd9c91c03c2feba6c0',
  },
]

const externalPillars = [
  {
    icon: '💼',
    title: 'Work Life & Career',
    subtitle: 'Purpose-driven work & growth',
    href: 'https://www.notion.so/30cd5db5891f818b9e22d379b0f2bbf7',
  },
  {
    icon: '💰',
    title: 'Money & Financial Freedom',
    subtitle: 'Wealth-building systems',
    href: 'https://www.notion.so/30cd5db5891f812e97c1e9a21c6761d6',
  },
  {
    icon: '🤝',
    title: 'Social Life, Friends & Brotherhood',
    subtitle: 'Community & connection',
    href: 'https://www.notion.so/30cd5db5891f81f1b75de85ac9de55a3',
  },
  {
    icon: '❤️',
    title: 'Relationships',
    subtitle: 'Meaningful bonds & family',
    href: 'https://www.notion.so/30cd5db5891f81c6ab61cf4824612a4e',
  },
  {
    icon: '🕌',
    title: 'Religion & Purpose',
    subtitle: 'Deen, direction & meaning',
    href: 'https://www.notion.so/30cd5db5891f81f285d4ca67655e7215',
  },
  {
    icon: '📖',
    title: 'Islamic Knowledge & Spiritual Development',
    subtitle: 'Quranic growth & tarbiyah',
    href: 'https://www.notion.so/30cd5db5891f8125bf9fc2a5584706e3',
  },
]

const tools = [
  {
    icon: '📅',
    title: 'Weekly Review & Accountability System',
    subtitle: 'Track, reflect, and stay consistent',
    href: 'https://www.notion.so/30cd5db5891f814fa57fd383d9e8dc03',
  },
  {
    icon: '🔄',
    title: 'The Relapse Protocol',
    subtitle: 'How to recover when you fall off',
    href: 'https://www.notion.so/30cd5db5891f81628123e1b3d1294af8',
  },
]

export default function App() {
  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.main}>

        {/* ── START HERE ── */}
        <section id="start-here">
          <SectionHeader icon="🗺️" title="Start Here" />
          <p className={styles.bodyText}>
            If you are new, begin with the self-improvement guide. It walks you through the
            foundational steps in the right order — because{' '}
            <strong>the order matters.</strong>
          </p>
          <StartHereCard
            href="https://www.notion.so/30cd5db5891f8126b25ce8ae6f1781a1"
            title="Self Improvement Guide"
          />
        </section>

        <Divider />

        {/* ── CORE IDEA ── */}
        <section id="core-idea">
          <SectionHeader icon="🧩" title="The Core Idea" />
          <div className={styles.infoBox}>
            <p>
              Think of yourself as a system made of interconnected parts. Your habits, beliefs,
              relationships, and routines all fit together. You cannot just swap one bad piece
              for a good one — it will not fit with the rest.
            </p>
            <p>
              <strong>You rebuild the whole system.</strong> Deliberately, piece by piece, in
              the right sequence. Good habits, a strong mindset, a healthy body, meaningful
              relationships, and a clear purpose — all reinforcing each other.
            </p>
            <p>
              This is not self-improvement as a hobby. This is{' '}
              <strong>self-reconstruction as a project.</strong>
            </p>
          </div>
        </section>

        <Divider />

        {/* ── INNER FOUNDATION ── */}
        <section id="inner-foundation">
          <SectionHeader icon="🧠" title="You — Inner Foundation" />
          <p className={styles.bodyText}>
            Your mind and body are the foundation everything else is built on.{' '}
            <strong>Fix these first.</strong>
          </p>
          <div className={styles.grid}>
            {innerFoundation.map((item) => (
              <PageCard key={item.href} {...item} />
            ))}
          </div>
        </section>

        <Divider />

        {/* ── EXTERNAL PILLARS ── */}
        <section id="external-pillars">
          <SectionHeader icon="🌍" title="Your Life — External Pillars" />
          <div className={styles.grid}>
            {externalPillars.map((item) => (
              <PageCard key={item.href} {...item} />
            ))}
          </div>
        </section>

        <Divider />

        {/* ── SYSTEMS & TOOLS ── */}
        <section id="systems-tools">
          <SectionHeader icon="🔧" title="Systems & Tools" />
          <p className={styles.bodyText}>
            Knowledge without execution is entertainment. These systems keep you on track:
          </p>
          <div className={styles.list}>
            {tools.map((item) => (
              <PageCard key={item.href} {...item} />
            ))}
          </div>
        </section>

        {/* ── CLOSING QUOTE ── */}
        <blockquote className={styles.closingQuote}>
          <span className={styles.quoteText}>
            "We are what we repeatedly do. Excellence, then, is not an act, but a habit."
          </span>
          <span className={styles.attribution}>— Aristotle</span>
        </blockquote>

      </main>

      <footer className={styles.footer}>
        <p>
          Built by <strong>TDS</strong>
          {' · '}
          <a
            href="https://www.notion.so/30cd5db5891f80209df1c62f58e305ed"
            target="_blank"
            rel="noopener noreferrer"
          >
            View in Notion
          </a>
        </p>
      </footer>
    </div>
  )
}
