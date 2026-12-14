export type QuizQuestion = {
  question: string;
  opts: string[];
  answer: string;
};

const proteins: QuizQuestion[] = [
  {
    question:
      "About _____ of the dry weight of a typical human cell is protein.",
    opts: ["one-tenth", "one-fifth", "one-third", "one-half"],
    answer: "one-half",
  },
  {
    question: "Enzymes",
    opts: [
      "decrease the free energy change of a reaction",
      "increase the activation energy of a reaction",
      "decrease transition energy",
      "increase the equilibrium constant of a reaction",
      "None of the above",
    ],
    answer: "decrease transition energy",
  },
  {
    question:
      "Which of the following statements concerning collagen is not true?",
    opts: [
      "Collagen is a major connective tissue protein",
      "Collagen is made up of tropocollagen",
      "Tropocollagen consists of three peptide chains that are cross-linked  triple helix",
      "Collagen has a large amount of glycine and proline",
      "Collagen contains unique hydroxyglycine and hydroxyproline",
    ],
    answer: "Collagen contains unique hydroxyglycine and hydroxyproline",
  },
  {
    question:
      "For the following function, select the most closely related plasma proteins: Nonspecific transport protein for fatty acids",
    opts: [
      "Albumin",
      "alpha1-globulins",
      "alpha2-globulins",
      "beta-globulins",
      "gamma-globulins",
    ],
    answer: "Albumin",
  },
  {
    question:
      "For the following function, select the most closely related plasma proteins: Inhibitor of elastase to protect against smoke-induced obstructive lung disease",
    opts: [
      "Albumin",
      "alpha1-globulins",
      "alpha2-globulins",
      "beta-globulins",
      "gamma-globulins",
    ],
    answer: "alpha1-globulins",
  },
  {
    question:
      "For the following function, select the most closely related plasma proteins: Antibodies",
    opts: [
      "Albumin",
      "alpha1-globulins",
      "alpha2-globulins",
      "beta-globulins",
      "gamma-globulins",
    ],
    answer: "gamma-globulins",
  },
  {
    question:
      "For the following function, select the most closely related plasma proteins: Major transport protein for copper",
    opts: [
      "Albumin",
      "alpha1-globulins",
      "alpha2-globulins",
      "beta-globulins",
      "gamma-globulins",
    ],
    answer: "alpha2-globulins",
  },
  {
    question:
      "A deficiency in which of the following amino acids will result in Kwashiorkor, even though the diet may contain a large amount of protein.",
    opts: ["Serine", "Glutamate", "Tryptophan", "Alanine", "Asparagine"],
    answer: "Tryptophan",
  },
  {
    question:
      "Which of the following immunity functions is associated with a significant uptake of intact protein occurred in small intestine?",
    opts: [
      "Passive immunity during infancy",
      "IgG protects against infectionn in uteri during neonatal period",
      "IgA secrets in milk",
      "IgM responds first to a new antigen",
      "IgE is responsible for allergy",
    ],
    answer: "Passive immunity during infancy",
  },
  {
    question:
      "A patient  came to the emergency room complaining of severe abdominal pain. Laboratory analysis revealed high concentrations of dibasic amino acids in the urine. The patient's pain subsided a few hours later after he passed a kidney stone. The most likely diagnosis for this patient is:",
    opts: ["Hartnup", "Cystinuria", "Kwashiorkor", "Hyperammonemia", "Scurvy"],
    answer: "Cystinuria",
  },
  {
    question:
      "What percent of the circulating amino acids is contributed to protein synthesis?",
    opts: ["9", "10-25", "30-40", "45-55", "75"],
    answer: "75",
  },
  {
    question:
      "In humans, the major route of nitrogen transfer from amino acids into ammonia involves which of the following pairs of enzymes?",
    opts: [
      "Glutamine synthetase and urease",
      "Transaminases and glutaminase",
      "Glutamate dehydrogenase and transaminases",
      "Amino acid oxidases and arginase",
      "Glutaminase and amino acid oxidases",
    ],
    answer: "Glutamate dehydrogenase and transaminases",
  },
  {
    question: "Where is urea synthesized?",
    opts: [
      "brain and pancreas",
      "bones and joints",
      "stomach and duodenum",
      "liver and kidneys",
    ],
    answer: "liver and kidneys",
  },
  {
    question:
      "The most branched-chain amino acids (i.g. valine, isoleucine, and leucine) are metabolized in the liver but not in the skeletal muscle.",
    opts: ["True", "False"],
    answer: "False",
  },
  {
    question:
      "Human body turns over the total body protein at about 10-20% (300-400 g) each day.",
    opts: ["True", "False"],
    answer: "False",
  },
  {
    question:
      "A deficiency in which of the following amino acids will result in negatice nitrogen balance, even though the diet may contain a large amount of protein.",
    opts: ["Serine", "Glutamate", "Tryptophan", "Alanine", "Asparagine"],
    answer: "Tryptophan",
  },
  {
    question:
      "Pellagra-like symptom may be induced by which of the following conditions:",
    opts: [
      "Incomeplete dietary protein such as corn protein",
      "Inherited defects in neutral amino acid transporter",
      "Niacin Deficiency",
      "All of the above",
      "None of the above",
    ],
    answer: "All of the above",
  },
];

