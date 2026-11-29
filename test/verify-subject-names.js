const { BIOBUDDY_STUDY_MATERIAL_CATALOG } = require('../js/study-material/curriculum-data.js');
const expected = [
  'Molecular Biology',
  'Cell Biology',
  'Microbiology',
  'Biochemistry',
  'Genetics',
  'Genetic Engineering and Recombinant DNA Technology',
  'Immunology',
  'Biotechnology Fundamentals',
  'Plant Biotechnology',
  'Animal Biotechnology',
  'Medical Biotechnology',
  'Industrial Biotechnology',
  'Environmental Biotechnology',
  'Pharmaceutical Biotechnology',
  'Bioinformatics',
  'Biostatistics',
  'Bioprocess Engineering',
  'Systems Biology',
  'Genomics',
  'Proteomics',
  'Metabolomics',
  'Structural Biology',
  'Nanobiotechnology',
  'Advanced Molecular Biology and Techniques'
];

let allMatch = true;
expected.forEach((name, i) => {
  const actual = BIOBUDDY_STUDY_MATERIAL_CATALOG[i] ? BIOBUDDY_STUDY_MATERIAL_CATALOG[i].name : 'MISSING';
  if (actual !== name) {
    console.log(`Mismatch at ${i+1}: expected "${name}", got "${actual}"`);
    allMatch = false;
  }
});
if (allMatch) {
  console.log('✅ ALL 24 SUBJECT NAMES MATCH THE EXACT USER SPECIFICATION!');
  process.exit(0);
} else {
  process.exit(1);
}
