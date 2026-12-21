export type Experience = {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
};

// Taken verbatim from the experience entries the old production site carried
// (components/Experience.tsx), so the content matches what was already published.
export const experiences: Experience[] = [
  {
    id: "flyrank",
    role: "Machine Learning Intern",
    company: "FlyRank",
    type: "Internship",
    period: "July 2026 – Present",
    location: "Remote",
    bullets: [
      "Built and evaluated machine learning models for real-world search and content intelligence problems.",
      "Worked with 30K rows and 28 features across client-level data to develop and evaluate predictive models.",
      "Achieved 82.18% accuracy and 91.24% ROC-AUC using a random split with a Logistic Regression baseline.",
      "Performed client-grouped validation with zero client overlap — 75.61% accuracy and 84.97% ROC-AUC on unseen clients.",
      "Compared random vs. client-grouped validation strategies to build a more reliable evaluation process.",
      "Applied data analysis, feature engineering, model evaluation, and validation throughout the full ML workflow.",
    ],
    tags: [
      "Python",
      "Logistic Regression",
      "ROC-AUC",
      "Feature Engineering",
      "Model Evaluation",
      "Client-Grouped Validation",
      "Scikit-learn",
    ],
  },
  {
    id: "codealpha",
    role: "Machine Learning Trainee",
    company: "Code Alpha",
    type: "Internship",
    period: "2026",
    location: "Remote",
    bullets: [
      "Completed a machine learning training program covering core ML concepts and practical model building.",
      "Applied supervised learning techniques on real-world datasets.",
      "Built and evaluated classification models using Python and Scikit-learn.",
    ],
    tags: ["Python", "Machine Learning", "Supervised Learning", "Scikit-learn", "Data Science"],
  },
];