const lipids: QuizQuestion[] = [
  {
    question:
      "What are the most prevalent saturated fatty acids in average US diet?",
    opts: [
      "palmitic and stearic acid",
      "oleic and linoleic",
      "linoleic and linolenic",
      "acetic and butyric",
    ],
    answer: "palmitic and stearic acid",
  },
  {
    question:
      "What is formed when fatty acids are oxidized in the mitochondria?",
    opts: ["glycerol", "pyruvate", "triacylglyceride", "acetyl CoA"],
    answer: "acetyl CoA",
  },
  {
    question: "What is the normal product of the fatty acid synthase?",
    opts: ["Triacylglyceride", "Palmitate", "n-3 fatty acid", "n-6 fatty acid"],
    answer: "Palmitate",
  },
  {
    question:
      "Which fatty acid is considered essential and must be supplied by the diet?",
    opts: [
      "alpha-linolenic acid",
      "linoleic acid",
      "gamma-linolenic acid",
      "arachidonic acid",
      "Both alpha-linolenic acid and linoleic acid",
    ],
    answer: "Both alpha-linolenic acid and linoleic acid",
  },
  {
    question: "Humans build about _____mg of cholesterol each day.",
    opts: ["100", "300", "700", "2000"],
    answer: "700",
  },
  {
    question: "Cholesterol is the precursor of the following except:",
    opts: [
      "estrogens and androgens",
      "glucocorticoids",
      "bile acids",
      "vitamin D",
      "phospholipids",
    ],
    answer: "phospholipids",
  },
  {
    question: "What is the most active site of lipid digestion?",
    opts: ["stomach", "upper jejunum", "duodenum", "ileum"],
    answer: "upper jejunum",
  },
  {
    question: "The main function of lipoproteins is to",
    opts: [
      "facilitate lipid digestion",
      "protect against CVD",
      "act as the carrier of lipids",
      "provide energy",
      "all of the above",
    ],
    answer: "act as the carrier of lipids",
  },
  {
    question: "The main component of an HDL molecule is protein.",
    opts: ["True", "False"],
    answer: "True",
  },
  {
    question:
      "LDL-cholesterol is often termed \"bad cholesterol\" because it has been linked to atherogenic fatty plaque formation.",
    opts: ["true", "false"],
    answer: "true",
  },
  {
    question:
      "Trans unsaturated fatty acids are now considered more atherogenic than saturated fatty acids because they",
    opts: [
      "are unnatural and only formed during fat processing",
      "cause excess blood clotting",
      "elevate serum LDL while decreasing HDL",
      "are saturated completely",
    ],
    answer: "elevate serum LDL while decreasing HDL",
  },
  {
    question: "The mechanism of action of Orlistat is to",
    opts: [
      "inhibit pancreatic lipase activity",
      "destroy bile acids in the small intestine",
      "decrease appetite",
      "none of the above",
      "all of the above",
    ],
    answer: "inhibit pancreatic lipase activity",
  },
  {
    question: "Which hormone is considered to be an antagonist of lipolysis?",
    opts: [
      "insulin",
      "epinephrine",
      "glucagon",
      "adrenocorticotropic hormone",
      "none of the above",
    ],
    answer: "insulin",
  },
  {
    question:
      "Excessive ketone bodies may be accumulated due to reduced supply of cellular glucose and a concomitant _____ in fatty acid oxidation.",
    opts: ["increase", "decrease", "no change"],
    answer: "increase",
  },
  {
    question:
      "What is the legally intoxicated amount of alcohol in the bloodstream?",
    opts: [
      "less than 10 mg%",
      "11-24 mg%",
      "25-45 mg%",
      "50-100 mg%",
      "none of the above",
    ],
    answer: "less than 10 mg%",
  },
];

