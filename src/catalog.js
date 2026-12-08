// QLS catalog. Line format:  Name;unit;range;key=value...   Panel: Name>>sub|sub|sub
// range: a-b | a-b/c-d (male/female) | <a | >a | o:Normal/Abn1/Abn2 (first option is normal) | t:free text reference
// keys: c=default comment, h=comment if high, l=comment if low, a=comment if abnormal option, s=sample
window.CATALOG_LISTS={
UCOL:'Pale yellow/Yellow/Straw/Dark yellow/Amber/Orange/Red/Brown/Green/Colorless/Milky',
APP:'Clear/Slightly turbid/Turbid/Hazy/Cloudy/Bloody/Milky',
FAPP:'Pale yellow/Straw yellow/Clear/Slightly turbid/Turbid/Bloody/Purulent/Milky/Xanthochromic',
SCOL:'Brown/Dark brown/Yellow/Greenish/Green/Black/Red/Clay colored/Pale yellow/Orange',
DIP:'Negative/Trace/+1/+2/+3/+4',
DIPNS:'Negative/Trace/+1/+2/+3/+4/No sample',
PH:'pH 5.0/pH 5.5/pH 6.0/pH 6.5/pH 7.0/pH 7.5/pH 8.0/pH 8.5/pH 9.0/Slightly/Moderately/Markedly',
QTY:'Few/Moderate/Many/Loaded/+1/+2/+3/+4',
CAST:'0-2 per LPF/2-5 per LPF/5-10 per LPF/>10 per LPF/Few/Moderate/Many',
CGRADE:'Nil/+/++/+++',
CRYS:'Nil/Calcium oxalate monohydrate/Calcium oxalate dihydrate/Uric acid/Amorphous urates/Amorphous phosphates/Triple phosphate/Calcium phosphate/Calcium carbonate/Ammonium biurate/Cystine/Leucine/Tyrosine/Cholesterol/Sulfonamide/Bilirubin',
CASTS:'Nil/Hyaline/Fine granular/Coarse granular/Cellular/RBC casts/WBC casts/Epithelial casts/Waxy/Fatty',
PARA:'Not seen/Entamoeba histolytica cyst/Entamoeba histolytica trophozoite/Entamoeba coli cyst/Giardia lamblia cyst/Giardia lamblia trophozoite/Blastocystis hominis/Endolimax nana cyst/Iodamoeba butschlii cyst/Cryptosporidium oocysts/Cyclospora oocysts/Isospora belli/Ascaris lumbricoides ova/Trichuris trichiura ova/Enterobius vermicularis ova/Hymenolepis nana ova/Taenia species ova/Ancylostoma duodenale ova/Strongyloides stercoralis larvae/Schistosoma mansoni ova/Schistosoma haematobium ova/Fasciola ova',
ORG:'Escherichia coli/Klebsiella pneumoniae/Proteus mirabilis/Pseudomonas aeruginosa/Staphylococcus aureus/Staphylococcus epidermidis/Staphylococcus saprophyticus/Streptococcus pyogenes/Streptococcus pneumoniae/Enterococcus faecalis/Acinetobacter baumannii/Enterobacter species/Citrobacter species/Candida albicans/Candida species/Salmonella species/Mixed growth',
SORG:'Salmonella species/Shigella species/Escherichia coli O157/Campylobacter species/Vibrio cholerae/Yersinia enterocolitica/Aeromonas species/Candida species',
GROW:'Scanty growth/Light growth/Moderate growth/Heavy growth/<10^3 CFU/10^3-10^4 CFU/10^4-10^5 CFU/>=10^5 CFU'
};
window.CATALOG_RAW=`
#هيماتولوجي (Hematology)|EDTA
CBC with Differential>>Hemoglobin;g/dL;13-17/12-15.5|RBC;10^6/uL;4.5-5.9/4.1-5.1|HCT;%;40-52/36-46|MCV;fL;80-100|MCH;pg;27-33|MCHC;g/dL;32-36|RDW-CV;%;11.5-14.5|RDW-SD;fL;39-46|Platelets;10^3/uL;150-450|MPV;fL;7.5-11.5|PDW;fL;9-17|PCT;%;0.15-0.4|P-LCR;%;13-43|WBC;10^3/uL;4-11|Neutrophils;%;40-75|Segmented;%;40-75|Bands;%;0-5|Lymphocytes;%;20-45|Monocytes;%;2-10|Eosinophils;%;1-6|Basophils;%;0-1|Metamyelocytes;%;0-0|Myelocytes;%;0-0|Promyelocytes;%;0-0|Blasts;%;0-0|Atypical Lymphocytes;%;0-0|NRBC;/100 WBC;0-0|Neutrophils Absolute;10^3/uL;1.8-7.7|Segmented Absolute;10^3/uL;1.8-7.0|Bands Absolute;10^3/uL;0-0.7|Lymphocytes Absolute;10^3/uL;1-4.8|Monocytes Absolute;10^3/uL;0.2-1|Eosinophils Absolute;10^3/uL;0-0.5|Basophils Absolute;10^3/uL;0-0.2|Plasma Cells;%;0-0|Platelet Estimate;;o:Adequate/Decreased/Increased|Platelet Clumps;;o:Nil/Present|Anisocytosis;;o:None/Mild/Moderate/Marked|Hypochromia;;o:None/Mild/Moderate/Marked|Microcytosis;;o:None/Mild/Moderate/Marked|Macrocytosis;;o:None/Mild/Moderate/Marked|Poikilocytosis;;o:None/Mild/Moderate/Marked|Polychromasia;;o:None/Mild/Moderate/Marked|Other RBC Changes;;m:None/Target cells/Sickle cells/Rouleaux/Spherocytes/Schistocytes/Teardrop cells/Elliptocytes/Basophilic stippling~$QTY@1|Malaria Parasites;;o:Not seen/Seen|Toxic Granulation;;o:None/Present|Vacuolation;;o:None/Present|Dohle Bodies;;o:None/Present|Hypersegmentation;;o:None/Present|Smudge Cells;;o:None/Few/Many
Differential Count>>Neutrophils;%;40-75|Lymphocytes;%;20-45|Monocytes;%;2-10|Eosinophils;%;1-6|Basophils;%;0-1|Band forms;%;0-5|Immature Granulocytes;%;0-0.6|Neutrophils Absolute;10^3/uL;1.8-7.7|Lymphocytes Absolute;10^3/uL;1-4.8|Monocytes Absolute;10^3/uL;0.2-1|Eosinophils Absolute;10^3/uL;0-0.5|Basophils Absolute;10^3/uL;0-0.2|Blasts;%;o:Absent/Present
Hemoglobin;g/dL;13-17/12-15.5;l=Anemia: correlate with MCV/MCH and iron studies.;h=Polycythemia: correlate clinically.
RBC Count;10^6/uL;4.5-5.9/4.1-5.1
Hematocrit (HCT);%;40-52/36-46
WBC Count;10^3/uL;4-11;h=Leukocytosis.;l=Leukopenia.
Platelet Count;10^3/uL;150-450;l=Thrombocytopenia: confirm on smear.;h=Thrombocytosis.
Absolute Neutrophil Count (ANC);/uL;1500-8000;l=Neutropenia: risk of infection.
Reticulocyte Count;%;0.5-2.5
Reticulocyte Absolute;10^9/L;25-100
Corrected Reticulocyte Count>>Reticulocyte Count;%;0.5-2.5|Hematocrit (HCT);%;40-52/36-46|Corrected Reticulocyte Count;%;0.5-2
ESR (Westergren);mm/hr;0-15/0-20
ESR (1st and 2nd hour)>>ESR 1st hour;mm/hr;0-15/0-20;h=Non-specific marker of inflammation.|ESR 2nd hour;mm/hr;t:Report
Blood Film Examination (CP);;t:Normocytic normochromic RBCs, normal WBC and platelet morphology
Peripheral Blood Smear Comment;;t:Normal morphology
Blood Group ABO;;o:A/B/AB/O
Rh Factor;;o:Positive/Negative
Blood Group ABO and Rh>>ABO Group;;o:A/B/AB/O|Rh Factor;;o:Positive/Negative
Sickle Cell Test (Solubility);;o:Negative/Positive;a=Positive: confirm with Hb electrophoresis.
Hemoglobin Electrophoresis>>HbA;%;95-98|HbA2;%;2-3.5|HbF;%;0-2|HbS;%;o:Absent/Present|HbC;%;o:Absent/Present
HbA2 Quantitation;%;2-3.5;h=Raised HbA2 suggests beta-thalassemia trait.
HbF;%;0-2
G6PD Quantitative;U/g Hb;4.6-13.5;l=G6PD deficiency: avoid oxidant drugs.
G6PD Screening;;o:Normal/Deficient
Osmotic Fragility Test;;t:Normal
Malaria Film (Thick/Thin);;o:No parasites seen/Plasmodium falciparum/Plasmodium vivax/Plasmodium malariae
Malaria Rapid Antigen;;o:Negative/Positive
LE Cell Preparation;;o:Negative/Positive
Bone Marrow Aspirate Report;;t:Report
Heinz Bodies;;o:Negative/Positive
Packed Cell Volume (PCV);%;40-52/36-46
Platelet Aggregation;;t:Normal
Direct Coombs Test;;o:Negative/Positive
Indirect Coombs Test;;o:Negative/Positive
Cold Agglutinins;;o:Negative/Positive
Eosinophil Count (Direct);/uL;50-400
Total Leucocytic Count (Manual);10^3/uL;4-11
Sickling Test;;o:Negative/Positive
#التجلط (Coagulation)|Citrate
Prothrombin Time (PT)>>PT (Patient);sec;11-13.5;h=Prolonged PT: warfarin therapy, liver disease or vitamin K deficiency.|PT Control (Normal);sec;|PT Concentration;%;70-120|PT Ratio;;|ISI;;|INR;;0.8-1.2;h=Therapeutic range on warfarin is usually 2.0-3.0.
aPTT>>aPTT (Patient);sec;25-35;h=Prolonged aPTT: heparin, factor deficiency or inhibitor.|aPTT Control (Normal);sec;|aPTT Ratio;;0.8-1.2
Thrombin Time (TT)>>TT (Patient);sec;14-19|TT Control (Normal);sec;t:Report|TT Ratio;;t:Report
Fibrinogen;mg/dL;200-400
D-Dimer;ng/mL FEU;0-500;h=Raised D-dimer is non-specific. Normal value helps exclude VTE.
Bleeding Time;min;2-7
Clotting Time;min;4-9
Factor VIII Activity;%;50-150;l=Reduced: hemophilia A or von Willebrand disease.
Factor IX Activity;%;50-150;l=Reduced: hemophilia B.
Factor VII Activity;%;50-150
Factor X Activity;%;70-120
Factor XI Activity;%;50-150
Factor XII Activity;%;50-150
Von Willebrand Factor Antigen;%;50-160
Von Willebrand Factor Activity (RCo);%;50-160
Protein C Activity;%;70-140
Protein S Activity;%;60-140
Antithrombin III;%;80-120
Lupus Anticoagulant;;o:Negative/Positive
Anticardiolipin IgG;GPL;0-12
Anticardiolipin IgM;MPL;0-12
Beta-2 Glycoprotein IgG;U/mL;0-20
Factor V Leiden Mutation;;o:Not detected/Heterozygous/Homozygous
Prothrombin G20210A Mutation;;o:Not detected/Heterozygous/Homozygous
Mixing Study PT/aPTT;;t:Corrects / Does not correct
Heparin Anti-Xa;IU/mL;0.3-0.7
Coagulation Profile>>PT (Patient);sec;11-13.5;h=Prolonged PT: warfarin therapy, liver disease or vitamin K deficiency.|PT Control (Normal);sec;|PT Concentration;%;70-120|PT Ratio;;|ISI;;|INR;;0.8-1.2;h=Therapeutic range on warfarin is usually 2.0-3.0.|aPTT (Patient);sec;25-35|aPTT Control (Normal);sec;|aPTT Ratio;;0.8-1.2|Fibrinogen;mg/dL;200-400
#الكيمياء الحيوية العامة (Chemistry)|Serum
Glucose Fasting (FBS);mg/dL;70-100;h=100-125 impaired fasting glucose; >=126 suggests diabetes (confirm on repeat).;l=Hypoglycemia.
Glucose Random (RBS);mg/dL;70-140;h=>=200 with symptoms suggests diabetes.
Glucose 2h Postprandial (2hPP);mg/dL;70-140
OGTT 75g>>Fasting;mg/dL;70-100|1 hour;mg/dL;<180|2 hour;mg/dL;<140
GCT 50g (1 hour);mg/dL;<140
GTT 100g Pregnancy>>Fasting;mg/dL;<95|1 hour;mg/dL;<180|2 hour;mg/dL;<155|3 hour;mg/dL;<140
HbA1c;%;4-5.6;h=5.7-6.4% prediabetes; >=6.5% diabetes.
Estimated Average Glucose (eAG)>>HbA1c;%;4-5.6;h=5.7-6.4% prediabetes; >=6.5% diabetes.|Estimated Average Glucose (eAG);mg/dL;70-126
Fructosamine;umol/L;205-285
Urea;mg/dL;15-45
BUN;mg/dL;7-21
Creatinine;mg/dL;0.7-1.3/0.6-1.1;h=Raised creatinine: correlate with eGFR.
eGFR (CKD-EPI)>>Creatinine;mg/dL;0.7-1.3/0.6-1.1;h=Raised creatinine: correlate with eGFR.|eGFR (CKD-EPI);mL/min/1.73m2;>90;l=Reduced eGFR: suggests chronic kidney disease if persistent for more than 3 months.
Uric Acid;mg/dL;3.5-7.2/2.6-6;h=Hyperuricemia: risk of gout.
Cystatin C;mg/L;0.5-1.0
Total Protein;g/dL;6.4-8.3
Albumin;g/dL;3.5-5.2;l=Hypoalbuminemia.
Globulin>>Total Protein;g/dL;6.4-8.3|Albumin;g/dL;3.5-5.2;l=Hypoalbuminemia.|Globulin;g/dL;2-3.5
A/G Ratio>>Total Protein;g/dL;6.4-8.3|Albumin;g/dL;3.5-5.2;l=Hypoalbuminemia.|A/G Ratio;;1.1-2.2
Bilirubin Total;mg/dL;0.1-1.2;h=Hyperbilirubinemia: check direct fraction.
Bilirubin Direct;mg/dL;0-0.3
Bilirubin Indirect>>Bilirubin Total;mg/dL;0.1-1.2;h=Hyperbilirubinemia: check direct fraction.|Bilirubin Direct;mg/dL;0-0.3|Bilirubin Indirect;mg/dL;0.1-0.9
ALT (SGPT);U/L;0-41/0-33
AST (SGOT);U/L;0-40/0-32
AST/ALT Ratio>>AST (SGOT);U/L;0-40/0-32|ALT (SGPT);U/L;0-41/0-33|AST/ALT Ratio;;0.7-1.4
ALP;U/L;40-129/35-104
GGT;U/L;8-61/5-36
LDH;U/L;135-225
Amylase;U/L;28-100
Lipase;U/L;13-60
CK Total;U/L;39-308/26-192
CK-MB;U/L;0-25
Cholinesterase;U/L;5300-12900
5'-Nucleotidase;U/L;0-11
Ammonia;umol/L;16-60
Lactate;mmol/L;0.5-2.2
Ceruloplasmin;mg/dL;20-60
Alpha-1 Antitrypsin;mg/dL;90-200
Acid Phosphatase Total;U/L;0-6.5
Prostatic Acid Phosphatase;U/L;0-3.5
Liver Function Tests (LFT)>>ALT;U/L;0-41/0-33|AST;U/L;0-40/0-32|ALP;U/L;40-129/35-104|GGT;U/L;8-61/5-36|Bilirubin Total;mg/dL;0.1-1.2|Bilirubin Direct;mg/dL;0-0.3|Total Protein;g/dL;6.4-8.3|Albumin;g/dL;3.5-5.2|Globulin;g/dL;2-3.5|A/G Ratio;;1.1-2.2|Bilirubin Indirect;mg/dL;0.1-0.9|AST/ALT Ratio;;0.7-1.4
Kidney Function Tests (KFT)>>Urea;mg/dL;15-45|Creatinine;mg/dL;0.7-1.3/0.6-1.1|Uric Acid;mg/dL;3.5-7.2/2.6-6|Sodium;mmol/L;135-145|Potassium;mmol/L;3.5-5.1|BUN;mg/dL;7-21|BUN/Creatinine Ratio;;10-20|eGFR (CKD-EPI);mL/min/1.73m2;>90
Lipid Profile>>Cholesterol Total;mg/dL;<200|Triglycerides;mg/dL;<150|HDL;mg/dL;>40|LDL (calculated);mg/dL;<130|VLDL;mg/dL;<30|Non-HDL Cholesterol;mg/dL;<160|Cholesterol/HDL Ratio;;<5|LDL/HDL Ratio;;<3.5|TG/HDL Ratio;;<2
Cholesterol Total;mg/dL;<200;h=Desirable <200; borderline 200-239; high >=240.
Triglycerides;mg/dL;<150;h=Fasting sample recommended. >500 risk of pancreatitis.
HDL Cholesterol;mg/dL;>40;l=Low HDL: cardiovascular risk factor.
LDL Cholesterol (Direct);mg/dL;<130
LDL Cholesterol (Calculated)>>Cholesterol Total;mg/dL;<200;h=Desirable <200; borderline 200-239; high >=240.|HDL Cholesterol;mg/dL;>40;l=Low HDL: cardiovascular risk factor.|Triglycerides;mg/dL;<150;h=Fasting sample recommended. >500 risk of pancreatitis.|LDL Cholesterol (Calculated);mg/dL;<130
Cholesterol/HDL Ratio>>Cholesterol Total;mg/dL;<200;h=Desirable <200; borderline 200-239; high >=240.|HDL Cholesterol;mg/dL;>40;l=Low HDL: cardiovascular risk factor.|Cholesterol/HDL Ratio;;<5
LDL/HDL Ratio>>LDL Cholesterol (Direct);mg/dL;<130|HDL Cholesterol;mg/dL;>40;l=Low HDL: cardiovascular risk factor.|LDL/HDL Ratio;;<3.5
Non-HDL Cholesterol>>Cholesterol Total;mg/dL;<200;h=Desirable <200; borderline 200-239; high >=240.|HDL Cholesterol;mg/dL;>40;l=Low HDL: cardiovascular risk factor.|Non-HDL Cholesterol;mg/dL;<160
Apolipoprotein A1;mg/dL;105-205
Apolipoprotein B;mg/dL;55-140
Lipoprotein (a);mg/dL;<30
Homocysteine;umol/L;5-15
#الأملاح والمعادن (Electrolytes and Minerals)|Serum
Sodium (Na);mmol/L;135-145
Potassium (K);mmol/L;3.5-5.1;h=Check for hemolysis before reporting hyperkalemia.
Chloride (Cl);mmol/L;98-107
Bicarbonate (HCO3);mmol/L;22-29
Electrolytes Panel>>Sodium;mmol/L;135-145|Potassium;mmol/L;3.5-5.1|Chloride;mmol/L;98-107|Bicarbonate;mmol/L;22-29|Anion Gap;mmol/L;8-16
Calcium Total;mg/dL;8.6-10.2
Calcium Ionized;mmol/L;1.12-1.32
Phosphorus;mg/dL;2.5-4.5
Magnesium;mg/dL;1.7-2.2
Zinc;ug/dL;70-120
Copper;ug/dL;70-140/80-155
Anion Gap>>Sodium (Na);mmol/L;135-145|Chloride (Cl);mmol/L;98-107|Bicarbonate (HCO3);mmol/L;22-29|Anion Gap;mmol/L;8-16
Serum Osmolality;mOsm/kg;275-295
Lithium;mmol/L;0.6-1.2
Selenium;ug/L;70-150
Lead (Blood);ug/dL;<5
Mercury (Blood);ug/L;<10
Arterial Blood Gases>>pH;;7.35-7.45|pCO2;mmHg;35-45|pO2;mmHg;80-100|HCO3;mmol/L;22-26|O2 Saturation;%;95-100|Base Excess;mmol/L;-2-2
#الحديد والفيتامينات (Iron and Vitamins)|Serum
Serum Iron;ug/dL;65-175/50-170
TIBC;ug/dL;250-450
Ferritin;ng/mL;30-400/13-150;l=Low ferritin: iron deficiency.;h=Raised ferritin: iron overload or inflammation.
Transferrin;mg/dL;200-360
Soluble Transferrin Receptor;mg/L;1.9-4.4
Iron Profile>>Serum Iron;ug/dL;65-175/50-170|TIBC;ug/dL;250-450|UIBC;ug/dL;110-370|Transferrin Saturation;%;20-50|Ferritin;ng/mL;30-400/13-150
Vitamin B12;pg/mL;197-771;l=Low B12: consider MMA/homocysteine.
Folate (Serum);ng/mL;3.9-26.8
Folate (RBC);ng/mL;>280
Vitamin D 25-OH;ng/mL;30-100;l=<20 deficiency; 20-29 insufficiency.
Vitamin D 1,25-Dihydroxy;pg/mL;18-78
Vitamin A;ug/dL;30-80
Vitamin E;mg/L;5.5-17
Vitamin K;ng/mL;0.1-2.2
Vitamin C;mg/dL;0.4-2
Vitamin B1 (Thiamine);nmol/L;70-180
Vitamin B6;ng/mL;5-50
Methylmalonic Acid;nmol/L;<370
Biotin;ng/L;200-500
Beta-Carotene;ug/dL;40-160
#القلب (Cardiac Markers)|Serum
Troponin I (hs);ng/L;0-34;h=Raised troponin: correlate with ECG and symptoms; repeat serial sample.
Troponin T (hs);ng/L;0-14
Troponin I Rapid;;o:Negative/Positive
CK-MB Mass;ng/mL;0-5
Myoglobin;ng/mL;28-72
BNP;pg/mL;<100
NT-proBNP;pg/mL;<125
hs-CRP;mg/L;<3;h=1-3 average, >3 high cardiovascular risk.
Digoxin Level;ng/mL;0.8-2
#السكر والبنكرياس (Diabetes and Pancreas)|Serum
Insulin Fasting;uIU/mL;2.6-24.9
Insulin 2h PP;uIU/mL;<100
C-Peptide;ng/mL;0.8-3.5
Sugar Panel>>Glucose Fasting (FBS);mg/dL;70-100;h=100-125 impaired fasting glucose; >=126 suggests diabetes (confirm on repeat).;l=Hypoglycemia.|Urine Glucose - Fasting;;o:$DIPNS|Urine Acetone - Fasting;;o:$DIPNS|Glucose Random (RBS);mg/dL;70-140;h=>=200 with symptoms suggests diabetes.|Urine Glucose - Random;;o:$DIPNS|Urine Acetone - Random;;o:$DIPNS|Glucose 2h Postprandial (2hPP);mg/dL;70-140|Urine Glucose - 2hPP;;o:$DIPNS|Urine Acetone - 2hPP;;o:$DIPNS|HbA1c;%;4-5.6;h=5.7-6.4% prediabetes; >=6.5% diabetes.|Estimated Average Glucose (eAG);mg/dL;70-126
HbA1c Panel>>HbA1c;%;4-5.6;h=5.7-6.4% prediabetes; >=6.5% diabetes.|Estimated Average Glucose (eAG);mg/dL;70-126
HOMA-IR>>Glucose Fasting (FBS);mg/dL;70-100|Insulin Fasting;uIU/mL;2.6-24.9|HOMA-IR;;0-1.9|HOMA2-IR;;0-1.7|HOMA2-%S;%;50-999|HOMA2-%B;%;50-150|HOMA-B;%;t:Report|QUICKI;;t:Report
Anti-GAD Antibodies;U/mL;<5
Islet Cell Antibodies;;o:Negative/Positive
Microalbumin (Urine);mg/L;<20
Albumin/Creatinine Ratio (Urine)>>Microalbumin (Urine);mg/L;<20|Urine Creatinine (Spot);mg/dL;t:Report|Albumin/Creatinine Ratio (Urine);mg/g;<30
Ketones (Blood) Beta-Hydroxybutyrate;mmol/L;<0.6
Glucagon;pg/mL;50-150
#الغدة الدرقية (Thyroid)|Serum
TSH;uIU/mL;0.27-4.2;h=Raised TSH: consider primary hypothyroidism.;l=Low TSH: consider hyperthyroidism.
Free T4 (FT4);ng/dL;0.93-1.7
Free T3 (FT3);pg/mL;2-4.4
Total T4;ug/dL;5.1-14.1
Total T3;ng/dL;80-200
T3 Uptake;%;24-39
Free Thyroxine Index;;1.2-4.5
Anti-TPO;IU/mL;0-34;h=Raised: autoimmune thyroiditis (Hashimoto).
Anti-Thyroglobulin;IU/mL;0-115
TSH Receptor Antibodies (TRAb);IU/L;<1.75
Thyroglobulin;ng/mL;1.4-78
Calcitonin;pg/mL;<10
Thyroid Profile>>TSH;uIU/mL;0.27-4.2|Total T3;ng/dL;80-200|Total T4;ug/dL;5.1-14.1|Free T3;pg/mL;2-4.4|Free T4;ng/dL;0.93-1.7
#هرمونات (Hormones)|Serum
Cortisol AM;ug/dL;6.2-19.4
Cortisol PM;ug/dL;2.3-11.9
Cortisol Free (Urine 24h);ug/24h;20-90
ACTH;pg/mL;7.2-63.3
DHEA-S;ug/dL;80-560/35-430
Aldosterone;ng/dL;3-16
Renin Activity;ng/mL/h;0.5-4
Parathyroid Hormone (PTH);pg/mL;15-65
Growth Hormone (GH);ng/mL;0-8
IGF-1;ng/mL;100-300
Prolactin;ng/mL;4-15.2/4.8-23.3;h=Raised prolactin: exclude pregnancy, drugs and macroprolactin.
Macroprolactin;%;<60
FSH;mIU/mL;1.5-12.4;c=Female ranges depend on cycle phase.
LH;mIU/mL;1.7-8.6
Estradiol (E2);pg/mL;<40;c=Female ranges depend on cycle phase.
Progesterone;ng/mL;<1.4;c=Female ranges depend on cycle phase.
Testosterone Total;ng/dL;249-836/8-60
Testosterone Free;pg/mL;47-244/0.3-1.9
SHBG;nmol/L;18-54/32-128
17-OH Progesterone;ng/mL;<2
Androstenedione;ng/mL;0.5-3.4
AMH;ng/mL;1-10;l=Low AMH: reduced ovarian reserve.
Inhibin B;pg/mL;25-325
Beta-hCG Quantitative;mIU/mL;<5;h=Positive in pregnancy. Correlate with gestational age and scan.
Pregnancy Test Urine (hCG);;o:Negative/Positive
Pregnancy Test Serum (hCG);;o:Negative/Positive
Estriol (Unconjugated);ng/mL;0-5
Oxytocin;pg/mL;0-5
Catecholamines Plasma Epinephrine;pg/mL;<50
Metanephrines (Urine 24h);ug/24h;<400
VMA (Urine 24h);mg/24h;<6.8
5-HIAA (Urine 24h);mg/24h;<6
Serotonin;ng/mL;50-220
Gastrin;pg/mL;<100
Leptin;ng/mL;2-20
Melatonin;pg/mL;10-60
Female Hormone Profile>>FSH;mIU/mL;1.5-12.4|LH;mIU/mL;1.7-8.6|Estradiol;pg/mL;<40|Prolactin;ng/mL;4.8-23.3|Progesterone;ng/mL;<1.4|Testosterone;ng/dL;8-60
Hormones Panel>>TSH;uIU/mL;0.27-4.2;h=Raised TSH: consider primary hypothyroidism.;l=Low TSH: consider hyperthyroidism.|Free T4 (FT4);ng/dL;0.93-1.7|Free T3 (FT3);pg/mL;2-4.4|Prolactin;ng/mL;4-15.2/4.8-23.3;h=Raised prolactin: exclude pregnancy, drugs and macroprolactin.|LH;mIU/mL;1.7-8.6|FSH;mIU/mL;1.5-12.4;c=Female ranges depend on cycle phase.|Estradiol (E2);pg/mL;<40;c=Female ranges depend on cycle phase.|Progesterone;ng/mL;<1.4;c=Female ranges depend on cycle phase.|Testosterone Total;ng/dL;249-836/8-60|Cortisol AM;ug/dL;6.2-19.4|DHEA-S;ug/dL;80-560/35-430
Infertility Profile Male>>FSH;mIU/mL;1.5-12.4|LH;mIU/mL;1.7-8.6|Testosterone;ng/dL;249-836|Prolactin;ng/mL;4-15.2
#دلالات الأورام (Tumor Markers)|Serum
PSA Total;ng/mL;0-4;h=Raised PSA: correlate with age, prostatitis and DRE.
PSA Free;ng/mL;0-1
Free/Total PSA Ratio>>PSA Free;ng/mL;0-1|PSA Total;ng/mL;0-4;h=Raised PSA: correlate with age, prostatitis and DRE.|Free/Total PSA Ratio;%;>25
CEA;ng/mL;0-5;h=Raised CEA: smokers may have mild elevation.
AFP;ng/mL;0-8
CA 125;U/mL;0-35
CA 15-3;U/mL;0-30
CA 19-9;U/mL;0-37
CA 72-4;U/mL;0-6.9
CA 27.29;U/mL;0-38
HE4;pmol/L;<70
ROMA Index;%;<11
NSE;ng/mL;<16.3
Beta-2 Microglobulin;mg/L;0.8-2.2
Cyfra 21-1;ng/mL;<3.3
SCC Antigen;ng/mL;<1.5
Chromogranin A;ng/mL;<100
Thyroglobulin (Tumor Marker);ng/mL;1.4-78
LDH (Tumor Marker);U/L;135-225
Beta-hCG (Tumor Marker);mIU/mL;<5
Bence Jones Protein (Urine);;o:Negative/Positive
Serum Protein Electrophoresis>>Albumin;%;55-65|Alpha-1;%;2-4|Alpha-2;%;7-11|Beta;%;8-13|Gamma;%;11-21|M-Band;;o:Not detected/Detected
Immunofixation Electrophoresis;;t:No monoclonal band detected
Free Light Chains Kappa;mg/L;3.3-19.4
Free Light Chains Lambda;mg/L;5.7-26.3
Kappa/Lambda Ratio;;0.26-1.65
Immunoglobulins>>IgG;mg/dL;700-1600|IgA;mg/dL;70-400|IgM;mg/dL;40-230|IgE Total;IU/mL;0-100
IgG;mg/dL;700-1600
IgA;mg/dL;70-400
IgM;mg/dL;40-230
IgE Total;IU/mL;0-100
IgG Subclasses;mg/dL;t:By subclass
#المناعة والروماتيزم (Immunology)|Serum
ANA Titer;;o:Negative/Positive 1:80/Positive 1:160/Positive 1:320/Positive 1:640;a=Positive ANA: correlate with pattern and specific antibodies.
ANA Pattern;;t:Homogeneous / Speckled / Nucleolar / Centromere
Anti-dsDNA;IU/mL;0-30
Anti-Sm;U/mL;<7
Anti-RNP;U/mL;<7
Anti-SSA (Ro);U/mL;<7
Anti-SSB (La);U/mL;<7
Anti-Scl-70;U/mL;<7
Anti-Centromere;U/mL;<7
Anti-Jo-1;U/mL;<7
ENA Profile;;o:Negative/Positive
Anti-Histone;U/mL;<7
Rheumatoid Factor (Quantitative);IU/mL;0-14
RF Latex;;o:Negative/Positive
Anti-CCP;U/mL;0-17;h=Positive anti-CCP is specific for rheumatoid arthritis.
ASO Titer;IU/mL;0-200
ASO Latex;;o:Negative/Positive
CRP Quantitative;mg/L;0-5
CRP Latex;;o:Negative/Positive
C3 Complement;mg/dL;90-180
C4 Complement;mg/dL;10-40
CH50;U/mL;31-66
C1 Inhibitor;mg/dL;21-39
HLA-B27;;o:Negative/Positive
HLA-B51;;o:Negative/Positive
HLA-DQ2/DQ8;;o:Negative/Positive
ANCA c-ANCA (PR3);U/mL;<20
ANCA p-ANCA (MPO);U/mL;<20
Anti-GBM;U/mL;<20
AMA (Anti-Mitochondrial);;o:Negative/Positive
ASMA (Anti-Smooth Muscle);;o:Negative/Positive
Anti-LKM1;;o:Negative/Positive
Anti-Parietal Cell;;o:Negative/Positive
Anti-Intrinsic Factor;;o:Negative/Positive
Anti-Tissue Transglutaminase IgA (tTG);U/mL;<20;h=Positive: suggests celiac disease; confirm with biopsy.
Anti-Tissue Transglutaminase IgG;U/mL;<20
Anti-Endomysial IgA;;o:Negative/Positive
Anti-Gliadin IgA (DGP);U/mL;<20
Anti-Gliadin IgG (DGP);U/mL;<20
Anti-Phospholipid IgG;GPL;<15
Anti-Phospholipid IgM;MPL;<15
Anti-Ovarian Antibodies;;o:Negative/Positive
Anti-Sperm Antibodies;;o:Negative/Positive
Anti-Acetylcholine Receptor;nmol/L;<0.4
Anti-Thyroid Microsomal;IU/mL;<35
Anti-Insulin Antibodies;U/mL;<10
Anti-Adrenal Antibodies;;o:Negative/Positive
Anti-Neuronal Antibodies;;o:Negative/Positive
Cryoglobulins;;o:Negative/Positive
Rose Bengal (Brucella Screen);;o:Negative/Positive
Allergy Panel Food (Specific IgE);kU/L;<0.35
Allergy Panel Inhalant (Specific IgE);kU/L;<0.35
Specific IgE Egg White;kU/L;<0.35
Specific IgE Milk;kU/L;<0.35
Specific IgE Wheat;kU/L;<0.35
Specific IgE Peanut;kU/L;<0.35
Specific IgE House Dust Mite;kU/L;<0.35
Specific IgE Pollen;kU/L;<0.35
Tryptase;ug/L;<11.4
Eosinophil Cationic Protein;ug/L;<15
#الفيروسات والسيرولوجي (Serology and Infectious Diseases)|Serum
HBsAg;;o:Non-reactive/Reactive;a=Reactive: confirm and evaluate HBV DNA and LFT.
HBsAb (Anti-HBs);mIU/mL;>10;l=<10 not immune.
HBeAg;;o:Non-reactive/Reactive
HBeAb (Anti-HBe);;o:Non-reactive/Reactive
HBcAb Total;;o:Non-reactive/Reactive
HBcAb IgM;;o:Non-reactive/Reactive
HBV DNA PCR Quantitative;IU/mL;<20
HCV Ab;;o:Non-reactive/Reactive;a=Reactive: confirm with HCV RNA PCR.
HCV RNA PCR Quantitative;IU/mL;<15
HCV Genotype;;t:Not applicable
HIV 1/2 Ag/Ab (4th gen);;o:Non-reactive/Reactive;a=Reactive screen requires confirmatory testing.
HIV Rapid Test;;o:Negative/Positive
HIV RNA PCR;copies/mL;<50
HAV IgM;;o:Non-reactive/Reactive
HAV IgG;;o:Non-reactive/Reactive
HEV IgM;;o:Non-reactive/Reactive
HEV IgG;;o:Non-reactive/Reactive
HDV Ab;;o:Non-reactive/Reactive
CMV IgM;;o:Negative/Positive/Equivocal
CMV IgG;;o:Negative/Positive/Equivocal
CMV DNA PCR;copies/mL;t:Not detected
EBV VCA IgM;;o:Negative/Positive
EBV VCA IgG;;o:Negative/Positive
EBV EBNA IgG;;o:Negative/Positive
EBV DNA PCR;copies/mL;t:Not detected
HSV 1 IgM;;o:Negative/Positive
HSV 1 IgG;;o:Negative/Positive
HSV 2 IgM;;o:Negative/Positive
HSV 2 IgG;;o:Negative/Positive
VZV IgM;;o:Negative/Positive
VZV IgG;;o:Negative/Positive
Rubella IgM;;o:Negative/Positive
Rubella IgG;IU/mL;>10
Toxoplasma IgM;;o:Negative/Positive
Toxoplasma IgG;IU/mL;<1
Toxoplasma IgG Avidity;%;t:High avidity excludes recent infection
TORCH Screen>>Toxoplasma IgG;;o:Negative/Positive|Toxoplasma IgM;;o:Negative/Positive|Rubella IgG;;o:Negative/Positive|Rubella IgM;;o:Negative/Positive|CMV IgG;;o:Negative/Positive|CMV IgM;;o:Negative/Positive|HSV IgG;;o:Negative/Positive|HSV IgM;;o:Negative/Positive
Viruses Panel>>HAV IgM;;o:Non-reactive/Reactive|HAV IgG;;o:Non-reactive/Reactive|HBsAg;;o:Non-reactive/Reactive;a=Reactive: confirm and evaluate HBV DNA and LFT.|HBsAb (Anti-HBs);mIU/mL;>10;l=<10 not immune.|HBeAg;;o:Non-reactive/Reactive|HBeAb (Anti-HBe);;o:Non-reactive/Reactive|HBcAb Total;;o:Non-reactive/Reactive|HBcAb IgM;;o:Non-reactive/Reactive|HBV DNA PCR Quantitative;IU/mL;<20|HCV Ab;;o:Non-reactive/Reactive;a=Reactive: confirm with HCV RNA PCR.|HCV RNA PCR Quantitative;IU/mL;<15|HCV Genotype;;t:Not applicable|HDV Ab;;o:Non-reactive/Reactive|HEV IgM;;o:Non-reactive/Reactive|HEV IgG;;o:Non-reactive/Reactive|CMV IgM;;o:Negative/Positive/Equivocal|CMV IgG;;o:Negative/Positive/Equivocal|CMV DNA PCR;copies/mL;t:Not detected|EBV VCA IgM;;o:Negative/Positive|EBV VCA IgG;;o:Negative/Positive|EBV EBNA IgG;;o:Negative/Positive|EBV DNA PCR;copies/mL;t:Not detected|HSV 1 IgM;;o:Negative/Positive|HSV 1 IgG;;o:Negative/Positive|HSV 2 IgM;;o:Negative/Positive|HSV 2 IgG;;o:Negative/Positive|VZV IgM;;o:Negative/Positive|VZV IgG;;o:Negative/Positive|Rubella IgM;;o:Negative/Positive|Rubella IgG;IU/mL;>10|Toxoplasma IgM;;o:Negative/Positive|Toxoplasma IgG;IU/mL;<1|Toxoplasma IgG Avidity;%;t:High avidity excludes recent infection|COVID-19 PCR;;o:Not detected/Detected|COVID-19 Rapid Antigen;;o:Negative/Positive|COVID-19 IgG (Spike);AU/mL;<50|COVID-19 IgM;;o:Negative/Positive|Influenza A/B Rapid Antigen;;o:Negative/Influenza A/Influenza B|RSV Rapid Antigen;;o:Negative/Positive|Mycoplasma pneumoniae IgM;;o:Negative/Positive|Chlamydia trachomatis PCR;;o:Not detected/Detected|Chlamydia IgG;;o:Negative/Positive|Chlamydia IgM;;o:Negative/Positive|Neisseria gonorrhoeae PCR;;o:Not detected/Detected|Mycoplasma genitalium PCR;;o:Not detected/Detected|Ureaplasma PCR;;o:Not detected/Detected|HPV DNA PCR High-Risk;;o:Not detected/Detected|HPV Genotyping;;t:Not detected|VDRL/RPR;;o:Non-reactive/Reactive|RPR Titer;;t:Not applicable|TPHA;;o:Non-reactive/Reactive|FTA-ABS;;o:Non-reactive/Reactive|Syphilis Total Ab (Treponemal);;o:Non-reactive/Reactive|Tuberculosis IGRA (QuantiFERON);;o:Negative/Positive/Indeterminate|TB PCR (GeneXpert MTB/RIF);;o:Not detected/Detected/Rifampicin resistance detected|Tuberculin Skin Test (Mantoux);mm;<10|TB IgG/IgM Rapid;;o:Negative/Positive|H. pylori Ag (Stool);;o:Negative/Positive|H. pylori IgG;;o:Negative/Positive|H. pylori IgA;;o:Negative/Positive|H. pylori Urea Breath Test;;o:Negative/Positive|Brucella Agglutination (Standard Tube);;o:Negative/1:40/1:80/1:160/1:320/1:640;c=Titer >=1:160 is significant.|Brucella IgM;;o:Negative/Positive|Brucella IgG;;o:Negative/Positive|Salmonella typhi O;;o:Negative/1:20/1:40/1:80/1:160/1:320|Salmonella typhi H;;o:Negative/1:20/1:40/1:80/1:160/1:320|Paratyphi AO;;o:Negative/1:20/1:40/1:80/1:160|Paratyphi AH;;o:Negative/1:20/1:40/1:80/1:160|Paratyphi BO;;o:Negative/1:20/1:40/1:80/1:160|Paratyphi BH;;o:Negative/1:20/1:40/1:80/1:160;c=Interpret with clinical picture; titers >=1:160 are significant.|Typhoid IgM Rapid;;o:Negative/Positive|Bartonella IgG;;o:Negative/Positive|Leptospira IgM;;o:Negative/Positive|Rickettsia IgG;;o:Negative/Positive|Q Fever IgG;;o:Negative/Positive|Procalcitonin;ng/mL;<0.5;h=>2 suggests systemic bacterial infection/sepsis.|Leishmania Ab;;o:Negative/Positive|Schistosoma IgG;;o:Negative/Positive|Echinococcus (Hydatid) IgG;;o:Negative/Positive|Entamoeba histolytica IgG;;o:Negative/Positive|Toxocara IgG;;o:Negative/Positive|Fasciola IgG;;o:Negative/Positive|Trichinella IgG;;o:Negative/Positive|Cysticercosis IgG;;o:Negative/Positive|Dengue NS1 Ag;;o:Negative/Positive|Dengue IgM;;o:Negative/Positive|Dengue IgG;;o:Negative/Positive|Chikungunya IgM;;o:Negative/Positive|Measles IgG;;o:Negative/Positive|Mumps IgG;;o:Negative/Positive|Parvovirus B19 IgM;;o:Negative/Positive|Parvovirus B19 IgG;;o:Negative/Positive|Infectious Mononucleosis (Monospot);;o:Negative/Positive|HIV Rapid Test;;o:Negative/Positive|HIV RNA PCR;copies/mL;<50|HIV 1/2 Ag/Ab (4th gen);;o:Non-reactive/Reactive;a=Reactive screen requires confirmatory testing.
Measles IgG;;o:Negative/Positive
Mumps IgG;;o:Negative/Positive
Parvovirus B19 IgM;;o:Negative/Positive
Parvovirus B19 IgG;;o:Negative/Positive
Dengue NS1 Ag;;o:Negative/Positive
Dengue IgM;;o:Negative/Positive
Dengue IgG;;o:Negative/Positive
Chikungunya IgM;;o:Negative/Positive
COVID-19 PCR;;o:Not detected/Detected
COVID-19 Rapid Antigen;;o:Negative/Positive
COVID-19 IgG (Spike);AU/mL;<50
COVID-19 IgM;;o:Negative/Positive
Influenza A/B Rapid Antigen;;o:Negative/Influenza A/Influenza B
RSV Rapid Antigen;;o:Negative/Positive
Widal Test>>Salmonella typhi O;;o:Negative/1:20/1:40/1:80/1:160/1:320|Salmonella typhi H;;o:Negative/1:20/1:40/1:80/1:160/1:320|Paratyphi AO;;o:Negative/1:20/1:40/1:80/1:160|Paratyphi AH;;o:Negative/1:20/1:40/1:80/1:160|Paratyphi BO;;o:Negative/1:20/1:40/1:80/1:160|Paratyphi BH;;o:Negative/1:20/1:40/1:80/1:160;c=Interpret with clinical picture; titers >=1:160 are significant.
Typhoid IgM Rapid;;o:Negative/Positive
Brucella Agglutination (Standard Tube);;o:Negative/1:40/1:80/1:160/1:320/1:640;c=Titer >=1:160 is significant.
Brucella IgM;;o:Negative/Positive
Brucella IgG;;o:Negative/Positive
VDRL/RPR;;o:Non-reactive/Reactive
RPR Titer;;t:Not applicable
TPHA;;o:Non-reactive/Reactive
FTA-ABS;;o:Non-reactive/Reactive
Syphilis Total Ab (Treponemal);;o:Non-reactive/Reactive
H. pylori Ag (Stool);;o:Negative/Positive
H. pylori IgG;;o:Negative/Positive
H. pylori IgA;;o:Negative/Positive
H. pylori Urea Breath Test;;o:Negative/Positive
Chlamydia trachomatis PCR;;o:Not detected/Detected
Chlamydia IgG;;o:Negative/Positive
Chlamydia IgM;;o:Negative/Positive
Neisseria gonorrhoeae PCR;;o:Not detected/Detected
Mycoplasma pneumoniae IgM;;o:Negative/Positive
Mycoplasma genitalium PCR;;o:Not detected/Detected
Ureaplasma PCR;;o:Not detected/Detected
HPV DNA PCR High-Risk;;o:Not detected/Detected
HPV Genotyping;;t:Not detected
Leptospira IgM;;o:Negative/Positive
Leishmania Ab;;o:Negative/Positive
Schistosoma IgG;;o:Negative/Positive
Echinococcus (Hydatid) IgG;;o:Negative/Positive
Entamoeba histolytica IgG;;o:Negative/Positive
Toxocara IgG;;o:Negative/Positive
Fasciola IgG;;o:Negative/Positive
Trichinella IgG;;o:Negative/Positive
Cysticercosis IgG;;o:Negative/Positive
Lyme IgG;;o:Negative/Positive
Q Fever IgG;;o:Negative/Positive
Rickettsia IgG;;o:Negative/Positive
Tuberculosis IGRA (QuantiFERON);;o:Negative/Positive/Indeterminate
TB PCR (GeneXpert MTB/RIF);;o:Not detected/Detected/Rifampicin resistance detected
Tuberculin Skin Test (Mantoux);mm;<10
TB IgG/IgM Rapid;;o:Negative/Positive
Procalcitonin;ng/mL;<0.5;h=>2 suggests systemic bacterial infection/sepsis.
Infectious Mononucleosis (Monospot);;o:Negative/Positive
Bartonella IgG;;o:Negative/Positive
Hepatitis Screen>>HBsAg;;o:Non-reactive/Reactive|HCV Ab;;o:Non-reactive/Reactive|HIV 1/2;;o:Non-reactive/Reactive
Pre-Marital Screen>>HBsAg;;o:Non-reactive/Reactive|HCV Ab;;o:Non-reactive/Reactive|HIV 1/2;;o:Non-reactive/Reactive|VDRL;;o:Non-reactive/Reactive
#تحليل البول (Urine)|Urine
Urine Complete Analysis (CUE)>>Volume;;o:Normal/Decreased/Increased|Color;;o:$UCOL@3|Odor;;o:Aromatic/Ammoniacal/Fruity/Foul|Aspect;;o:$APP|Deposit;;o:Nil/Present|Reaction;pH;4.5-8|Protein;;o:$DIP|Sugar;;o:$DIP|Acetone;;o:$DIP|Nitrite;;o:Negative/Positive|Specific Gravity;;1010-1030|Bilirubin;;o:Negative/+1/+2/+3|Urobilinogen;;o:Normal/Increased|Leucocytes;;o:$DIP|Blood;;o:$DIP|Pus Cells;/HPF;c:0-5|R.B.Cs;/HPF;c:0-2|Epithelial Cells;;m:Nil/Present~$QTY@2|Casts;;m:Nil/Hyaline/Granular/Cellular/Other~$CGRADE@1|Crystal;;m:$CRYS~$QTY@1|Amorphous;;m:Nil/Present~$QTY@1|Ova;;m:Nil/Present~$QTY@2|Trophozoite;;m:Nil/Present~$QTY@1|Mucus;;m:Nil/Present~$QTY@2|Urine Artifacts;;m:Nil/Present~$QTY@1|Fungi;;m:Nil/Yeast cells/Budding yeast/Pseudohyphae~$QTY@1|Bacteria;;m:Nil/Bacilli/Cocci/Mixed~$QTY@1
Urine Physical Examination>>Color;;o:$UCOL@3|Appearance;;o:$APP|Reaction;;m:Acidic/Neutral/Alkaline~$PH@2|pH;;4.5-8|Specific Gravity;;1010-1030|Odor;;o:Aromatic/Ammoniacal/Fruity/Foul
Urine Dipstick (Chemical)>>Protein;;o:$DIP|Glucose;;o:$DIP|Ketones;;o:$DIP|Bilirubin;;o:Negative/+1/+2/+3|Urobilinogen;;o:Normal/Increased|Blood;;o:$DIP|Nitrite;;o:Negative/Positive|Leukocyte Esterase;;o:$DIP
Urine Microscopy>>Pus Cells;/HPF;c:0-5|RBCs;/HPF;c:0-2|Pus Cell Type;;m:Not seen/Intact pus cells/Degenerated pus cells (ghost cells)/Pus cell clumps/Neutrophils predominant/Lymphocytes predominant/Eosinophils (Hansel stain)/Mononuclear cells~$QTY@1;x=Intact pus cells::Intact pus cells indicate active inflammation or infection in the urinary tract. Correlate with urine culture and clinical findings.##Degenerated pus cells (ghost cells)::Degenerated (ghost) pus cells are seen with cell lysis in old, dilute or alkaline urine and still indicate pyuria. Re-examine a fresh sample and correlate with culture.##Pus cell clumps::Pus cell clumps indicate significant pyuria. Correlate with urine culture and clinical findings.##Neutrophils predominant::Neutrophil predominance is typical of bacterial urinary tract infection and acute inflammation.##Lymphocytes predominant::Lymphocyte predominance can be seen with chronic inflammation, viral infection, or chronic interstitial nephritis. Clinical correlation is advised.##Eosinophils (Hansel stain)::Urinary eosinophils may be associated with acute interstitial nephritis but are neither sensitive nor specific. Clinical correlation is required.##Mononuclear cells::Mononuclear cells (lymphocytes and monocytes) in urine are non-specific and may reflect chronic inflammation or renal parenchymal disease. Clinical correlation is advised.|RBC Morphology;;m:Not seen/Isomorphic RBCs (non-glomerular)/Dysmorphic RBCs (glomerular)/Mixed isomorphic and dysmorphic/Acanthocytes/Crenated RBCs/Ghost (lysed) RBCs~Few/Moderate/Many/<5%/5-20%/>20%/>40%@1;x=Isomorphic RBCs (non-glomerular)::Isomorphic RBCs with normal shape suggest a non-glomerular (urologic) source of bleeding such as stones, infection or lower tract lesions. Clinical correlation is advised.##Dysmorphic RBCs (glomerular)::Dysmorphic RBCs suggest a glomerular source of hematuria such as glomerulonephritis. Correlate with proteinuria, RBC casts, blood pressure and renal function, and consider nephrology review. Cut-offs for the percentage vary between references.##Mixed isomorphic and dysmorphic::A mixed population of isomorphic and dysmorphic RBCs does not clearly separate glomerular from non-glomerular bleeding. Correlate with other urine findings and clinical context.##Acanthocytes::Acanthocytes (ring-shaped RBCs with blebs) are the most specific dysmorphic form. A level of 5% or more supports glomerular bleeding. Correlate clinically.##Crenated RBCs::Crenated RBCs are usually an artifact of concentrated (hypertonic) urine and do not by themselves indicate glomerular disease.##Ghost (lysed) RBCs::Ghost (lysed) RBCs are seen in dilute or alkaline urine and may indicate older bleeding. The true RBC count may be underestimated, so correlate with the dipstick blood result.|Squamous Epithelial Cells;;m:Nil/Present~$QTY@2|Transitional Epithelial Cells;;m:Nil/Present~$QTY@2|Renal Tubular Epithelial Cells;;m:Nil/Present~$QTY@2|Hyaline Casts;;m:Nil/Present~$CAST@1|Granular Casts;;m:Nil/Fine granular/Coarse granular~$CAST@1|Cellular Casts;;m:Nil/RBC casts/WBC casts/Epithelial casts~$CAST@1|Other Casts;;m:Nil/Waxy/Fatty~$CAST@1|Crystals;;m:$CRYS~$QTY@1|Bacteria;;m:Nil/Bacilli/Cocci/Mixed~$QTY@1|Yeast Cells;;m:Nil/Budding yeast/Pseudohyphae~$QTY@1|Mucus Threads;;m:Nil/Present~$QTY@2|Trichomonas;;m:Nil/Trichomonas vaginalis~$QTY@1|Sperms;;m:Nil/Present~$QTY@2
Urine Protein (Qualitative);;o:$DIP
Urine Sugar (Qualitative);;o:$DIP
Urine Ketones;;o:$DIP
Urine Bile Salts and Pigments;;o:Negative/Positive
Urine Urobilinogen;;o:Normal/Increased
Urine Specific Gravity;;1010-1030
Urine pH;;4.5-8
Urine Occult Blood;;o:Negative/Positive
Urine Protein 24h;mg/24h;<150
Urine Protein/Creatinine Ratio>>Urine Protein (Spot);mg/dL;t:Report|Urine Creatinine (Spot);mg/dL;t:Report|Urine Protein/Creatinine Ratio;mg/g;<200
Urine Creatinine 24h;g/24h;0.8-2.0
Creatinine Clearance;mL/min;85-125
Urine Urea 24h;g/24h;12-20
Urine Uric Acid 24h;mg/24h;250-750
Urine Sodium 24h;mmol/24h;40-220
Urine Potassium 24h;mmol/24h;25-125
Urine Calcium 24h;mg/24h;100-300
Urine Phosphorus 24h;g/24h;0.4-1.3
Urine Oxalate 24h;mg/24h;<45
Urine Citrate 24h;mg/24h;320-1240
Urine Cystine;;o:Negative/Positive
Urine Osmolality;mOsm/kg;300-900
Urine Amylase;U/L;<450
Urine Myoglobin;;o:Negative/Positive
Urine Hemosiderin;;o:Negative/Positive
Urine Porphobilinogen;;o:Negative/Positive
Urine Drug Screen (Multi-panel)>>Amphetamines;;o:Negative/Positive|Cannabis (THC);;o:Negative/Positive|Cocaine;;o:Negative/Positive|Opiates;;o:Negative/Positive|Benzodiazepines;;o:Negative/Positive|Barbiturates;;o:Negative/Positive|Methadone;;o:Negative/Positive|Tramadol;;o:Negative/Positive;c=Screening result only; positives need confirmation by GC-MS/LC-MS.
Urine Culture and Sensitivity;;m:No growth/$ORG~$GROW@1;c=Significant bacteriuria >=10^5 CFU/mL.
Urine Cytology;;t:Negative for malignant cells
#البراز (Stool)|Stool
Stool Complete Examination>>Color;;o:$SCOL@3|Consistency;;o:Formed/Semi-formed/Soft/Pasty/Loose/Watery/Hard/Mucoid@3|Odor;;o:Normal/Offensive/Foul|Reaction;;m:Acidic/Neutral/Alkaline@3|Mucus;;m:Absent/Present~Few/Moderate/Many@1|Blood (Macroscopic);;m:Absent/Present~Streaks/Mixed/Frank@1|Pus Cells;/HPF;c:0-5|RBCs;/HPF;c:0-2|Vegetable Fibers;;o:Nil/Few/Moderate/Many|Muscle Fibers;;o:Nil/Few/Moderate/Many|Starch Granules;;o:Nil/Few/Moderate/Many|Fat Globules;;o:Nil/Few/Moderate/Many|Ova;;m:Not seen/Ascaris lumbricoides/Trichuris trichiura/Enterobius vermicularis/Hymenolepis nana/Taenia species/Ancylostoma duodenale/Schistosoma mansoni/Schistosoma haematobium/Fasciola~$QTY@1|Cysts;;m:Not seen/Entamoeba histolytica/dispar/Entamoeba coli/Giardia lamblia/Endolimax nana/Iodamoeba butschlii~$QTY@1|Trophozoites;;m:Not seen/Entamoeba histolytica/Giardia lamblia/Entamoeba coli/Trichomonas hominis/Dientamoeba fragilis~$QTY@1|Oocysts;;m:Not seen/Cryptosporidium/Cyclospora/Isospora belli~$QTY@1|Larvae;;m:Not seen/Strongyloides stercoralis/Hookworm~$QTY@1|Other Parasites;;m:Not seen/Blastocystis hominis/Adult worm (macroscopic)~$QTY@1|Yeast Cells;;m:Nil/Budding yeast~$QTY@1|Charcot-Leyden Crystals;;m:Nil/Present~$QTY@1|Bacterial Flora;;o:Normal/Increased/Decreased
Stool Occult Blood (FOBT);;o:Negative/Positive
Stool FIT (Immunochemical);;o:Negative/Positive
Stool Reducing Substances;;o:Negative/Positive
Stool pH;;5.5-7.5
Stool Fat (Sudan III);;o:Negative/Positive
Stool Calprotectin;ug/g;<50;h=Raised: suggests intestinal inflammation.
Stool Lactoferrin;;o:Negative/Positive
Fecal Elastase;ug/g;>200;l=Low: exocrine pancreatic insufficiency.
Stool Culture and Sensitivity;;m:No pathogens isolated/$SORG~$GROW@1
Stool Rotavirus Ag;;o:Negative/Positive
Stool Adenovirus Ag;;o:Negative/Positive
Stool Norovirus PCR;;o:Not detected/Detected
Stool Giardia Ag;;o:Negative/Positive
Stool Entamoeba histolytica Ag;;o:Negative/Positive
Stool Cryptosporidium Ag;;o:Negative/Positive
Stool Clostridioides difficile Toxin;;o:Negative/Positive
Stool Concentration Technique;;m:$PARA~$QTY@1
Stool Modified Ziehl-Neelsen (Cryptosporidium);;o:Negative/Positive
Stool for Pinworm (Scotch Tape);;o:Negative/Positive
Stool Cholera PCR;;o:Not detected/Detected
#السائل المنوي (Semen)|Semen
Semen Analysis>>Time of Collection;;t:Report|Time Received in Lab;;t:Report|Method of Collection;;o:Masturbation/Condom/Other|Abstinence Period;days;2-7|Collected at;;o:In lab/Outside|Spillage during collection;;o:No/Yes|Color;;o:Grayish white/Opalescent/Yellowish/Brownish/Reddish@2|Semen Volume;mL;1.4-6|Appearance;;o:Normal/Turbid/Bloody|Reaction (pH);;7.2-8|Viscosity;;o:Normal/Increased|Liquefaction;;o:Complete/Incomplete/Not liquefied|Sperm Concentration;million/mL;>16|Total Sperm Count;million;>39|Total Motile Sperm Count (TMSC);million;t:Report|Total Progressive Motile Count (TPMC);million;t:Report|Progressive Motility (PR);%;>30|Non-Progressive Motility (NP);%;t:Report|Immotile (IM);%;t:Report|Total Motility (PR+NP);%;>42|Vitality (live);%;>54|Normal Forms (morphology);%;>4|Head Defects;%;t:Report|Midpiece Defects;%;t:Report|Tail Defects;%;t:Report|Pus Cells;/HPF;c:0-5|RBCs;/HPF;c:0-2|Epithelial Cells;/HPF;t:Report|Round Cells;/HPF;c:0-5|Agglutination;;m:Absent/Present~+1/+2/+3/+4@1|Other Findings;;t:Report|MAR test (IgG);%;t:Report|Fructose;µmol/ejaculate;t:Report;c=Reference values: WHO 5th edition lower reference limits (volume 1.5 mL, concentration 15 M/mL in the 2010 edition). The limits shown follow the catalog and must be confirmed by the laboratory. Total count = concentration x volume. Total motility = PR + NP.
Sperm Count;million/mL;>16
Sperm Motility;%;>42
Sperm Morphology;%;>4
Semen Fructose;mg/dL;>13
Semen Culture;;m:No growth/$ORG~$GROW@1
Post-Vasectomy Semen Analysis;;o:No sperm seen/Sperm seen
Semen MAR Test (Anti-Sperm);%;<50
Sperm DNA Fragmentation;%;<30
Retrograde Ejaculation (Post-Ejaculate Urine);;o:Negative/Positive
Seminal Zinc;umol/ejaculate;>2.4
Seminal Alpha-Glucosidase;mU/ejaculate;>20
#الميكروبيولوجي (Microbiology)|Swab
Blood Culture (Aerobic);;m:No growth after 5 days/$ORG~$GROW@1
Blood Culture (Anaerobic);;m:No growth after 5 days/$ORG~$GROW@1
Sputum Culture and Sensitivity;;m:Normal flora/$ORG~$GROW@1
Sputum AFB (Ziehl-Neelsen);;o:Negative/1+/2+/3+
Sputum Gram Stain;;t:No organisms seen
Sputum Cytology;;t:Negative for malignant cells
Throat Swab Culture;;m:Normal flora/$ORG~$GROW@1
Rapid Strep A Test;;o:Negative/Positive
Nasal Swab Culture;;m:Normal flora/$ORG~$GROW@1
Ear Swab Culture;;m:Normal flora/$ORG~$GROW@1
Eye Swab Culture;;m:Normal flora/$ORG~$GROW@1
Wound Swab Culture and Sensitivity;;m:Normal flora/$ORG~$GROW@1
Pus Culture and Sensitivity;;m:No growth/$ORG~$GROW@1
High Vaginal Swab Culture;;m:Normal flora/$ORG~$GROW@1
Vaginal Swab Wet Mount>>Trichomonas;;m:Not seen/Trichomonas vaginalis~$QTY@1|Yeast Cells;;m:Not seen/Budding yeast/Pseudohyphae~$QTY@1|Clue Cells;;m:Not seen/Seen~$QTY@1|Pus Cells;/HPF;c:0-5|Epithelial Cells;;m:Few/Moderate/Many@3|Lactobacilli;;o:Present/Reduced/Absent
Vaginal Swab Gram Stain (Nugent);;t:Score 0-3 normal
Urethral Swab Culture;;m:Normal flora/$ORG~$GROW@1
Cervical Swab Culture;;m:Normal flora/$ORG~$GROW@1
Candida Culture;;m:No growth/$ORG~$GROW@1
Fungal Culture;;m:No growth/$ORG~$GROW@1
KOH Mount (Fungal);;o:Negative/Positive
Skin Scraping for Fungi;;o:Negative/Positive
Nail Scraping for Fungi;;o:Negative/Positive
Gram Stain (Smear);;t:No organisms seen
Ziehl-Neelsen Stain (AFB Smear);;o:Negative/Positive
India Ink Preparation;;o:Negative/Positive
Catheter Tip Culture;;m:No growth/$ORG~$GROW@1
Antibiotic Sensitivity (Isolate);;t:See organism sensitivity table
MRSA Screening;;o:Not detected/Detected
VRE Screening;;o:Not detected/Detected
CRE Screening (Rectal Swab);;o:Not detected/Detected
Anaerobic Culture;;m:No growth/$ORG~$GROW@1
Brucella Blood Culture;;m:No growth/$ORG~$GROW@1
Salmonella Blood Culture (Typhoid);;m:No growth/$ORG~$GROW@1
MIC Determination;;t:See report
Mycobacterial Culture (LJ/MGIT);;m:No growth/$ORG~$GROW@1
Bacterial Vaginosis PCR Panel>>Gardnerella vaginalis;;o:Not detected/Detected|Atopobium vaginae;;o:Not detected/Detected|BVAB-2;;o:Not detected/Detected|Megasphaera-1;;o:Not detected/Detected|Lactobacillus spp.;;o:Not detected/Detected
STD PCR Panel>>Chlamydia trachomatis;;o:Not detected/Detected|Neisseria gonorrhoeae;;o:Not detected/Detected|Trichomonas vaginalis;;o:Not detected/Detected|Mycoplasma genitalium;;o:Not detected/Detected|Ureaplasma urealyticum;;o:Not detected/Detected|Treponema pallidum;;o:Not detected/Detected|HSV-1;;o:Not detected/Detected|HSV-2;;o:Not detected/Detected
Respiratory Pathogen PCR Panel>>Influenza A;;o:Not detected/Detected|Influenza B;;o:Not detected/Detected|RSV;;o:Not detected/Detected|SARS-CoV-2;;o:Not detected/Detected|Adenovirus;;o:Not detected/Detected|Human metapneumovirus;;o:Not detected/Detected|Rhinovirus;;o:Not detected/Detected|Mycoplasma pneumoniae;;o:Not detected/Detected
Meningitis Pathogen PCR Panel>>Streptococcus pneumoniae;;o:Not detected/Detected|Neisseria meningitidis;;o:Not detected/Detected|Haemophilus influenzae;;o:Not detected/Detected|Listeria monocytogenes;;o:Not detected/Detected|E. coli K1;;o:Not detected/Detected|HSV-1;;o:Not detected/Detected|HSV-2;;o:Not detected/Detected|Enterovirus;;o:Not detected/Detected
#السوائل الجسدية (Body Fluids)|Fluid
CSF Analysis>>Appearance;;o:Clear/Slightly turbid/Turbid/Bloody/Xanthochromic@1|Color;;o:Colorless/Pale yellow/Yellow/Pink/Red@1|Clot Formation;;o:Absent/Present|Cell Count;cells/uL;0-5|Neutrophils;%;0-6|Lymphocytes;%;40-80|RBCs;cells/uL;0-0|Protein;mg/dL;15-45|Glucose;mg/dL;40-70|Chloride;mmol/L;118-132|Gram Stain;;m:No organisms seen/Gram positive cocci/Gram negative cocci/Gram positive bacilli/Gram negative bacilli/Gram negative diplococci/Yeast cells~Few/Moderate/Many@1
CSF Culture;;m:No growth/$ORG~$GROW@1
CSF Protein;mg/dL;15-45
CSF Glucose;mg/dL;40-70
CSF Cell Count;cells/uL;0-5
CSF LDH;U/L;<40
CSF Oligoclonal Bands;;o:Absent/Present
CSF India Ink;;o:Negative/Positive
CSF Cryptococcal Ag;;o:Negative/Positive
CSF ADA;U/L;<10
Pleural Fluid Analysis>>Appearance;;o:$FAPP@3|Cell Count;cells/uL;t:Report|Protein;g/dL;t:Report|Glucose;mg/dL;t:Report|LDH;U/L;t:Report|ADA;U/L;<40;c=Light criteria: exudate if fluid/serum protein >0.5, fluid/serum LDH >0.6 or fluid LDH >2/3 upper serum limit.
Ascitic Fluid Analysis>>Appearance;;o:$FAPP@3|Cell Count;cells/uL;t:Report|Neutrophils (PMN);cells/uL;<250|Protein;g/dL;t:Report|Albumin;g/dL;t:Report|Glucose;mg/dL;t:Report|LDH;U/L;t:Report
SAAG;g/dL;<1.1;h=>=1.1 suggests portal hypertension.
Synovial Fluid Analysis>>Appearance;;o:$FAPP@3|Viscosity;;o:Normal/Reduced|WBC Count;cells/uL;<200|Crystals;;m:Absent/Monosodium urate/Calcium pyrophosphate~Few/Moderate/Many@1|Gram Stain;;m:No organisms seen/Gram positive cocci/Gram negative bacilli~Few/Moderate/Many@1
Pericardial Fluid Analysis;;t:Report
Peritoneal Dialysis Fluid Cell Count;cells/uL;<100
Fluid Culture and Sensitivity;;m:No growth/$ORG~$GROW@1
Fluid Cytology;;t:Negative for malignant cells
Fluid ADA;U/L;<40
Fluid Amylase;U/L;t:Report
Fluid Triglycerides;mg/dL;<110
Fluid Cholesterol;mg/dL;t:Report
Fluid Creatinine;mg/dL;t:Report
Amniotic Fluid L/S Ratio;;>2
Bronchoalveolar Lavage Culture;;m:No growth/$ORG~$GROW@1
Sweat Chloride Test;mmol/L;<30;c=30-59 intermediate; >=60 consistent with cystic fibrosis.
Nasal Smear for Eosinophils;;o:Negative/Positive
#الأدوية والسموم (Drug Levels and Toxicology)|Serum
Phenytoin;ug/mL;10-20
Carbamazepine;ug/mL;4-12
Valproic Acid;ug/mL;50-100
Phenobarbital;ug/mL;15-40
Lamotrigine;ug/mL;3-14
Levetiracetam;ug/mL;12-46
Topiramate;ug/mL;5-20
Theophylline;ug/mL;10-20
Vancomycin Trough;ug/mL;10-20
Vancomycin Peak;ug/mL;30-40
Gentamicin Trough;ug/mL;<2
Gentamicin Peak;ug/mL;5-10
Amikacin Trough;ug/mL;<5
Tobramycin Trough;ug/mL;<2
Methotrexate Level;umol/L;t:Per protocol
Cyclosporine Trough;ng/mL;100-400
Tacrolimus Trough;ng/mL;5-15
Sirolimus Trough;ng/mL;4-12
Mycophenolic Acid;mg/L;1-3.5
Acetaminophen (Paracetamol) Level;ug/mL;<20
Salicylate Level;mg/dL;<30
Alcohol (Ethanol) Level;mg/dL;<10
Carboxyhemoglobin;%;<3
Methemoglobin;%;<1.5
Paraquat Test (Urine);;o:Negative/Positive
Hair Drug Screen;;o:Negative/Positive
#الطب الحيوي الخاص (Special and Genetic)|EDTA
Karyotype (Blood);;t:46,XX / 46,XY
FISH Analysis;;t:See report
BCR-ABL PCR Quantitative;%;t:Not detected
JAK2 V617F Mutation;;o:Not detected/Detected
FLT3 Mutation;;o:Not detected/Detected
NPM1 Mutation;;o:Not detected/Detected
PML-RARA PCR;;o:Not detected/Detected
CALR Mutation;;o:Not detected/Detected
Flow Cytometry Leukemia Panel;;t:See report
Flow Cytometry CD4/CD8>>CD4 Count;cells/uL;500-1500|CD8 Count;cells/uL;150-1000|CD4/CD8 Ratio;;1-3
CD34 Count;cells/uL;t:Report
HLA Typing Class I;;t:See report
HLA Typing Class II;;t:See report
Cystic Fibrosis Mutation Panel;;o:Not detected/Detected
Fragile X Testing;;o:Normal/Abnormal
Spinal Muscular Atrophy (SMN1);;o:Normal/Abnormal
Thalassemia Mutation Analysis;;t:See report
Hemochromatosis HFE Mutation;;o:Not detected/Heterozygous/Homozygous
MTHFR Mutation;;o:Not detected/Heterozygous/Homozygous
Y-Chromosome Microdeletion;;o:Absent/Present
Non-Invasive Prenatal Test (NIPT);;o:Low risk/High risk
First Trimester Screen (Double Marker)>>PAPP-A;MoM;0.5-2|Free beta-hCG;MoM;0.5-2|Nuchal Translucency;mm;<3;c=Risk calculation requires gestational age and ultrasound.
Triple Marker Screen>>AFP;MoM;0.5-2|hCG;MoM;0.5-2|Estriol;MoM;0.5-2
Quadruple Marker Screen>>AFP;MoM;0.5-2|hCG;MoM;0.5-2|Estriol;MoM;0.5-2|Inhibin A;MoM;0.5-2
Newborn Screening TSH;mIU/L;<10
Newborn Screening PKU (Phenylalanine);mg/dL;<2
Newborn Screening G6PD;;o:Normal/Deficient
Newborn Screening 17-OHP;ng/mL;<30
Newborn Screening Galactosemia;;o:Normal/Abnormal
Newborn Screening Biotinidase;;o:Normal/Deficient
Amino Acids Plasma;umol/L;t:See report
Organic Acids (Urine);;t:See report
Acylcarnitine Profile;;t:See report
Very Long Chain Fatty Acids;;t:See report
Lysosomal Enzymes Panel;;t:See report
Plasma Free Carnitine;umol/L;25-60
Chromosomal Microarray;;t:See report
Whole Exome Sequencing;;t:See report
#اختبارات أخرى (Other Tests)|Serum
Serum Bile Acids;umol/L;<10
Serum Free Hemoglobin;mg/dL;<5
Haptoglobin;mg/dL;30-200
Pre-Albumin;mg/dL;20-40
Amylase Isoenzymes;U/L;t:Report
Alkaline Phosphatase Isoenzymes;U/L;t:Report
LDH Isoenzymes;U/L;t:Report
Bone Alkaline Phosphatase;ug/L;5.5-22.9
Osteocalcin;ng/mL;11-46
CTX (Beta-CrossLaps);ng/mL;<0.7
P1NP;ng/mL;20-100
Urine NTx;nmol BCE/mmol Cr;<65
Erythropoietin;mIU/mL;4.3-29
Procalcitonin Rapid;;o:Negative/Positive
Presepsin;pg/mL;<300
Interleukin-6;pg/mL;<7
Serum Amyloid A;mg/L;<10
Lysozyme;mg/L;4-13
ACE (Angiotensin Converting Enzyme);U/L;8-52
Neopterin;nmol/L;<10
IGFBP-3;ug/mL;2.5-5.5
Zonulin;ng/mL;<50
Ethylene Glycol;mg/dL;<10
Osmolal Gap>>Serum Osmolality;mOsm/kg;275-295|Sodium (Na);mmol/L;135-145|Glucose Fasting (FBS);mg/dL;70-100;h=100-125 impaired fasting glucose; >=126 suggests diabetes (confirm on repeat).;l=Hypoglycemia.|Urea;mg/dL;15-45|Osmolal Gap;mOsm/kg;<10
Cord Blood Bilirubin;mg/dL;<2
Neonatal Bilirubin Total;mg/dL;<12
Neonatal Bilirubin Direct;mg/dL;<0.6
Fetal Hemoglobin (Kleihauer-Betke);%;t:0 (adult)
Rh Antibody Titer;;t:Negative
Antibody Screen (Blood Bank);;o:Negative/Positive
Cross-Match Compatibility;;o:Compatible/Incompatible
Direct Antiglobulin Test (DAT) IgG;;o:Negative/Positive
Direct Antiglobulin Test (DAT) C3d;;o:Negative/Positive
Weak D (Du) Test;;o:Negative/Positive
ABO Reverse Grouping;;t:Concordant
Platelet Antibody;;o:Negative/Positive
Hemoglobin Variant Screen (HPLC);;t:Normal pattern
Glycated Albumin;%;11-16
1,5-Anhydroglucitol;ug/mL;10-30
Pyruvate;mg/dL;0.3-0.9
Beta-2 Microglobulin (Urine);ug/L;<300
Alpha-1 Microglobulin (Urine);mg/L;<12
NGAL (Urine);ng/mL;<150
Fractional Excretion of Sodium (FeNa);%;<1
Urine Chloride;mmol/L;t:Report
Urine Creatinine (Spot);mg/dL;t:Report
Urine Sodium (Spot);mmol/L;t:Report
Urine Potassium (Spot);mmol/L;t:Report
Urine Calcium/Creatinine Ratio>>Urine Calcium (Spot);mg/dL;t:Report|Urine Creatinine (Spot);mg/dL;t:Report|Urine Calcium/Creatinine Ratio;mg/mg;<0.2
Urine Catecholamines (24h);ug/24h;t:Report
#الحسابات التلقائية (Calculated Parameters - demo)|Serum
HOMA-B>>Glucose Fasting (FBS);mg/dL;70-100;h=100-125 impaired fasting glucose; >=126 suggests diabetes (confirm on repeat).;l=Hypoglycemia.|Insulin Fasting;uIU/mL;2.6-24.9|HOMA-B;%;t:Report
QUICKI>>Glucose Fasting (FBS);mg/dL;70-100;h=100-125 impaired fasting glucose; >=126 suggests diabetes (confirm on repeat).;l=Hypoglycemia.|Insulin Fasting;uIU/mL;2.6-24.9|QUICKI;;t:Report
FIB-4 Index>>AST (SGOT);U/L;0-40/0-32|ALT (SGPT);U/L;0-41/0-33|Platelet Count;10^3/uL;150-450;l=Thrombocytopenia: confirm on smear.;h=Thrombocytosis.|FIB-4 Index;;<1.3
APRI>>AST (SGOT);U/L;0-40/0-32|Platelet Count;10^3/uL;150-450;l=Thrombocytopenia: confirm on smear.;h=Thrombocytosis.|APRI;;<0.5
Free Androgen Index>>Testosterone Total;ng/dL;249-836/8-60|SHBG;nmol/L;18-54/32-128|Free Androgen Index;%;t:Report
Calcium Corrected (for Albumin)>>Calcium Total;mg/dL;8.6-10.2|Albumin;g/dL;3.5-5.2;l=Hypoalbuminemia.|Calcium Corrected (for Albumin);mg/dL;8.6-10.2
TG/HDL Ratio>>Triglycerides;mg/dL;<150;h=Fasting sample recommended. >500 risk of pancreatitis.|HDL Cholesterol;mg/dL;>40;l=Low HDL: cardiovascular risk factor.|TG/HDL Ratio;;<2
BUN/Creatinine Ratio>>Creatinine;mg/dL;0.7-1.3/0.6-1.1;h=Raised creatinine: correlate with eGFR.|Urea;mg/dL;15-45|BUN/Creatinine Ratio;;10-20
Osmolality (Calculated)>>Sodium (Na);mmol/L;135-145|Glucose Fasting (FBS);mg/dL;70-100;h=100-125 impaired fasting glucose; >=126 suggests diabetes (confirm on repeat).;l=Hypoglycemia.|Urea;mg/dL;15-45|Osmolality (Calculated);mOsm/kg;275-295
FeUrea>>Urine Urea (Spot);mg/dL;t:Report|Creatinine;mg/dL;0.7-1.3/0.6-1.1;h=Raised creatinine: correlate with eGFR.|Urea;mg/dL;15-45|Urine Creatinine (Spot);mg/dL;t:Report|FeUrea;%;t:Report
Urine Albumin (Spot);mg/L;t:Report
Urine Protein (Spot);mg/dL;t:Report
Urine Calcium (Spot);mg/dL;t:Report
Urine Urea (Spot);mg/dL;t:Report
24-Hour Urine Collection (Calculated)>>Urine Volume 24h;mL;800-2000|Urine Creatinine (conc.);mg/dL;t:Report|Urine Protein (conc.);mg/dL;t:Report|Urine Urea (conc.);mg/dL;t:Report|Urine Uric Acid (conc.);mg/dL;t:Report|Urine Sodium (conc.);mmol/L;t:Report|Urine Potassium (conc.);mmol/L;t:Report|Urine Calcium (conc.);mg/dL;t:Report|Urine Phosphorus (conc.);mg/dL;t:Report|Serum Creatinine (for clearance);mg/dL;t:Report|Urine Protein 24h;mg/24h;<150|Urine Creatinine 24h;g/24h;0.8-2.0|Urine Urea 24h;g/24h;12-20|Urine Uric Acid 24h;mg/24h;250-750|Urine Sodium 24h;mmol/24h;40-220|Urine Potassium 24h;mmol/24h;25-125|Urine Calcium 24h;mg/24h;100-300|Urine Phosphorus 24h;g/24h;0.4-1.3|Creatinine Clearance;mL/min;85-125
#إضافات شائعة (Common additions)|Serum
Varicella Zoster IgG;;o:Negative/Positive
Varicella Zoster IgM;;o:Negative/Positive
Syphilis TPHA;;o:Non-reactive/Reactive
Schistosoma Antibody;;o:Negative/Positive
TB Quantiferon;;o:Negative/Positive/Indeterminate
Urine Electrolytes (Na, K, Cl);mmol/L;t:Report
Fluid LDH;U/L;t:Report
Fluid Protein;g/dL;t:Report
Biopsy Histopathology Report;;t:Report
Anemia Profile>>Hemoglobin;g/dL;13-17/12-15.5|MCV;fL;80-100|Ferritin;ng/mL;30-400/13-150|Serum Iron;ug/dL;65-175/50-170|TIBC;ug/dL;250-450|UIBC;ug/dL;110-370|Transferrin Saturation;%;20-50|Vitamin B12;pg/mL;197-771|Folate (Serum);ng/mL;3.9-26.8|Reticulocyte Count;%;0.5-2.5
Celiac Profile>>Tissue Transglutaminase IgA;U/mL;<20|Anti-Endomysial IgA;;o:Negative/Positive|Anti-Gliadin IgG (Deamidated);U/mL;<20|Total IgA;mg/dL;70-400
Hepatitis B Profile>>HBsAg;;o:Negative/Positive|Anti-HBs;mIU/mL;>10|HBeAg;;o:Negative/Positive|Anti-HBe;;o:Negative/Positive|Anti-HBc Total;;o:Negative/Positive|Anti-HBc IgM;;o:Negative/Positive
PCOS Profile>>LH;mIU/mL;t:Report|FSH;mIU/mL;t:Report|Prolactin;ng/mL;4-23|Testosterone Total;ng/dL;15-70|DHEA-S;ug/dL;t:Report|AMH;ng/mL;t:Report
Bone Profile>>Calcium;mg/dL;8.6-10.2|Phosphorus;mg/dL;2.5-4.5|Alkaline Phosphatase (ALP);U/L;40-129|Vitamin D 25-OH;ng/mL;30-100|PTH (Intact);pg/mL;15-65
Arthritis Profile>>Rheumatoid Factor (RF);IU/mL;<14|Anti-CCP;U/mL;<17|ASO Titre;IU/mL;<200|CRP;mg/L;<5|Uric Acid;mg/dL;3.5-7.2|ESR (1st hour);mm/hr;0-20
Pre-Operative Profile>>Hemoglobin;g/dL;13-17/12-15.5|Platelets;10^3/uL;150-450|PT;sec;11-14|INR;;0.8-1.2|aPTT;sec;25-35|Creatinine;mg/dL;0.7-1.3|eGFR (CKD-EPI);mL/min/1.73m2;>90|Random Blood Glucose;mg/dL;<140|HBsAg;;o:Negative/Positive|HCV Antibody;;o:Negative/Positive|HIV Ag/Ab (4th Generation);;o:Non-reactive/Reactive
Antenatal Profile>>Hemoglobin;g/dL;11-14|Blood Group ABO;;t:Report|Rh Factor;;o:Positive/Negative|Random Blood Glucose;mg/dL;<140|HBsAg;;o:Negative/Positive|HCV Antibody;;o:Negative/Positive|Rubella IgG;IU/mL;>10|Urine Complete Analysis;;t:Report
`;
