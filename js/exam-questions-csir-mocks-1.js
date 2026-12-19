/**
 * ==============================================================================
 * BioBuddy - CSIR-UGC NET Life Sciences Part A Mock Bank 1
 * File: js/exam-questions-csir-mocks-1.js
 *
 * 150 Original CSIR-UGC NET Part A (General Aptitude & Reasoning) Questions
 * IDs: CSIR_NET_MOCK_A_001 to CSIR_NET_MOCK_A_150
 * ==============================================================================
 */

'use strict';

function q(id, difficulty, topic, question, options, correct, explanation) {
  return {
    id,
    exam: 'CSIR_NET',
    year: 2025,
    session: 'Mock Bank',
    paper: 'CSIR-UGC NET Life Sciences',
    part: 'Part A',
    section: 'Part A',
    unitId: 'part-a',
    unitCode: 'Part A',
    unitTitle: 'General Aptitude & Reasoning',
    type: 'MCQ',
    marks: 2,
    negativeMarks: 0.5,
    difficulty,
    topic,
    question,
    options,
    correct,
    explanation,
    source: 'Original BioBuddy Mock Bank - CSIR NET Part A',
    verificationStatus: 'original_practice',
    entitlement: 'free'
  };
}

module.exports = [
  // ==================== 1. QUANTITATIVE REASONING (001 - 018) ====================
  q(
    'CSIR_NET_MOCK_A_001',
    'Easy',
    'Quantitative Reasoning',
    'A bacterial culture doubles in mass every 20 minutes. If the initial mass is 5 mg, what will its mass be after 2 hours?',
    ['160 mg', '320 mg', '640 mg', '80 mg'],
    1,
    '2 hours = 120 minutes, which contains 120 / 20 = 6 doubling periods. Final mass = 5 * 2^6 = 5 * 64 = 320 mg.'
  ),
  q(
    'CSIR_NET_MOCK_A_002',
    'Easy',
    'Quantitative Reasoning',
    'If 35% of a number exceeds 20% of the same number by 45, what is the number?',
    ['250', '300', '350', '400'],
    1,
    'Let the number be x. Then (0.35 - 0.20)x = 45, so 0.15x = 45, giving x = 45 / 0.15 = 300.'
  ),
  q(
    'CSIR_NET_MOCK_A_003',
    'Moderate',
    'Quantitative Reasoning',
    'A 60-litre solution of ethanol and water contains 30% ethanol by volume. How many litres of pure ethanol must be added to make the concentration 50%?',
    ['18 L', '20 L', '24 L', '30 L'],
    2,
    'Initial ethanol = 0.30 * 60 = 18 L; water = 42 L. For 50% ethanol, ethanol must equal water (42 L). Thus, 42 - 18 = 24 L of pure ethanol must be added.'
  ),
  q(
    'CSIR_NET_MOCK_A_004',
    'Moderate',
    'Quantitative Reasoning',
    'The average weight of 12 mice in a cage is 25 g. When a 13th mouse is added, the average weight increases by 1.5 g. What is the weight of the 13th mouse?',
    ['43.0 g', '44.5 g', '45.0 g', '46.5 g'],
    1,
    'Total weight of 12 mice = 12 * 25 = 300 g. New average = 26.5 g for 13 mice, so new total = 13 * 26.5 = 344.5 g. Weight of 13th mouse = 344.5 - 300 = 44.5 g.'
  ),
  q(
    'CSIR_NET_MOCK_A_005',
    'Moderate',
    'Quantitative Reasoning',
    'What is the remainder when 7^100 is divided by 6?',
    ['1', '2', '4', '5'],
    0,
    'Since 7 is congruent to 1 (mod 6), 7^100 is congruent to 1^100 = 1 (mod 6). Thus, the remainder is 1.'
  ),
  q(
    'CSIR_NET_MOCK_A_006',
    'Hard',
    'Quantitative Reasoning',
    'What is the units digit of (23)^45 + (17)^22?',
    ['2', '4', '6', '8'],
    0,
    'Units digit of 23^45 depends on 3^45. Since 45 mod 4 = 1, 3^45 ends in 3^1 = 3. Units digit of 17^22 depends on 7^22. Since 22 mod 4 = 2, 7^22 ends in 7^2 = 49, so units digit 9. Sum of units digits = 3 + 9 = 12, giving units digit 2.'
  ),
  q(
    'CSIR_NET_MOCK_A_007',
    'Easy',
    'Quantitative Reasoning',
    'Two numbers are in the ratio 4 : 7. If their difference is 27, what is the sum of the two numbers?',
    ['81', '90', '99', '108'],
    2,
    'Let the numbers be 4k and 7k. Difference = 7k - 4k = 3k = 27, so k = 9. Sum = 4k + 7k = 11k = 11 * 9 = 99.'
  ),
  q(
    'CSIR_NET_MOCK_A_008',
    'Moderate',
    'Quantitative Reasoning',
    'A lab instrument depreciates in value by 10% every year. If its present value is Rs. 81,000, what was its value 2 years ago?',
    ['Rs. 97,200', 'Rs. 1,00,000', 'Rs. 99,000', 'Rs. 1,05,000'],
    1,
    'Let the value 2 years ago be V. Then V * (0.9)^2 = 81,000, so 0.81V = 81,000, giving V = Rs. 1,00,000.'
  ),
  q(
    'CSIR_NET_MOCK_A_009',
    'Hard',
    'Quantitative Reasoning',
    'If log10(2) = 0.3010 and log10(3) = 0.4771, how many digits does 12^10 have?',
    ['10', '11', '12', '13'],
    1,
    'log10(12^10) = 10 * log10(4 * 3) = 10 * (2 * 0.3010 + 0.4771) = 10 * 1.0791 = 10.791. Number of digits = floor(10.791) + 1 = 10 + 1 = 11.'
  ),
  q(
    'CSIR_NET_MOCK_A_010',
    'Moderate',
    'Quantitative Reasoning',
    'A sum of money doubles itself in 8 years at simple interest. In how many years will it become 5 times itself at the same rate?',
    ['24 years', '32 years', '36 years', '40 years'],
    1,
    'Doubling means interest equals principal P in 8 years, so rate R = 100 / 8 = 12.5% per annum. To become 5P, interest must be 4P, which takes 4 * 8 = 32 years.'
  ),
  q(
    'CSIR_NET_MOCK_A_011',
    'Hard',
    'Quantitative Reasoning',
    'Find the smallest positive integer n such that n leaves a remainder of 2 when divided by 5, and a remainder of 3 when divided by 7.',
    ['17', '24', '31', '38'],
    0,
    'Numbers leaving remainder 3 when divided by 7 are 3, 10, 17, 24... Checking mod 5: 17 = 5 * 3 + 2, which leaves remainder 2. Thus n = 17.'
  ),
  q(
    'CSIR_NET_MOCK_A_012',
    'Moderate',
    'Quantitative Reasoning',
    'If x + (1/x) = 4, what is the value of x^3 + (1/x^3)?',
    ['52', '56', '60', '64'],
    0,
    'Using (x + 1/x)^3 = x^3 + 1/x^3 + 3(x + 1/x), we get 4^3 = x^3 + 1/x^3 + 3(4), so x^3 + 1/x^3 = 64 - 12 = 52.'
  ),
  q(
    'CSIR_NET_MOCK_A_013',
    'Easy',
    'Quantitative Reasoning',
    'A reagent price increases by 25%. By what percentage should a lab reduce its consumption so that the total expenditure on the reagent remains unchanged?',
    ['15%', '20%', '25%', '30%'],
    1,
    'If price goes from 100 to 125, consumption must drop from 125 to 100 to keep expenditure constant. Percentage reduction = (25 / 125) * 100 = 20%.'
  ),
  q(
    'CSIR_NET_MOCK_A_014',
    'Hard',
    'Quantitative Reasoning',
    'Two alloys A and B contain copper and zinc in the ratios 4 : 1 and 1 : 3, respectively. In what ratio should A and B be mixed to obtain a new alloy containing equal amounts of copper and zinc?',
    ['3 : 5', '5 : 4', '5 : 6', '4 : 5'],
    2,
    'Fraction of copper in A = 4/5, in B = 1/4, and in mixture = 1/2. By alligation, ratio A : B = (1/2 - 1/4) : (4/5 - 1/2) = (1/4) : (3/10) = 5 : 6.'
  ),
  q(
    'CSIR_NET_MOCK_A_015',
    'Moderate',
    'Quantitative Reasoning',
    'The product of two positive numbers is 1152 and their quotient is 9/8. What is the sum of the two numbers?',
    ['68', '70', '72', '76'],
    0,
    'Let the numbers be a and b. a * b = 1152 and a / b = 9 / 8. Multiplying gives a^2 = 1152 * 9 / 8 = 144 * 9 = 1296, so a = 36. Then b = 1152 / 36 = 32. Sum = 36 + 32 = 68.'
  ),
  q(
    'CSIR_NET_MOCK_A_016',
    'Easy',
    'Quantitative Reasoning',
    'If 3^(x - 1) = 27 and 4^(y + 2) = 64, what is the value of x + y?',
    ['4', '5', '6', '7'],
    1,
    '3^(x - 1) = 3^3 implies x - 1 = 3, so x = 4. 4^(y + 2) = 4^3 implies y + 2 = 3, so y = 1. Therefore, x + y = 4 + 1 = 5.'
  ),
  q(
    'CSIR_NET_MOCK_A_017',
    'Hard',
    'Quantitative Reasoning',
    'A vessel contains 80 L of pure milk. 8 L of milk is removed and replaced with water. This operation is performed once more. How much milk remains in the vessel?',
    ['64.0 L', '64.8 L', '65.6 L', '66.4 L'],
    1,
    'Remaining milk = 80 * (1 - 8/80)^2 = 80 * (0.9)^2 = 80 * 0.81 = 64.8 L.'
  ),
  q(
    'CSIR_NET_MOCK_A_018',
    'Moderate',
    'Quantitative Reasoning',
    'The HCF and LCM of two numbers are 12 and 240, respectively. If one of the numbers is 48, what is the other number?',
    ['36', '48', '60', '72'],
    2,
    'Product of two numbers = HCF * LCM. Thus, 48 * x = 12 * 240, so x = (12 * 240) / 48 = 60.'
  ),

  // ==================== 2. PROBABILITY (019 - 035) ====================
  q(
    'CSIR_NET_MOCK_A_019',
    'Easy',
    'Probability',
    'A fair six-sided die is rolled twice. What is the probability that the first roll is strictly greater than the second roll?',
    ['5 / 12', '1 / 2', '7 / 12', '1 / 3'],
    0,
    'Total outcomes = 36. Ties (1,1)...(6,6) occur in 6 outcomes. By symmetry, half of the remaining 30 outcomes have first > second, so 15 / 36 = 5 / 12.'
  ),
  q(
    'CSIR_NET_MOCK_A_020',
    'Moderate',
    'Probability',
    'An urn contains 4 red, 5 blue, and 3 green balls. Two balls are drawn at random without replacement. What is the probability that both are of the same colour?',
    ['19 / 66', '17 / 66', '1 / 3', '21 / 66'],
    0,
    'Total ways = C(12, 2) = 66. Same colour ways = C(4, 2) + C(5, 2) + C(3, 2) = 6 + 10 + 3 = 19. Probability = 19 / 66.'
  ),
  q(
    'CSIR_NET_MOCK_A_021',
    'Easy',
    'Probability',
    'Three unbiased coins are tossed simultaneously. What is the probability of getting at least two heads?',
    ['1 / 4', '3 / 8', '1 / 2', '5 / 8'],
    2,
    'Total outcomes = 8. Outcomes with at least 2 heads: HHT, HTH, THH, HHH (4 outcomes). Probability = 4 / 8 = 1 / 2.'
  ),
  q(
    'CSIR_NET_MOCK_A_022',
    'Moderate',
    'Probability',
    'In a Mendelian dihybrid cross (AaBb x AaBb) with independent assortment, what is the probability that an offspring has the genotype Aabb?',
    ['1 / 16', '1 / 8', '3 / 16', '1 / 4'],
    1,
    'P(Aa) from Aa x Aa = 1/2. P(bb) from Bb x Bb = 1/4. By independence, P(Aabb) = (1/2) * (1/4) = 1/8.'
  ),
  q(
    'CSIR_NET_MOCK_A_023',
    'Hard',
    'Probability',
    'A diagnostic test for a rare enzyme deficiency has 95% sensitivity and 90% specificity. If 2% of the tested population has the deficiency, what is the approximate probability that a person who tests positive actually has the deficiency?',
    ['16.2%', '32.4%', '48.7%', '82.6%'],
    0,
    'In 1000 people: 20 have deficiency (19 test positive), 980 do not (98 false positives). Total positives = 19 + 98 = 117. P(deficiency | positive) = 19 / 117 = 0.1624, or 16.2%.'
  ),
  q(
    'CSIR_NET_MOCK_A_024',
    'Moderate',
    'Probability',
    'Two cards are drawn successively without replacement from a standard 52-card deck. What is the probability that the first card is a King and the second is a Queen?',
    ['4 / 663', '1 / 169', '2 / 663', '8 / 663'],
    0,
    'P(1st is King) = 4 / 52 = 1 / 13. Given that, P(2nd is Queen) = 4 / 51. Product = (1 / 13) * (4 / 51) = 4 / 663.'
  ),
  q(
    'CSIR_NET_MOCK_A_025',
    'Hard',
    'Probability',
    'A and B take turns tossing a fair coin, with A starting first. The first person to get a Head wins. What is the probability that A wins?',
    ['1 / 2', '2 / 3', '3 / 4', '5 / 8'],
    1,
    'Let P be the probability A wins. A wins on 1st toss (1/2), or both miss and A is back to starting position: P = 1/2 + (1/2)*(1/2)*P, so (3/4)P = 1/2, giving P = 2/3.'
  ),
  q(
    'CSIR_NET_MOCK_A_026',
    'Moderate',
    'Probability',
    'A box contains 6 good pipettes and 4 defective pipettes. If 3 pipettes are selected at random, what is the probability that at least one is defective?',
    ['1 / 6', '5 / 6', '2 / 3', '3 / 5'],
    1,
    'P(at least one defective) = 1 - P(all 3 good) = 1 - C(6, 3) / C(10, 3) = 1 - 20 / 120 = 1 - 1/6 = 5/6.'
  ),
  q(
    'CSIR_NET_MOCK_A_027',
    'Easy',
    'Probability',
    'A random integer is chosen from 1 to 50 inclusive. What is the probability that it is divisible by either 4 or 6?',
    ['8 / 25', '9 / 25', '2 / 5', '11 / 50'],
    0,
    'Multiples of 4 up to 50: floor(50/4) = 12. Multiples of 6: floor(50/6) = 8. Multiples of lcm(4,6)=12: floor(50/12) = 4. Total = 12 + 8 - 4 = 16. Probability = 16 / 50 = 8 / 25.'
  ),
  q(
    'CSIR_NET_MOCK_A_028',
    'Hard',
    'Probability',
    'Four letters are placed at random into four addressed envelopes. What is the probability that at least one letter is placed into its correct envelope?',
    ['3 / 8', '5 / 8', '9 / 24', '17 / 24'],
    1,
    'Total permutations = 4! = 24. Number of derangements (0 correct) for n = 4 is D4 = 9. Thus, at least one correct = 24 - 9 = 15. Probability = 15 / 24 = 5 / 8.'
  ),
  q(
    'CSIR_NET_MOCK_A_029',
    'Moderate',
    'Probability',
    'The probability that a student passes Biochemistry is 0.7 and that they pass Genetics is 0.6. If the probability of passing at least one of the two is 0.85, what is the probability of passing both?',
    ['0.35', '0.40', '0.45', '0.50'],
    2,
    'Using P(A union B) = P(A) + P(B) - P(A intersect B): 0.85 = 0.7 + 0.6 - P(both), so P(both) = 1.3 - 0.85 = 0.45.'
  ),
  q(
    'CSIR_NET_MOCK_A_030',
    'Moderate',
    'Probability',
    'Two independent events A and B have P(A) = 1/3 and P(B) = 1/4. What is the probability that exactly one of them occurs?',
    ['1 / 3', '5 / 12', '1 / 2', '7 / 12'],
    1,
    'P(A only) + P(B only) = (1/3)*(3/4) + (2/3)*(1/4) = 3/12 + 2/12 = 5/12.'
  ),
  q(
    'CSIR_NET_MOCK_A_031',
    'Hard',
    'Probability',
    'A point is chosen uniformly at random inside a circle of radius 2. What is the probability that the point is closer to the centre than to the circumference?',
    ['1 / 4', '1 / 3', '1 / 2', '3 / 4'],
    0,
    'The point is closer to the centre than the circumference if its distance r from the centre is less than 2/2 = 1. Ratio of areas = (pi * 1^2) / (pi * 2^2) = 1 / 4.'
  ),
  q(
    'CSIR_NET_MOCK_A_032',
    'Moderate',
    'Probability',
    'In a family with 3 children, assuming boys and girls are equally likely, what is the probability that all 3 children are of the same sex?',
    ['1 / 8', '1 / 4', '3 / 8', '1 / 2'],
    1,
    'Total outcomes = 2^3 = 8. Same sex outcomes are BBB and GGG (2 outcomes). Probability = 2 / 8 = 1 / 4.'
  ),
  q(
    'CSIR_NET_MOCK_A_033',
    'Hard',
    'Probability',
    'A biased coin has P(Head) = 2/3. If it is tossed 3 times, what is the probability of obtaining at least 2 Heads?',
    ['12 / 27', '16 / 27', '20 / 27', '22 / 27'],
    2,
    'P(2 Heads) = C(3, 2) * (2/3)^2 * (1/3) = 3 * 4/27 = 12/27. P(3 Heads) = (2/3)^3 = 8/27. Total = 12/27 + 8/27 = 20/27.'
  ),
  q(
    'CSIR_NET_MOCK_A_034',
    'Easy',
    'Probability',
    'A bag has 3 red and 7 black marbles. A marble is drawn, its colour is noted, and it is replaced. A second marble is then drawn. What is the probability that the first is red and the second is black?',
    ['21 / 100', '7 / 30', '21 / 90', '3 / 10'],
    0,
    'With replacement, the draws are independent. P(red then black) = (3 / 10) * (7 / 10) = 21 / 100.'
  ),
  q(
    'CSIR_NET_MOCK_A_035',
    'Moderate',
    'Probability',
    'Two numbers are selected at random without replacement from {1, 2, 3, 4, 5}. What is the probability that their sum is odd?',
    ['2 / 5', '1 / 2', '3 / 5', '7 / 10'],
    2,
    'Total pairs = C(5, 2) = 10. For an odd sum, one number must be odd (3 choices: 1, 3, 5) and one must be even (2 choices: 2, 4). Favourable pairs = 3 * 2 = 6. Probability = 6 / 10 = 3 / 5.'
  ),

  // ==================== 3. COMBINATORICS (036 - 050) ====================
  q(
    'CSIR_NET_MOCK_A_036',
    'Easy',
    'Combinatorics',
    'How many distinct 4-nucleotide DNA sequences can be formed using the bases A, T, G, C if repetition is allowed?',
    ['64', '128', '256', '512'],
    2,
    'Each of the 4 positions has 4 choices, so total sequences = 4^4 = 256.'
  ),
  q(
    'CSIR_NET_MOCK_A_037',
    'Moderate',
    'Combinatorics',
    'In how many ways can the letters of the word "GENOME" be arranged?',
    ['180', '360', '720', '120'],
    1,
    'GENOME has 6 letters with E appearing twice and all other letters distinct. Number of arrangements = 6! / 2! = 720 / 2 = 360.'
  ),
  q(
    'CSIR_NET_MOCK_A_038',
    'Moderate',
    'Combinatorics',
    'A committee of 4 scientists is to be chosen from 5 biologists and 4 chemists such that at least 2 biologists are on the committee. How many such committees are possible?',
    ['95', '105', '115', '125'],
    1,
    'Cases: (2B, 2C) = C(5,2)*C(4,2) = 10*6 = 60; (3B, 1C) = C(5,3)*C(4,1) = 10*4 = 40; (4B, 0C) = C(5,4)*C(4,0) = 5*1 = 5. Total = 60 + 40 + 5 = 105.'
  ),
  q(
    'CSIR_NET_MOCK_A_039',
    'Easy',
    'Combinatorics',
    'At a scientific conference, 15 delegates shake hands with every other delegate exactly once. How many handshakes take place in total?',
    ['90', '105', '120', '210'],
    1,
    'Number of handshakes = C(15, 2) = (15 * 14) / 2 = 105.'
  ),
  q(
    'CSIR_NET_MOCK_A_040',
    'Hard',
    'Combinatorics',
    'In how many ways can 6 people be seated around a circular table if 2 particular people refuse to sit next to each other?',
    ['48', '72', '96', '120'],
    1,
    'Total circular arrangements of 6 people = (6 - 1)! = 120. Arrangements where the 2 particular people sit together: treat them as 1 unit, giving (5 - 1)! * 2! = 24 * 2 = 48. Valid arrangements = 120 - 48 = 72.'
  ),
  q(
    'CSIR_NET_MOCK_A_041',
    'Moderate',
    'Combinatorics',
    'How many diagonals does a regular decagon (10-sided polygon) have?',
    ['30', '35', '40', '45'],
    1,
    'Number of diagonals in an n-gon = n(n - 3) / 2 = 10 * 7 / 2 = 35.'
  ),
  q(
    'CSIR_NET_MOCK_A_042',
    'Hard',
    'Combinatorics',
    'How many non-negative integer solutions exist for the equation x + y + z = 8?',
    ['36', '45', '55', '66'],
    1,
    'By stars and bars, the number of non-negative integer solutions is C(8 + 3 - 1, 3 - 1) = C(10, 2) = 45.'
  ),
  q(
    'CSIR_NET_MOCK_A_043',
    'Moderate',
    'Combinatorics',
    'A grid has 4 horizontal steps and 3 vertical steps from bottom-left (0, 0) to top-right (4, 3). How many shortest paths exist along the grid lines?',
    ['21', '28', '35', '42'],
    2,
    'A shortest path requires 4 right (R) and 3 up (U) steps, total 7 steps. Number of paths = C(7, 3) = (7 * 6 * 5) / 6 = 35.'
  ),
  q(
    'CSIR_NET_MOCK_A_044',
    'Easy',
    'Combinatorics',
    'How many 3-digit even numbers can be formed using the digits 1, 2, 3, 4, 5 without repetition?',
    ['18', '24', '30', '36'],
    1,
    'The units digit must be 2 or 4 (2 choices). The hundreds digit has 4 remaining choices, and the tens digit has 3 remaining choices. Total = 2 * 4 * 3 = 24.'
  ),
  q(
    'CSIR_NET_MOCK_A_045',
    'Hard',
    'Combinatorics',
    'A drawer contains 6 pairs of black socks and 4 pairs of white socks, all mixed individually. What is the minimum number of socks you must pull out in the dark to guarantee at least one matching pair of black socks?',
    ['3', '9', '10', '11'],
    2,
    'Worst case: you pull out all 8 white socks first, and then 2 black socks. Total = 8 + 2 = 10 socks.'
  ),
  q(
    'CSIR_NET_MOCK_A_046',
    'Moderate',
    'Combinatorics',
    'How many subsets of the set {1, 2, 3, 4, 5, 6} contain at least 4 elements?',
    ['16', '20', '22', '26'],
    2,
    'Number of subsets with 4, 5, or 6 elements = C(6, 4) + C(6, 5) + C(6, 6) = 15 + 6 + 1 = 22.'
  ),
  q(
    'CSIR_NET_MOCK_A_047',
    'Hard',
    'Combinatorics',
    'In how many ways can 5 identical lab notebooks be distributed among 3 students such that each student receives at least 1 notebook?',
    ['6', '10', '15', '21'],
    0,
    'Give 1 notebook to each of the 3 students first. Now distribute the remaining 2 identical notebooks among 3 students: C(2 + 3 - 1, 3 - 1) = C(4, 2) = 6.'
  ),
  q(
    'CSIR_NET_MOCK_A_048',
    'Moderate',
    'Combinatorics',
    'From 8 distinct restriction enzymes, how many pairs of enzymes can be selected for a double-digest experiment if two specific enzymes are incompatible and cannot be used together?',
    ['26', '27', '28', '29'],
    1,
    'Total pairs = C(8, 2) = 28. Subtract the 1 incompatible pair: 28 - 1 = 27.'
  ),
  q(
    'CSIR_NET_MOCK_A_049',
    'Easy',
    'Combinatorics',
    'How many 4-letter codes can be formed using the first 6 letters of the English alphabet if no letter is repeated?',
    ['120', '240', '360', '720'],
    2,
    'P(6, 4) = 6 * 5 * 4 * 3 = 360.'
  ),
  q(
    'CSIR_NET_MOCK_A_050',
    'Moderate',
    'Combinatorics',
    'There are 10 points in a plane, of which 4 are collinear and no other 3 are collinear. How many distinct triangles can be formed using these points as vertices?',
    ['112', '116', '120', '124'],
    1,
    'Total combinations of 3 points = C(10, 3) = 120. Combinations of 3 collinear points = C(4, 3) = 4. Valid triangles = 120 - 4 = 116.'
  ),

  q(
    'CSIR_NET_MOCK_A_051',
    'Hard',
    'Combinatorics',
    'How many 5-digit numbers greater than 40,000 can be formed using the digits 1, 2, 3, 4, 5 without repetition?',
    ['24', '36', '48', '72'],
    2,
    'For the number to be greater than 40,000, the first digit must be 4 or 5 (2 choices). The remaining 4 digits can be arranged in 4! = 24 ways. Total = 2 * 24 = 48.'
  ),

  // ==================== 4. GEOMETRY & MENSURATION (052 - 069) ====================
  q(
    'CSIR_NET_MOCK_A_052',
    'Easy',
    'Geometry',
    'The angles of a triangle are in the ratio 2 : 3 : 4. What is the measure of the largest angle?',
    ['60 degrees', '70 degrees', '80 degrees', '90 degrees'],
    2,
    'Sum of angles = 180 degrees. 2k + 3k + 4k = 9k = 180, so k = 20. Largest angle = 4k = 80 degrees.'
  ),
  q(
    'CSIR_NET_MOCK_A_053',
    'Moderate',
    'Geometry',
    'A solid spherical metal ball of radius 6 cm is melted and recast into smaller spheres of radius 2 cm each. How many small spheres are formed?',
    ['9', '18', '27', '36'],
    2,
    'Number of small spheres = (R / r)^3 = (6 / 2)^3 = 3^3 = 27.'
  ),
  q(
    'CSIR_NET_MOCK_A_054',
    'Moderate',
    'Geometry',
    'A chord of length 16 cm is drawn in a circle of radius 10 cm. What is the perpendicular distance of the chord from the centre of the circle?',
    ['4 cm', '5 cm', '6 cm', '8 cm'],
    2,
    'The perpendicular from the centre bisects the chord into two segments of 8 cm each. By Pythagoras theorem, distance d = sqrt(10^2 - 8^2) = sqrt(100 - 64) = sqrt(36) = 6 cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_055',
    'Hard',
    'Geometry',
    'A cylindrical cell of radius r and height 2r is compared with a spherical cell of radius r. What is the ratio of the surface-area-to-volume ratio of the cylinder to that of the sphere?',
    ['1 : 1', '3 : 4', '4 : 3', '2 : 3'],
    0,
    'For the sphere: SA = 4*pi*r^2, V = (4/3)*pi*r^3, so SA/V = 3/r. For the cylinder (h = 2r): SA = 2*pi*r^2 + 2*pi*r*(2r) = 6*pi*r^2, V = pi*r^2*(2r) = 2*pi*r^3, so SA/V = 6/(2r) = 3/r. Thus, the ratio is 1 : 1.'
  ),
  q(
    'CSIR_NET_MOCK_A_056',
    'Easy',
    'Geometry',
    'If the perimeter of a square is equal to the circumference of a circle of radius 7 cm, what is the side length of the square? (Use pi = 22/7)',
    ['11 cm', '14 cm', '22 cm', '44 cm'],
    0,
    'Circumference = 2 * (22/7) * 7 = 44 cm. Side of square = 44 / 4 = 11 cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_057',
    'Moderate',
    'Geometry',
    'What is the area of an equilateral triangle whose height is 6 * sqrt(3) cm?',
    ['18 * sqrt(3) sq cm', '24 * sqrt(3) sq cm', '36 * sqrt(3) sq cm', '48 * sqrt(3) sq cm'],
    2,
    'Height h = (sqrt(3) / 2) * a = 6 * sqrt(3), so side a = 12 cm. Area = (sqrt(3) / 4) * a^2 = (sqrt(3) / 4) * 144 = 36 * sqrt(3) sq cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_058',
    'Hard',
    'Geometry',
    'A cube of side 4 cm is painted red on all faces and then cut into 64 smaller cubes of side 1 cm each. How many of these smaller cubes have exactly two faces painted?',
    ['16', '24', '32', '8'],
    1,
    'Cubes with exactly two faces painted lie along the 12 edges (excluding corners). Each edge has (4 - 2) = 2 such cubes. Total = 12 * 2 = 24.'
  ),
  q(
    'CSIR_NET_MOCK_A_059',
    'Moderate',
    'Geometry',
    'What is the distance between the parallel lines 3x + 4y - 5 = 0 and 3x + 4y + 15 = 0?',
    ['2 units', '3 units', '4 units', '5 units'],
    2,
    'Distance between parallel lines Ax + By + C1 = 0 and Ax + By + C2 = 0 is |C2 - C1| / sqrt(A^2 + B^2) = |15 - (-5)| / sqrt(3^2 + 4^2) = 20 / 5 = 4 units.'
  ),
  q(
    'CSIR_NET_MOCK_A_060',
    'Easy',
    'Geometry',
    'If each interior angle of a regular polygon is 135 degrees, how many sides does the polygon have?',
    ['6', '8', '10', '12'],
    1,
    'Exterior angle = 180 - 135 = 45 degrees. Number of sides = 360 / 45 = 8.'
  ),
  q(
    'CSIR_NET_MOCK_A_061',
    'Moderate',
    'Geometry',
    'A conical flask has a base radius of 6 cm and a vertical height of 8 cm. What is its curved surface area?',
    ['48 * pi sq cm', '60 * pi sq cm', '80 * pi sq cm', '96 * pi sq cm'],
    1,
    'Slant height l = sqrt(r^2 + h^2) = sqrt(6^2 + 8^2) = 10 cm. Curved surface area = pi * r * l = pi * 6 * 10 = 60 * pi sq cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_062',
    'Hard',
    'Geometry',
    'A rectangle has a perimeter of 34 cm and a diagonal of 13 cm. What is the area of the rectangle?',
    ['54 sq cm', '60 sq cm', '66 sq cm', '72 sq cm'],
    1,
    'Let sides be l and b. 2(l + b) = 34 implies l + b = 17. Also l^2 + b^2 = 13^2 = 169. Using (l + b)^2 = l^2 + b^2 + 2lb: 289 = 169 + 2lb, so 2lb = 120, giving area lb = 60 sq cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_063',
    'Moderate',
    'Geometry',
    'Two concentric circles have radii 5 cm and 3 cm. What is the length of a chord of the larger circle that touches the smaller circle?',
    ['4 cm', '6 cm', '8 cm', '10 cm'],
    2,
    'The radius of the smaller circle (3 cm) is perpendicular to the chord at the point of tangency. Half-chord = sqrt(5^2 - 3^2) = 4 cm. Full chord length = 2 * 4 = 8 cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_064',
    'Easy',
    'Geometry',
    'If the radius of a sphere is increased by 50%, by what percentage does its surface area increase?',
    ['50%', '100%', '125%', '150%'],
    2,
    'Surface area is proportional to r^2. New radius = 1.5r, so new area = (1.5)^2 = 2.25 times original area, an increase of 125%.'
  ),
  q(
    'CSIR_NET_MOCK_A_065',
    'Hard',
    'Geometry',
    'A triangle has vertices at (0, 0), (6, 0), and (2, 4). What is the area of this triangle?',
    ['8 sq units', '10 sq units', '12 sq units', '16 sq units'],
    2,
    'The base along the x-axis from (0, 0) to (6, 0) has length 6. The height is the y-coordinate of (2, 4), which is 4. Area = (1/2) * 6 * 4 = 12 sq units.'
  ),
  q(
    'CSIR_NET_MOCK_A_066',
    'Moderate',
    'Geometry',
    'A wire of length 44 cm is bent into a circle, and then reshaped into a square. What is the ratio of the area of the circle to the area of the square? (Use pi = 22/7)',
    ['11 : 14', '14 : 11', '7 : 4', '4 : 7'],
    1,
    'Circle circumference = 44 cm implies r = 7 cm, area = (22/7)*7^2 = 154 sq cm. Square perimeter = 44 cm implies side = 11 cm, area = 11^2 = 121 sq cm. Ratio = 154 : 121 = 14 : 11.'
  ),
  q(
    'CSIR_NET_MOCK_A_067',
    'Hard',
    'Geometry',
    'In a right-angled triangle ABC with right angle at B, a perpendicular BD is dropped onto hypotenuse AC. If AD = 4 cm and DC = 9 cm, what is the length of BD?',
    ['5 cm', '6 cm', '6.5 cm', '7.5 cm'],
    1,
    'By the altitude-on-hypotenuse theorem (similar triangles ABD and BCD), BD^2 = AD * DC = 4 * 9 = 36, so BD = 6 cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_068',
    'Moderate',
    'Geometry',
    'What is the volume of the largest right circular cone that can be carved out of a solid cube of edge 6 cm?',
    ['12 * pi cu cm', '18 * pi cu cm', '24 * pi cu cm', '36 * pi cu cm'],
    1,
    'The largest cone has base diameter = 6 cm (radius r = 3 cm) and height h = 6 cm. Volume = (1/3) * pi * r^2 * h = (1/3) * pi * 9 * 6 = 18 * pi cu cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_069',
    'Easy',
    'Geometry',
    'The diagonals of a rhombus are 10 cm and 24 cm. What is the perimeter of the rhombus?',
    ['48 cm', '52 cm', '56 cm', '60 cm'],
    1,
    'Diagonals bisect each other at right angles, forming half-diagonals of 5 cm and 12 cm. Side = sqrt(5^2 + 12^2) = 13 cm. Perimeter = 4 * 13 = 52 cm.'
  ),

  // ==================== 5. DATA INTERPRETATION (070 - 085) ====================
  q(
    'CSIR_NET_MOCK_A_070',
    'Easy',
    'Data Interpretation',
    'A research institute spent Rs. 40 lakhs in 2024 distributed as: Equipment 35%, Consumables 25%, Salaries 30%, Travel 10%. How much more was spent on Equipment than on Consumables?',
    ['Rs. 3 lakhs', 'Rs. 4 lakhs', 'Rs. 5 lakhs', 'Rs. 6 lakhs'],
    1,
    'Difference in percentage = 35% - 25% = 10%. 10% of Rs. 40 lakhs = Rs. 4 lakhs.'
  ),
  q(
    'CSIR_NET_MOCK_A_071',
    'Moderate',
    'Data Interpretation',
    'In a lab survey of 200 students, 120 use Python, 90 use R, and 40 use both. How many students use neither Python nor R?',
    ['20', '30', '40', '50'],
    1,
    'Students using at least one = 120 + 90 - 40 = 170. Students using neither = 200 - 170 = 30.'
  ),
  q(
    'CSIR_NET_MOCK_A_072',
    'Moderate',
    'Data Interpretation',
    'Annual publications from a department were: 2021: 40, 2022: 50, 2023: 65, 2024: 78. In which year was the percentage growth over the previous year the highest?',
    ['2022', '2023', '2024', '2022 and 2023 tied'],
    1,
    '2022 growth: (50-40)/40 = 25%. 2023 growth: (65-50)/50 = 30%. 2024 growth: (78-65)/65 = 13/65 = 20%. Highest is in 2023 (30%).'
  ),
  q(
    'CSIR_NET_MOCK_A_073',
    'Hard',
    'Data Interpretation',
    'Four strains A, B, C, D yielded protein concentrations (mg/mL) across 3 replicates: A: (12, 14, 16); B: (10, 15, 20); C: (14, 14, 14); D: (8, 12, 16). Which strain has the highest mean and which has the lowest variance, respectively?',
    ['B and C', 'A and C', 'B and A', 'A and D'],
    0,
    'Means: A = 14, B = 15, C = 14, D = 12. So B has the highest mean. C has identical values (14, 14, 14), giving variance = 0, the lowest possible.'
  ),
  q(
    'CSIR_NET_MOCK_A_074',
    'Moderate',
    'Data Interpretation',
    'In a clinical trial, Group X (80 patients) had a 75% recovery rate and Group Y (120 patients) had a 50% recovery rate. What is the overall recovery rate for both groups combined?',
    ['60%', '62.5%', '65%', '58%'],
    0,
    'Recovered in X = 0.75 * 80 = 60. Recovered in Y = 0.50 * 120 = 60. Total recovered = 120 out of 200 patients = 120 / 200 = 60%.'
  ),
  q(
    'CSIR_NET_MOCK_A_075',
    'Easy',
    'Data Interpretation',
    'A pie chart represents 500 microbial isolates: Bacteria 54%, Fungi 24%, Archaea 12%, Viruses 10%. What is the central angle corresponding to Fungi?',
    ['72.4 degrees', '86.4 degrees', '90.0 degrees', '96.0 degrees'],
    1,
    'Central angle = 24% of 360 degrees = 0.24 * 360 = 86.4 degrees.'
  ),
  q(
    'CSIR_NET_MOCK_A_076',
    'Hard',
    'Data Interpretation',
    'A sequencing facility processed 1,000 samples in Q1 and 1,250 samples in Q2. Error rates dropped from 4% in Q1 to 2% in Q2. By what percentage did the absolute number of erroneous samples decrease from Q1 to Q2?',
    ['25.0%', '37.5%', '50.0%', '62.5%'],
    1,
    'Q1 errors = 0.04 * 1000 = 40. Q2 errors = 0.02 * 1250 = 25. Decrease = (40 - 25) / 40 = 15 / 40 = 37.5%.'
  ),
  q(
    'CSIR_NET_MOCK_A_077',
    'Moderate',
    'Data Interpretation',
    'In a cohort of 150 applicants, the ratio of male to female applicants is 3 : 2. If 40% of males and 50% of females qualify for the interview, how many total applicants qualify?',
    ['60', '66', '72', '75'],
    1,
    'Males = (3/5)*150 = 90; Females = (2/5)*150 = 60. Qualifying males = 0.40 * 90 = 36. Qualifying females = 0.50 * 60 = 30. Total = 36 + 30 = 66.'
  ),
  q(
    'CSIR_NET_MOCK_A_078',
    'Moderate',
    'Data Interpretation',
    'An enzyme assay records optical density (OD) at 0, 2, 4, 6, 8 min as 0.10, 0.28, 0.46, 0.64, 0.70. During which 2-minute interval did the reaction rate noticeably slow down?',
    ['0 to 2 min', '2 to 4 min', '4 to 6 min', '6 to 8 min'],
    3,
    'Increments: 0-2 min: +0.18; 2-4 min: +0.18; 4-6 min: +0.18; 6-8 min: +0.06. The rate dropped sharply during 6 to 8 min.'
  ),
  q(
    'CSIR_NET_MOCK_A_079',
    'Hard',
    'Data Interpretation',
    'A university library has 60% science books and 40% humanities books. Of the science books, 25% are in digital format, and of the humanities books, 15% are in digital format. What percentage of all library books are in digital format?',
    ['19%', '20%', '21%', '22%'],
    2,
    'Digital fraction = (0.60 * 0.25) + (0.40 * 0.15) = 0.15 + 0.06 = 0.21, or 21%.'
  ),
  q(
    'CSIR_NET_MOCK_A_080',
    'Easy',
    'Data Interpretation',
    'The marks of 7 students in a quiz are: 14, 18, 12, 20, 16, 18, 14. What is the median score?',
    ['14', '16', '18', '17'],
    1,
    'Sorted scores: 12, 14, 14, 16, 18, 18, 20. The middle (4th) value is 16.'
  ),
  q(
    'CSIR_NET_MOCK_A_081',
    'Moderate',
    'Data Interpretation',
    'A greenhouse recorded plant heights (cm) for 50 saplings: 10-20 cm (10 saplings), 20-30 cm (20 saplings), 30-40 cm (15 saplings), 40-50 cm (5 saplings). Using class midpoints, what is the estimated mean height?',
    ['26 cm', '27 cm', '28 cm', '29 cm'],
    2,
    'Midpoints: 15, 25, 35, 45. Sum = 10*15 + 20*25 + 15*35 + 5*45 = 150 + 500 + 525 + 225 = 1400. Mean = 1400 / 50 = 28 cm.'
  ),
  q(
    'CSIR_NET_MOCK_A_082',
    'Hard',
    'Data Interpretation',
    'Between 2020 and 2024, a city population grew by 20% while its total water consumption grew by 8%. By what percentage did the per-capita water consumption change?',
    ['Decreased by 10%', 'Decreased by 12%', 'Increased by 10%', 'Decreased by 8%'],
    0,
    'New per-capita consumption = 1.08 / 1.20 = 0.90 times the original, which is a 10% decrease.'
  ),
  q(
    'CSIR_NET_MOCK_A_083',
    'Moderate',
    'Data Interpretation',
    'A lab budget of Rs. 2,40,000 is split among Reagents, Maintenance, and Stipends in the ratio 5 : 3 : 4. How much is allocated to Maintenance?',
    ['Rs. 50,000', 'Rs. 60,000', 'Rs. 80,000', 'Rs. 1,00,000'],
    1,
    'Total parts = 5 + 3 + 4 = 12. Maintenance share = (3 / 12) * 2,40,000 = Rs. 60,000.'
  ),
  q(
    'CSIR_NET_MOCK_A_084',
    'Easy',
    'Data Interpretation',
    'In a 5-day workshop, attendance was 45, 52, 48, 55, and 50. What was the average daily attendance?',
    ['48', '49', '50', '51'],
    2,
    'Sum = 45 + 52 + 48 + 55 + 50 = 250. Average = 250 / 5 = 50.'
  ),
  q(
    'CSIR_NET_MOCK_A_085',
    'Hard',
    'Data Interpretation',
    'A PCR test was run on 400 samples: 100 true positives, 20 false positives, 260 true negatives, and 20 false negatives. What is the Positive Predictive Value (PPV) of the test in this dataset?',
    ['75.0%', '80.0%', '83.3%', '92.9%'],
    2,
    'PPV = TP / (TP + FP) = 100 / (100 + 20) = 100 / 120 = 5 / 6 = 83.3%.'
  ),

  // ==================== 6. TIME, WORK & SPEED (086 - 100) ====================
  q(
    'CSIR_NET_MOCK_A_086',
    'Easy',
    'Time, Work & Speed',
    'A centrifuge technician can calibrate a machine in 6 hours, while an assistant can do it in 12 hours. Working together, how long will they take to calibrate one machine?',
    ['3 hours', '4 hours', '4.5 hours', '5 hours'],
    1,
    'Combined rate = 1/6 + 1/12 = 3/12 = 1/4 machine per hour. Thus, they take 4 hours.'
  ),
  q(
    'CSIR_NET_MOCK_A_087',
    'Moderate',
    'Time, Work & Speed',
    'A train 180 m long passes a stationary pole in 9 seconds. How long will it take to cross a 220 m long bridge at the same speed?',
    ['18 seconds', '20 seconds', '22 seconds', '24 seconds'],
    1,
    'Speed of train = 180 / 9 = 20 m/s. Total distance to cross bridge = 180 + 220 = 400 m. Time = 400 / 20 = 20 seconds.'
  ),
  q(
    'CSIR_NET_MOCK_A_088',
    'Moderate',
    'Time, Work & Speed',
    'A researcher drives from home to the institute at 40 km/h and returns along the same route at 60 km/h. What is the average speed for the entire round trip?',
    ['45 km/h', '48 km/h', '50 km/h', '52 km/h'],
    1,
    'Average speed for equal distances = 2 * v1 * v2 / (v1 + v2) = (2 * 40 * 60) / (40 + 60) = 4800 / 100 = 48 km/h.'
  ),
  q(
    'CSIR_NET_MOCK_A_089',
    'Hard',
    'Time, Work & Speed',
    'Pipe A can fill a media tank in 10 hours and Pipe B can fill it in 15 hours. Pipe C can empty the full tank in 12 hours. If all three pipes are opened simultaneously, in how many hours will the tank be completely filled?',
    ['10 hours', '12 hours', '15 hours', '20 hours'],
    1,
    'Net rate = 1/10 + 1/15 - 1/12 = (6 + 4 - 5) / 60 = 5 / 60 = 1 / 12 tank per hour. Thus, it takes 12 hours.'
  ),
  q(
    'CSIR_NET_MOCK_A_090',
    'Moderate',
    'Time, Work & Speed',
    'Two runners start simultaneously from the same point on a 400 m circular track in opposite directions at speeds of 6 m/s and 4 m/s. After how many seconds will they meet for the first time?',
    ['30 seconds', '40 seconds', '50 seconds', '80 seconds'],
    1,
    'Relative speed in opposite directions = 6 + 4 = 10 m/s. Time to meet = 400 / 10 = 40 seconds.'
  ),
  q(
    'CSIR_NET_MOCK_A_091',
    'Easy',
    'Time, Work & Speed',
    'If 12 lab assistants can prepare 120 agar plates in 4 hours, how many hours will 8 lab assistants take to prepare 160 agar plates at the same rate?',
    ['6 hours', '8 hours', '10 hours', '12 hours'],
    1,
    'Rate per assistant = 120 / (12 * 4) = 2.5 plates/hour. 8 assistants prepare 8 * 2.5 = 20 plates/hour. Time for 160 plates = 160 / 20 = 8 hours.'
  ),
  q(
    'CSIR_NET_MOCK_A_092',
    'Hard',
    'Time, Work & Speed',
    'A boat travels 24 km upstream and 24 km downstream in a total of 5 hours. If the speed of the stream is 2 km/h, what is the speed of the boat in still water?',
    ['8 km/h', '10 km/h', '12 km/h', '14 km/h'],
    1,
    'Let boat speed be v. 24/(v - 2) + 24/(v + 2) = 5. Testing v = 10: 24/8 + 24/12 = 3 + 2 = 5 hours. Thus v = 10 km/h.'
  ),
  q(
    'CSIR_NET_MOCK_A_093',
    'Moderate',
    'Time, Work & Speed',
    'A can complete a sequencing project in 18 days. B is 50% more efficient than A. How many days will B take to complete the same project alone?',
    ['9 days', '10 days', '12 days', '15 days'],
    2,
    'Efficiency ratio B : A = 1.5 : 1 = 3 : 2. Time is inversely proportional to efficiency, so B takes 18 * (2 / 3) = 12 days.'
  ),
  q(
    'CSIR_NET_MOCK_A_094',
    'Hard',
    'Time, Work & Speed',
    'A and B can complete a task in 12 days, B and C in 15 days, and C and A in 20 days. In how many days can A alone complete the task?',
    ['20 days', '24 days', '30 days', '40 days'],
    2,
    '2(A + B + C) = 1/12 + 1/15 + 1/20 = (5 + 4 + 3)/60 = 12/60 = 1/5, so A + B + C = 1/10. Rate of A = (A + B + C) - (B + C) = 1/10 - 1/15 = 1/30. Thus, A alone takes 30 days.'
  ),
  q(
    'CSIR_NET_MOCK_A_095',
    'Moderate',
    'Time, Work & Speed',
    'Walking at 3/4 of his usual speed, a scientist reaches his lab 15 minutes late. What is his usual travel time?',
    ['30 minutes', '45 minutes', '60 minutes', '75 minutes'],
    1,
    'At 3/4 speed, time taken is 4/3 of usual time T. So (4/3)T - T = 15 minutes, giving (1/3)T = 15, thus T = 45 minutes.'
  ),
  q(
    'CSIR_NET_MOCK_A_096',
    'Easy',
    'Time, Work & Speed',
    'Convert a speed of 72 km/h into metres per second (m/s).',
    ['15 m/s', '18 m/s', '20 m/s', '25 m/s'],
    2,
    '72 * (5 / 18) = 4 * 5 = 20 m/s.'
  ),
  q(
    'CSIR_NET_MOCK_A_097',
    'Hard',
    'Time, Work & Speed',
    'A starts a job and works for 4 days, completing 1/3 of it. Then B joins A, and together they finish the remaining work in 4 more days. How long would B alone take to finish the entire job?',
    ['12 days', '16 days', '18 days', '24 days'],
    0,
    'A completes 1/3 of the job in 4 days, so A works at 1/12 per day. In the next 4 days, A completes another 4/12 = 1/3 of the job. Thus B completes the remaining 1 - 2/3 = 1/3 in 4 days, meaning B alone would take 4 * 3 = 12 days.'
  ),
  q(
    'CSIR_NET_MOCK_A_098',
    'Moderate',
    'Time, Work & Speed',
    'Two trains of lengths 120 m and 150 m are running on parallel tracks in opposite directions at 54 km/h and 36 km/h, respectively. How long will they take to completely pass each other?',
    ['9.6 seconds', '10.8 seconds', '12.0 seconds', '13.5 seconds'],
    1,
    'Relative speed = 54 + 36 = 90 km/h = 90 * (5/18) = 25 m/s. Total distance = 120 + 150 = 270 m. Time = 270 / 25 = 10.8 seconds.'
  ),
  q(
    'CSIR_NET_MOCK_A_099',
    'Moderate',
    'Time, Work & Speed',
    'A car covers the first half of a journey at 40 km/h and the second half at 60 km/h. If the total journey is 240 km, how long does the entire journey take?',
    ['4 hours', '4.5 hours', '5 hours', '5.5 hours'],
    2,
    'Time for first 120 km = 120 / 40 = 3 hours. Time for next 120 km = 120 / 60 = 2 hours. Total time = 3 + 2 = 5 hours.'
  ),
  q(
    'CSIR_NET_MOCK_A_100',
    'Hard',
    'Time, Work & Speed',
    'A contractor employs 30 workers to complete a facility in 40 days. After 20 days, only 1/3 of the work is done. How many additional workers must be hired to finish the remaining work on time?',
    ['15', '20', '30', '45'],
    2,
    '30 workers did 1/3 work in 20 days, so 600 worker-days = 1/3 work; remaining 2/3 work needs 1200 worker-days. With 20 days left, total workers needed = 1200 / 20 = 60. Additional workers = 60 - 30 = 30.'
  ),
  q(
    'CSIR_NET_MOCK_A_101',
    'Easy',
    'Time, Work & Speed',
    'If a cyclist travels 45 km in 2.5 hours, what is the cyclist speed in km/h?',
    ['16 km/h', '18 km/h', '20 km/h', '22 km/h'],
    1,
    'Speed = Distance / Time = 45 / 2.5 = 18 km/h.'
  ),
  q(
    'CSIR_NET_MOCK_A_102',
    'Moderate',
    'Time, Work & Speed',
    'A tap fills a sink in 8 minutes, but a leak at the bottom empties a full sink in 24 minutes. If both are open, how long will it take to fill an empty sink?',
    ['10 minutes', '12 minutes', '14 minutes', '16 minutes'],
    1,
    'Net filling rate = 1/8 - 1/24 = (3 - 1)/24 = 2/24 = 1/12 sink per minute. Thus, it takes 12 minutes.'
  ),

  // ==================== 7. SERIES & SEQUENCES (103 - 118) ====================
  q(
    'CSIR_NET_MOCK_A_103',
    'Easy',
    'Series & Sequences',
    'Find the next term in the sequence: 3, 7, 15, 31, 63, ?',
    ['95', '125', '127', '129'],
    2,
    'Each term is (previous term * 2) + 1: 3*2+1=7, 7*2+1=15, 15*2+1=31, 31*2+1=63, 63*2+1=127.'
  ),
  q(
    'CSIR_NET_MOCK_A_104',
    'Moderate',
    'Series & Sequences',
    'What is the missing number in the series: 2, 6, 12, 20, 30, ?, 56?',
    ['40', '42', '44', '46'],
    1,
    'The terms are n(n + 1): 1*2=2, 2*3=6, 3*4=12, 4*5=20, 5*6=30, 6*7=42, 7*8=56.'
  ),
  q(
    'CSIR_NET_MOCK_A_105',
    'Moderate',
    'Series & Sequences',
    'Find the next term in the sequence: 1, 4, 13, 40, 121, ?',
    ['242', '362', '364', '400'],
    2,
    'Differences are 3, 9, 27, 81 (powers of 3). Next difference = 243. Next term = 121 + 243 = 364.'
  ),
  q(
    'CSIR_NET_MOCK_A_106',
    'Hard',
    'Series & Sequences',
    'What is the sum of the infinite geometric series 1 + (1/3) + (1/9) + (1/27) + ...?',
    ['4 / 3', '3 / 2', '5 / 3', '2'],
    1,
    'For an infinite GP with a = 1 and r = 1/3, sum = a / (1 - r) = 1 / (1 - 1/3) = 1 / (2/3) = 3 / 2.'
  ),
  q(
    'CSIR_NET_MOCK_A_107',
    'Easy',
    'Series & Sequences',
    'Find the next term in the alternating series: 5, 25, 7, 49, 9, 81, 11, ?',
    ['100', '121', '144', '169'],
    1,
    'Odd positions are 5, 7, 9, 11; even positions are their squares: 25, 49, 81, 11^2 = 121.'
  ),
  q(
    'CSIR_NET_MOCK_A_108',
    'Moderate',
    'Series & Sequences',
    'Find the wrong number in the series: 4, 9, 19, 39, 78, 159.',
    ['19', '39', '78', '159'],
    2,
    'Rule is (term * 2) + 1: 4*2+1=9, 9*2+1=19, 19*2+1=39, 39*2+1=79 (not 78), 79*2+1=159. Thus, 78 is wrong.'
  ),
  q(
    'CSIR_NET_MOCK_A_109',
    'Hard',
    'Series & Sequences',
    'In an arithmetic progression, the 5th term is 19 and the 12th term is 47. What is the 20th term?',
    ['75', '79', '83', '87'],
    1,
    'Common difference d = (47 - 19) / (12 - 5) = 28 / 7 = 4. First term a = 19 - 4*4 = 3. 20th term = 3 + 19*4 = 3 + 76 = 79.'
  ),
  q(
    'CSIR_NET_MOCK_A_110',
    'Moderate',
    'Series & Sequences',
    'Find the next term in the letter-number series: A2, C6, F12, J20, ?',
    ['N28', 'O30', 'M26', 'P32'],
    1,
    'Letter positions increase by +2, +3, +4, +5: A(1)->C(3)->F(6)->J(10)->O(15). Numbers are n(n+1): 1*2=2, 2*3=6, 3*4=12, 4*5=20, 5*6=30. Thus, O30.'
  ),
  q(
    'CSIR_NET_MOCK_A_111',
    'Easy',
    'Series & Sequences',
    'What is the sum of the first 20 positive odd integers?',
    ['200', '380', '400', '420'],
    2,
    'The sum of the first n positive odd integers is n^2 = 20^2 = 400.'
  ),
  q(
    'CSIR_NET_MOCK_A_112',
    'Hard',
    'Series & Sequences',
    'Find the next term in the sequence: 0, 6, 24, 60, 120, 210, ?',
    ['290', '310', '336', '343'],
    2,
    'Terms follow n^3 - n: 1^3-1=0, 2^3-2=6, 3^3-3=24, 4^3-4=60, 5^3-5=120, 6^3-6=210, 7^3-7=343-7=336.'
  ),
  q(
    'CSIR_NET_MOCK_A_113',
    'Moderate',
    'Series & Sequences',
    'Find the missing term in the Fibonacci-like sequence: 2, 5, 7, 12, 19, 31, ?',
    ['43', '48', '50', '52'],
    2,
    'Each term from the 3rd onward is the sum of the previous two terms: 19 + 31 = 50.'
  ),
  q(
    'CSIR_NET_MOCK_A_114',
    'Hard',
    'Series & Sequences',
    'What is the sum of the series 1/(1*2) + 1/(2*3) + 1/(3*4) + ... + 1/(9*10)?',
    ['8 / 9', '9 / 10', '10 / 11', '1'],
    1,
    'Using partial fractions 1/(k*(k+1)) = 1/k - 1/(k+1), the telescoping sum equals 1 - 1/10 = 9 / 10.'
  ),
  q(
    'CSIR_NET_MOCK_A_115',
    'Moderate',
    'Series & Sequences',
    'Find the next term in the prime-based sequence: 4, 9, 25, 49, 121, ?',
    ['144', '169', '196', '225'],
    1,
    'These are squares of consecutive prime numbers: 2^2=4, 3^2=9, 5^2=25, 7^2=49, 11^2=121, next prime is 13, so 13^2 = 169.'
  ),
  q(
    'CSIR_NET_MOCK_A_116',
    'Easy',
    'Series & Sequences',
    'Find the next term in the sequence: 100, 95, 85, 70, 50, ?',
    ['20', '25', '30', '35'],
    1,
    'Differences are -5, -10, -15, -20. Next difference is -25, so 50 - 25 = 25.'
  ),
  q(
    'CSIR_NET_MOCK_A_117',
    'Hard',
    'Series & Sequences',
    'In a geometric progression, the 3rd term is 12 and the 6th term is 96. What is the 1st term?',
    ['1.5', '2', '3', '4'],
    2,
    'r^3 = T6 / T3 = 96 / 12 = 8, so r = 2. Then T3 = a * r^2 = a * 4 = 12, giving a = 3.'
  ),
  q(
    'CSIR_NET_MOCK_A_118',
    'Moderate',
    'Series & Sequences',
    'Find the next term in the sequence: 2, 3, 6, 15, 42, ?',
    ['115', '123', '126', '135'],
    1,
    'Differences are 1, 3, 9, 27 (powers of 3). Next difference = 81. Next term = 42 + 81 = 123.'
  ),

  // ==================== 8. LOGICAL & ANALYTICAL REASONING (119 - 134) ====================
  q(
    'CSIR_NET_MOCK_A_119',
    'Easy',
    'Logical Reasoning',
    'All enzymes are proteins. Some proteins are hormones. Which conclusion definitely follows?',
    [
      'All hormones are proteins',
      'Some enzymes are hormones',
      'Some proteins are enzymes',
      'No enzyme is a hormone'
    ],
    2,
    'Since all enzymes are proteins (and enzymes exist), it definitely follows that some proteins are enzymes. The other statements need not hold.'
  ),
  q(
    'CSIR_NET_MOCK_A_120',
    'Moderate',
    'Logical Reasoning',
    'A walks 10 m North, turns right and walks 15 m, turns right again and walks 10 m, and finally turns left and walks 5 m. How far and in which direction is A from the starting point?',
    ['20 m East', '20 m West', '15 m East', '10 m North'],
    0,
    'North 10 m and South 10 m cancel out vertically. Horizontally, A moves 15 m East and then turns left (from South, left is East) for 5 m more, ending 20 m East of the start.'
  ),
  q(
    'CSIR_NET_MOCK_A_121',
    'Moderate',
    'Logical Reasoning',
    'Pointing to a photograph, Maya says, "He is the only son of the father of my brother." How is the person in the photograph related to Maya?',
    ['Father', 'Uncle', 'Brother', 'Cousin'],
    2,
    'The father of Maya brother is Maya father. The only son of Maya father is Maya brother.'
  ),
  q(
    'CSIR_NET_MOCK_A_122',
    'Hard',
    'Logical Reasoning',
    'Five researchers P, Q, R, S, and T sit in a row facing North. R sits exactly in the middle. P is to the immediate left of R, and T is at the right end. Q is not adjacent to T. Who sits at the left end?',
    ['P', 'Q', 'S', 'R'],
    1,
    'Middle (pos 3) = R. Immediate left of R (pos 2) = P. Right end (pos 5) = T. Since Q is not adjacent to T (not pos 4), Q must sit at pos 1 (the left end), leaving pos 4 for S.'
  ),
  q(
    'CSIR_NET_MOCK_A_123',
    'Easy',
    'Logical Reasoning',
    'In a certain code, "CELL" is written as "DFMM". How is "GENE" written in the same code?',
    ['HFOF', 'HFOG', 'GFMF', 'IFOF'],
    0,
    'Each letter is shifted forward by 1 position in the alphabet: G->H, E->F, N->O, E->F, giving HFOF.'
  ),
  q(
    'CSIR_NET_MOCK_A_124',
    'Moderate',
    'Logical Reasoning',
    'What is the acute angle between the hour hand and the minute hand of a clock at 3:30?',
    ['60 degrees', '75 degrees', '80 degrees', '90 degrees'],
    1,
    'At 3:30, the minute hand is at 180 degrees. The hour hand is at 3*30 + 30*0.5 = 105 degrees. Angle = |180 - 105| = 75 degrees.'
  ),
  q(
    'CSIR_NET_MOCK_A_125',
    'Moderate',
    'Logical Reasoning',
    'In a row of 40 students, Priya is 14th from the left end. What is her rank from the right end?',
    ['25th', '26th', '27th', '28th'],
    2,
    'Rank from right = Total - Rank from left + 1 = 40 - 14 + 1 = 27th.'
  ),
  q(
    'CSIR_NET_MOCK_A_126',
    'Hard',
    'Logical Reasoning',
    'If January 1, 2023 was a Sunday, what day of the week was January 1, 2025?',
    ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    2,
    '2023 is a non-leap year (+1 odd day), 2024 is a leap year (+2 odd days). Total shift = 1 + 2 = 3 days. Sunday + 3 days = Wednesday.'
  ),
  q(
    'CSIR_NET_MOCK_A_127',
    'Hard',
    'Logical Reasoning',
    'Three boxes are labelled "Apples", "Oranges", and "Mixed". All three labels are incorrect. You may pick one fruit from one box without looking inside. Which box should you pick from to correctly label all three boxes?',
    ['Apples', 'Oranges', 'Mixed', 'Any of the three'],
    2,
    'Pick from the box labelled "Mixed". Since its label is wrong, it contains only Apples or only Oranges. If you draw an Apple, it is "Apples"; then the box labelled "Oranges" (which cannot be Oranges or Apples) must be "Mixed", and the box labelled "Apples" must be "Oranges".'
  ),
  q(
    'CSIR_NET_MOCK_A_128',
    'Moderate',
    'Logical Reasoning',
    'If A > B, C < D, B > C, and D < E, which of the following is definitely true?',
    ['A > D', 'E > C', 'B > D', 'A > E'],
    1,
    'From C < D and D < E, we have C < D < E, so E > C is definitely true. Relations between A/B and D/E are not fixed.'
  ),
  q(
    'CSIR_NET_MOCK_A_129',
    'Easy',
    'Logical Reasoning',
    'Which word does NOT belong with the others: Mitosis, Meiosis, Osmosis, Cytokinesis?',
    ['Mitosis', 'Meiosis', 'Osmosis', 'Cytokinesis'],
    2,
    'Mitosis, Meiosis, and Cytokinesis are processes of cell division, whereas Osmosis is passive transport of water across a membrane.'
  ),
  q(
    'CSIR_NET_MOCK_A_130',
    'Hard',
    'Logical Reasoning',
    'At a meeting, three speakers X, Y, and Z make one statement each. X: "Y is lying." Y: "Z is lying." Z: "Both X and Y are lying." Exactly one of them is telling the truth. Who is telling the truth?',
    ['X', 'Y', 'Z', 'None of them'],
    1,
    'If Y tells the truth, then Z is lying (consistent, since X and Y are not both lying) and X is lying (consistent, since Y tells the truth). If X told the truth, Y would lie and Z would also have to tell the truth, giving 2 truth-tellers (contradiction). If Z told the truth, X and Y would lie, which contradicts X lying about Y. Thus, only Y tells the truth.'
  ),
  q(
    'CSIR_NET_MOCK_A_131',
    'Moderate',
    'Logical Reasoning',
    'If "+" means multiplication, "-" means division, "*" means addition, and "/" means subtraction, what is the value of 16 - 4 + 3 * 5 / 2?',
    ['15', '17', '19', '21'],
    0,
    'Replacing symbols: 16 / 4 * 3 + 5 - 2 = (4 * 3) + 5 - 2 = 12 + 5 - 2 = 15.'
  ),
  q(
    'CSIR_NET_MOCK_A_132',
    'Moderate',
    'Logical Reasoning',
    'How many times do the hands of a clock coincide (overlap) in a 24-hour day?',
    ['20', '22', '24', '44'],
    1,
    'Clock hands coincide 11 times in every 12 hours (they do not coincide separately at 11-12 and 12-1, only at 12:00). In 24 hours, they coincide 22 times.'
  ),
  q(
    'CSIR_NET_MOCK_A_133',
    'Easy',
    'Logical Reasoning',
    'If "MOUSE" is coded as 13-15-21-19-5, how is "RAT" coded?',
    ['18-1-20', '17-1-20', '18-2-20', '19-1-21'],
    0,
    'Each letter is replaced by its alphabetical position: R=18, A=1, T=20, giving 18-1-20.'
  ),
  q(
    'CSIR_NET_MOCK_A_134',
    'Hard',
    'Logical Reasoning',
    'Six friends A, B, C, D, E, F are of different heights. A is taller than B but shorter than C. D is taller than E only. F is taller than C. Who is the third tallest?',
    ['A', 'B', 'C', 'F'],
    0,
    'Since D is taller than E only, D is 5th and E is 6th. Among the top 4, F > C > A > B, giving the full order F > C > A > B > D > E. Thus, A is the third tallest.'
  ),

  // ==================== 9. SCIENTIFIC GRAPHS (135 - 150) ====================
  q(
    'CSIR_NET_MOCK_A_135',
    'Easy',
    'Scientific Graphs',
    'In a standard Beer-Lambert plot of Absorbance (y-axis) versus Concentration (x-axis), a straight line passes through the origin with a slope of 0.25 L/mg. What is the concentration of a sample with an absorbance of 0.75?',
    ['2.0 mg/L', '3.0 mg/L', '4.0 mg/L', '0.1875 mg/L'],
    1,
    'Since y = 0.25 * x, for y = 0.75, x = 0.75 / 0.25 = 3.0 mg/L.'
  ),
  q(
    'CSIR_NET_MOCK_A_136',
    'Moderate',
    'Scientific Graphs',
    'A Lineweaver-Burk double-reciprocal plot (1/v versus 1/[S]) for an enzyme-catalysed reaction has a y-intercept of 0.05 (min/uM) and an x-intercept of -0.20 (1/mM). What are Vmax and Km?',
    [
      'Vmax = 20 uM/min, Km = 5 mM',
      'Vmax = 0.05 uM/min, Km = 0.2 mM',
      'Vmax = 20 uM/min, Km = 0.2 mM',
      'Vmax = 5 uM/min, Km = 20 mM'
    ],
    0,
    'y-intercept = 1/Vmax = 0.05, so Vmax = 1 / 0.05 = 20 uM/min. x-intercept = -1/Km = -0.20, so Km = 1 / 0.20 = 5 mM.'
  ),
  q(
    'CSIR_NET_MOCK_A_137',
    'Moderate',
    'Scientific Graphs',
    'A semi-log plot of remaining radioactive counts (log10 N on y-axis) against time t (hours on x-axis) yields a straight line with slope -0.15 per hour. What does the linearity of this plot indicate?',
    [
      'Zero-order decay kinetics',
      'First-order exponential decay kinetics',
      'Second-order decay kinetics',
      'Logistic growth kinetics'
    ],
    1,
    'Exponential decay N(t) = N0 * exp(-kt) becomes log10(N) = log10(N0) - (k / 2.303) * t, which is linear on a semi-log plot, characteristic of first-order kinetics.'
  ),
  q(
    'CSIR_NET_MOCK_A_138',
    'Hard',
    'Scientific Graphs',
    'In a logistic population growth curve (N versus t) with carrying capacity K = 1,000, at what population size N is the instantaneous growth rate (dN/dt) maximum?',
    ['250', '500', '750', '1,000'],
    1,
    'In the logistic equation dN/dt = rN(1 - N/K), the quadratic N(1 - N/K) is maximized at the inflection point N = K / 2 = 1,000 / 2 = 500.'
  ),
  q(
    'CSIR_NET_MOCK_A_139',
    'Easy',
    'Scientific Graphs',
    'A velocity-time graph of a particle is a horizontal straight line at v = 12 m/s from t = 0 s to t = 10 s. What is the total distance covered by the particle in this interval?',
    ['1.2 m', '12 m', '120 m', '240 m'],
    2,
    'Distance equals the area under the velocity-time graph: 12 m/s * 10 s = 120 m.'
  ),
  q(
    'CSIR_NET_MOCK_A_140',
    'Moderate',
    'Scientific Graphs',
    'A plot of ln(k) versus 1/T (Arrhenius plot, where T is in Kelvin) gives a straight line with slope -6,000 K. If the universal gas constant R = 8.314 J/(mol*K), what is the approximate activation energy Ea?',
    ['49.9 kJ/mol', '24.9 kJ/mol', '6.0 kJ/mol', '99.8 kJ/mol'],
    0,
    'Slope = -Ea / R, so Ea = 6000 * 8.314 = 49,884 J/mol = 49.9 kJ/mol.'
  ),
  q(
    'CSIR_NET_MOCK_A_141',
    'Moderate',
    'Scientific Graphs',
    'On a pH titration curve of a weak monoprotic acid with a strong base, the half-equivalence point occurs at 15 mL of base added, where pH = 4.75. What is the pKa of the weak acid?',
    ['2.38', '4.75', '7.00', '9.50'],
    1,
    'By the Henderson-Hasselbalch equation, at the half-equivalence point [A-] = [HA], so pH = pKa = 4.75.'
  ),
  q(
    'CSIR_NET_MOCK_A_142',
    'Hard',
    'Scientific Graphs',
    'A log-log plot of metabolic rate M against body mass W across mammals gives a straight line with slope 0.75. If Species B has 16 times the body mass of Species A, what is the ratio of their metabolic rates (M_B / M_A)?',
    ['4', '8', '12', '16'],
    1,
    'A slope of 0.75 on a log-log plot means M is proportional to W^(3/4). Thus, M_B / M_A = 16^(3/4) = (2^4)^(3/4) = 2^3 = 8.'
  ),
  q(
    'CSIR_NET_MOCK_A_143',
    'Easy',
    'Scientific Graphs',
    'A radioactive isotope has an initial activity of 800 counts/min. Looking at its decay curve, the activity drops to 400 counts/min at t = 6 hours. What will the activity be at t = 18 hours?',
    ['50 counts/min', '100 counts/min', '200 counts/min', '25 counts/min'],
    1,
    'Half-life is 6 hours. At t = 18 hours, 18 / 6 = 3 half-lives have elapsed. Activity = 800 / 2^3 = 800 / 8 = 100 counts/min.'
  ),
  q(
    'CSIR_NET_MOCK_A_144',
    'Moderate',
    'Scientific Graphs',
    'In a Michaelis-Menten plot of reaction velocity v versus substrate concentration [S], the curve approaches an asymptote at v = 80 nmol/min, and v = 40 nmol/min at [S] = 2.5 mM. What is Km?',
    ['1.25 mM', '2.5 mM', '5.0 mM', '40 mM'],
    1,
    'Vmax = 80 nmol/min. Km is defined as the substrate concentration at which v = Vmax / 2 = 40 nmol/min, which is 2.5 mM.'
  ),
  q(
    'CSIR_NET_MOCK_A_145',
    'Hard',
    'Scientific Graphs',
    'A bacterial growth curve plots log10(CFU/mL) on the y-axis versus time (hours) on the x-axis. During the exponential phase, the value rises linearly from 5.0 at t = 2 h to 8.0 at t = 7 h. What is the specific growth rate (in log10 units per hour)?',
    ['0.40', '0.50', '0.60', '0.75'],
    2,
    'Slope during exponential phase = (8.0 - 5.0) / (7 - 2) = 3.0 / 5 = 0.60 log10 units per hour.'
  ),
  q(
    'CSIR_NET_MOCK_A_146',
    'Moderate',
    'Scientific Graphs',
    'Two curves on a DNA melting graph (A260 vs Temperature) show Tm = 72 degrees C for Sample 1 and Tm = 84 degrees C for Sample 2 in identical buffer. Which statement is best supported by the graph?',
    [
      'Sample 1 has a higher GC content than Sample 2',
      'Sample 2 has a higher GC content than Sample 1',
      'Sample 1 is double-stranded and Sample 2 is single-stranded',
      'Both samples have identical base composition'
    ],
    1,
    'Higher melting temperature Tm reflects greater thermal stability due to a higher proportion of GC base pairs (3 hydrogen bonds vs 2 in AT).'
  ),
  q(
    'CSIR_NET_MOCK_A_147',
    'Hard',
    'Scientific Graphs',
    'A plot of force F (Newtons) vs extension x (metres) for a biopolymer is a straight line from (0, 0) to (0.04, 20). What is the elastic potential energy stored at x = 0.04 m?',
    ['0.20 J', '0.40 J', '0.80 J', '1.60 J'],
    1,
    'Elastic potential energy equals the area under the F-x curve: (1/2) * base * height = (1/2) * 0.04 * 20 = 0.40 J.'
  ),
  q(
    'CSIR_NET_MOCK_A_148',
    'Easy',
    'Scientific Graphs',
    'On a scatter plot of two variables X and Y, all data points lie close to a line sloping downward from top-left to bottom-right. What does this indicate?',
    [
      'Strong positive correlation',
      'Strong negative correlation',
      'Zero correlation',
      'Non-linear periodic relationship'
    ],
    1,
    'A tight downward-sloping linear trend indicates that as X increases, Y decreases proportionally, representing a strong negative correlation.'
  ),
  q(
    'CSIR_NET_MOCK_A_149',
    'Moderate',
    'Scientific Graphs',
    'In a bar chart comparing two treatments with 95% confidence interval error bars, Treatment A has mean 50 (CI: 46 to 54) and Treatment B has mean 65 (CI: 61 to 69). What can be concluded visually?',
    [
      'The difference is likely not statistically significant',
      'The means differ significantly as the 95% CIs do not overlap',
      'Treatment A has a larger variance than Treatment B',
      'Both treatments have identical medians'
    ],
    1,
    'Non-overlapping 95% confidence intervals (46-54 vs 61-69) indicate a statistically significant difference between the two group means.'
  ),
  q(
    'CSIR_NET_MOCK_A_150',
    'Hard',
    'Scientific Graphs',
    'A phase diagram of a pure substance shows the triple point at (0.006 atm, 0.01 degrees C). If a sample is kept at 0.003 atm and heated from -10 degrees C to 20 degrees C, which phase transition occurs?',
    [
      'Melting followed by boiling',
      'Sublimation (solid directly to gas)',
      'Deposition (gas directly to solid)',
      'No phase transition occurs'
    ],
    1,
    'Below the triple-point pressure (0.003 atm < 0.006 atm), the liquid phase is unstable, so heating the solid causes direct sublimation from solid to gas.'
  )
];