const vitamins: QuizQuestion[] = [
  {
    question:
      "When water soluble vitamins are consumed in excess of body needs, generally the excess is:",
    opts: [
      "excreted in the feces",
      "stored in liver, bone, and adipose tissue",
      "excreted in the urine",
      "not absorbed",
      "none of these",
    ],
    answer: "excreted in the urine",
  },
  {
    question:
      "Vitamin C acts as a coenzyme by maintaining iron in a reduced state in:",
    opts: [
      "collagen synthesis",
      "methylation of homocysteine",
      "release of energy from nutrients",
      "heme synthesis",
    ],
    answer: "collagen synthesis",
  },
  {
    question:
      "As little as 10 mg/day of vitamin C may be enough to prevent scurvy.",
    opts: ["True", "False"],
    answer: "True",
  },
  {
    question: "A major role for thiamin is:",
    opts: [
      "energy transformation",
      "blood coagulation",
      "collagen formation",
      "erythrocyte synthesis",
      "none of the above",
    ],
    answer: "energy transformation",
  },
  {
    question: "Why may alcoholics cause thiamin deficiency?",
    opts: [
      "alcohol prevents thiamin uptake",
      "alcohol prevents thiamin utilization",
      "alcohol destroys thiamin activity",
      "both A and B",
      "None of the above",
    ],
    answer: "both A and B",
  },
  {
    question: "Riboflavin is required for:",
    opts: [
      "formation of active folate",
      "conversion of tryptophan to niacin",
      "function of B6",
      "all of the above",
      "none of the above",
    ],
    answer: "all of the above",
  },
  {
    question:
      "Nicotinamide, but not nicotinic acid, is the form required for the synthesis of nicotinamide adenine dinucleotide.",
    opts: ["True", "False"],
    answer: "False",
  },
  {
    question: "How are the recommended intakes of nicain expressed (units)?",
    opts: [
      "grams",
      "niacin equivalents (mg)",
      "in micrograms",
      "in milliliters",
    ],
    answer: "niacin equivalents (mg)",
  },
  {
    question:
      "What are the 4 water soluble vitamins required by pyruvate dehydrogenase complex?",
    opts: ["thiamin, niacin, pantothenic acid, riboflavin"],
    answer: "thiamin, niacin, pantothenic acid, riboflavin",
  },
  {
    question: "Bioavailability of biotin is near 0% from wheat.",
    opts: ["True", "False"],
    answer: "True",
  },
  {
    question: "Intake of raw egg white may cause deficiency of",
    opts: ["pantothenic acid", "thiamin", "riboflavin", "biotin", "niacin"],
    answer: "biotin",
  },
  {
    question:
      "Which of the following is one of the main functions of vitamin B6?",
    opts: ["coagulation", "depigmentation", "transamination", "antioxidation"],
    answer: "transamination",
  },
  {
    question: "Methionine cycle requires:",
    opts: ["B6", "B12", "folate", "niacin", "all of the above"],
    answer: "all of the above",
  },
  {
    question: "Which anemia is related to folate deficiency?",
    opts: [
      "Pernicious anemia",
      "Megaloblastic anemia",
      "Hypochromic microcytic anemia",
      "Hemodilution anemia",
    ],
    answer: "Megaloblastic anemia",
  },
  {
    question:
      "To protect against birth defects, a higher RDA of folic acid has been suggested for pregnant women.",
    opts: ["True", "False"],
    answer: "True",
  },
  {
    question: "Vitamin B12 is only available from _____ products.",
    opts: ["grain", "fruit", "animal", "vegetable"],
    answer: "animal",
  },
  {
    question: "Why is the RDA of vitamin B12 so low?",
    opts: [
      "In the liver, free cobalamin can be stored for years",
      "Little B12 in the body is degraded",
      "Whole body turnover is about 0.1% daily",
      "All of the above",
      "None of the above",
    ],
    answer: "All of the above",
  },
  {
    question: "High dietary folate may cure megaloblastic anemia caused by:",
    opts: [
      "folate deficiency",
      "B12 deficiency",
      "less methionine",
      "Both A and B",
      "All of the above",
    ],
    answer: "Both A and B",
  },
  {
    question:
      "Formation of retinol from beta-carotene requires the presence of what B vitamin?",
    opts: [
      "ascorbic acid",
      "folic acid",
      "niacin",
      "pyrodoxal phosphate",
      "none of the above",
    ],
    answer: "niacin",
  },
  {
    question:
      "Dietart fat is not very important regarding the digestion and absorption of pre- and provitamin A forms.",
    opts: ["True", "False"],
    answer: "False",
  },
  {
    question: "Within the nucleus, retinoic acid binds to ____.",
    opts: [
      "retinoic acid nuclear receptors",
      "transcription factors",
      "Retinoid X receptors",
      "retinoic acid response elements",
      "Both A and C",
    ],
    answer: "Retinoid X receptors",
  },
  {
    question: "What % of vitamin D3 from diet is absorbed?",
    opts: ["20", "30", "40", "50", "100"],
    answer: "50",
  },
  {
    question: "What form of vitamin D is the major circulating form?",
    opts: [
      "calcidiol",
      "calcitriol",
      "cholecalciferol",
      "ergocalciferol",
      "none of the above",
    ],
    answer: "calcidiol",
  },
  {
    question:
      "The vitamin D receptor is a member of the super family of nuclear receptors that regulates gene expression.",
    opts: ["True", "False"],
    answer: "True",
  },
  {
    question:
      "What is the principal transport vehicle for vitamin E in the blood?",
    opts: [
      "the blood plasma",
      "lipoproteins",
      "cytochrome P450 system",
      "alpha tocopherol",
    ],
    answer: "lipoproteins",
  },
  {
    question:
      "Which mechanism has been proposed but not proved as vitamin E's principal function against chronic disease prevention?",
    opts: [
      "Immune functions",
      "Cell cycle arrest",
      "Anti-proliferation",
      "DNA repair",
      "Anti-oxidation",
    ],
    answer: "Anti-oxidation",
  },
  {
    question:
      "For which vitamin is the tolerable upper limit set because of increased tendency for bleeding?",
    opts: ["vitamin A", "vitamin D", "vitamin E", "vitamin K"],
    answer: "vitamin E",
  },
  {
    question: "What is the chemical name for vitamin K in green plants?",
    opts: ["menaquinone", "menadione", "phylloquinone", "beta-carotene"],
    answer: "phylloquinone",
  },
  {
    question:
      "As a coenzyme, vitamin K is required in the carboxylation of Gla proteins by converting glutamate residues to gamma-carboxyglutamate residues.",
    opts: ["True", "False"],
    answer: "True",
  },
  {
    question: "Vitamin K deficiency is most often observed in:",
    opts: ["old people", "adolescents", "children", "newborns"],
    answer: "newborns",
  },
];

