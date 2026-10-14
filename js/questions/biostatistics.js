/**
 * BioBuddy - Biostatistics Question Bank
 * Exactly 100 MSc Biotechnology Level Practice Questions
 */

window.BIOBUDDY_QUESTION_BANK = window.BIOBUDDY_QUESTION_BANK || {};

window.BIOBUDDY_QUESTION_BANK["biostatistics"] = {
  "subjectId": "biostatistics",
  "subjectName": "Biostatistics",
  "category": "Computational & Bioethics",
  "total": 100,
  "source": "Educational Practice Curriculum",
  "questions": [
    {
      "id": "STAT-001",
      "question": "In hypothesis testing, what does committing a Type I error (alpha) specifically represent?",
      "options": [
        "Rejecting the null hypothesis when it is actually true (false positive)",
        "Failing to reject the null hypothesis when it is actually false (false negative)",
        "Calculating an incorrect sample variance due to rounding error",
        "Selecting an unrepresentative non-random experimental cohort"
      ],
      "correct": 0,
      "explanation": "A Type I error occurs when researchers reject a true null hypothesis (H0), concluding there is a statistically significant treatment effect when in reality none exists (false positive rate, denoted by significance level alpha, commonly 0.05).",
      "topic": "Hypothesis Testing Principles",
      "difficulty": "Easy"
    },
    {
      "id": "STAT-002",
      "question": "How does the Standard Error of the Mean (SEM) relate mathematically to the Sample Standard Deviation (SD)?",
      "options": [
        "SEM = SD / sqrt(n), where n is the sample size",
        "SEM = SD * sqrt(n)",
        "SEM = SD^2 / n",
        "SEM = SD + 1.96"
      ],
      "correct": 0,
      "explanation": "The standard deviation (SD) describes the variability of individual observations within a single sample, whereas the standard error of the mean (SEM = SD / sqrt(n)) estimates the precision with which the sample mean estimates the true population mean across repeated samplings.",
      "topic": "Descriptive Statistics & Sampling",
      "difficulty": "Easy"
    },
    {
      "id": "STAT-003",
      "question": "Which statistical hypothesis test is most appropriate to evaluate differences in mean enzyme activity across FOUR distinct fermentation media formulations under normal distribution assumptions?",
      "options": [
        "One-Way Analysis of Variance (ANOVA)",
        "Student's two-sample independent t-test",
        "Chi-square test of independence",
        "Mann-Whitney U non-parametric test"
      ],
      "correct": 0,
      "explanation": "One-way ANOVA assesses whether at least one group mean differs significantly when comparing three or more independent groups under normal distribution and homoscedasticity assumptions, controlling the family-wise Type I error rate that would inflate with multiple t-tests.",
      "topic": "Parametric Inferential Statistics",
      "difficulty": "Intermediate"
    },
    {
      "id": "STAT-004",
      "question": "When data violate normal distribution assumptions (e.g., highly skewed gene expression fold-changes), which non-parametric test serves as the non-parametric analog to the independent two-sample t-test?",
      "options": [
        "Mann-Whitney U test (Wilcoxon rank-sum test)",
        "Kruskal-Wallis one-way test",
        "Paired Student's t-test",
        "Pearson product-moment correlation"
      ],
      "correct": 0,
      "explanation": "The Mann-Whitney U test (Wilcoxon rank-sum test) compares the ranks of continuous or ordinal observations between two independent groups without requiring normality or equal variances, making it the standard non-parametric alternative to the unpaired t-test.",
      "topic": "Non-Parametric Methods",
      "difficulty": "Intermediate"
    },
    {
      "id": "STAT-005",
      "question": "In high-throughput RNA-Seq differential expression analysis testing 20,000 genes simultaneously, why is the Benjamini-Hochberg procedure preferred over the standard Bonferroni correction?",
      "options": [
        "It controls the False Discovery Rate (FDR) instead of the Family-Wise Error Rate (FWER), preserving statistical power while limiting false discoveries",
        "It eliminates the need for calculating raw p-values",
        "It forces all negative fold changes to become positive",
        "It is valid only when sample size n < 3"
      ],
      "correct": 0,
      "explanation": "The Bonferroni correction (alpha / m) controls the family-wise error rate so conservatively that it produces unacceptable false negative rates in genome-wide omics experiments. The Benjamini-Hochberg procedure controls the expected proportion of false positives among all declared discoveries (FDR / q-value).",
      "topic": "Multiple Testing Correction",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-006",
      "question": "In a clinical diagnostic validation study for an antigen rapid test, 'Specificity' is formally defined as:",
      "options": [
        "True Negatives / (True Negatives + False Positives)",
        "True Positives / (True Positives + False Negatives)",
        "True Positives / (True Positives + False Positives)",
        "True Negatives / (True Negatives + False Negatives)"
      ],
      "correct": 0,
      "explanation": "Specificity measures the proportion of actual negative (healthy) individuals who are correctly identified as negative by the test: TN / (TN + FP). In contrast, Sensitivity measures TP / (TP + FN).",
      "topic": "Diagnostic Epidemiology & Screening",
      "difficulty": "Intermediate"
    },
    {
      "id": "STAT-007",
      "question": "In a linear regression analysis relating absorbance (y) to protein concentration (x), a coefficient of determination R² = 0.96 indicates that:",
      "options": [
        "96% of the total variance in absorbance is explained by the linear relationship with protein concentration",
        "The slope of the standard curve equals 0.96",
        "The p-value of the regression model is 0.04",
        "The Pearson correlation coefficient r must be 0.48"
      ],
      "correct": 0,
      "explanation": "The coefficient of determination (R²) quantifies the proportion of the total variation in the dependent response variable (y) that is explained by the linear regression model with the independent predictor variable (x).",
      "topic": "Regression & Correlation Analysis",
      "difficulty": "Easy"
    },
    {
      "id": "STAT-008",
      "question": "Which discrete probability distribution appropriately models the random occurrence of rare independent events occurring at a known constant average rate per unit space or time, such as bacterial colonies on an agar plate?",
      "options": [
        "Poisson distribution",
        "Continuous Normal Gaussian distribution",
        "Uniform rectangular distribution",
        "Student's t distribution"
      ],
      "correct": 0,
      "explanation": "The Poisson distribution models the number of times an event occurs in an interval of time or space when events occur independently at a constant mean rate lambda. A key property is that the variance equals the mean (sigma^2 = lambda).",
      "topic": "Probability Distributions",
      "difficulty": "Intermediate"
    },
    {
      "id": "STAT-009",
      "question": "What is statistical 'Power' (1 - beta) in the context of designing an MSc biotechnology experimental cohort?",
      "options": [
        "The probability of correctly rejecting a false null hypothesis (detecting a true treatment effect)",
        "The probability of making a Type I false positive error",
        "The numerical value of the experimental test statistic divided by degrees of freedom",
        "The total financial budget allocated for laboratory reagents"
      ],
      "correct": 0,
      "explanation": "Statistical power (1 - beta) is the probability of correctly detecting a statistically significant difference when a real difference actually exists. Pre-experimental power analyses typically target >=80% power (beta = 0.20) to determine adequate sample size n.",
      "topic": "Experimental Design & Power Analysis",
      "difficulty": "Intermediate"
    },
    {
      "id": "STAT-010",
      "question": "When comparing observed phenotypic counts in a Mendelian dihybrid cross (e.g., 9:3:3:1) against theoretical expectations, how many degrees of freedom (df) are used for the Pearson Chi-Square Goodness-of-Fit test?",
      "options": [
        "3 (Number of phenotypic categories minus 1: 4 - 1 = 3)",
        "16 (Total number of Punnett square boxes)",
        "4 (Total number of observed categories)",
        "9 (Number of dominant homozygous combinations)"
      ],
      "correct": 0,
      "explanation": "For a Chi-square goodness-of-fit test, degrees of freedom df = k - 1, where k is the number of mutually exclusive categories. With 4 phenotypic classes (9:3:3:1), df = 4 - 1 = 3.",
      "topic": "Chi-Square Contingency Tests",
      "difficulty": "Easy"
    },
    {
      "id": "STAT-011",
      "question": "In survival analysis (e.g., tracking disease-free survival in animal models of gene therapy), what method generates non-parametric step-function survival curves with right-censored data?",
      "options": [
        "Kaplan-Meier product limit estimator",
        "Linear discriminant analysis",
        "Euclidean distance hierarchical clustering",
        "Principal component analysis (PCA)"
      ],
      "correct": 0,
      "explanation": "The Kaplan-Meier estimator calculates the cumulative probability of surviving beyond specific time points while accommodating 'censored' subjects (e.g., animals surviving past the study termination or lost to follow-up), producing standard stepped survival curves compared via the log-rank test.",
      "topic": "Survival Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-012",
      "question": "What does a 95% Confidence Interval (CI) for a difference in mean microbial growth rate [0.15 h^-1, 0.45 h^-1] communicate?",
      "options": [
        "If the experiment were repeated independently many times, 95% of the calculated confidence intervals would contain the true population parameter difference",
        "There is exactly a 95% chance that any single individual bacterium grows at 0.15 h^-1",
        "The null hypothesis has been proven 95% false",
        "The sample standard deviation is 0.30 h^-1"
      ],
      "correct": 0,
      "explanation": "Under classical frequentist interpretation, a 95% CI means that under repeated hypothetical sampling from the same population, 95% of identically computed intervals would encompass the true, fixed population parameter.",
      "topic": "Confidence Intervals & Parameter Estimation",
      "difficulty": "Intermediate"
    },
    {
      "id": "STAT-013",
      "question": "In high-throughput screening data visualization, a Volcano Plot combines which two metrics on its Cartesian axes?",
      "options": [
        "X-axis: Magnitude of fold change (log2 Fold Change); Y-axis: Statistical significance (-log10 p-value)",
        "X-axis: Molecular weight; Y-axis: Isoelectric point (pI)",
        "X-axis: Time in hours; Y-axis: Dissolved oxygen percentage",
        "X-axis: Absorbance at 260 nm; Y-axis: Absorbance at 280 nm"
      ],
      "correct": 0,
      "explanation": "Volcano plots plot log2(Fold Change) on the horizontal axis and -log10(p-value) on the vertical axis, allowing rapid visual identification of biological molecules that exhibit both large effect sizes and high statistical significance (top left and top right corners).",
      "topic": "Data Visualization & Omics Plots",
      "difficulty": "Easy"
    },
    {
      "id": "STAT-014",
      "question": "What is the key assumption of 'Homoscedasticity' required for ordinary least squares linear regression and standard ANOVA models?",
      "options": [
        "The variance of the residual errors remains constant across all levels of the independent predictor variable",
        "All data points must be integer whole numbers",
        "The mean of the dependent variable must equal exactly zero",
        "The correlation coefficient r must be strictly positive"
      ],
      "correct": 0,
      "explanation": "Homoscedasticity (homogeneity of variances) assumes that the spread of error terms is uniform across all values of the independent variable. Significant heteroscedasticity can distort p-values and confidence intervals, requiring weighted regression or data transformations (e.g., log10).",
      "topic": "Regression Assumptions",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-015",
      "question": "In a Receiver Operating Characteristic (ROC) curve evaluating a newly engineered biosensor, what coordinates define the axes?",
      "options": [
        "Y-axis: True Positive Rate (Sensitivity); X-axis: False Positive Rate (1 - Specificity)",
        "Y-axis: Precision; X-axis: Recall",
        "Y-axis: Odds ratio; X-axis: Relative risk",
        "Y-axis: Optical density; X-axis: Substrate concentration"
      ],
      "correct": 0,
      "explanation": "The ROC curve plots Sensitivity (True Positive Rate) against (1 - Specificity, False Positive Rate) across all potential discrimination classification thresholds. The Area Under the Curve (AUC-ROC) serves as an aggregate measure of diagnostic accuracy (1.0 = perfect; 0.5 = random chance).",
      "topic": "Diagnostic Test Performance",
      "difficulty": "Intermediate"
    },
    {
      "id": "STAT-016",
      "question": "When analyzing bacterial titer concentrations across serial dilution series exhibiting log-normal distributions, which measure of central tendency provides the most representative summary statistic?",
      "options": [
        "Arithmetic mean",
        "Geometric mean",
        "Mode",
        "Harmonic mean"
      ],
      "correct": 1,
      "explanation": "Serial dilution titers grow exponentially and follow log-normal distributions. The geometric mean (nth root of the product of n values, or exponentiated mean of log-transformed values) is the standard and mathematically appropriate central measure.",
      "topic": "Measures of Central Tendency",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-017",
      "question": "What metric expresses sample dispersion as a percentage relative to the sample mean, enabling direct comparison of variability between different assay methods with different units?",
      "options": [
        "Standard Error of the Mean (SEM)",
        "Interquartile Range (IQR)",
        "Coefficient of Variation (CV = (SD / Mean) * 100%)",
        "Sample Variance (s^2)"
      ],
      "correct": 2,
      "explanation": "The Coefficient of Variation (%CV = (s / x_bar) * 100%) is a dimensionless relative standard deviation, widely used in biotech assay validation (e.g., intra-assay and inter-assay precision).",
      "topic": "Measures of Dispersion",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-018",
      "question": "When analyzing microbial colony count data that follow a Poisson distribution (where variance equals the mean), which variance-stabilizing transformation is recommended before parametric analysis?",
      "options": [
        "Logarithmic transformation (y = ln(x))",
        "Arcsine square root transformation (y = arcsin(sqrt(x)))",
        "Reciprocal transformation (y = 1/x)",
        "Square root transformation (y = sqrt(x) or sqrt(x + 0.5))"
      ],
      "correct": 3,
      "explanation": "The square root transformation stabilizes variance for Poisson count data. For binomial proportions/percentages, the arcsine square root transformation is used, and for log-normal data, log transformation is applied.",
      "topic": "Data Transformations",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-019",
      "question": "In agricultural biotechnology field trials, when percentage data (e.g., seed germination rates ranging from 0% to 100%) violate normality assumptions, what transformation is traditionally applied?",
      "options": [
        "Arcsine square root transformation (angular transformation)",
        "Log10 transformation",
        "Z-score normalization",
        "Cubic polynomial transformation"
      ],
      "correct": 0,
      "explanation": "The arcsine square root transformation (y = arcsin(sqrt(p))) stretches the tails near 0 and 1, stabilizing the binomial variance of proportions.",
      "topic": "Data Transformations",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-020",
      "question": "If a molecular diagnostic PCR test has a false positive rate of 2%, what probability distribution models the number of false positives detected in a batch of 50 independent healthy control samples?",
      "options": [
        "Standard normal distribution with mu = 0 and sigma = 1",
        "Continuous uniform distribution between 0 and 50",
        "Binomial distribution with n = 50 and p = 0.02",
        "Chi-square distribution with 49 degrees of freedom"
      ],
      "correct": 2,
      "explanation": "The scenario involves a fixed number of independent Bernoulli trials (n = 50) with two mutually exclusive outcomes and constant success/event probability (p = 0.02), which strictly defines a Binomial distribution.",
      "topic": "Probability Distributions",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-021",
      "question": "Why is the Negative Binomial distribution preferred over the Poisson distribution for modeling RNA-Seq read counts in differential expression tools like DESeq2 and edgeR?",
      "options": [
        "It forces the data to follow a strictly symmetric bell-shaped curve",
        "It is continuous rather than discrete, allowing fractional read counts",
        "It eliminates the requirement for biological replicates",
        "It incorporates an additional dispersion parameter to accommodate biological overdispersion where variance exceeds the mean"
      ],
      "correct": 3,
      "explanation": "In biological experiments, true biological variation between replicates causes read count variance to exceed the mean (overdispersion: Var > Mean). The Poisson distribution strictly enforces Var = Mean; the Negative Binomial model includes a dispersion parameter (Var = mu + alpha * mu^2).",
      "topic": "Probability Distributions",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-022",
      "question": "According to the Central Limit Theorem (CLT), as sample size n becomes sufficiently large (typically n >= 30), what happens to the sampling distribution of the sample mean?",
      "options": [
        "It converges to a uniform distribution",
        "It approaches a normal distribution regardless of the underlying population distribution shape",
        "It becomes identical to a Student's t distribution with 1 degree of freedom",
        "The variance of the sampling distribution increases proportionally with n"
      ],
      "correct": 1,
      "explanation": "The Central Limit Theorem proves that the distribution of sample means approaches normality as n increases, with mean mu and standard error sigma / sqrt(n), even if the original population distribution is skewed or non-normal.",
      "topic": "Sampling & Estimation",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-023",
      "question": "When comparing the mean optical density of a single bacterial culture measured before and 2 hours after adding an inducer (same flasks sampled twice), which statistical test is most appropriate?",
      "options": [
        "Paired Student's t-test",
        "Unpaired independent two-sample t-test",
        "One-way ANOVA for independent samples",
        "Chi-square test of independence"
      ],
      "correct": 0,
      "explanation": "A paired t-test analyzes differences between matched pairs of observations (repeated measures on the same experimental units before and after treatment), controlling for flask-to-flask baseline variation.",
      "topic": "Parametric Inferential Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-024",
      "question": "When comparing two independent treatment groups that exhibit unequal sample variances (heteroscedasticity), which modification of Student's t-test should be used?",
      "options": [
        "Mann-Whitney U test with tied ranks",
        "Standard pooled-variance two-sample t-test",
        "Paired difference test",
        "Welch's t-test (unequal variances t-test)"
      ],
      "correct": 3,
      "explanation": "Welch's t-test does not assume equal population variances and calculates adjusted degrees of freedom using the Welch-Satterthwaite equation, maintaining robust Type I error rates when homoscedasticity is violated.",
      "topic": "Parametric Inferential Statistics",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-025",
      "question": "In a One-Way ANOVA table, how is the F-test statistic calculated from the Mean Square Between groups (MSB) and Mean Square Within groups (MSW)?",
      "options": [
        "F = MSB / MSW",
        "F = MSW / MSB",
        "F = MSB * MSW",
        "F = (MSB - MSW) / df_total"
      ],
      "correct": 0,
      "explanation": "The F-ratio is the ratio of between-group variance (treatment effect + error) to within-group variance (pure random error): F = MSB / MSW. If treatment has an effect, MSB significantly exceeds MSW (F >> 1).",
      "topic": "Analysis of Variance (ANOVA)",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-026",
      "question": "After a statistically significant One-Way ANOVA comparing four recombinant yeast strains, which post-hoc test performs all pairwise comparisons while rigorously controlling the family-wise error rate?",
      "options": [
        "Dunnett's test",
        "Tukey's Honestly Significant Difference (HSD) test",
        "Multiple unadjusted Student's t-tests",
        "Mann-Whitney U test without Bonferroni correction"
      ],
      "correct": 1,
      "explanation": "Tukey's HSD test tests all possible pairwise group comparisons while strictly controlling the family-wise Type I error rate using the Studentized range distribution (q).",
      "topic": "Analysis of Variance (ANOVA)",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-027",
      "question": "Which post-hoc multiple comparison procedure is specifically designed to compare several experimental treatment groups against a single untreated control group?",
      "options": [
        "Tukey's HSD test",
        "Scheffe's test",
        "Dunnett's test",
        "Kruskal-Wallis test"
      ],
      "correct": 2,
      "explanation": "Dunnett's test is specifically optimized for comparing multiple active treatment groups against a single control, providing greater statistical power than all-pairwise tests like Tukey's HSD.",
      "topic": "Analysis of Variance (ANOVA)",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-028",
      "question": "In a 2x3 factorial experiment evaluating the effects of Temperature (2 levels) and pH (3 levels) on enzyme yield, what does a statistically significant interaction term (Temperature * pH) mean?",
      "options": [
        "The effect of temperature on enzyme yield depends on the specific pH level",
        "Temperature and pH have identical main effect sizes",
        "Neither temperature nor pH influences enzyme yield",
        "The residual error variance is zero"
      ],
      "correct": 0,
      "explanation": "A significant interaction effect indicates non-additivity: the response to changes in one independent variable depends on the specific setting of the other variable.",
      "topic": "Analysis of Variance (ANOVA)",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-029",
      "question": "What is the non-parametric counterpart to the paired Student's t-test for comparing two related or paired non-normal continuous samples?",
      "options": [
        "Mann-Whitney U test",
        "Wilcoxon signed-rank test",
        "Kruskal-Wallis test",
        "Friedman test"
      ],
      "correct": 1,
      "explanation": "The Wilcoxon signed-rank test ranks the absolute differences between paired observations and assigns the original signs to ranks, testing whether median differences differ from zero without assuming normality.",
      "topic": "Non-Parametric Methods",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-030",
      "question": "When comparing enzyme activities across five independent buffer formulations where data are non-normally distributed, which non-parametric test is the direct alternative to One-Way ANOVA?",
      "options": [
        "Friedman test",
        "Wilcoxon signed-rank test",
        "Kruskal-Wallis one-way analysis of variance by ranks",
        "Fisher's exact test"
      ],
      "correct": 2,
      "explanation": "The Kruskal-Wallis test ranks all pooled observations across k independent groups (k >= 3) to test the null hypothesis that all group medians originate from the same population distribution.",
      "topic": "Non-Parametric Methods",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-031",
      "question": "What non-parametric test is used for analyzing randomized complete block designs or repeated measures across three or more conditions with non-normal data?",
      "options": [
        "Kruskal-Wallis test",
        "Mann-Whitney U test",
        "Two-way factorial ANOVA",
        "Friedman test"
      ],
      "correct": 3,
      "explanation": "The Friedman test is the non-parametric counterpart to repeated measures ANOVA and randomized block designs, ranking observations within each block/subject across treatments.",
      "topic": "Non-Parametric Methods",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-032",
      "question": "Which statistical test is widely considered the most powerful test for evaluating whether a sample of continuous observations comes from a normally distributed population?",
      "options": [
        "Chi-square goodness-of-fit test",
        "Shapiro-Wilk test",
        "Student's t-test",
        "F-test of equality of variances"
      ],
      "correct": 1,
      "explanation": "The Shapiro-Wilk test evaluates the correlation between observed data order statistics and expected normal order statistics, exhibiting superior power over Kolmogorov-Smirnov and Anderson-Darling across diverse sample sizes.",
      "topic": "Normality Testing",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-033",
      "question": "In a 2x2 contingency table evaluating antibiotic resistance in clinical isolates, what is the formula for calculating expected cell frequencies under the null hypothesis of independence?",
      "options": [
        "Expected = (Row Total + Column Total) / 2",
        "Expected = (Observed - Mean)^2 / Variance",
        "Expected = (Row Total * Grand Total) / Column Total",
        "Expected = (Row Total * Column Total) / Grand Total"
      ],
      "correct": 3,
      "explanation": "Under independence, P(Row i and Col j) = P(Row i) * P(Col j). Multiplying by total sample size N yields E_ij = (R_i * C_j) / N.",
      "topic": "Categorical Data Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-034",
      "question": "When analyzing a 2x2 contingency table with very small sample sizes (where one or more expected cell counts are less than 5), which exact test must be used instead of Pearson's Chi-square test?",
      "options": [
        "Fisher's exact test",
        "Yates' continuity correction",
        "Student's t-test",
        "Bartlett's test"
      ],
      "correct": 0,
      "explanation": "When expected frequencies are small (E < 5), Chi-square asymptotic approximations break down. Fisher's exact test calculates the exact hypergeometric probability of observing the table given fixed marginal totals.",
      "topic": "Categorical Data Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-035",
      "question": "In a matched-pair case-control study (e.g., testing diagnostic discordance between two PCR primer sets on the same 100 patient samples), which statistical test analyzes paired binary data?",
      "options": [
        "Pearson's chi-square test of independence",
        "Fisher's exact test",
        "McNemar's test",
        "Mantel-Haenszel test"
      ],
      "correct": 2,
      "explanation": "McNemar's test is specifically designed for paired categorical (binary) data, evaluating discordant pairs (b and c) in a 2x2 table via the statistic (b - c)^2 / (b + c) with 1 degree of freedom.",
      "topic": "Categorical Data Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-036",
      "question": "In an epidemiological cohort study investigating environmental toxin exposure and cancer incidence, the Relative Risk (Risk Ratio, RR) is calculated as:",
      "options": [
        "Odds of disease in cases / Odds of disease in controls",
        "Incidence risk in exposed group / Incidence risk in unexposed group",
        "Number of true positives / Total population",
        "Prevalence in unexposed / Prevalence in exposed"
      ],
      "correct": 1,
      "explanation": "Relative Risk (RR) compares the cumulative incidence of disease among exposed individuals (a / (a + b)) to that among unexposed individuals (c / (c + d)).",
      "topic": "Epidemiological Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-037",
      "question": "In a retrospective case-control study where disease prevalence cannot be calculated directly, which measure of association is appropriate to quantify disease risk?",
      "options": [
        "Relative Risk (RR)",
        "Attributable Risk Fraction",
        "Odds Ratio (OR = (a * d) / (b * c))",
        "Standardized Mortality Ratio"
      ],
      "correct": 2,
      "explanation": "Case-control studies sample subjects based on disease status, so true disease incidence cannot be determined. The exposure odds ratio (OR = (a/b) / (c/d) = ad / bc) estimates relative risk when the disease is rare.",
      "topic": "Epidemiological Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-038",
      "question": "What does a Pearson product-moment correlation coefficient of r = -0.88 indicate about the relationship between two continuous biological variables?",
      "options": [
        "A weak positive non-linear association",
        "That the independent variable causes 88% of the change in the dependent variable",
        "That 88% of the data points fall outside the confidence ellipse",
        "A strong negative linear association where increases in one variable correspond to proportional decreases in the other"
      ],
      "correct": 3,
      "explanation": "Pearson's r ranges from -1.0 to +1.0. A value of -0.88 indicates a strong inverse linear relationship. Correlation does not imply causation.",
      "topic": "Correlation Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-039",
      "question": "When biological data are ranked, ordinal, or contain extreme outliers that distort Pearson's r, which non-parametric correlation coefficient evaluates monotonic relationships?",
      "options": [
        "Spearman's rank correlation coefficient (rho)",
        "Pearson's r",
        "Cohen's kappa",
        "Cronbach's alpha"
      ],
      "correct": 0,
      "explanation": "Spearman's rho calculates the Pearson correlation between the ranks of the data, assessing how well the relationship can be described using a monotonic function without assuming linearity or normality.",
      "topic": "Correlation Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-040",
      "question": "In ordinary least squares (OLS) linear regression (y = beta0 + beta1 * x + epsilon), the regression slope beta1 is mathematically equal to:",
      "options": [
        "Variance(y) / Variance(x)",
        "Covariance(x, y) / (Standard Deviation(x) * Standard Deviation(y))",
        "Covariance(x, y) / Variance(x)",
        "Variance(x) / Covariance(x, y)"
      ],
      "correct": 2,
      "explanation": "The OLS slope estimator minimizes residual sum of squares: beta1 = sum((x_i - x_bar)(y_i - y_bar)) / sum((x_i - x_bar)^2) = Cov(x, y) / Var(x).",
      "topic": "Linear Regression",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-041",
      "question": "Which of the following is NOT a fundamental assumption of ordinary least squares (OLS) linear regression?",
      "options": [
        "Linearity of the relationship between x and the expected value of y",
        "Independence of residual errors across observations",
        "Homoscedasticity (constant variance of residuals across all levels of x)",
        "The independent predictor variable (x) must follow a normal Gaussian distribution"
      ],
      "correct": 3,
      "explanation": "OLS regression requires that the residual errors (epsilon) are normally distributed with mean 0 and constant variance (sigma^2). The predictor variable (x) is considered fixed or known and does NOT need to be normally distributed.",
      "topic": "Linear Regression",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-042",
      "question": "In multiple linear regression, what diagnostic metric assesses severe multicollinearity among predictor variables, with values exceeding 5 or 10 indicating problematic correlation?",
      "options": [
        "Durbin-Watson statistic",
        "Variance Inflation Factor (VIF)",
        "Akaike Information Criterion (AIC)",
        "Cook's distance"
      ],
      "correct": 1,
      "explanation": "The Variance Inflation Factor VIF = 1 / (1 - R_j^2) quantifies how much the variance of an estimated regression coefficient is inflated due to collinearity with other predictors. VIF > 5 or 10 indicates severe multicollinearity.",
      "topic": "Linear Regression",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-043",
      "question": "When modeling a binary outcome variable (e.g., cell death vs survival, coded as 0 and 1), which regression model is standardly employed?",
      "options": [
        "Logistic regression with a logit link function ln(p / (1 - p))",
        "Simple linear regression with ordinary least squares",
        "Polynomial spline regression",
        "Poisson log-linear regression without offset"
      ],
      "correct": 0,
      "explanation": "Logistic regression models log-odds (logit(p) = ln(p/(1-p)) = beta0 + beta1*x) using maximum likelihood estimation, constraining predicted probabilities strictly between 0 and 1.",
      "topic": "Regression Modeling",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-044",
      "question": "Why is non-linear regression preferred over the historical Lineweaver-Burk double reciprocal plot (1/v vs 1/[S]) for determining Km and Vmax in enzyme kinetics?",
      "options": [
        "Lineweaver-Burk cannot calculate Km",
        "Lineweaver-Burk requires substrate concentrations to be negative",
        "Non-linear regression cannot calculate Vmax",
        "Lineweaver-Burk distorts experimental error structures, overweighting low substrate concentration points with high relative errors"
      ],
      "correct": 3,
      "explanation": "Inverting reaction rates (1/v) dramatically compresses high-v points and inflates low-v points, violating homoscedasticity. Non-linear least-squares fitting of the un-transformed Michaelis-Menten equation provides unbiased parameter estimates.",
      "topic": "Enzyme Kinetics Modeling",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-045",
      "question": "In a clinical ELISA screening assay, what does the Positive Predictive Value (PPV) represent?",
      "options": [
        "The probability that a patient who tests positive truly has the disease: TP / (TP + FP)",
        "The probability that a diseased patient tests positive: TP / (TP + FN)",
        "The probability that a healthy individual tests negative: TN / (TN + FP)",
        "The overall proportion of correct test results: (TP + TN) / Total"
      ],
      "correct": 0,
      "explanation": "PPV = TP / (TP + FP) measures the probability of disease given a positive test result. Unlike sensitivity and specificity, PPV depends heavily on disease prevalence in the population tested.",
      "topic": "Diagnostic Screening",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-046",
      "question": "If the prevalence of a rare genetic mutation drops from 10% to 0.1% in a screened cohort, how do the sensitivity, specificity, and Positive Predictive Value (PPV) of a diagnostic assay respond?",
      "options": [
        "Sensitivity increases while PPV remains constant",
        "Sensitivity and specificity remain largely unchanged, but PPV decreases dramatically",
        "Specificity drops to zero while PPV increases",
        "All three metrics decrease proportionally"
      ],
      "correct": 1,
      "explanation": "Sensitivity and specificity are inherent test characteristics independent of prevalence. PPV = (Sensitivity * Prevalence) / [(Sensitivity * Prevalence) + ((1 - Specificity) * (1 - Prevalence))]. When prevalence drops, false positives rapidly outnumber true positives, slashing PPV.",
      "topic": "Diagnostic Screening",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-047",
      "question": "What is the formal definition of the Positive Likelihood Ratio (LR+) of a diagnostic test?",
      "options": [
        "Specificity / (1 - Sensitivity)",
        "(1 - Sensitivity) / Specificity",
        "Sensitivity / (1 - Specificity)",
        "True Positives / False Negatives"
      ],
      "correct": 2,
      "explanation": "LR+ = Sensitivity / (1 - Specificity) = TPR / FPR. It quantifies how much more likely a positive test result is in individuals with the disease compared to those without the disease.",
      "topic": "Diagnostic Screening",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-048",
      "question": "An Area Under the ROC Curve (AUC-ROC) of 0.50 indicates that the diagnostic classifier:",
      "options": [
        "Has diagnostic accuracy equivalent to random chance (no discriminatory power)",
        "Has perfect diagnostic discrimination with zero false positives",
        "Correctly identifies 50% of healthy patients",
        "Has an error rate of 100%"
      ],
      "correct": 0,
      "explanation": "An AUC-ROC of 1.0 represents a perfect test; an AUC-ROC of 0.50 corresponds to the diagonal line of chance, meaning the test cannot discriminate between diseased and non-diseased individuals.",
      "topic": "ROC Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-049",
      "question": "In genome-wide association studies (GWAS) testing 1,000,000 independent SNPs, what is the standard Bonferroni-corrected genome-wide significance threshold for alpha = 0.05?",
      "options": [
        "p < 0.05",
        "p < 5 x 10^-8 (0.05 / 1,000,000)",
        "p < 0.001",
        "p < 5 x 10^-5"
      ],
      "correct": 1,
      "explanation": "The Bonferroni correction sets alpha_adjusted = alpha / m. For m = 1,000,000 tests and alpha = 0.05, alpha_adjusted = 0.05 / 10^6 = 5 x 10^-8, which is the international standard GWAS significance threshold.",
      "topic": "Multiple Hypothesis Testing",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-050",
      "question": "In the Benjamini-Hochberg FDR control procedure, how are raw p-values evaluated after being sorted in ascending order (p_(1) <= p_(2) <= ... <= p_(m))?",
      "options": [
        "Declare significant any test where p_(k) < alpha / m",
        "Multiply each p-value by k and declare significant if product > 0.05",
        "Find the largest rank k such that p_(k) <= (k / m) * alpha, and declare all hypotheses 1 through k significant",
        "Reject all hypotheses whose p-values exceed alpha / 2"
      ],
      "correct": 2,
      "explanation": "The Benjamini-Hochberg procedure ranks p-values from smallest to largest and identifies the largest index k where p_(k) <= (k/m) * Q. Hypotheses with rank 1 to k are rejected, bounding FDR at Q.",
      "topic": "Multiple Hypothesis Testing",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-051",
      "question": "Which statistical hypothesis test is standardly used to compare two Kaplan-Meier survival curves to determine if survival times differ significantly between treatment cohorts?",
      "options": [
        "Student's two-sample t-test",
        "Pearson's chi-square test with 2 degrees of freedom",
        "Paired Wilcoxon test",
        "Log-rank test (Mantel-Cox test)"
      ],
      "correct": 3,
      "explanation": "The log-rank test is a non-parametric test that compares observed deaths at each unique failure event time point against expected deaths under the null hypothesis of equal hazard rates across groups.",
      "topic": "Survival Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-052",
      "question": "In survival analysis, what is the key defining feature of Cox proportional hazards regression?",
      "options": [
        "It assumes survival times strictly follow a Weibull distribution",
        "It is a semi-parametric model that estimates covariate hazard ratios without requiring any parametric assumption about the baseline hazard function",
        "It cannot accommodate continuous clinical covariates",
        "It requires complete follow-up without any censored observations"
      ],
      "correct": 1,
      "explanation": "Cox regression models hazard as h(t) = h_0(t) * exp(beta * x). It leaves the baseline hazard h_0(t) unspecified (non-parametric) while estimating covariate effect sizes beta via partial likelihood (parametric), making it semi-parametric.",
      "topic": "Survival Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-053",
      "question": "In a preclinical animal survival study, what does 'right-censoring' mean?",
      "options": [
        "The event occurred prior to the animal being enrolled in the study",
        "The animal died immediately upon treatment injection",
        "Data were recorded in the right-hand column of the spreadsheet",
        "The exact event time is unknown because the animal was still alive when the study ended or was lost to follow-up"
      ],
      "correct": 3,
      "explanation": "Right-censoring occurs when an individual's follow-up ends before the event occurs (e.g., study terminates, subject withdraws). The true survival time is only known to be at least as long as the observed follow-up time.",
      "topic": "Survival Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-054",
      "question": "What are the three foundational principles of scientific experimental design established by Sir Ronald Fisher?",
      "options": [
        "Replication, Randomization, and Local Control (Blocking)",
        "Hypothesis, Theory, and Law",
        "Precision, Accuracy, and Linearity",
        "Sample size, Effect size, and P-value"
      ],
      "correct": 0,
      "explanation": "Fisher established that valid experimental design requires replication (estimating experimental error), randomization (eliminating systematic bias/confounding), and local control/blocking (reducing extraneous variation).",
      "topic": "Experimental Design",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-055",
      "question": "Which experimental design arranges treatments in a square grid of rows and columns to simultaneously block two separate sources of nuisance variation (e.g., operator and day)?",
      "options": [
        "Completely Randomized Design (CRD)",
        "Randomized Complete Block Design (RCBD)",
        "Latin Square Design",
        "Split-Plot Design"
      ],
      "correct": 2,
      "explanation": "A Latin Square design controls for two independent gradient sources of nuisance heterogeneity (represented as rows and columns) by ensuring each treatment appears exactly once in each row and once in each column.",
      "topic": "Experimental Design",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-056",
      "question": "In experimental power analysis, what is Cohen's d used to quantify?",
      "options": [
        "The p-value of an ANOVA test",
        "Standardized effect size, defined as the difference between two group means divided by the pooled standard deviation",
        "The degrees of freedom in a contingency table",
        "The ratio of false positives to false negatives"
      ],
      "correct": 1,
      "explanation": "Cohen's d = (mu1 - mu2) / s_pooled expresses the magnitude of experimental difference in units of standard deviations: d = 0.2 (small), 0.5 (medium), and 0.8 (large).",
      "topic": "Power & Sample Size",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-057",
      "question": "To double the statistical precision (i.e., cut the standard error of the mean SEM in half), by what factor must the experimental sample size n be increased?",
      "options": [
        "2-fold increase",
        "8-fold increase",
        "4-fold increase",
        "16-fold increase"
      ],
      "correct": 2,
      "explanation": "SEM = s / sqrt(n). Because sample size enters the denominator as a square root, cutting SEM in half requires quadrupling n (sqrt(4) = 2).",
      "topic": "Power & Sample Size",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-058",
      "question": "According to Bayes' Theorem, what does the 'Posterior Probability' P(A|B) represent?",
      "options": [
        "The unconditional baseline probability of event A before new evidence",
        "The probability of observing evidence B regardless of event A",
        "The likelihood of B given A divided by sample variance",
        "The updated probability of event A occurring given that event B has been observed"
      ],
      "correct": 3,
      "explanation": "Bayes' theorem P(A|B) = [P(B|A) * P(A)] / P(B) calculates the posterior probability of hypothesis A after observing evidence B by multiplying prior probability P(A) by likelihood P(B|A), normalized by evidence probability P(B).",
      "topic": "Probability Theory",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-059",
      "question": "For a perfectly standard normal Gaussian distribution (Z ~ N(0, 1)), what percentage of the total area under the curve lies between Z = -1.96 and Z = +1.96?",
      "options": [
        "Exactly 95.0%",
        "68.3%",
        "90.0%",
        "99.7%"
      ],
      "correct": 0,
      "explanation": "In standard normal distribution tables, the central area bounded by Z = +/-1.96 corresponds to exactly 95.0% of the distribution (2.5% in each tail), forming the foundation of 95% confidence intervals.",
      "topic": "Continuous Distributions",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-060",
      "question": "How does Student's t-distribution compare geometrically to the standard normal Z distribution for small sample sizes?",
      "options": [
        "It is skewed to the right with zero variance",
        "It is identical to the normal distribution regardless of sample size",
        "It has heavier, fatter tails and lower peak, reflecting added uncertainty from estimating the population standard deviation from a small sample",
        "It is strictly bounded between -1.0 and +1.0"
      ],
      "correct": 2,
      "explanation": "Because sample variance s^2 is an estimate of sigma^2, Student's t-distribution exhibits greater dispersion (heavier tails) at small degrees of freedom. As df -> infinity, Student's t converges to the standard normal Z distribution.",
      "topic": "Continuous Distributions",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-061",
      "question": "If a 95% confidence interval for the difference between a novel recombinant drug mean yield and standard mean yield is [-1.2 g/L, +4.8 g/L], what conclusion should be drawn at alpha = 0.05?",
      "options": [
        "The novel drug produces a statistically significant superior yield (p < 0.05)",
        "The experiment has committed a Type II error of 95%",
        "The null hypothesis must be definitively accepted as proven true",
        "The difference is NOT statistically significant because the interval includes zero"
      ],
      "correct": 3,
      "explanation": "When a 95% confidence interval for a difference between two means includes zero (the null value), the corresponding two-tailed hypothesis test fails to reject the null hypothesis at alpha = 0.05.",
      "topic": "Confidence Intervals",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-062",
      "question": "In analytical laboratory quality control, which Westgard rule is triggered when two consecutive control measurements exceed the mean by more than 2 standard deviations on the same side (+2s or -2s)?",
      "options": [
        "1_3s rule (indicates random error)",
        "2_2s rule (indicates systematic error)",
        "R_4s rule",
        "4_1s rule"
      ],
      "correct": 1,
      "explanation": "The 2_2s Westgard rule rejects an analytical run when two consecutive QC runs exceed +2s or -2s, specifically signaling systematic error (bias or calibration drift).",
      "topic": "Quality Control & Validation",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-063",
      "question": "What visual chart plots daily clinical laboratory quality control values over time against target mean and +/-1s, +/-2s, and +/-3s warning/action limits?",
      "options": [
        "Levey-Jennings chart",
        "Volcano plot",
        "Ramachandran plot",
        "Manhattan plot"
      ],
      "correct": 0,
      "explanation": "Levey-Jennings control charts plot daily or batch control run values chronologically against mean and standard deviation limits to detect instrument drift, trends, and precision shifts in biotech labs.",
      "topic": "Quality Control & Validation",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-064",
      "question": "In a genome-wide association study (GWAS), what type of graphical plot displays chromosomal genomic coordinates on the x-axis and -log10(p-value) on the y-axis?",
      "options": [
        "Volcano plot",
        "Scree plot",
        "Forest plot",
        "Manhattan plot"
      ],
      "correct": 3,
      "explanation": "A Manhattan plot plots physical chromosomal positions along the horizontal axis against association significance (-log10 p-value) on the vertical axis, where significant peaks resemble city skyscrapers.",
      "topic": "High-Throughput Omics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-065",
      "question": "In a meta-analysis combining effect sizes from multiple independent clinical trials, which graphical display shows individual study effect sizes with confidence intervals alongside the pooled summary estimate?",
      "options": [
        "Forest plot",
        "Funnel plot",
        "Bland-Altman plot",
        "Quantile-Quantile (Q-Q) plot"
      ],
      "correct": 0,
      "explanation": "A forest plot displays point estimates (squares with area proportional to study weight) and confidence intervals (horizontal whiskers) for each trial, ending with a pooled diamond reflecting the meta-analytic weighted average.",
      "topic": "Meta-Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-066",
      "question": "What diagnostic scatter plot is evaluated in systematic reviews and meta-analyses to detect potential publication bias?",
      "options": [
        "Forest plot",
        "Funnel plot",
        "ROC curve",
        "Box-and-whisker plot"
      ],
      "correct": 1,
      "explanation": "A funnel plot plots study effect size against a measure of precision (e.g., standard error or sample size). In the absence of publication bias, points form a symmetrical inverted funnel; asymmetry suggests selective non-publication of small studies with non-significant results.",
      "topic": "Meta-Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-067",
      "question": "When comparing a newly developed rapid antigen biosensor against an established gold-standard clinical assay using continuous concentration measurements, which graphical method plots the difference between the two methods against their mean?",
      "options": [
        "Pearson correlation scatter plot",
        "Receiver Operating Characteristic curve",
        "Bland-Altman plot (difference plot)",
        "Normal quantile plot"
      ],
      "correct": 2,
      "explanation": "Bland-Altman plots (difference vs mean) quantify agreement between two clinical measurement methods, evaluating systematic bias (mean difference) and 95% Limits of Agreement (mean +/- 1.96 * SD_diff) without confusing correlation with agreement.",
      "topic": "Assay Agreement",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-068",
      "question": "In Principal Component Analysis (PCA), what does a 'Scree Plot' visually depict to assist the analyst in choosing how many principal components to retain?",
      "options": [
        "The eigenvalues (or proportion of explained variance) plotted in descending order against component number",
        "The pairwise correlations between all original biological variables",
        "The distribution of residual errors across experimental replicates",
        "The survival probability over time for each cluster"
      ],
      "correct": 0,
      "explanation": "A scree plot displays eigenvalues associated with each principal component in decreasing order. The 'elbow' or inflection point indicates where adding further components yields diminishing explanatory returns.",
      "topic": "Multivariate Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-069",
      "question": "According to Kaiser's criterion, how many principal components should be retained in a PCA conducted on a standardized correlation matrix?",
      "options": [
        "Exactly 2 components regardless of eigenvalues",
        "Only components with eigenvalues greater than 1.0 (lambda > 1)",
        "All components whose cumulative variance is under 50%",
        "Only components whose eigenvalues equal zero"
      ],
      "correct": 1,
      "explanation": "Kaiser's rule retains principal components with eigenvalues greater than 1.0, meaning the component accounts for at least as much variance as a single standardized original variable.",
      "topic": "Multivariate Statistics",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-070",
      "question": "Which hierarchical clustering linkage criterion defines the distance between two clusters as the maximum distance between any single point in cluster A and any single point in cluster B?",
      "options": [
        "Single linkage (minimum linkage)",
        "Average linkage (UPGMA)",
        "Complete linkage (maximum linkage)",
        "Centroid linkage"
      ],
      "correct": 2,
      "explanation": "Complete linkage defines cluster distance as the greatest dissimilarity between any member of cluster A and any member of cluster B, producing compact, tightly bound, spherical clusters.",
      "topic": "Multivariate Clustering",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-071",
      "question": "In computational biostatistics, what is the core procedure of the 'Bootstrap' method for estimating standard errors and confidence intervals?",
      "options": [
        "Randomly reassigning group labels without replacement (permutation test)",
        "Generating purely synthetic numbers from a theoretical Poisson distribution",
        "Dividing the dataset into exactly two equal halves",
        "Drawing repeated random pseudo-samples of size n WITH replacement from the original dataset"
      ],
      "correct": 3,
      "explanation": "Efron's non-parametric bootstrap resamples the observed sample of size n with replacement thousands of times, computing the statistic of interest on each pseudo-sample to construct empirical sampling distributions.",
      "topic": "Statistical Resampling",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-072",
      "question": "What is the primary difference between a Permutation Test and a Bootstrap test?",
      "options": [
        "Permutation tests require data normality whereas bootstrap does not",
        "Permutation tests resample WITHOUT replacement by shuffling group labels to test null hypotheses; Bootstrap resamples WITH replacement to estimate parameter uncertainty",
        "Bootstrap tests calculate exact p-values while permutation tests calculate confidence intervals only",
        "Permutation tests can only be applied to sample sizes larger than 10,000"
      ],
      "correct": 1,
      "explanation": "Permutation tests shuffle condition labels across pooled observations without replacement under the null hypothesis of exchangeability to obtain exact null distributions. Bootstrap samples with replacement to estimate standard errors and confidence intervals.",
      "topic": "Statistical Resampling",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-073",
      "question": "In a Quantile-Quantile (Q-Q) plot used to check normality assumptions, what visual pattern indicates that the observed biological sample conforms closely to a normal distribution?",
      "options": [
        "The points form a horizontal line parallel to the x-axis",
        "The points display an inverted U-shaped parabola",
        "The points cluster tightly at the origin (0,0)",
        "The plotted data points fall along a straight diagonal 45-degree reference line"
      ],
      "correct": 3,
      "explanation": "A normal Q-Q plot compares observed sample quantiles against theoretical standard normal quantiles. If the sample is normally distributed, the points align linearly along the diagonal reference line.",
      "topic": "Goodness of Fit",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-074",
      "question": "If two biological mutational events A and B are mutually exclusive (disjoint), what is the joint probability of both events occurring simultaneously, P(A and B)?",
      "options": [
        "0.0",
        "P(A) * P(B)",
        "P(A) + P(B)",
        "1.0"
      ],
      "correct": 0,
      "explanation": "Mutually exclusive events cannot happen at the same time. Therefore, their intersection is empty and P(A and B) = 0. In contrast, if they are independent, P(A and B) = P(A) * P(B).",
      "topic": "Probability Theory",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-075",
      "question": "What continuous probability distribution models the elapsed time between consecutive independent Poisson events occurring at constant average rate lambda?",
      "options": [
        "Weibull distribution",
        "Binomial distribution",
        "Exponential distribution",
        "Student's t distribution"
      ],
      "correct": 2,
      "explanation": "The exponential distribution with parameter lambda models waiting times between independent Poisson events. It possesses the unique 'memoryless' property: P(X > s + t | X > s) = P(X > t).",
      "topic": "Probability Distributions",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-076",
      "question": "If an experiment consists of sampling without replacement from a finite batch of recombinant plasmids containing known numbers of successful constructs and empty vectors, what discrete distribution calculates exact probabilities?",
      "options": [
        "Binomial distribution",
        "Hypergeometric distribution",
        "Geometric distribution",
        "Poisson distribution"
      ],
      "correct": 1,
      "explanation": "The Hypergeometric distribution models successes in draws from a finite population without replacement (where trials are dependent and probability changes after each draw), unlike the Binomial distribution which assumes constant probability (with replacement).",
      "topic": "Discrete Distributions",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-077",
      "question": "A p-value obtained from a hypothesis test is formally defined as:",
      "options": [
        "The probability that the null hypothesis is true",
        "The probability that the alternative hypothesis is false",
        "The probability of observing a test statistic as extreme as, or more extreme than, the observed value, assuming the null hypothesis is true",
        "The probability that the experiment was affected by pipetting error"
      ],
      "correct": 2,
      "explanation": "Under frequentist statistics, a p-value is P(Data >= observed | H0 is true). It does NOT represent the probability that H0 is true (which would require Bayesian posterior probability).",
      "topic": "Hypothesis Testing Principles",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-078",
      "question": "In a positively (right-) skewed distribution of viral loads, what is the typical relative ordering of the three common measures of central tendency?",
      "options": [
        "Mean < Median < Mode",
        "Median < Mode < Mean",
        "Mean = Median = Mode",
        "Mode < Median < Mean"
      ],
      "correct": 3,
      "explanation": "In right-skewed distributions, extreme large values pull the arithmetic mean toward the long right tail, while the median is less affected and the mode remains at the peak: Mode < Median < Mean.",
      "topic": "Descriptive Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-079",
      "question": "What robust measure of statistical dispersion is defined as the difference between the 75th percentile (Q3) and 25th percentile (Q1) of a dataset?",
      "options": [
        "Interquartile Range (IQR)",
        "Standard deviation",
        "Range (Maximum - Minimum)",
        "Mean Absolute Deviation"
      ],
      "correct": 0,
      "explanation": "The Interquartile Range (IQR = Q3 - Q1) encompasses the middle 50% of ranked observations and is highly resistant to extreme outliers, making it ideal for non-normal distributions.",
      "topic": "Descriptive Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-080",
      "question": "When testing whether two independent biological populations have equal variances (homogeneity of variances), which statistical test is most robust to departures from normality?",
      "options": [
        "Bartlett's test",
        "Standard F-test of two variances",
        "Levene's test (using median / Brown-Forsythe test)",
        "Student's t-test"
      ],
      "correct": 2,
      "explanation": "Bartlett's test is notoriously sensitive to violations of normality. Levene's test (especially using deviations from the group median, known as the Brown-Forsythe test) is robust against non-normal distributions.",
      "topic": "Parametric Inferential Statistics",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-081",
      "question": "In an analysis of variance (ANOVA), what does the coefficient of partial eta-squared (partial eta^2) quantify?",
      "options": [
        "The exact p-value of the F-test",
        "The probability of a Type I error in post-hoc tests",
        "The degrees of freedom of the error term",
        "The proportion of variance explained by a specific factor after excluding other model effects (effect size)"
      ],
      "correct": 3,
      "explanation": "Partial eta-squared (SS_effect / (SS_effect + SS_error)) is a widely used effect size metric in ANOVA models that measures the proportion of total variance attributable to a specific treatment effect.",
      "topic": "Parametric Inferential Statistics",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-082",
      "question": "What diagnostic measure identifies individual regression data points that exert disproportionate leverage and influence over estimated regression coefficients?",
      "options": [
        "Akaike Information Criterion (AIC)",
        "Cook's distance",
        "Durbin-Watson statistic",
        "Pearson correlation coefficient"
      ],
      "correct": 1,
      "explanation": "Cook's distance combines leverage (distance of x from mean) and residual size to quantify how much all fitted values would change if a specific observation were omitted from the regression model.",
      "topic": "Regression Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-083",
      "question": "In continuous bioreactor monitoring time-series data, which statistical test detects first-order autocorrelation among regression residual errors?",
      "options": [
        "Durbin-Watson test",
        "Shapiro-Wilk test",
        "Levene's test",
        "Kruskal-Wallis test"
      ],
      "correct": 0,
      "explanation": "The Durbin-Watson statistic d tests whether consecutive regression residuals exhibit serial correlation (d ~ 2 indicates no autocorrelation; d < 2 indicates positive serial correlation).",
      "topic": "Time-Series & Autocorrelation",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-084",
      "question": "When comparing multiple competing non-linear kinetic models of differing parameter complexity, why is the Akaike Information Criterion (AIC) preferred over raw R^2?",
      "options": [
        "AIC requires models to have equal numbers of parameters",
        "AIC is only applicable to linear models with R^2 > 0.99",
        "AIC completely ignores residual sum of squares",
        "AIC balances goodness-of-fit against a penalty for each additional estimated model parameter, preventing overfitting"
      ],
      "correct": 3,
      "explanation": "AIC = 2k - 2*ln(L), where k is the number of estimated parameters and L is model likelihood. It rewards goodness of fit while explicitly penalizing over-parameterization, guarding against overfitted models.",
      "topic": "Model Selection",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-085",
      "question": "In a 2x2 contingency table test of independence, how many degrees of freedom (df) are available?",
      "options": [
        "1 (df = (2 - 1) * (2 - 1) = 1)",
        "2",
        "4",
        "3"
      ],
      "correct": 0,
      "explanation": "For an r x c contingency table, degrees of freedom df = (r - 1) * (c - 1). For a 2x2 table, df = (2 - 1) * (2 - 1) = 1.",
      "topic": "Categorical Data Analysis",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-086",
      "question": "When calculating Pearson's Chi-square statistic for a 2x2 table with small-to-moderate expected counts, Yates' continuity correction adjusts the formula by:",
      "options": [
        "Dividing all observed counts by 2",
        "Subtracting 0.5 from the absolute difference between observed and expected frequencies |O - E|",
        "Multiplying the expected frequencies by the total sample size",
        "Adding 1 to every empty cell"
      ],
      "correct": 1,
      "explanation": "Because the continuous Chi-square distribution approximates a discrete binomial distribution, Yates' correction subtracts 0.5 from |O - E| before squaring, preventing overestimation of significance in 2x2 tables.",
      "topic": "Categorical Data Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-087",
      "question": "What is the Negative Predictive Value (NPV) of a diagnostic assay formally defined as?",
      "options": [
        "The probability that a diseased patient tests negative: FN / (TP + FN)",
        "The ratio of false negatives to true negatives",
        "The probability that a patient who tests negative is truly disease-free: TN / (TN + FN)",
        "True Negatives / Total diseased patients"
      ],
      "correct": 2,
      "explanation": "NPV = TN / (TN + FN) represents the probability that an individual with a negative test result is truly healthy.",
      "topic": "Diagnostic Screening",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-088",
      "question": "In clinical trial reporting, the Number Needed to Treat (NNT) is mathematically defined as the reciprocal of:",
      "options": [
        "Absolute Risk Reduction (ARR): NNT = 1 / ARR",
        "Relative Risk Reduction (RRR)",
        "Odds Ratio (OR)",
        "Hazard Ratio (HR)"
      ],
      "correct": 0,
      "explanation": "The Number Needed to Treat (NNT = 1 / |Risk_control - Risk_treated|) indicates the average number of patients who must receive a treatment to prevent one additional adverse outcome.",
      "topic": "Epidemiological Statistics",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-089",
      "question": "In bioprocess optimization experiments, what statistical methodology uses fractional factorial designs and polynomial surface fitting to discover optimal operating conditions (e.g., pH, temperature, agitation)?",
      "options": [
        "One-factor-at-a-time (OFAT) testing",
        "Response Surface Methodology (RSM, e.g., Box-Behnken or Central Composite Design)",
        "Simple linear regression",
        "Student's t-testing"
      ],
      "correct": 1,
      "explanation": "Response Surface Methodology (RSM) combines mathematical design matrices (Central Composite Design, Box-Behnken) and second-order polynomial modeling to efficiently map multi-variable response topographies and identify global optima with minimal experimental runs.",
      "topic": "Experimental Design",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-090",
      "question": "What is the main statistical hazard of using the traditional 'One-Factor-At-A-Time' (OFAT) experimental approach compared to a factorial experimental design?",
      "options": [
        "OFAT requires too many experimental replicates",
        "OFAT always produces negative p-values",
        "OFAT cannot detect interaction effects between independent experimental factors",
        "OFAT cannot calculate standard deviations"
      ],
      "correct": 2,
      "explanation": "By varying only one factor while holding all others constant, OFAT fails to explore the multi-dimensional parameter space and is completely blind to interactions where the optimal setting of factor A depends on factor B.",
      "topic": "Experimental Design",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-091",
      "question": "Which supervised statistical learning algorithm identifies linear combinations of continuous biological features that maximize the separation between two or more pre-defined experimental classes?",
      "options": [
        "Principal Component Analysis (PCA)",
        "K-means clustering",
        "Hierarchical clustering",
        "Linear Discriminant Analysis (LDA)"
      ],
      "correct": 3,
      "explanation": "Unlike PCA (unsupervised), Linear Discriminant Analysis (LDA) is a supervised method that finds projection axes maximizing between-class scatter relative to within-class scatter (Fisher's criterion).",
      "topic": "Multivariate Classification",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-092",
      "question": "In machine learning validation of biotechnology diagnostic models, what cross-validation strategy partitions data into k equal folds, training on k-1 folds and testing on the remaining fold iteratively?",
      "options": [
        "Leave-one-out bootstrap",
        "k-fold cross-validation",
        "Monte Carlo permutation",
        "Poisson thinning"
      ],
      "correct": 1,
      "explanation": "k-fold cross-validation divides the sample into k subsets. In each iteration, k-1 folds train the model and the held-out fold evaluates out-of-sample performance, reducing optimistic bias from training on the test set.",
      "topic": "Resampling Statistics",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-093",
      "question": "In survival analysis, what does a Hazard Ratio (HR) of 0.40 for a novel cancer biologic compared to placebo indicate?",
      "options": [
        "Patients receiving the biologic live exactly 40 months longer",
        "The biologic is 40% ineffective",
        "The overall survival probability at year 5 is exactly 40%",
        "At any given point in time, patients receiving the biologic have a 60% lower rate of disease progression or death compared to placebo"
      ],
      "correct": 3,
      "explanation": "A Hazard Ratio HR = 0.40 means the treated cohort experiences 40% of the hazard (rate of event occurrence per unit time) of the control cohort, representing a (1 - 0.40) = 60% relative reduction in hazard rate.",
      "topic": "Survival Analysis",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-094",
      "question": "What is the key distinction between Family-Wise Error Rate (FWER) and False Discovery Rate (FDR)?",
      "options": [
        "FWER controls the probability of making at least ONE false positive across all tests; FDR controls the expected PROPORTION of false positives among all declared discoveries",
        "FWER applies only to RNA-Seq data whereas FDR applies only to clinical trials",
        "FWER allows more false positives than FDR",
        "FDR cannot adjust p-values"
      ],
      "correct": 0,
      "explanation": "Controlling FWER (e.g. Bonferroni: P(V >= 1) <= alpha) is very strict, often sacrificing statistical power. Controlling FDR (e.g. Benjamini-Hochberg: E[V / R] <= Q) tolerates a small fraction of false positives among discoveries, dramatically increasing power for omics experiments.",
      "topic": "Multiple Testing Correction",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-095",
      "question": "In John Storey's q-value framework for genome-wide discoveries, what does a q-value of 0.02 assigned to a differentially expressed gene indicate?",
      "options": [
        "The probability that the gene is not expressed in any tissue is 2%",
        "There is a 98% chance that the gene is a false discovery",
        "If this gene is declared significant, there is an expected 2% false discovery rate among all features called significant at this threshold",
        "The raw p-value is guaranteed to equal 0.02"
      ],
      "correct": 2,
      "explanation": "The q-value is the FDR analog of the p-value. A q-value of 0.02 means that among all genes with q-values <= 0.02, approximately 2% are expected to be false positives.",
      "topic": "Multiple Testing Correction",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-096",
      "question": "In statistics, what distribution arises from summing the squares of k independent standard normal random variables (Z_1^2 + Z_2^2 + ... + Z_k^2)?",
      "options": [
        "Student's t distribution with k degrees of freedom",
        "F-distribution with k and 1 degrees of freedom",
        "Standard normal distribution",
        "Chi-square distribution with k degrees of freedom"
      ],
      "correct": 3,
      "explanation": "By mathematical definition, the sum of k squared independent standard normal variables Z_i ~ N(0, 1) follows a Chi-square distribution with k degrees of freedom.",
      "topic": "Continuous Distributions",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-097",
      "question": "In statistics, what probability distribution is defined as the ratio of two independent Chi-square random variables, each divided by its respective degrees of freedom?",
      "options": [
        "Snedecor's F-distribution",
        "Student's t distribution",
        "Gamma distribution",
        "Beta distribution"
      ],
      "correct": 0,
      "explanation": "An F-distribution variable F = (chi_1^2 / d1) / (chi_2^2 / d2) is the ratio of two scaled independent Chi-square variables, serving as the basis for variance ratio tests and ANOVA F-tests.",
      "topic": "Continuous Distributions",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-098",
      "question": "What parameter estimation method identifies parameter values that maximize the joint probability density function of observing the collected experimental sample data?",
      "options": [
        "Ordinary least squares (OLS)",
        "Maximum Likelihood Estimation (MLE)",
        "Method of percentiles",
        "Jackknife estimation"
      ],
      "correct": 1,
      "explanation": "Maximum Likelihood Estimation constructs the likelihood function L(theta | x) = prod(f(x_i | theta)) and determines parameter values theta_hat that maximize L (or log-likelihood ln L), yielding asymptotically efficient and consistent estimators.",
      "topic": "Point Estimation",
      "difficulty": "Hard"
    },
    {
      "id": "STAT-099",
      "question": "In bioanalytical assay validation according to ICH Q2 guidelines, what is the 'Limit of Detection' (LOD) traditionally defined as?",
      "options": [
        "The highest concentration that maintains linear optical absorbance",
        "The concentration where sensitivity equals 100%",
        "The lowest concentration of analyte that can be reliably distinguished from analytical background noise, typically calculated as 3.3 * (SD_blank / Slope)",
        "The concentration calculated as 10 * (SD_blank / Slope)"
      ],
      "correct": 2,
      "explanation": "ICH guidelines define LOD as 3.3 * sigma / S (signal-to-noise ratio ~ 3:1), whereas the Limit of Quantitation (LOQ), where precision and accuracy are validated, is defined as 10 * sigma / S (signal-to-noise ratio ~ 10:1).",
      "topic": "Assay Validation",
      "difficulty": "Medium"
    },
    {
      "id": "STAT-100",
      "question": "In bioanalytical method validation, what is the fundamental distinction between 'Accuracy' and 'Precision'?",
      "options": [
        "Accuracy refers to reproducibility, while Precision refers to truth",
        "Accuracy is measured by coefficient of variation, while Precision is measured by percent recovery",
        "There is no scientific difference; the terms are exact synonyms",
        "Accuracy reflects proximity of test results to the true reference value (lack of bias); Precision reflects reproducibility among independent test results (lack of random scatter)"
      ],
      "correct": 3,
      "explanation": "Accuracy describes closeness of agreement between observed mean and true/nominal parameter (quantified by % recovery or bias). Precision describes closeness of agreement between repeated independent measurements under stipulated conditions (quantified by SD or %CV).",
      "topic": "Assay Validation",
      "difficulty": "Medium"
    }
  ]
};
