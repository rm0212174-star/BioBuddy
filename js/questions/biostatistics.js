/**
 * BioBuddy - Biostatistics Question Bank
 * Exactly 100 Beginner-Friendly, Clear & Practical MCQs
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["biostatistics"] = {
  "subjectId": "biostatistics",
  "subjectName": "Biostatistics",
  "category": "Computational & Bioethics",
  "total": 100,
  "questions": [
  {
    "id": "STAT-001",
    "question": "In hypothesis testing, what does a Type I error (alpha) represent?",
    "options": [
      "Failing to reject a false null hypothesis (false negative)",
      "Rejecting a true null hypothesis (false positive)",
      "Calculating an incorrect sample variance",
      "Selecting a non-random experimental sample"
    ],
    "correct": 1,
    "explanation": "A Type I error occurs when you reject a true null hypothesis (false positive), with probability controlled by significance level alpha.",
    "topic": "Hypothesis Testing Principles",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-002",
    "question": "How does Standard Error of the Mean (SEM) relate to Standard Deviation (SD)?",
    "options": [
      "SEM = SD^2 / n",
      "SEM = SD * sqrt(n)",
      "SEM = SD / sqrt(n)",
      "SEM = SD + 1.96"
    ],
    "correct": 2,
    "explanation": "SEM = SD / sqrt(n) estimates the precision of the sample mean and decreases as sample size n increases.",
    "topic": "Descriptive Statistics & Sampling",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-003",
    "question": "Which test compares mean enzyme activity across four independent media formulations?",
    "options": [
      "One-Way Analysis of Variance (ANOVA)",
      "Independent two-sample t-test",
      "Chi-square test of independence",
      "Mann-Whitney U test"
    ],
    "correct": 0,
    "explanation": "One-Way ANOVA compares means across three or more independent groups simultaneously while controlling Type I error.",
    "topic": "Parametric Inferential Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-004",
    "question": "Which non-parametric test is the analog of the independent two-sample t-test?",
    "options": [
      "Pearson correlation",
      "Kruskal-Wallis test",
      "Paired Student's t-test",
      "Mann-Whitney U test"
    ],
    "correct": 3,
    "explanation": "The Mann-Whitney U test (Wilcoxon rank-sum test) compares two independent groups using ranks when normality is violated.",
    "topic": "Non-Parametric Methods",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-005",
    "question": "In RNA-Seq testing 20,000 genes, why is Benjamini-Hochberg preferred over Bonferroni?",
    "options": [
      "It controls False Discovery Rate with higher statistical power",
      "It eliminates the need to calculate p-values",
      "It forces all fold changes to be positive",
      "It works only when sample size n < 3"
    ],
    "correct": 0,
    "explanation": "Benjamini-Hochberg controls the expected proportion of false discoveries (FDR), avoiding the overly conservative loss of power in Bonferroni.",
    "topic": "Multiple Testing Correction",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-006",
    "question": "In diagnostic testing, how is 'Specificity' formally defined?",
    "options": [
      "True Negatives / (True Negatives + False Negatives)",
      "True Positives / (True Positives + False Negatives)",
      "True Positives / (True Positives + False Positives)",
      "True Negatives / (True Negatives + False Positives)"
    ],
    "correct": 3,
    "explanation": "Specificity = TN / (TN + FP) measures the proportion of truly healthy individuals who correctly test negative.",
    "topic": "Diagnostic Epidemiology & Screening",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-007",
    "question": "In linear regression, what does a coefficient of determination R^2 = 0.96 mean?",
    "options": [
      "The slope of the regression line equals 0.96",
      "96% of the variance in y is explained by x",
      "The p-value of the regression is 0.04",
      "The Pearson correlation r equals 0.48"
    ],
    "correct": 1,
    "explanation": "R^2 represents the proportion of total variance in the dependent variable explained by the linear regression model.",
    "topic": "Regression & Correlation Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-008",
    "question": "Which discrete distribution models rare independent events like colonies on an agar plate?",
    "options": [
      "Uniform distribution",
      "Normal distribution",
      "Poisson distribution",
      "Student's t distribution"
    ],
    "correct": 2,
    "explanation": "The Poisson distribution models counts of independent events occurring at a constant average rate lambda in fixed space or time.",
    "topic": "Probability Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-009",
    "question": "What does statistical 'Power' (1 - beta) measure in an experimental study?",
    "options": [
      "The test statistic divided by degrees of freedom",
      "The probability of a Type I false positive error",
      "The probability of correctly rejecting a false null hypothesis",
      "The total budget allocated for laboratory reagents"
    ],
    "correct": 2,
    "explanation": "Power (1 - beta) is the probability of detecting a true effect when one exists; typical target power is 80% or higher.",
    "topic": "Experimental Design & Power Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-010",
    "question": "For a Chi-square goodness-of-fit test on a 9:3:3:1 dihybrid cross, what is df?",
    "options": [
      "3",
      "16",
      "4",
      "9"
    ],
    "correct": 0,
    "explanation": "For k = 4 phenotypic classes with no estimated parameters, degrees of freedom df = k - 1 = 4 - 1 = 3.",
    "topic": "Chi-Square Contingency Tests",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-011",
    "question": "Which method estimates survival curves when some subjects are right-censored?",
    "options": [
      "Principal Component Analysis (PCA)",
      "Linear Discriminant Analysis (LDA)",
      "Hierarchical clustering",
      "Kaplan-Meier estimator"
    ],
    "correct": 3,
    "explanation": "The Kaplan-Meier product-limit estimator constructs non-parametric step-function survival curves while handling censored data.",
    "topic": "Survival Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-012",
    "question": "What does a 95% Confidence Interval for a mean difference [0.15, 0.45] indicate?",
    "options": [
      "95% of individual data points lie between 0.15 and 0.45",
      "95% of intervals from repeated samples will contain the true mean",
      "The null hypothesis is 95% proven false",
      "The sample standard deviation is 0.30"
    ],
    "correct": 1,
    "explanation": "If the sampling procedure were repeated many times, 95% of the calculated confidence intervals would capture the true population parameter.",
    "topic": "Confidence Intervals & Parameter Estimation",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-013",
    "question": "In omics data visualization, which two metrics are plotted on a Volcano Plot?",
    "options": [
      "Absorbance at 260 nm vs 280 nm",
      "Molecular weight vs isoelectric point",
      "Time in hours vs dissolved oxygen",
      "Log2 fold change (x-axis) vs -log10 p-value (y-axis)"
    ],
    "correct": 3,
    "explanation": "A Volcano Plot displays biological effect size (log2 fold change) against statistical significance (-log10 p-value).",
    "topic": "Data Visualization & Omics Plots",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-014",
    "question": "What does the 'Homoscedasticity' assumption mean in linear regression and ANOVA?",
    "options": [
      "All data points must be whole integers",
      "Residual variance is constant across all predictor levels",
      "The dependent variable mean equals zero",
      "The correlation coefficient must be positive"
    ],
    "correct": 1,
    "explanation": "Homoscedasticity requires that the spread (variance) of residuals remains roughly equal across all values of the predictor.",
    "topic": "Regression Assumptions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-015",
    "question": "What are the axes of a Receiver Operating Characteristic (ROC) curve?",
    "options": [
      "Y-axis: Odds ratio; X-axis: Relative risk",
      "Y-axis: Precision; X-axis: Recall",
      "Y-axis: True Positive Rate; X-axis: False Positive Rate",
      "Y-axis: Optical density; X-axis: Concentration"
    ],
    "correct": 2,
    "explanation": "An ROC curve plots Sensitivity (True Positive Rate) against 1 - Specificity (False Positive Rate) across decision thresholds.",
    "topic": "Diagnostic Test Performance",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-016",
    "question": "Which measure of central tendency best summarizes log-normal serial dilution titers?",
    "options": [
      "Geometric mean",
      "Arithmetic mean",
      "Mode",
      "Harmonic mean"
    ],
    "correct": 0,
    "explanation": "For right-skewed, multiplicative data like serial dilutions or fold-changes, the geometric mean is less distorted by outliers.",
    "topic": "Measures of Central Tendency",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-017",
    "question": "Which unitless metric expresses standard deviation as a percentage of the mean?",
    "options": [
      "Standard Error of the Mean (SEM)",
      "Coefficient of Variation (CV = SD / Mean * 100%)",
      "Interquartile Range (IQR)",
      "Sample Variance (s^2)"
    ],
    "correct": 1,
    "explanation": "The Coefficient of Variation (CV) normalizes spread relative to the mean, allowing comparison across assays with different units.",
    "topic": "Measures of Dispersion",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-018",
    "question": "Which data transformation stabilizes variance for Poisson-distributed colony counts?",
    "options": [
      "Logarithmic transformation (ln x)",
      "Arcsine square root transformation",
      "Square root transformation (sqrt(x))",
      "Reciprocal transformation (1/x)"
    ],
    "correct": 2,
    "explanation": "Because Poisson variance equals its mean, taking the square root stabilizes variance across groups before parametric ANOVA.",
    "topic": "Data Transformations",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-019",
    "question": "Which transformation is traditionally used for percentage or proportion data (0 to 100%)?",
    "options": [
      "Arcsine square root transformation",
      "Log10 transformation",
      "Z-score standardization",
      "Cubic polynomial transformation"
    ],
    "correct": 0,
    "explanation": "The arcsine square root transformation (arcsin(sqrt(p))) stretches the tails near 0% and 100% to stabilize binomial variance.",
    "topic": "Data Transformations",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-020",
    "question": "Which distribution models the number of false positives in 50 independent tests at 2% error?",
    "options": [
      "Standard normal distribution",
      "Continuous uniform distribution",
      "Chi-square distribution (df = 49)",
      "Binomial distribution (n = 50, p = 0.02)"
    ],
    "correct": 3,
    "explanation": "Counting successes/failures across a fixed number n of independent Bernoulli trials with constant probability p follows a Binomial distribution.",
    "topic": "Probability Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-021",
    "question": "Why do RNA-Seq tools like DESeq2 use the Negative Binomial instead of Poisson distribution?",
    "options": [
      "It includes a dispersion parameter for overdispersion (variance > mean)",
      "It allows fractional read counts",
      "It removes the need for biological replicates",
      "It forces read counts into a symmetric bell curve"
    ],
    "correct": 0,
    "explanation": "Biological replicates exhibit extra variability beyond Poisson noise (variance > mean), which the Negative Binomial dispersion parameter models.",
    "topic": "Probability Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-022",
    "question": "What does the Central Limit Theorem (CLT) state for large sample sizes (n >= 30)?",
    "options": [
      "The sample mean follows a uniform distribution",
      "Sample mean variance increases with n",
      "The sample mean follows a t-distribution with df = 1",
      "The sampling distribution of the mean approaches normality"
    ],
    "correct": 3,
    "explanation": "Regardless of the population shape, the distribution of sample means approaches a normal distribution as sample size n grows large.",
    "topic": "Sampling & Estimation",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-023",
    "question": "Which test compares culture optical density in the same flasks before and after induction?",
    "options": [
      "Unpaired two-sample t-test",
      "Paired Student's t-test",
      "One-way ANOVA",
      "Chi-square test of independence"
    ],
    "correct": 1,
    "explanation": "Because measurements are taken on the exact same flasks before and after treatment, a paired t-test accounts for within-flask correlation.",
    "topic": "Parametric Inferential Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-024",
    "question": "Which t-test variant should be used when two independent groups have unequal variances?",
    "options": [
      "Mann-Whitney U test",
      "Pooled-variance Student's t-test",
      "Welch's t-test",
      "Paired difference t-test"
    ],
    "correct": 2,
    "explanation": "Welch's t-test does not assume equal population variances and adjusts degrees of freedom using the Satterthwaite approximation.",
    "topic": "Parametric Inferential Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-025",
    "question": "In One-Way ANOVA, how is the F-statistic calculated from Mean Squares?",
    "options": [
      "F = MSB * MSW",
      "F = MSW / MSB",
      "F = MSB / MSW",
      "F = (MSB - MSW) / df_total"
    ],
    "correct": 2,
    "explanation": "F = Mean Square Between groups (MSB) / Mean Square Within groups (MSW), comparing between-group signal to within-group noise.",
    "topic": "Analysis of Variance (ANOVA)",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-026",
    "question": "After a significant ANOVA, which post-hoc test compares all pairs while controlling FWER?",
    "options": [
      "Tukey's Honestly Significant Difference (HSD) test",
      "Dunnett's test",
      "Unadjusted multiple t-tests",
      "Unadjusted Mann-Whitney U tests"
    ],
    "correct": 0,
    "explanation": "Tukey's HSD performs all pairwise comparisons among group means while keeping the overall family-wise Type I error rate at alpha.",
    "topic": "Analysis of Variance (ANOVA)",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-027",
    "question": "Which post-hoc test specifically compares several treatments against a single control group?",
    "options": [
      "Tukey's HSD test",
      "Scheffe's test",
      "Kruskal-Wallis test",
      "Dunnett's test"
    ],
    "correct": 3,
    "explanation": "Dunnett's test is tailored for many-to-one comparisons against a single control, providing higher power than all-pairwise Tukey.",
    "topic": "Analysis of Variance (ANOVA)",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-028",
    "question": "In a 2x3 factorial ANOVA (Temperature x pH), what does a significant interaction mean?",
    "options": [
      "Temperature and pH have equal main effects",
      "The effect of temperature depends on the pH level",
      "Neither temperature nor pH affects enzyme yield",
      "Residual error variance equals zero"
    ],
    "correct": 1,
    "explanation": "A significant interaction indicates that the two factors do not act independently; the effect of one factor changes across levels of the other.",
    "topic": "Analysis of Variance (ANOVA)",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-029",
    "question": "Which non-parametric test is the counterpart to the paired Student's t-test?",
    "options": [
      "Mann-Whitney U test",
      "Friedman test",
      "Kruskal-Wallis test",
      "Wilcoxon signed-rank test"
    ],
    "correct": 3,
    "explanation": "The Wilcoxon signed-rank test evaluates whether the median difference between paired observations differs from zero.",
    "topic": "Non-Parametric Methods",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-030",
    "question": "Which non-parametric test replaces One-Way ANOVA for comparing three or more independent groups?",
    "options": [
      "Friedman test",
      "Kruskal-Wallis test",
      "Wilcoxon signed-rank test",
      "Fisher's exact test"
    ],
    "correct": 1,
    "explanation": "The Kruskal-Wallis test extends the Mann-Whitney U test to three or more independent groups using rank sums.",
    "topic": "Non-Parametric Methods",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-031",
    "question": "Which non-parametric test analyzes three or more repeated measures on the same subjects?",
    "options": [
      "Kruskal-Wallis test",
      "Mann-Whitney U test",
      "Friedman test",
      "Two-way factorial ANOVA"
    ],
    "correct": 2,
    "explanation": "The Friedman test is the non-parametric equivalent of repeated-measures ANOVA for three or more matched groups.",
    "topic": "Non-Parametric Methods",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-032",
    "question": "Which statistical test is widely used to check if a continuous sample is normally distributed?",
    "options": [
      "Shapiro-Wilk test",
      "Chi-square goodness-of-fit test",
      "Student's t-test",
      "F-test of variances"
    ],
    "correct": 0,
    "explanation": "The Shapiro-Wilk test has high statistical power for detecting departures from normality in small to moderate sample sizes.",
    "topic": "Normality Testing",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-033",
    "question": "In a contingency table under independence, how is an expected cell frequency calculated?",
    "options": [
      "Expected = (Row Total + Column Total) / 2",
      "Expected = (Row Total * Column Total) / Grand Total",
      "Expected = (Row Total * Grand Total) / Column Total",
      "Expected = (Observed - Mean)^2 / Variance"
    ],
    "correct": 1,
    "explanation": "Under the null hypothesis of independence, Expected = (Row Total * Column Total) / Grand Total.",
    "topic": "Categorical Data Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-034",
    "question": "Which test should replace Pearson's Chi-square when a 2x2 table has expected counts < 5?",
    "options": [
      "Student's t-test",
      "Yates' continuity correction",
      "Fisher's exact test",
      "Bartlett's test"
    ],
    "correct": 2,
    "explanation": "Fisher's exact test computes exact hypergeometric probabilities without relying on large-sample Chi-square approximations.",
    "topic": "Categorical Data Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-035",
    "question": "Which test compares two diagnostic assays run on the same 100 patients (paired binary data)?",
    "options": [
      "McNemar's test",
      "Fisher's exact test",
      "Pearson's chi-square test",
      "Mantel-Haenszel test"
    ],
    "correct": 0,
    "explanation": "McNemar's test evaluates discordant pairs in a 2x2 table of paired nominal (yes/no) measurements.",
    "topic": "Categorical Data Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-036",
    "question": "In a cohort study, how is Relative Risk (Risk Ratio, RR) calculated?",
    "options": [
      "Odds in cases / Odds in controls",
      "Prevalence in unexposed / Prevalence in exposed",
      "True positives / Total population",
      "Incidence in exposed group / Incidence in unexposed group"
    ],
    "correct": 3,
    "explanation": "Relative Risk = Risk(exposed) / Risk(unexposed), measuring how many times more likely an event is in the exposed cohort.",
    "topic": "Epidemiological Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-037",
    "question": "In a retrospective case-control study, which metric is used to measure disease association?",
    "options": [
      "Odds Ratio (OR)",
      "Attributable Risk Fraction",
      "Relative Risk (RR)",
      "Standardized Mortality Ratio"
    ],
    "correct": 0,
    "explanation": "Because case-control studies fix the number of cases and controls, incidence cannot be computed directly, so Odds Ratio is used.",
    "topic": "Epidemiological Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-038",
    "question": "What does a Pearson correlation coefficient of r = -0.88 indicate?",
    "options": [
      "A weak positive non-linear relationship",
      "One variable causes 88% of the change in the other",
      "88% of points fall outside the confidence ellipse",
      "A strong negative linear relationship between the two variables"
    ],
    "correct": 3,
    "explanation": "Correlation r ranges from -1 to +1; r = -0.88 indicates a strong inverse linear association (correlation does not imply causation).",
    "topic": "Correlation Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-039",
    "question": "Which non-parametric correlation coefficient measures monotonic relationships for ordinal data?",
    "options": [
      "Pearson's r",
      "Spearman's rank correlation (rho)",
      "Cohen's kappa",
      "Cronbach's alpha"
    ],
    "correct": 1,
    "explanation": "Spearman's rho computes Pearson correlation on ranked values, making it robust to outliers and non-linear monotonic trends.",
    "topic": "Correlation Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-040",
    "question": "In simple linear regression (y = b0 + b1*x), what does the slope b1 equal?",
    "options": [
      "Variance(y) / Variance(x)",
      "Covariance(x, y) / (SD(x) * SD(y))",
      "Covariance(x, y) / Variance(x)",
      "Variance(x) / Covariance(x, y)"
    ],
    "correct": 2,
    "explanation": "The OLS slope b1 = Cov(x, y) / Var(x), representing the expected change in y per one-unit increase in x.",
    "topic": "Linear Regression",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-041",
    "question": "Which of the following is NOT an assumption of ordinary least squares linear regression?",
    "options": [
      "Linearity between x and expected y",
      "Independence of residual errors",
      "The predictor variable x must be normally distributed",
      "Constant variance of residuals (homoscedasticity)"
    ],
    "correct": 2,
    "explanation": "OLS assumes normality and constant variance of the residuals, not that the independent predictor x itself is normally distributed.",
    "topic": "Linear Regression",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-042",
    "question": "In multiple regression, which metric detects multicollinearity among predictor variables?",
    "options": [
      "Variance Inflation Factor (VIF)",
      "Durbin-Watson statistic",
      "Akaike Information Criterion (AIC)",
      "Cook's distance"
    ],
    "correct": 0,
    "explanation": "VIF quantifies how much a coefficient's variance is inflated by collinearity with other predictors; VIF > 5 or 10 signals concern.",
    "topic": "Linear Regression",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-043",
    "question": "Which regression model is used when the outcome variable is binary (e.g., dead vs alive)?",
    "options": [
      "Poisson regression",
      "Simple linear regression",
      "Polynomial spline regression",
      "Logistic regression"
    ],
    "correct": 3,
    "explanation": "Logistic regression models the log-odds (logit) of a binary outcome so predicted probabilities stay bounded between 0 and 1.",
    "topic": "Regression Modeling",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-044",
    "question": "Why is non-linear regression preferred over Lineweaver-Burk plots for enzyme kinetics?",
    "options": [
      "Lineweaver-Burk cannot estimate Km",
      "Taking reciprocals (1/v) distorts experimental error structure",
      "Non-linear regression cannot estimate Vmax",
      "Lineweaver-Burk requires negative substrate values"
    ],
    "correct": 1,
    "explanation": "Inverting velocity (1/v) magnifies small measurement errors at low substrate concentrations, biasing Km and Vmax estimates.",
    "topic": "Enzyme Kinetics Modeling",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-045",
    "question": "In a clinical screening test, what does Positive Predictive Value (PPV) represent?",
    "options": [
      "Overall accuracy: (TP + TN) / Total",
      "Sensitivity: TP / (TP + FN)",
      "Specificity: TN / (TN + FP)",
      "Probability a positive test is a true case: TP / (TP + FP)"
    ],
    "correct": 3,
    "explanation": "PPV = TP / (TP + FP) is the probability that a person who tests positive actually has the condition.",
    "topic": "Diagnostic Screening",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-046",
    "question": "If disease prevalence drops from 10% to 0.1%, how do sensitivity, specificity, and PPV change?",
    "options": [
      "Sensitivity rises while PPV stays constant",
      "Sensitivity and specificity stay similar, but PPV drops sharply",
      "Specificity drops to zero while PPV rises",
      "All three metrics decrease equally"
    ],
    "correct": 1,
    "explanation": "Sensitivity and specificity are intrinsic to the assay, whereas PPV depends strongly on prevalence and falls when the disease is rare.",
    "topic": "Diagnostic Screening",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-047",
    "question": "How is the Positive Likelihood Ratio (LR+) of a diagnostic test defined?",
    "options": [
      "Specificity / (1 - Sensitivity)",
      "(1 - Sensitivity) / Specificity",
      "Sensitivity / (1 - Specificity)",
      "True Positives / False Negatives"
    ],
    "correct": 2,
    "explanation": "LR+ = True Positive Rate / False Positive Rate = Sensitivity / (1 - Specificity).",
    "topic": "Diagnostic Screening",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-048",
    "question": "What does an Area Under the ROC Curve (AUC-ROC) of 0.50 indicate?",
    "options": [
      "Performance no better than random guessing",
      "Perfect classification with zero errors",
      "50% of healthy patients are misclassified",
      "A 100% error rate"
    ],
    "correct": 0,
    "explanation": "An AUC of 0.50 lies on the diagonal chance line, meaning the classifier cannot distinguish cases from controls better than a coin flip.",
    "topic": "ROC Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-049",
    "question": "In GWAS testing 1,000,000 SNPs at alpha = 0.05, what is the Bonferroni threshold?",
    "options": [
      "p < 0.05",
      "p < 5 x 10^-8",
      "p < 0.001",
      "p < 5 x 10^-5"
    ],
    "correct": 1,
    "explanation": "Bonferroni divides alpha by the number of tests: 0.05 / 1,000,000 = 5 x 10^-8, the standard genome-wide significance threshold.",
    "topic": "Multiple Hypothesis Testing",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-050",
    "question": "In the Benjamini-Hochberg procedure, how are sorted p-values (p_(k)) compared to alpha?",
    "options": [
      "Reject if p_(k) < alpha / m",
      "Multiply p_(k) by k and reject if > 0.05",
      "Find the largest k where p_(k) <= (k / m) * alpha",
      "Reject all p-values above alpha / 2"
    ],
    "correct": 2,
    "explanation": "Benjamini-Hochberg ranks m p-values in ascending order and finds the largest rank k satisfying p_(k) <= (k/m)*alpha, rejecting ranks 1..k.",
    "topic": "Multiple Hypothesis Testing",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-051",
    "question": "Which test is standard for comparing two Kaplan-Meier survival curves?",
    "options": [
      "Log-rank test (Mantel-Cox test)",
      "Pearson's chi-square test",
      "Paired Wilcoxon test",
      "Independent two-sample t-test"
    ],
    "correct": 0,
    "explanation": "The log-rank test compares observed vs expected events at each failure time across the entire follow-up period between two survival curves.",
    "topic": "Survival Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-052",
    "question": "What is the key feature of Cox proportional hazards regression?",
    "options": [
      "It assumes survival times follow a Weibull distribution",
      "It cannot include censored observations",
      "It cannot handle continuous covariates",
      "It estimates hazard ratios without assuming a baseline hazard shape"
    ],
    "correct": 3,
    "explanation": "Cox regression is semi-parametric: it leaves the baseline hazard unspecified while modeling multiplicative covariate effects (hazard ratios).",
    "topic": "Survival Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-053",
    "question": "In a survival study, what does 'right-censoring' mean?",
    "options": [
      "The subject did not experience the event before study end or follow-up loss",
      "The subject died immediately upon injection",
      "Data were entered in the rightmost spreadsheet column",
      "The event occurred before the subject entered the study"
    ],
    "correct": 0,
    "explanation": "Right-censored subjects are known to have survived at least up to their last observation time, after which their event time is unknown.",
    "topic": "Survival Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-054",
    "question": "What are Fisher's three foundational principles of experimental design?",
    "options": [
      "Sample size, Effect size, and P-value",
      "Hypothesis, Theory, and Law",
      "Precision, Accuracy, and Linearity",
      "Replication, Randomization, and Local Control (Blocking)"
    ],
    "correct": 3,
    "explanation": "Ronald Fisher established replication (estimate error), randomization (remove bias), and local control/blocking (reduce nuisance variance).",
    "topic": "Experimental Design",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-055",
    "question": "Which experimental design blocks two separate nuisance factors (e.g., operator and day)?",
    "options": [
      "Completely Randomized Design (CRD)",
      "Latin Square Design",
      "Randomized Complete Block Design (RCBD)",
      "Split-Plot Design"
    ],
    "correct": 1,
    "explanation": "A Latin Square arranges treatments in a p x p grid so each treatment appears once per row and once per column, blocking two nuisance factors.",
    "topic": "Experimental Design",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-056",
    "question": "In power analysis, what does Cohen's d measure?",
    "options": [
      "The p-value of an ANOVA",
      "Degrees of freedom in a table",
      "Standardized effect size between two means",
      "Ratio of false positives to false negatives"
    ],
    "correct": 2,
    "explanation": "Cohen's d = (Mean1 - Mean2) / SD_pooled expresses the difference between two group means in standard deviation units.",
    "topic": "Power & Sample Size",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-057",
    "question": "To cut the Standard Error of the Mean (SEM) in half, how must sample size n change?",
    "options": [
      "2-fold increase",
      "8-fold increase",
      "4-fold increase",
      "16-fold increase"
    ],
    "correct": 2,
    "explanation": "Since SEM = SD / sqrt(n), halving SEM requires increasing n by a factor of 2^2 = 4.",
    "topic": "Power & Sample Size",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-058",
    "question": "In Bayes' Theorem, what does the posterior probability P(A|B) represent?",
    "options": [
      "Updated probability of A given that evidence B occurred",
      "Unconditional probability of observing B",
      "Likelihood of B divided by sample variance",
      "Prior probability of A before seeing any data"
    ],
    "correct": 0,
    "explanation": "Posterior probability P(A|B) updates the prior belief P(A) after incorporating observed evidence B.",
    "topic": "Probability Theory",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-059",
    "question": "For a standard normal distribution N(0, 1), what percentage lies between Z = -1.96 and +1.96?",
    "options": [
      "99.7%",
      "68.3%",
      "90.0%",
      "95.0%"
    ],
    "correct": 3,
    "explanation": "95% of the area under a standard normal curve falls within +/- 1.96 standard deviations of the mean.",
    "topic": "Continuous Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-060",
    "question": "How does Student's t-distribution differ from the normal Z-distribution for small n?",
    "options": [
      "It is skewed right with zero variance",
      "It has heavier tails to account for estimating SD from a small sample",
      "It is identical to the normal distribution for all n",
      "It is strictly bounded between -1 and +1"
    ],
    "correct": 1,
    "explanation": "With small sample sizes, estimating the population SD adds uncertainty, giving the t-distribution wider, heavier tails than N(0,1).",
    "topic": "Continuous Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-061",
    "question": "If a 95% CI for a mean difference is [-1.2, +4.8], what is concluded at alpha = 0.05?",
    "options": [
      "The difference is statistically significant (p < 0.05)",
      "A Type II error of 95% occurred",
      "The null hypothesis is proven true",
      "The difference is not statistically significant because 0 is inside the CI"
    ],
    "correct": 3,
    "explanation": "Because zero (no difference) lies within the 95% confidence interval [-1.2, +4.8], we fail to reject the null hypothesis at alpha = 0.05.",
    "topic": "Confidence Intervals",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-062",
    "question": "Which Westgard QC rule triggers when two consecutive controls exceed +2s or -2s on the same side?",
    "options": [
      "1_3s rule",
      "2_2s rule",
      "R_4s rule",
      "4_1s rule"
    ],
    "correct": 1,
    "explanation": "The 2_2s rule detects systematic analytical bias when two consecutive control measurements exceed +/- 2 SD in the same direction.",
    "topic": "Quality Control & Validation",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-063",
    "question": "Which chart plots daily lab QC values over time against +/-1s, +/-2s, and +/-3s limits?",
    "options": [
      "Ramachandran plot",
      "Volcano plot",
      "Levey-Jennings chart",
      "Manhattan plot"
    ],
    "correct": 2,
    "explanation": "A Levey-Jennings control chart tracks daily QC measurements against the target mean and standard deviation control limits.",
    "topic": "Quality Control & Validation",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-064",
    "question": "In GWAS, which plot shows chromosomal position on the x-axis and -log10(p) on the y-axis?",
    "options": [
      "Manhattan plot",
      "Scree plot",
      "Forest plot",
      "Volcano plot"
    ],
    "correct": 0,
    "explanation": "A Manhattan plot displays genomic coordinates along chromosomes on the x-axis and -log10(p-value) on the y-axis, highlighting significant peaks.",
    "topic": "High-Throughput Omics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-065",
    "question": "In a meta-analysis, which plot displays each study's effect size, CI, and pooled estimate?",
    "options": [
      "Funnel plot",
      "Forest plot",
      "Bland-Altman plot",
      "Q-Q plot"
    ],
    "correct": 1,
    "explanation": "A Forest plot summarizes individual study effect sizes with their confidence intervals alongside the combined meta-analytic estimate.",
    "topic": "Meta-Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-066",
    "question": "Which plot is used in meta-analyses to check for publication bias?",
    "options": [
      "Forest plot",
      "ROC curve",
      "Funnel plot",
      "Box-and-whisker plot"
    ],
    "correct": 2,
    "explanation": "A Funnel plot graphs study effect size against precision (or sample size); asymmetry suggests possible publication bias.",
    "topic": "Meta-Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-067",
    "question": "Which plot compares two measurement methods by plotting their difference against their mean?",
    "options": [
      "Bland-Altman plot",
      "ROC curve",
      "Scatter plot",
      "Normal Q-Q plot"
    ],
    "correct": 0,
    "explanation": "A Bland-Altman plot assesses agreement between two assays by plotting (Method A - Method B) against their average.",
    "topic": "Assay Agreement",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-068",
    "question": "In Principal Component Analysis (PCA), what does a 'Scree Plot' display?",
    "options": [
      "Survival probability over time",
      "Pairwise correlations between variables",
      "Residual error distribution",
      "Eigenvalues (variance explained) vs principal component number"
    ],
    "correct": 3,
    "explanation": "A Scree plot orders eigenvalues from largest to smallest to help identify the 'elbow' for choosing how many principal components to retain.",
    "topic": "Multivariate Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-069",
    "question": "According to Kaiser's criterion in PCA on standardized data, which components are retained?",
    "options": [
      "Components with eigenvalues greater than 1.0",
      "Exactly 2 components always",
      "Components with cumulative variance under 50%",
      "Components with eigenvalues equal to 0"
    ],
    "correct": 0,
    "explanation": "In standardized PCA, each original variable has variance 1, so Kaiser's rule keeps components with eigenvalue > 1.0.",
    "topic": "Multivariate Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-070",
    "question": "Which hierarchical clustering linkage uses the maximum distance between two clusters?",
    "options": [
      "Single linkage",
      "Average linkage (UPGMA)",
      "Centroid linkage",
      "Complete linkage"
    ],
    "correct": 3,
    "explanation": "Complete linkage defines inter-cluster distance as the farthest distance between any member of cluster A and any member of cluster B.",
    "topic": "Multivariate Clustering",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-071",
    "question": "How does the Bootstrap method estimate standard errors and confidence intervals?",
    "options": [
      "Shuffling group labels without replacement",
      "Drawing repeated random samples of size n WITH replacement",
      "Splitting the dataset into two equal halves",
      "Generating synthetic data from a Poisson formula"
    ],
    "correct": 1,
    "explanation": "Bootstrapping resamples the observed dataset of size n with replacement thousands of times to build an empirical sampling distribution.",
    "topic": "Statistical Resampling",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-072",
    "question": "What is the main difference between a Permutation Test and a Bootstrap test?",
    "options": [
      "Permutation requires normality; bootstrap does not",
      "Bootstrap calculates p-values; permutation calculates only CIs",
      "Permutation resamples WITHOUT replacement to test the null hypothesis",
      "Permutation requires sample sizes above 10,000"
    ],
    "correct": 2,
    "explanation": "Permutation tests shuffle group labels without replacement to simulate the null distribution, whereas bootstrap resamples with replacement.",
    "topic": "Statistical Resampling",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-073",
    "question": "In a Normal Q-Q plot, what pattern indicates that sample data are approximately normal?",
    "options": [
      "Points form a flat horizontal line",
      "Points form an inverted U-shaped curve",
      "Points fall closely along a straight 45-degree diagonal line",
      "Points cluster tightly at (0, 0)"
    ],
    "correct": 2,
    "explanation": "When sample quantiles match theoretical normal quantiles, points lie along the straight diagonal reference line.",
    "topic": "Goodness of Fit",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-074",
    "question": "If events A and B are mutually exclusive, what is their joint probability P(A and B)?",
    "options": [
      "0.0",
      "P(A) * P(B)",
      "P(A) + P(B)",
      "1.0"
    ],
    "correct": 0,
    "explanation": "Mutually exclusive (disjoint) events cannot happen at the same time, so P(A and B) = 0.",
    "topic": "Probability Theory",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-075",
    "question": "Which continuous distribution models the waiting time between consecutive Poisson events?",
    "options": [
      "Weibull distribution",
      "Binomial distribution",
      "Student's t distribution",
      "Exponential distribution"
    ],
    "correct": 3,
    "explanation": "If events occur as a Poisson process with rate lambda, the inter-arrival time between events follows an Exponential distribution.",
    "topic": "Probability Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-076",
    "question": "Which discrete distribution models sampling WITHOUT replacement from a finite population?",
    "options": [
      "Binomial distribution",
      "Hypergeometric distribution",
      "Geometric distribution",
      "Poisson distribution"
    ],
    "correct": 1,
    "explanation": "The Hypergeometric distribution calculates exact probabilities when drawing without replacement from a finite batch of successes and failures.",
    "topic": "Discrete Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-077",
    "question": "How is a p-value formally defined in hypothesis testing?",
    "options": [
      "The probability that the null hypothesis is true",
      "The probability that the alternative hypothesis is false",
      "The probability of experimental pipetting error",
      "The probability of data as extreme as observed, assuming H0 is true"
    ],
    "correct": 3,
    "explanation": "A p-value is P(data >= observed | H0 is true); it is not the probability that the null hypothesis itself is true.",
    "topic": "Hypothesis Testing Principles",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-078",
    "question": "In a right-skewed distribution, what is the typical order of Mode, Median, and Mean?",
    "options": [
      "Mean < Median < Mode",
      "Mode < Median < Mean",
      "Mean = Median = Mode",
      "Median < Mode < Mean"
    ],
    "correct": 1,
    "explanation": "A long right tail pulls the arithmetic mean upward more than the median, while the mode remains at the peak: Mode < Median < Mean.",
    "topic": "Descriptive Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-079",
    "question": "Which robust measure of spread equals the 75th percentile minus the 25th percentile (Q3 - Q1)?",
    "options": [
      "Range (Max - Min)",
      "Standard deviation",
      "Interquartile Range (IQR)",
      "Mean Absolute Deviation"
    ],
    "correct": 2,
    "explanation": "The Interquartile Range (IQR = Q3 - Q1) spans the middle 50% of observations and is resistant to extreme outliers.",
    "topic": "Descriptive Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-080",
    "question": "Which test for equality of variances is most robust against non-normal data?",
    "options": [
      "Levene's test",
      "Standard F-test",
      "Bartlett's test",
      "Student's t-test"
    ],
    "correct": 0,
    "explanation": "Levene's test evaluates absolute deviations from group means (or medians) and is far less sensitive to non-normality than Bartlett's or F-tests.",
    "topic": "Parametric Inferential Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-081",
    "question": "In ANOVA, what does partial eta-squared (eta_p^2) quantify?",
    "options": [
      "The exact p-value of the F-test",
      "Proportion of variance explained by a factor excluding other effects",
      "Error degrees of freedom",
      "Type I error rate in post-hoc tests"
    ],
    "correct": 1,
    "explanation": "Partial eta-squared is an effect size metric measuring the share of remaining variance explained by a specific ANOVA factor.",
    "topic": "Parametric Inferential Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-082",
    "question": "Which regression diagnostic identifies individual points with high influence on fitted coefficients?",
    "options": [
      "Akaike Information Criterion (AIC)",
      "Durbin-Watson statistic",
      "Cook's distance",
      "Pearson correlation r"
    ],
    "correct": 2,
    "explanation": "Cook's distance combines a point's residual size and leverage to measure how much deleting that point changes all regression coefficients.",
    "topic": "Regression Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-083",
    "question": "Which test detects first-order autocorrelation in regression residuals over time?",
    "options": [
      "Durbin-Watson test",
      "Shapiro-Wilk test",
      "Levene's test",
      "Kruskal-Wallis test"
    ],
    "correct": 0,
    "explanation": "The Durbin-Watson statistic tests whether consecutive residuals in a time series are correlated (values near 2 indicate no autocorrelation).",
    "topic": "Time-Series & Autocorrelation",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-084",
    "question": "Why is Akaike Information Criterion (AIC) preferred over R^2 when comparing models of different sizes?",
    "options": [
      "AIC requires equal parameter counts",
      "AIC only works when R^2 > 0.99",
      "AIC ignores residual sum of squares",
      "AIC balances goodness-of-fit against a penalty for extra parameters"
    ],
    "correct": 3,
    "explanation": "Adding parameters always raises R^2; AIC penalizes extra parameters to prevent overfitting and select the most parsimonious model.",
    "topic": "Model Selection",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-085",
    "question": "How many degrees of freedom (df) does a 2x2 Chi-square test of independence have?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": 0,
    "explanation": "For an r x c contingency table, df = (r - 1)(c - 1) = (2 - 1)(2 - 1) = 1.",
    "topic": "Categorical Data Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-086",
    "question": "How does Yates' continuity correction modify the Chi-square formula for a 2x2 table?",
    "options": [
      "Divides all observed counts by 2",
      "Adds 1 to every empty cell",
      "Multiplies expected counts by grand total",
      "Subtracts 0.5 from |Observed - Expected| before squaring"
    ],
    "correct": 3,
    "explanation": "Yates' correction subtracts 0.5 from |O - E| to reduce the upward bias of the continuous Chi-square approximation for 2x2 tables.",
    "topic": "Categorical Data Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-087",
    "question": "What is the Negative Predictive Value (NPV) of a diagnostic test?",
    "options": [
      "Probability a diseased patient tests negative: FN / (TP + FN)",
      "Probability a negative test is truly disease-free: TN / (TN + FN)",
      "Ratio of false negatives to true negatives",
      "True Negatives / Total diseased patients"
    ],
    "correct": 1,
    "explanation": "NPV = TN / (TN + FN) measures how likely a person with a negative test result is genuinely free of the disease.",
    "topic": "Diagnostic Screening",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-088",
    "question": "In clinical trials, Number Needed to Treat (NNT) is the reciprocal of which metric?",
    "options": [
      "Odds Ratio (OR)",
      "Relative Risk Reduction (RRR)",
      "Absolute Risk Reduction (ARR)",
      "Hazard Ratio (HR)"
    ],
    "correct": 2,
    "explanation": "NNT = 1 / ARR, indicating how many patients must receive the treatment to prevent one additional adverse outcome.",
    "topic": "Epidemiological Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-089",
    "question": "Which statistical method uses polynomial models and factorial designs to optimize bioprocesses?",
    "options": [
      "One-Factor-At-A-Time (OFAT)",
      "Simple linear regression",
      "Response Surface Methodology (RSM)",
      "Student's t-testing"
    ],
    "correct": 2,
    "explanation": "Response Surface Methodology (RSM) fits second-order polynomial surfaces to find optimal combinations of factors like pH and temperature.",
    "topic": "Experimental Design",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-090",
    "question": "What is the main drawback of One-Factor-At-A-Time (OFAT) vs factorial experiments?",
    "options": [
      "OFAT cannot detect interaction effects between factors",
      "OFAT always produces negative p-values",
      "OFAT cannot compute standard deviations",
      "OFAT requires infinite replicates"
    ],
    "correct": 0,
    "explanation": "Varying one factor while holding others fixed misses factor interactions and may fail to find the true optimum.",
    "topic": "Experimental Design",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-091",
    "question": "Which supervised method finds linear combinations of features that best separate known classes?",
    "options": [
      "Principal Component Analysis (PCA)",
      "K-means clustering",
      "Hierarchical clustering",
      "Linear Discriminant Analysis (LDA)"
    ],
    "correct": 3,
    "explanation": "LDA is supervised and maximizes between-class variance relative to within-class variance to separate labeled groups.",
    "topic": "Multivariate Classification",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-092",
    "question": "Which validation method splits data into k folds, training on k-1 and testing on 1 iteratively?",
    "options": [
      "Leave-one-out bootstrap",
      "k-fold cross-validation",
      "Monte Carlo permutation",
      "Poisson thinning"
    ],
    "correct": 1,
    "explanation": "k-fold cross-validation rotates each of the k subsets as the validation set so every observation is tested out-of-sample once.",
    "topic": "Resampling Statistics",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-093",
    "question": "In survival analysis, what does a Hazard Ratio (HR) of 0.40 for a treatment vs placebo mean?",
    "options": [
      "Treated patients live exactly 40 months longer",
      "The treatment is 40% ineffective",
      "5-year survival is exactly 40%",
      "The instantaneous event rate is 60% lower in the treated group"
    ],
    "correct": 3,
    "explanation": "HR = 0.40 means the hazard (instantaneous event rate) in the treatment group is 0.40 times that of placebo, a 60% reduction.",
    "topic": "Survival Analysis",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-094",
    "question": "How does Family-Wise Error Rate (FWER) differ from False Discovery Rate (FDR)?",
    "options": [
      "FWER applies only to RNA-Seq; FDR applies only to trials",
      "FWER limits the chance of >=1 false positive; FDR limits false discovery share",
      "FWER allows more false positives than FDR",
      "FDR cannot adjust p-values"
    ],
    "correct": 1,
    "explanation": "FWER controls P(at least one false positive across all tests), whereas FDR controls the expected proportion of false positives among rejections.",
    "topic": "Multiple Testing Correction",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-095",
    "question": "In multiple testing, what does a q-value of 0.02 for a significant gene indicate?",
    "options": [
      "There is a 2% chance the gene is not expressed",
      "There is a 98% chance the gene is a false discovery",
      "About 2% of genes called significant up to this threshold are false positives",
      "The raw p-value equals 0.02"
    ],
    "correct": 2,
    "explanation": "The q-value is the minimum False Discovery Rate incurred when calling that test and all more extreme tests significant.",
    "topic": "Multiple Testing Correction",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-096",
    "question": "Which distribution is formed by summing the squares of k independent standard normal variables?",
    "options": [
      "Chi-square distribution with k degrees of freedom",
      "F-distribution with k and 1 degrees of freedom",
      "Standard normal distribution",
      "Student's t distribution with k degrees of freedom"
    ],
    "correct": 0,
    "explanation": "The sum of k squared independent N(0,1) random variables follows a Chi-square distribution with k degrees of freedom.",
    "topic": "Continuous Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-097",
    "question": "Which distribution is defined as the ratio of two independent Chi-square variables divided by their df?",
    "options": [
      "Student's t distribution",
      "Snedecor's F-distribution",
      "Gamma distribution",
      "Beta distribution"
    ],
    "correct": 1,
    "explanation": "The F-distribution arises as (Chi2_1 / df1) / (Chi2_2 / df2) and is used in ANOVA and variance-ratio tests.",
    "topic": "Continuous Distributions",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-098",
    "question": "Which estimation method finds parameter values that maximize the probability of the observed data?",
    "options": [
      "Ordinary least squares (OLS)",
      "Method of percentiles",
      "Maximum Likelihood Estimation (MLE)",
      "Jackknife estimation"
    ],
    "correct": 2,
    "explanation": "Maximum Likelihood Estimation (MLE) chooses parameter values that maximize the likelihood function of the observed sample.",
    "topic": "Point Estimation",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-099",
    "question": "In assay validation, what is the Limit of Detection (LOD)?",
    "options": [
      "Lowest analyte concentration distinguishable from background noise",
      "Concentration where sensitivity equals 100%",
      "Highest concentration in the linear absorbance range",
      "Concentration equal to 10 * (SD_blank / Slope)"
    ],
    "correct": 0,
    "explanation": "LOD (typically ~3.3 * SD_blank / Slope) is the lowest analyte level reliably detected above blank noise, though not necessarily quantified.",
    "topic": "Assay Validation",
    "difficulty": "Easy"
  },
  {
    "id": "STAT-100",
    "question": "In analytical validation, how do 'Accuracy' and 'Precision' differ?",
    "options": [
      "Accuracy means reproducibility; Precision means closeness to truth",
      "Accuracy is measured by CV; Precision is measured by percent recovery",
      "They are exact synonyms in analytical chemistry",
      "Accuracy is closeness to the true value; Precision is agreement among replicates"
    ],
    "correct": 3,
    "explanation": "Accuracy reflects closeness of measurements to the true reference value, whereas precision reflects repeatability among replicate measurements.",
    "topic": "Assay Validation",
    "difficulty": "Easy"
  }
]
};