const minerals: QuizQuestion[] = [
  {
    question: "Which food group contributes the most calcium to our diet?",
    opts: ["meat", "dairy", "fruits/vegetables", "breads/cereals"],
    answer: "dairy",
  },
  {
    question: "The primary function of the parathyroid hormone (PTH) is:",
    opts: [
      "to reduce blood calcium levels",
      "to inactivate calcitonin",
      "to stimulate calcitriol synthesis in the kidney and then enhance bone calcium levels",
      "to enhance blood calcium levels by taking calcium from bone",
    ],
    answer: "to enhance blood calcium levels by taking calcium from bone",
  },
  {
    question:
      "Which two minerals are part of the bone crystal, hydroxyapatite:",
    opts: [
      "sodium, chloride",
      "sulphur, magnesium",
      "calcium, phosphorus",
      "calcium, potassium",
    ],
    answer: "calcium, phosphorus",
  },
  {
    question:
      "Which of the following amounts comes closest to the level of sodium typically in our daily diets?",
    opts: ["0.5 g/day", "1-2 g/day", "2-3 g/day", "3-5 g/day", "5-8 g/day"],
    answer: "2-3 g/day",
  },
  {
    question: "All of the following are true about potassium except:",
    opts: [
      "It increases blood pressure",
      "Is found inside cells",
      "Helps regulate water balance and osmotic pressure",
      "Essential for muscle contractility",
    ],
    answer: "It increases blood pressure",
  },
  {
    question:
      "Oral supplements of ferrous iron are available in complexes with sulfate, succinate, citrate, lactate, tartate, fumerate or gluconate. The absorption of these nonheme iron supplements could be _____ when ingested with vitamin C or other antioxidants.",
    opts: ["increased", "decreased", "not affected"],
    answer: "increased",
  },
  {
    question:
      "Iron deficiency is second only to _____ as the most prevalent nutrition problem in the USA.",
    opts: ["high cholesterol", "malnutrition", "obesity", "low blood pressure"],
    answer: "obesity",
  },
  {
    question:
      "Among the trace minerals, which mineral participates as cofactors in the most enzyme systems?",
    opts: ["zinc", "iron", "selenium", "copper"],
    answer: "zinc",
  },
  {
    question: "Excess dietary iron can decrease copper absorption?",
    opts: ["True", "False"],
    answer: "True",
  },
  {
    question:
      "What two minerals can cause oxidative damage to cells when in their free ion forms?",
    opts: [
      "zinc and copper",
      "iron and zinc",
      "copper and iron",
      "none of the above",
    ],
    answer: "copper and iron",
  },
  {
    question:
      "Which mineral is an essential cofactor in the action of glutathione peroxidase (GPX) in the reduction of organic peroxides and hydrogen peroxide?",
    opts: ["zinc", "iron", "copper", "selenium"],
    answer: "selenium",
  },
  {
    question: "Keshan disease is associated with ______ deficiency.",
    opts: ["zinc", "copper", "selenium", "iron"],
    answer: "selenium",
  },
];

export function getQuestions(type: string): QuizQuestion[] {
  switch (type) {
    case "protein":
      return proteins;
    case "lipids":
      return lipids;
    case "vitamins":
      return vitamins;
    case "minerals":
      return minerals;
    default:
      return [] as QuizQuestion[];
  }
}
