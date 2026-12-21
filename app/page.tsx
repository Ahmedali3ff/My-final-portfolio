import "./site.css";
import Reveal from "@/components/ap/Reveal";
import { achievements, certificates, pendingCertificates } from "@/lib/data";
import { experiences } from "@/lib/experience";

export default function Home() {
  return (
    <Reveal>

<div className="wrap">
  <nav>
    <div className="brand">
      <svg width="22" height="22" viewBox="0 0 100 100"><path d="M4 5 L97 50 L4 95 Z" fill="#F5F2EC"/></svg>
      <span className="wm">AI <b>PLAYER</b></span>
    </div>
    <div className="links"><a className="on" href="#work">Work</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#certificates">Certificates</a><a href="#about">About</a><a href="#contact">Contact</a></div>
  </nav>

  <div className="hero">
    <div>
      <div className="eyebrow"><span>ML ENGINEER</span><span className="d">·</span><span>AVAILABLE FOR INTERNSHIPS</span></div>
      <h1 className="nm">Ahmed Ali</h1>
      <p className="sub2 mask"><span>Machine learning, built and explained.</span></p>
      <p className="lede">I build tabular ML systems and record the work in public as Deep code. Most of what I care about is the part after training: leakage, splits, and whether a number survives a reviewer.</p>
      <div className="cta">
        <a className="btn" href="#projects">See the work <span className="arw">↓</span></a>
        <a className="btn ghost" href="/Ahmed_Ali_CV.pdf" download>Download CV</a>
      </div>
    </div>
    <div className="stage">
      <div className="card3d">
        <div className="chd"><span>DATASET · FLYRANK CHURN</span><span><b>V2</b></span></div>
        <div className="cbig">0</div>
        <div className="clab">CLIENTS SHARED BETWEEN TRAIN AND TEST</div>
        <div className="cbar"><i style={{width:0}}></i></div>
        <div className="dsheet">
          <div><span>OBSERVATIONS</span><b>30,000</b></div>
          <div><span>FEATURES</span><b>28</b></div>
          <div><span>CLIENTS</span><b>32</b></div>
          <div><span>BASELINE</span><b>LOGISTIC</b></div>
        </div>
        <div className="cfoot"><span>STATE 01 / 02 · CARD TURNS ON SCROLL</span><span>GROUPED SPLIT</span></div>
      </div>
    </div>
  </div>


  <div className="pin" id="work"><div className="scene">
    <div className="in">
      <div className="cap">SCROLL SCENE · 02 / 04 — THE SPLIT</div>
      <div className="state">75.61<span className="u">%</span></div>
      <div className="prev">82.18<s></s></div>
      <div className="note">The scene is pinned. As you scroll, the random-split number drops into the client-grouped one and stays there. Same features, same baseline, same code.</div>
      <div className="rail"><i className="a"></i><i className="b"></i><i className="c"></i></div>
      <div className="rl" style={{top:"140px"}}>82.18 RANDOM</div>
      <div className="rl" style={{top:"46%"}}>75.61 GROUPED</div>
      <div className="rl" style={{bottom:"110px"}}>SHIP</div>
      <div className="scrub"><span>THE SPLIT</span><div className="bar"><i></i><u></u></div><span>46%</span></div>
    </div>
  </div></div>

  <section id="projects">
    <div className="shead"><span className="n">02</span><span className="t">Projects</span><span className="r">Four · every frame is live</span></div>
    <div className="pgrid">

      <article className="pcard">
        <a className="frame" href="https://ahmedali3ff.github.io/Flyrank-internship-/">
          <div className="lap"><div className="scr"><img src="/work/flyrank.png" alt="The FlyRank research paper, live" /></div></div>
          <div className="hinge"></div>
        </a>
        <div className="pmeta">
          <div className="ptop"><span className="pn">01</span><span className="pname">FlyRank</span><span className="py">2026</span></div>
          <p className="pdesc">Which pages are declining, and which deserve a human look first. A logistic baseline, then a client-grouped split that took 6.57 points off the number and made it worth something.</p>
          <div className="plinks"><a href="https://github.com/Ahmedali3ff/Flyrank-internship-">GitHub ↗</a><a href="https://ahmedali3ff.github.io/Flyrank-internship-/">Live paper ↗</a><a href="/work/flyrank">Case study →</a></div>
        </div>
      </article>

      <article className="pcard">
        <div className="frame">
          <div className="lap"><div className="scr"><div className="chart">
            <div className="ck"><span>REPORTS / MODEL_RESULTS.JSON</span><span>TEST ROC-AUC</span></div>
            <svg viewBox="0 0 520 268" role="img" aria-label="Test ROC-AUC by model, from the repo's model_results.json">
              <line x1="40" y1="26" x2="500" y2="26" stroke="rgba(245,242,236,.10)"/>
              <line x1="40" y1="86" x2="500" y2="86" stroke="rgba(245,242,236,.10)"/>
              <line x1="40" y1="146" x2="500" y2="146" stroke="rgba(245,242,236,.10)"/>
              <line x1="40" y1="206" x2="500" y2="206" stroke="rgba(245,242,236,.22)"/>
              <text x="32" y="30" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="9" textAnchor="end">.80</text>
              <text x="32" y="90" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="9" textAnchor="end">.76</text>
              <text x="32" y="150" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="9" textAnchor="end">.72</text>
              <text x="32" y="210" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="9" textAnchor="end">.68</text>
              <rect x="66" y="92" width="62" height="114" fill="#F5F2EC"/>
              <rect x="176" y="175" width="62" height="31" fill="#3A3A42"/>
              <rect x="286" y="38" width="62" height="168" fill="#FF4A00"/>
              <rect x="396" y="67" width="62" height="139" fill="#F5F2EC"/>
              <text x="97" y="84" fill="#F5F2EC" fontFamily="JetBrains Mono" fontSize="11" textAnchor="middle">.7565</text>
              <text x="207" y="167" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="11" textAnchor="middle">.7007</text>
              <text x="317" y="30" fill="#FF4A00" fontFamily="JetBrains Mono" fontSize="11" textAnchor="middle">.7919</text>
              <text x="427" y="59" fill="#F5F2EC" fontFamily="JetBrains Mono" fontSize="11" textAnchor="middle">.7724</text>
              <text x="97" y="226" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="8.5" textAnchor="middle">LOGISTIC</text>
              <text x="207" y="226" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="8.5" textAnchor="middle">TREE</text>
              <text x="317" y="226" fill="#FF4A00" fontFamily="JetBrains Mono" fontSize="8.5" textAnchor="middle">RANDOM F.</text>
              <text x="427" y="226" fill="#8A857C" fontFamily="JetBrains Mono" fontSize="8.5" textAnchor="middle">BOOSTING</text>
              <text x="40" y="252" fill="#6E6A63" fontFamily="JetBrains Mono" fontSize="8" letterSpacing="1.6">HELD-OUT TEST · Y-AXIS FROM .68 · BEST BY CV: RANDOM FOREST</text>
            </svg>
          </div></div></div>
          <div className="hinge"></div>
        </div>
        <div className="pmeta">
          <div className="ptop"><span className="pn">02</span><span className="pname">CreditGuard</span><span className="py">2026</span></div>
          <p className="pdesc">Credit-risk classification for the Code Alpha internship. Four models cross-validated on the same folds, the imbalance handled before training, and the winner picked on ROC-AUC, not on the best single split.</p>
          <div className="plinks"><a href="https://github.com/Ahmedali3ff/creditguard-ml-Code-Alpha-">GitHub ↗</a><a className="mut">No deployment</a></div>
        </div>
      </article>

      <article className="pcard">
        <a className="frame" href="https://nabra-ai-client.vercel.app">
          <div className="lap"><div className="scr"><img src="/work/nabra.png" alt="Nabra AI, live" /></div></div>
          <div className="hinge"></div>
        </a>
        <div className="pmeta">
          <div className="ptop"><span className="pn">03</span><span className="pname">Nabra AI</span><span className="py">2026</span></div>
          <p className="pdesc">Assistive communication: personalised voice cloning, multilingual speech, and a call view built for people who cannot rely on their own voice.</p>
          <div className="plinks"><a href="https://github.com/Ahmedali3ff/Nabra-AI">GitHub &#8599;</a><a href="https://nabra-ai-client.vercel.app">Live app &#8599;</a></div>
        </div>
      </article>

      <article className="pcard">
        <a className="frame" href="https://space-hackerz-iota.vercel.app">
          <div className="lap"><div className="scr"><img src="/work/spacehackerz.png" alt="Space Hackerz, live" /></div></div>
          <div className="hinge"></div>
        </a>
        <div className="pmeta">
          <div className="ptop"><span className="pn">04</span><span className="pname">Space Hackerz</span><span className="py">2026</span></div>
          <p className="pdesc">A mission-driven space game with levels, ranks and a live HUD, built as a front-end system rather than a static page.</p>
          <div className="plinks"><a href="https://github.com/Ahmedali3ff/Space-Hackerz">GitHub &#8599;</a><a href="https://space-hackerz-iota.vercel.app">Live app &#8599;</a></div>
        </div>
      </article>

    </div>
  </section>

  <section id="experience">
    <div className="shead"><span className="n">03</span><span className="t">Experience</span><span className="r">Internships</span></div>
    <div className="xp">
      {experiences.map((x) => (
        <div className="item" key={x.id}>
          <div>
            <div className="when">{x.period}</div>
            <div className="when" style={{ marginTop: 6 }}>{x.location}</div>
          </div>
          <div>
            <div className="role">{x.role}</div>
            <div className="org">{x.company} · {x.type}</div>
            <ul>
              {x.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <div className="tags">
              {x.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>

  <section id="certificates">
    <div className="shead"><span className="n">04</span><span className="t">Certificates</span><span className="r">{certificates.length + pendingCertificates.length} shown · verify links where they exist</span></div>
    <div className="gal">
      {[...certificates, ...pendingCertificates].map((c) => (
        <div className="g" key={c.id}>
          <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />
          <div className="gm">
            <div className="gn">{c.title}</div>
            <div className="gi">{c.organization} · {c.date}</div>
            {"verifyUrl" in c && c.verifyUrl ? (
              <a className="vf" href={c.verifyUrl} target="_blank" rel="noreferrer">Verify ↗</a>
            ) : (
              <div className="novf">No public verification page</div>
            )}
          </div>
        </div>
      ))}
    </div>
    <div className="note">Every card is a certificate he actually holds. Where a public verification page exists it is linked; where none exists the card says so rather than linking a guess.</div>
  </section>

  <section id="achievements">
    <div className="shead"><span className="n">05</span><span className="t">Achievements</span><span className="r">Recognition</span></div>
    <div className="ach">
      {achievements.map((a) => (
        <div className="a" key={a.id}>
          <div className="at">{a.title}</div>
          <div className="as">{a.subtitle}</div>
          <div className="ad">{a.desc}</div>
        </div>
      ))}
    </div>
  </section>

  <section id="about">
    <div className="shead"><span className="n">06</span><span className="t">About</span><span className="r">Damanhur, EG</span></div>
    <div className="about">
      <div>
        <p>I&apos;m 16, self-taught, and I&apos;d rather ship a model and explain it than collect another tutorial badge.</p>
        <p>I started with Python at 13, moved to tabular ML, and now spend most of my time on the part after training: leakage, splits, and whether a number would survive a reviewer. I record the same work as Deep code on YouTube: every line run before it is filmed, in English with Arabic subtitles.</p>
      </div>
      <div className="skills">
        <div className="sk"><span className="k">ML</span><span className="v">scikit-learn, pandas, NumPy, evaluation</span></div>
        <div className="sk"><span className="k">Build</span><span className="v">Python, TypeScript, Next.js, React</span></div>
        <div className="sk"><span className="k">Front</span><span className="v">three.js, WebGL, GSAP, CSS</span></div>
      </div>
    </div>
  </section>

  <div className="close" id="contact">
    <div className="ck"><b>07</b><span>CONTACT</span></div>
    <h2 className="mask"><span>Get in touch</span></h2>
    <div className="cgrid">
      <div>
        <a className="mailbig" href="mailto:ahmedalwekil467@gmail.com">ahmedalwekil467@gmail.com</a>
        <p className="mailnote">One line about the problem and the deadline is enough to start. I answer within a day, and I will tell you straight if it is not a fit.</p>
      </div>
      <div className="routes">
        <a className="route" href="https://github.com/Ahmedali3ff"><span className="rk">GITHUB</span><span className="rv">Ahmedali3ff</span><span className="ra">↗</span></a>
        <a className="route" href="https://www.linkedin.com/in/ahmed-ali-160928328"><span className="rk">LINKEDIN</span><span className="rv">ahmed-ali</span><span className="ra">↗</span></a>
        <a className="route" href="https://www.youtube.com/@Deepcode2"><span className="rk">YOUTUBE</span><span className="rv">Deep code — 38 lessons</span><span className="ra">↗</span></a>
        <a className="route" href="https://www.kaggle.com/ahmedali233"><span className="rk">KAGGLE</span><span className="rv">Ahmed Ali233</span><span className="ra">↗</span></a>
        <a className="route" href="/Ahmed_Ali_CV.pdf" download><span className="rk">CV</span><span className="rv">One page, PDF</span><span className="ra">↓</span></a>
      </div>
    </div>
    <div className="foot"><span><b>AIPLAYER.WORK</b></span><span>© 2026</span></div>
  </div>


    </div>
    </Reveal>
  );
}
