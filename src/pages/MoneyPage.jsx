import PageLayout from './PageLayout'
import s from './ContentPage.module.css'

export default function MoneyPage() {
  return (
    <PageLayout title="💰 Money & Financial Freedom">
      <blockquote className={s.callout}>
        Broke is a temporary situation. Poor is a mindset. You can fix the first one. The second one takes longer — but it must come first.
      </blockquote>
      <p className={s.p}>
        Money is not the goal. Freedom is. Money is the tool that converts your effort and intelligence into options — the option to leave
        a situation that disrespects you, to provide for your family without anxiety, to build a life on your terms.
        This is not about greed. It is about sovereignty.
      </p>

      <hr className={s.divider} />

      <div className={s.section}>
        <h2>Rewiring How You Think About Money</h2>
        <p className={s.p}>Before you change any financial behavior, change how you think about money.</p>
        <div className={s.tableWrapper}>
          <table className={s.table}>
            <thead>
              <tr><th>❌ Scarcity Thinking</th><th>✅ Abundance Thinking</th></tr>
            </thead>
            <tbody>
              <tr><td>"Money is evil"</td><td>Money is a neutral tool and a measure of value created</td></tr>
              <tr><td>"The system is rigged"</td><td>Opportunity exists for anyone willing to solve problems</td></tr>
              <tr><td>"I'll start saving when I earn more"</td><td>I invest from what I have now</td></tr>
              <tr><td>"I can't afford it"</td><td>How do I create enough value to make this possible?</td></tr>
            </tbody>
          </table>
        </div>
        <div className={s.highlight}>
          <p>The most important reframe: <strong>you are a value-creation engine.</strong> The market pays people in proportion to the value they provide and the number of people they provide it to. Your income challenge is a value challenge.</p>
        </div>
      </div>

      <div className={s.section}>
        <h2>Phase 1: Develop a High-Income Skill</h2>
        <p className={s.p}>This is the step most men skip. They want income now. But income without skill is luck, and luck does not compound. A skill is the only asset that cannot be taken from you. Choose one and go deep:</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Copywriting &amp; Sales Writing</strong> — Words that make people take action. A skilled copywriter can charge $2,000–$10,000+ per project.</li>
          <li className={s.li}><strong>Video Editing</strong> — Every creator and brand needs content. Permanent, growing demand. Start with free tools (DaVinci Resolve), build a portfolio.</li>
          <li className={s.li}><strong>Sales &amp; Closing</strong> — If you can have a conversation that ends with someone saying yes, you will never go hungry. High-ticket sales roles have no income ceiling.</li>
          <li className={s.li}><strong>Digital Marketing &amp; Paid Ads</strong> — Businesses pay well for people who can profitably acquire customers through Meta, Google, or TikTok Ads.</li>
          <li className={s.li}><strong>Web Design &amp; Development</strong> — No-code tools (Webflow, Framer) have made this accessible. Full-stack developers command even higher rates.</li>
          <li className={s.li}><strong>Social Media Management</strong> — Helping businesses grow their presence. Low barrier to entry, highly scalable.</li>
        </ul>
        <div className={s.highlight}>
          <p><strong>The rule:</strong> Pick one. Spend 3–6 months becoming genuinely skilled. Then monetize.</p>
        </div>
      </div>

      <div className={s.section}>
        <h2>Phase 2: Generate Your First Income</h2>
        <p className={s.p}><strong>Path A: Freelancing / Agency (Fastest)</strong></p>
        <p className={s.p}>Offer your skill as a service. Fastest path from zero to $1,000–$5,000/month.</p>
        <ol className={s.ol}>
          <li className={s.oli}>Define your service and target audience</li>
          <li className={s.oli}>Build a simple portfolio (even 2–3 pieces)</li>
          <li className={s.oli}>Outreach: 20–30 cold DMs or emails per day</li>
          <li className={s.oli}>Have sales conversations</li>
          <li className={s.oli}>Land your first client (even at a discount)</li>
          <li className={s.oli}>Deliver exceptional results</li>
          <li className={s.oli}>Get a testimonial and referral</li>
          <li className={s.oli}>Raise your price. Repeat.</li>
        </ol>
        <div className={s.importantNote}>
          The bottleneck is volume of outreach and willingness to hear "no." Most men send 10 messages and give up. The ones who succeed send 200.
        </div>

        <p className={s.p} style={{marginTop: '24px'}}><strong>Path B: Personal Brand / Content (Most Scalable)</strong></p>
        <p className={s.p}>Document your journey. Share what you know. Build an audience. Monetize through coaching, courses, digital products, or brand deals. Requires consistency over 12–24 months minimum.</p>

        <p className={s.p} style={{marginTop: '16px'}}><strong>Path C: E-Commerce / Products (Highest Potential)</strong></p>
        <p className={s.p}>Source or create products and sell online. Models include dropshipping, print-on-demand, branded products, and digital products.</p>
      </div>

      <div className={s.section}>
        <h2>Phase 3: Wealth Principles</h2>
        <p className={s.p}>Earning more is only half the equation. Many men who increase income stay broke because they never learned how money works.</p>
        <ul className={s.ul}>
          <li className={s.li}><strong>Live below your means — always.</strong> Lifestyle inflation is the silent killer of wealth. As income rises, expenses must not rise proportionally.</li>
          <li className={s.li}><strong>Pay yourself first.</strong> The moment income arrives, allocate a fixed percentage to savings and investment before touching the rest.</li>
          <li className={s.li}><strong>Your money must work.</strong> Money in a savings account is being eroded by inflation. Learn the basics: index funds, real estate, or reinvesting in your own business.</li>
          <li className={s.li}><strong>Assets vs. liabilities.</strong> An asset puts money in your pocket. A liability takes it out. Before any major purchase, ask: does this generate value or consume it?</li>
          <li className={s.li}><strong>Avoid lifestyle debt.</strong> Credit card debt, consumer loans, and buy-now-pay-later are traps designed to keep you in financial servitude.</li>
          <li className={s.li}><strong>Learn taxes.</strong> As soon as you're self-employed, speak to an accountant. Legal tax optimization will pay for itself many times over.</li>
          <li className={s.li}><strong>Track everything.</strong> What gets measured gets managed. Run a full financial audit on the first of every month.</li>
        </ul>
      </div>

      <div className={s.section}>
        <h2>Monthly Financial Audit</h2>
        <p className={s.p}>Run this on the first of every month:</p>
        <ul className={s.ul}>
          <li className={s.li}>Total income this month</li>
          <li className={s.li}>Total expenses (broken down by category)</li>
          <li className={s.li}>Amount saved</li>
          <li className={s.li}>Amount invested</li>
          <li className={s.li}>Biggest unnecessary expense</li>
          <li className={s.li}>Skill development this month — What did I learn?</li>
          <li className={s.li}>Progress toward financial milestone — Ahead or behind?</li>
          <li className={s.li}>Next most important action</li>
        </ul>
      </div>

      <blockquote className={s.closingQuote}>
        <span className={s.closingQuoteText}>"The price of anything is the amount of life you exchange for it."</span>
        <span className={s.closingQuoteAttrib}>— Henry David Thoreau</span>
      </blockquote>
    </PageLayout>
  )
}
