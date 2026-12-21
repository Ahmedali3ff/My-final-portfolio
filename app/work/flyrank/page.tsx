import "../../site.css";
import "./case.css";
import Link from "next/link";

export default function FlyrankCaseStudy() {
  return (

<div className="wrap">
  <nav>
    <div className="brand">
      <svg width="22" height="22" viewBox="0 0 100 100"><path d="M4 5 L97 50 L4 95 Z" fill="#F5F2EC"/></svg>
      <span className="wm">AI <b>PLAYER</b></span>
    </div>
    <div className="links"><Link href="/">&#8592; All work</Link></div>
  </nav>

  <div className="cs">
    <div className="k"><b>01</b><span>CASE STUDY &#183; FLYRANK &#183; ML INTERNSHIP</span></div>
    <h1>Historical signals for identifying declining content.</h1>
    <p className="sub">Can search, traffic, engagement and freshness signals tell you which pages are declining now, and which of them a human should open first? Thirty thousand anonymised observations, one baseline, and the split that decided whether the number meant anything.</p>

    <div className="meta">
      <div><span>ROLE</span><b>ML Intern</b></div>
      <div><span>PERIOD</span><b>Jul 2026 - present</b></div>
      <div><span>STACK</span><b>Python &#183; pandas &#183; scikit-learn</b></div>
      <div><span>ARTIFACTS</span><b>Repo, notebooks, live paper</b></div>
    </div>

    <div className="figure">
      <img src="/work/validation-gap.png" alt="ROC-AUC on the test set: random split versus client-grouped split" />
      <div className="cap"><span>WORK / FIGURES / VALIDATION-GAP.PNG</span><span>FROM THE CAPSTONE NOTEBOOK, RECORDED RUN</span></div>
    </div>

    <div className="body2">
      <div className="lbl">01 &#183; THE QUESTION</div>
      <div>
        <h2>Decline is easy to see after the fact. The job was to see it before review.</h2>
        <p>The useful question was not &quot;can a model predict churn&quot;. It was: <b>which pages are showing a declining trend right now, and which signals give a reviewer a defensible reason to look at one before another?</b> That framing forced the decisions that came later, including which fields were allowed into the model at all.</p>
        <p>Decline was defined from the observed <b>trend direction</b> in the data, and every target-derived field was excluded from the features, because a model handed the answer scores beautifully and teaches nothing.</p>
      </div>
    </div>

    <div className="body2">
      <div className="lbl">02 &#183; THE DATA</div>
      <div>
        <h2>Thirty thousand observations, twenty-eight features, thirty-two clients.</h2>
        <p>Anonymised client-level data, imbalanced, with client identity recorded as a grouping variable rather than a feature. Before any model, the data was written down as a contract: what each column means, what it may be used for, and which columns are off limits because they leak the target.</p>
        <div className="nums">
          <div className="nrow h"><span>SPLIT</span><span>TRAIN</span><span>TEST</span><span>CLIENTS</span></div>
          <div className="nrow"><span>Random 80 / 20</span><b>-</b><b>-</b><b>shared</b></div>
          <div className="nrow"><span>Client-grouped, seed 42</span><b>23,837</b><b>6,163</b><b>25 / 7</b></div>
        </div>
      </div>
    </div>

    <div className="body2">
      <div className="lbl">03 &#183; THE METHOD</div>
      <div>
        <h2>A logistic regression baseline, and a split that could embarrass it.</h2>
        <ul>
          <li>Logistic regression as the baseline, so any later model had to beat something explainable rather than a black box.</li>
          <li>Client-grouped validation with <b>zero client overlap</b> between train and test, so the score described unseen clients rather than unseen rows.</li>
          <li>Standardised coefficients inspected directly, and described as associations, never as causes.</li>
          <li>Predictions turned into reason codes a reviewer can act on: impression decline, session decline, low search position, stale content, no recent impressions.</li>
        </ul>
      </div>
    </div>

    <div className="body2">
      <div className="lbl">04 &#183; WHAT CHANGED</div>
      <div>
        <h2>The flattering number was 6.57 points higher, and worth less.</h2>
        <p>Shuffling rows put the same client on both sides of the split, so the model was partly memorising clients it would later be graded on. Holding whole clients out cost accuracy, ROC-AUC and F1, and produced the number that is now on the model card.</p>
        <div className="nums">
          <div className="nrow h"><span>METRIC</span><span>RANDOM</span><span>GROUPED</span><span>DELTA</span></div>
          <div className="nrow"><span>Accuracy</span><b>82.18%</b><b>75.61%</b><b className="neg">-6.57</b></div>
          <div className="nrow"><span>ROC-AUC</span><b>0.9124</b><b>0.8497</b><b className="neg">-0.0627</b></div>
          <div className="nrow"><span>F1</span><b>0.8339</b><b>0.7422</b><b className="neg">-0.0917</b></div>
        </div>
        <p>Against a majority-class baseline at <b>0.5000 ROC-AUC</b>, the grouped model is still doing real work. The honest framing is that the drop is the finding, not the failure.</p>
      </div>
    </div>

    <div className="body2" style={{borderBottom:0}}>
      <div className="lbl">05 &#183; WHAT I WOULD DO NEXT</div>
      <div>
        <h2>Same discipline, harder problem.</h2>
        <p>Next is CreditGuard: clear problem definition, reproducible preprocessing, comparable baselines, honest validation, and an interpretation a non-ML reader can use. After that, a version of this workflow that runs on a schedule and reports what changed in the queue, not just what scored well once.</p>
        <div className="cslinks">
          <a href="https://github.com/Ahmedali3ff/Flyrank-internship-">Repository &#8599;</a>
          <a href="https://ahmedali3ff.github.io/Flyrank-internship-/">Live paper &#8599;</a>
          <Link href="/">All work &#8594;</Link>
        </div>
      </div>
    </div>
  </div>

  <div className="foot"><span><b>AIPLAYER.WORK</b></span><span>AHMED ALI &#183; &#169; 2026</span></div>
</div>

  );
}
