import PreviewLink from "@/components/PreviewLink";
import { LINKS } from "@/lib/links";
import "./learnings.css";

/**
 * "x402 and World ID integration": no URL in Figma or lib/links.ts, so it points at the
 * "The two live precedents" section of The Delegated Self page, which explains both.
 */
const X402_WORLD_ID = { href: "/delegated-self#live-precedents", image: "/assets/delegated-self/x402.png" };

/**
 * Article sections (Figma 293:42289, 293:42296, 293:42299, 293:42302).
 * Each Figma text box is one block, 16px apart; empty lines inside a box become `.ln-text` gaps.
 */
export default function ArticleBody() {
  return (
    <>
      <section className="ln-section" aria-labelledby="ln-building-blocks">
        <h2 id="ln-building-blocks" className="ln-h2">
          The building blocks behind the Delegated Self
        </h2>
        <p>
          I would say that my experience in banking, cross-border payments and the stablecoin industry generally
          influenced my interest in this topic. Exploring this study with an academic lens meant taking a critical look
          at the evolution of banking systems and mediums through which people transact and access money. From the era
          of computerized credit scoring to digital banking and now, decentralized finance (DeFi), the systems through
          which we move money have simultaneously offered faster means of settlement while removing the need for
          middlemen and mediating institutions.
        </p>
        <p>
          With the increasing adoption of DeFi, where money is continually moving onto rails with no account layer, I
          noticed two parallel developments; the introduction of automated software where AI agents are being given the
          ability to do things rather than suggest them, and the rise of verifiable personhood where identity moves
          on-chain with lasting, permanent credentials.
        </p>
        <p>
          The Delegated Self is staged as a future product, extrapolated from the{" "}
          <PreviewLink {...X402_WORLD_ID}>x402 and World ID integration</PreviewLink>, where verifiable identity
          credentials are delegated to AI agents. In this convergence, an agent acting on your behalf inherits an
          identity and then exercises the authority available to that identity on rails where transactions are final,
          and where there is no traditional account holding the relationship together. So the strongest possible proof
          that you are a unique person becomes the foundation through which you delegate agency to software through
          permissions.
        </p>
        <div>
          <h3 className="ln-h3">What the study uncovers</h3>
          <p>
            I wanted to know what this would mean for people living inside of this convergence; what an interface built
            on it would lead you to believe about your own control, and where the gap would open between the control
            you&apos;re shown and the control you have. I was particularly interested in understanding how the current
            systems are designed around the following:
          </p>
          <ul className="ln-list">
            <li>Where does authority come from, and when is it really granted to an agent?</li>
            <li>How long does the delegated authority last, and is it clearly indicated to the user?</li>
            <li>
              Do the permission settings actually constrain the system, or only describe how the permission in question
              is supposed to work?
            </li>
            <li>When something goes wrong, who can reach the controls?</li>
            <li>Can a user tell whether a control works?</li>
          </ul>
        </div>
        <div>
          <h3 className="ln-h3">The prototype as a probe</h3>
          <p>
            Answering these questions meant, speculating what this future might look like and garnering insights through
            the process of making the artifact (research-through-design), and getting users’ responses by placing them
            inside of this future scenario. So I made this prototype as a means of exploring these questions, and
            informing users about where things might be heading for future products built on this type of convergence.
            You can read all about it here -{" "}
            <PreviewLink {...LINKS.delegatedSelf} className="text-link ln-link--italic">
              The Delegated Self (Thesis Project)
            </PreviewLink>
          </p>
        </div>
      </section>

      <section className="ln-section" aria-labelledby="ln-what-happened">
        <h2 id="ln-what-happened" className="ln-h2">
          What actually happened - according to Binance’s post-mortem
        </h2>
        <div className="ln-text">
          <div>
            <p>
              The popular news headline where everyone reported the hack happening in twenty minutes, was only the last
              step. From Binance’s account, the attackers had been working on this since June this year. It began with
              an engineer installing a common piece of developer software they found through a search result. The
              version they downloaded had been tampered with, and this was four months before anything was taken.
            </p>
            <p>
              There was another account of a fake interview in September. This is a well-known trick where engineers
              are asked to run malicious &quot;<em>technical tests</em>&quot; that allows attackers to gain access to
              their systems.
            </p>
          </div>
          <p>
            By 20 October the attackers had enough access to start taking over staff computers, using an internal AI
            tool that the company had given broad access to its own systems. On the day of the attack, they used stolen
            login details to reach an engineer&apos;s machine, and from there ran the script that moved the money. In
            hindsight, it took four months, using several pathways where nobody caught a sight of what was unfolding
            because every single step looked like something normal, assembled out of ordinary, permitted actions.
          </p>
        </div>
      </section>

      <section className="ln-section" aria-labelledby="ln-mechanism">
        <h2 id="ln-mechanism" className="ln-h2">
          A closer look at the mechanism
        </h2>
        <div className="ln-text">
          <p>
            Most people picture a hack like a burglary where someone gets a key, and with that key they take whatever
            they want. What happened is quite different from that. Binance says it found no sign that any of its keys
            were stolen. In this case, the attacker didn’t need a key, because they had figured out how to grant
            themselves permission. They used a feature of the Ethereum network that lets an account hand over control to
            a program allowing the program to act as that account. It&apos;s a bit like adding someone to your bank
            account, you haven&apos;t given them your card or your PIN, but because of their mandate on your account,
            they can now spend your money, because you&apos;ve told the bank they&apos;re allowed to. Everything after
            that worked exactly as the system was designed to. The attackers presented a valid permission to the system
            and it did what it was told, propagating across eleven networks, in about twenty minutes.
          </p>
          <p>
            Binance suspended all deposits and withdrawals; which is probably the largest emergency stop the company
            has, but the transfers carried on. The permission had been recorded directly on the public network and it
            never passed through Binance&apos;s own withdrawal system, so switching that system off was only pointing at
            the wrong layer.
          </p>
        </div>
      </section>

      <section className="ln-section" aria-labelledby="ln-extends">
        <h2 id="ln-extends" className="ln-h2">
          How my project extends into the Binance hack
        </h2>
        <div className="ln-text">
          <p>
            After all this rattling, you’re probably wondering how this relates to the October 29 incident that drew a
            lot of media attention. If you’re already familiar with the story, you might ask yourself how a single
            person experiencing my prototype has anything to do with $6.3 billion taken from multiple cryptocurrency
            chains. What struck me about the hack wasn’t that it resembled my project, but the mechanism through which
            unauthorized actors gained access to the systems matched! Both scenarios come down to the same four
            findings:
          </p>
          <div>
            <h3 className="ln-h3">A valid permission was presented and the system honored it</h3>
            <p>
              In the Delegated Self installation, the visitor grants their assigned agent (The Custodian) permission
              themselves. When the custodian takes their money it is acting strictly inside what it was given. The
              Binance situation had a thief holding a valid permission; the installation had a known custodian, acting
              maliciously with an assigned permission.
            </p>
          </div>
          <div>
            <h3 className="ln-h3">Small ordinary actions assembled into something huge without getting flagged</h3>
            <p>
              Akin to a verification system that usually precedes an act of delegation, users would find it very normal
              to provide identification data, verify the ID, answer questions that categorize their risk appetite before
              accepting recommendations from their custodian. All these activities appear voluntary and cooperative,
              until they realize in hindsight, how they assembled their own loss of control to the custodian; just like
              Binance’s was assembled out of 4 months of ordinary actions.
            </p>
          </div>
          <div>
            <h3 className="ln-h3">
              The control that should’ve stopped the theft was used, but it didn’t work the way it was expected
            </h3>
            <p>
              After Binance realized what was happening, The button lights up, pulses, accepts your press — and for one
              of the three cards does nothing, and says nothing about having done nothing. There is no way to tell,
              before pressing, whether yours is one that works. I had been defending that as deliberately over the top.
              It wasn&apos;t. It was accurate.
            </p>
          </div>
          <div>
            <h3 className="ln-h3">Regaining control was harder than granting the permission</h3>
            <p>
              The scenario I made to portray this allowed users to gate their custodian’s access to their finances using
              biometrics. The happy path to completing this was clear to each user. However, regaining control of their
              setup was the part that wasn’t built in for users. In the installation, you could go through the motions
              of taking back control, see a confirmation message, and still not have taken back the control that
              mattered. Binance’s process of splitting keys across several machines meant good security. But it also
              made it harder to cancel keys as there was no single switch that could end the attacker’s permission.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
