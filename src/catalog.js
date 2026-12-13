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
window.CATALOG_RAW=`#Hematology|EDTA
CBC with Differential>>Hemoglobin|RBC|HCT|MCV|MCH|MCHC|RDW-CV|RDW-SD|Platelets|MPV|PDW|PCT|P-LCR|WBC|Neutrophils [%]|Segmented|Bands|Lymphocytes [%]|Monocytes|Eosinophils|Basophils|Metamyelocytes|Myelocytes|Promyelocytes|Blasts [%]|Atypical Lymphocytes|NRBC|Neutrophils Absolute|Segmented Absolute|Bands Absolute|Lymphocytes Absolute|Monocytes Absolute|Eosinophils Absolute|Basophils Absolute|Plasma Cells|Platelet Estimate|Platelet Clumps|Anisocytosis|Hypochromia|Microcytosis|Macrocytosis|Poikilocytosis|Polychromasia|Other RBC Changes|Malaria Parasites|Toxic Granulation|Vacuolation|Dohle Bodies|Hypersegmentation|Smudge Cells|RBC Count|Packed Cell Volume (PCV)|Total Leucocytic Count (Manual)
Differential Count>>Neutrophils [%]|Lymphocytes [%]|Monocytes|Eosinophils|Basophils|Band forms|Immature Granulocytes|Neutrophils Absolute|Lymphocytes Absolute|Monocytes Absolute|Eosinophils Absolute|Basophils Absolute|Blasts [%#2]|Absolute Neutrophil Count (ANC)|Eosinophil Count (Direct)
Corrected Reticulocyte Count>>Reticulocyte Count|Hematocrit (HCT)|Corrected Reticulocyte Count|Reticulocyte Absolute
ESR (1st and 2nd hour)>>ESR 1st hour|ESR 2nd hour|ESR (Westergren)
Blood Group ABO and Rh>>ABO Group|Rh Factor
Hemoglobin Electrophoresis>>HbA|HbA2|HbF|HbS|HbC|HbA2 Quantitation|Hemoglobin Variant Screen (HPLC)
Blood Film and Marrow Report>>Blood Film Examination (CP)|Peripheral Blood Smear Comment|LE Cell Preparation|Bone Marrow Aspirate Report
Hemolysis Screen>>Osmotic Fragility Test|G6PD Quantitative|G6PD Screening|Heinz Bodies|Direct Coombs Test|Indirect Coombs Test|Cold Agglutinins
Sickle Cell Screen>>Sickle Cell Test (Solubility)|Sickling Test
Malaria Screen>>Malaria Film (Thick/Thin)|Malaria Rapid Antigen
Platelet Function>>Platelet Aggregation
#Coagulation|Citrate
Prothrombin Time (PT)>>PT (Patient)|PT Control (Normal)|PT Concentration|PT Ratio|ISI|INR
aPTT>>aPTT (Patient)|aPTT Control (Normal)|aPTT Ratio
Thrombin Time (TT)>>TT (Patient)|TT Control (Normal)|TT Ratio
Coagulation Profile>>PT (Patient)|PT Control (Normal)|PT Concentration|PT Ratio|ISI|INR|aPTT (Patient)|aPTT Control (Normal)|aPTT Ratio|Fibrinogen|D-Dimer|Bleeding Time|Clotting Time|Mixing Study PT/aPTT|Heparin Anti-Xa
Thrombophilia Profile>>Protein C Activity|Protein S Activity|Antithrombin III|Lupus Anticoagulant|Anticardiolipin IgG|Anticardiolipin IgM|Beta-2 Glycoprotein IgG|Factor V Leiden Mutation|Prothrombin G20210A Mutation
Coagulation Factor Assays>>Factor VIII Activity|Factor IX Activity|Factor VII Activity|Factor X Activity|Factor XI Activity|Factor XII Activity|Von Willebrand Factor Antigen|Von Willebrand Factor Activity (RCo)
#Chemistry|Serum
OGTT 75g>>Fasting [mg/dL]|1 hour|2 hour [mg/dL]|GCT 50g (1 hour)
GTT 100g Pregnancy>>Fasting [mg/dL#2]|1 hour|2 hour [mg/dL#2]|3 hour
Estimated Average Glucose (eAG)>>HbA1c|Estimated Average Glucose (eAG)
eGFR (CKD-EPI)>>Creatinine|eGFR (CKD-EPI)|Cystatin C
Globulin>>Total Protein|Albumin [g/dL]|Globulin
A/G Ratio>>Total Protein|Albumin [g/dL]|A/G Ratio
Bilirubin Indirect>>Bilirubin Total|Bilirubin Direct|Bilirubin Indirect
AST/ALT Ratio>>AST (SGOT)|ALT (SGPT)|AST/ALT Ratio
Liver Function Tests (LFT)>>ALT (SGPT)|AST (SGOT)|ALP|GGT|Bilirubin Total|Bilirubin Direct|Total Protein|Albumin [g/dL]|Globulin|A/G Ratio|Bilirubin Indirect|AST/ALT Ratio|Cholinesterase|5'-Nucleotidase|Ammonia
Kidney Function Tests (KFT)>>Urea|Creatinine|Uric Acid|Sodium|Potassium|BUN|BUN/Creatinine Ratio|eGFR (CKD-EPI)
Lipid Profile>>Cholesterol Total|Triglycerides|HDL|LDL (calculated)|VLDL|Non-HDL Cholesterol|Cholesterol/HDL Ratio|LDL/HDL Ratio|TG/HDL Ratio|Apolipoprotein A1|Apolipoprotein B|Lipoprotein (a)
LDL Cholesterol (Calculated)>>Cholesterol Total|HDL Cholesterol|Triglycerides|LDL Cholesterol (Calculated)
Cholesterol/HDL Ratio>>Cholesterol Total|HDL Cholesterol|Cholesterol/HDL Ratio
LDL/HDL Ratio>>LDL Cholesterol (Direct)|HDL Cholesterol|LDL/HDL Ratio
Non-HDL Cholesterol>>Cholesterol Total|HDL Cholesterol|Non-HDL Cholesterol
Pancreatic Enzymes>>Amylase|Lipase
Special Chemistry>>Lactate|Homocysteine|Ceruloplasmin|Alpha-1 Antitrypsin|Fructosamine
Prostatic Enzymes>>Acid Phosphatase Total|Prostatic Acid Phosphatase
#Electrolytes and Minerals|Serum
Electrolytes Panel>>Sodium|Potassium|Chloride [mmol/L]|Bicarbonate|Anion Gap|Calcium Ionized|Magnesium
Anion Gap>>Sodium|Chloride|Bicarbonate|Anion Gap
Arterial Blood Gases>>pH [7.35-7.45]|pCO2|pO2|HCO3|O2 Saturation|Base Excess
Trace Elements>>Zinc|Copper|Selenium|Lead (Blood)|Mercury (Blood)|Lithium
#Iron and Vitamins|Serum
Iron Profile>>Serum Iron|TIBC|UIBC|Transferrin Saturation|Ferritin|Transferrin|Soluble Transferrin Receptor
Vitamins Panel>>Vitamin D 1,25-Dihydroxy|Folate (RBC)|Vitamin A|Vitamin E|Vitamin K|Vitamin C|Vitamin B1 (Thiamine)|Vitamin B6|Methylmalonic Acid|Biotin|Beta-Carotene
#Cardiac Markers|Serum
Cardiac Profile (Cardiac Markers)>>CK Total|CK-MB|CK-MB Mass|Troponin I (hs)|Troponin T (hs)|Troponin I Rapid|Myoglobin|BNP|NT-proBNP
Cardiac Risk and Drug Monitoring>>hs-CRP|Digoxin Level
#Diabetes and Pancreas|Serum
Sugar Panel>>Glucose Fasting (FBS)|Urine Glucose - Fasting|Urine Acetone - Fasting|Glucose Random (RBS)|Urine Glucose - Random|Urine Acetone - Random|Glucose 2h Postprandial (2hPP)|Urine Glucose - 2hPP|Urine Acetone - 2hPP|HbA1c|Estimated Average Glucose (eAG)
HbA1c Panel>>HbA1c|Estimated Average Glucose (eAG)
HOMA-IR>>Glucose Fasting (FBS)|Insulin Fasting|HOMA-IR|HOMA2-IR|HOMA2-%S|HOMA2-%B|HOMA-B|QUICKI|Insulin 2h PP|C-Peptide
Albumin/Creatinine Ratio (Urine)>>Microalbumin (Urine)|Urine Creatinine (Spot)|Albumin/Creatinine Ratio (Urine)
Diabetes Autoimmunity>>Anti-GAD Antibodies|Islet Cell Antibodies
Ketones and Counter-regulatory Hormones>>Ketones (Blood) Beta-Hydroxybutyrate|Glucagon
#Thyroid|Serum
Thyroid Profile>>TSH|Total T3|Total T4|Free T3|Free T4|T3 Uptake|Free Thyroxine Index
Thyroid Autoantibodies>>Anti-TPO|Anti-Thyroglobulin|TSH Receptor Antibodies (TRAb)|Anti-Thyroid Microsomal
Thyroid Markers>>Thyroglobulin|Calcitonin
#Hormones|Serum
Female Hormone Profile>>FSH|LH|Estradiol (E2)|Prolactin|Progesterone|Testosterone [ng/dL]
Hormones Panel>>TSH|Free T4|Free T3|Total T3|Total T4|Prolactin|LH|FSH|Growth Hormone (GH)|Growth Hormone 0 min|Growth Hormone 30 min|Growth Hormone 60 min|Growth Hormone 90 min|Growth Hormone 120 min|Estradiol (E2)|Progesterone|Testosterone Total|Testosterone Free|Beta-hCG Quantitative|Cortisol AM|Cortisol PM|ACTH|DHEA-S|Insulin Fasting|Vitamin D 25-OH
Infertility Profile Male>>FSH|LH|Testosterone [ng/dL#2]|Prolactin
Pituitary, Adrenal and Parathyroid Panel>>Cortisol PM|Cortisol Free (Urine 24h)|ACTH|Aldosterone|Renin Activity|Parathyroid Hormone (PTH)|Growth Hormone (GH)|IGF-1|Macroprolactin
Androgen and Gonadal Panel>>Testosterone Free|17-OH Progesterone|Androstenedione|Inhibin B
Pregnancy Hormones>>Beta-hCG Quantitative|Pregnancy Test Urine (hCG)|Pregnancy Test Serum (hCG)|Estriol (Unconjugated)|Oxytocin
Catecholamines and Neuroendocrine>>Catecholamines Plasma Epinephrine|Metanephrines (Urine 24h)|VMA (Urine 24h)|5-HIAA (Urine 24h)|Serotonin
GI and Metabolic Hormones>>Gastrin|Leptin|Melatonin
#Tumor Markers|Serum
Free/Total PSA Ratio>>PSA Free|PSA Total|Free/Total PSA Ratio
Serum Protein Electrophoresis>>Albumin [%]|Alpha-1|Alpha-2|Beta|Gamma|M-Band|Bence Jones Protein (Urine)|Immunofixation Electrophoresis|Free Light Chains Kappa|Free Light Chains Lambda|Kappa/Lambda Ratio
Immunoglobulins>>IgG|IgA|IgM|IgE Total|IgG Subclasses
GI Tumor Markers>>CEA|CA 19-9|CA 72-4|AFP [ng/mL]
Breast and Gynecologic Markers>>CA 125|CA 15-3|CA 27.29|HE4|ROMA Index
Lung and Neuroendocrine Markers>>NSE|Cyfra 21-1|SCC Antigen|Chromogranin A
Hematologic and Other Markers>>Beta-2 Microglobulin|Thyroglobulin (Tumor Marker)|LDH (Tumor Marker)|Beta-hCG (Tumor Marker)
#Immunology|Serum
ANA and ENA Profile>>ANA Titer|ANA Pattern|Anti-dsDNA|Anti-Sm|Anti-RNP|Anti-SSA (Ro)|Anti-SSB (La)|Anti-Scl-70|Anti-Centromere|Anti-Jo-1|ENA Profile|Anti-Histone
Rheumatoid and Acute Phase>>Rheumatoid Factor (Quantitative)|RF Latex|ASO Titer|ASO Latex|CRP Quantitative|CRP Latex
Complement System>>C3 Complement|C4 Complement|CH50|C1 Inhibitor
HLA Screen>>HLA-B27|HLA-B51|HLA-DQ2/DQ8
Vasculitis and Liver Autoantibodies>>ANCA c-ANCA (PR3)|ANCA p-ANCA (MPO)|Anti-GBM|AMA (Anti-Mitochondrial)|ASMA (Anti-Smooth Muscle)|Anti-LKM1
Gastrointestinal Autoimmunity>>Anti-Parietal Cell|Anti-Intrinsic Factor|Anti-Tissue Transglutaminase IgA (tTG)|Anti-Tissue Transglutaminase IgG|Anti-Gliadin IgA (DGP)|Anti-Gliadin IgG (DGP)
Phospholipid and Reproductive Autoantibodies>>Anti-Phospholipid IgG|Anti-Phospholipid IgM|Anti-Ovarian Antibodies|Anti-Sperm Antibodies
Organ-specific Autoantibodies>>Anti-Acetylcholine Receptor|Anti-Insulin Antibodies|Anti-Adrenal Antibodies|Anti-Neuronal Antibodies|Cryoglobulins
Allergy Panel (Specific IgE)>>Allergy Panel Food (Specific IgE)|Allergy Panel Inhalant (Specific IgE)|Specific IgE Egg White|Specific IgE Milk|Specific IgE Wheat|Specific IgE Peanut|Specific IgE House Dust Mite|Specific IgE Pollen|Tryptase|Eosinophil Cationic Protein|Nasal Smear for Eosinophils
#Serology and Infectious Diseases|Serum
TORCH Screen>>Toxoplasma IgG [o:Negative/Pos]|Toxoplasma IgM|Rubella IgG [o:Negative/Pos]|Rubella IgM|CMV IgG|CMV IgM|HSV IgG|HSV IgM
Viruses Panel>>HAV IgM|HAV IgG|HBsAg|HBsAb (Anti-HBs)|HBeAg|HBeAb (Anti-HBe)|HBcAb Total|HBcAb IgM|HBV DNA PCR Quantitative|HCV Ab|HCV RNA PCR Quantitative|HCV Genotype|HDV Ab|HEV IgM|HEV IgG|CMV IgM|CMV IgG|CMV DNA PCR|EBV VCA IgM|EBV VCA IgG|EBV EBNA IgG|EBV DNA PCR|HSV 1 IgM|HSV 1 IgG|HSV 2 IgM|HSV 2 IgG|VZV IgM|VZV IgG|Rubella IgM|Rubella IgG [IU/mL]|Toxoplasma IgM|Toxoplasma IgG [IU/mL]|Toxoplasma IgG Avidity|COVID-19 PCR|COVID-19 Rapid Antigen|COVID-19 IgG (Spike)|COVID-19 IgM|Influenza A/B Rapid Antigen|RSV Rapid Antigen|Mycoplasma pneumoniae IgM|Chlamydia trachomatis PCR|Chlamydia IgG|Chlamydia IgM|Neisseria gonorrhoeae PCR|Mycoplasma genitalium PCR|Ureaplasma PCR|HPV DNA PCR High-Risk|HPV Genotyping|VDRL/RPR|RPR Titer|TPHA|FTA-ABS|Syphilis Total Ab (Treponemal)|Tuberculosis IGRA (QuantiFERON)|TB PCR (GeneXpert MTB/RIF)|Tuberculin Skin Test (Mantoux)|TB IgG/IgM Rapid|H. pylori Ag (Stool)|H. pylori IgG|H. pylori IgA|H. pylori Urea Breath Test|Brucella Agglutination (Standard Tube)|Brucella IgM|Brucella IgG|Salmonella typhi O|Salmonella typhi H|Paratyphi AO|Paratyphi AH|Paratyphi BO|Paratyphi BH|Typhoid IgM Rapid|Bartonella IgG|Leptospira IgM|Rickettsia IgG|Q Fever IgG|Procalcitonin|Leishmania Ab|Schistosoma IgG|Echinococcus (Hydatid) IgG|Entamoeba histolytica IgG|Toxocara IgG|Fasciola IgG|Trichinella IgG|Cysticercosis IgG|Dengue NS1 Ag|Dengue IgM|Dengue IgG|Chikungunya IgM|Measles IgG|Mumps IgG|Parvovirus B19 IgM|Parvovirus B19 IgG|Infectious Mononucleosis (Monospot)|HIV Rapid Test|HIV RNA PCR|HIV 1/2 Ag/Ab (4th gen)
Widal Test>>Salmonella typhi O|Salmonella typhi H|Paratyphi AO|Paratyphi AH|Paratyphi BO|Paratyphi BH
Hepatitis Screen>>HBsAg|HCV Ab|HIV 1/2
Pre-Marital Screen>>HBsAg|HCV Ab|HIV 1/2|VDRL
Bacterial Serology Screen>>Rose Bengal (Brucella Screen)|Lyme IgG
#Urine|Urine
Urine Complete Analysis (CUE)>>Volume|Color [o:$UCOL@3]|Odor [o:Aromatic/Amm]|Aspect|Deposit|Reaction [pH]|Protein [o:$DIP]|Sugar|Acetone|Nitrite|Specific Gravity|Bilirubin|Urobilinogen|Leucocytes|Blood|Pus Cells|R.B.Cs|Epithelial Cells [m:Nil/Present~]|Casts|Crystal|Amorphous|Ova [m:Nil/Present~]|Trophozoite|Mucus [m:Nil/Present~]|Urine Artifacts|Fungi|Bacteria
Urine Physical Examination>>Color [o:$UCOL@3]|Appearance [o:$APP]|Reaction [m:Acidic/Neutr]|pH [4.5-8]|Specific Gravity|Odor [o:Aromatic/Amm]|Urine Specific Gravity|Urine pH
Urine Dipstick (Chemical)>>Protein [o:$DIP]|Glucose [o:$DIP]|Ketones|Bilirubin|Urobilinogen|Blood|Nitrite|Leukocyte Esterase|Urine Protein (Qualitative)|Urine Sugar (Qualitative)|Urine Ketones|Urine Bile Salts and Pigments|Urine Urobilinogen|Urine Occult Blood
Urine Microscopy>>Pus Cells|RBCs [/HPF]|Pus Cell Type|RBC Morphology|Squamous Epithelial Cells|Transitional Epithelial Cells|Renal Tubular Epithelial Cells|Hyaline Casts|Granular Casts|Cellular Casts|Other Casts|Crystals [m:$CRYS~$QTY@1]|Bacteria|Yeast Cells [m:Nil/Budding ]|Mucus Threads|Trichomonas [m:Nil/Trichomo]|Sperms
Urine Protein/Creatinine Ratio>>Urine Protein (Spot)|Urine Creatinine (Spot)|Urine Protein/Creatinine Ratio|Urine Albumin (Spot)
Urine Drug Screen (Multi-panel)>>Amphetamines|Cannabis (THC)|Cocaine|Opiates|Benzodiazepines|Barbiturates|Methadone|Tramadol
Urine Stone and Metabolic Workup>>Urine Oxalate 24h|Urine Citrate 24h|Urine Cystine|Urine Osmolality
Urine Special Proteins>>Urine Amylase|Urine Myoglobin|Urine Hemosiderin|Urine Porphobilinogen
Urine Culture and Cytology>>Urine Culture and Sensitivity|Urine Cytology
Urine Electrolytes and Clearances>>Urine Electrolytes (Na, K, Cl)|Fractional Excretion of Sodium (FeNa)|Urine Chloride|Urine Sodium (Spot)|Urine Potassium (Spot)|Urine Catecholamines (24h)
#Stool|Stool
Stool Complete Examination>>Color [o:$SCOL@3]|Consistency|Odor [o:Normal/Offen]|Reaction [m:Acidic/Neutr#2]|Mucus [m:Absent/Prese]|Blood (Macroscopic)|Pus Cells|RBCs [/HPF]|Vegetable Fibers|Muscle Fibers|Starch Granules|Fat Globules|Ova [m:Not seen/Asc]|Cysts|Trophozoites|Oocysts|Larvae|Other Parasites|Yeast Cells [m:Nil/Budding #2]|Charcot-Leyden Crystals|Bacterial Flora|Stool Occult Blood (FOBT)|Stool pH|Stool Reducing Substances|Stool Concentration Technique
Stool Inflammation and Absorption>>Stool Calprotectin|Stool Lactoferrin|Fecal Elastase|Stool Fat (Sudan III)|Stool FIT (Immunochemical)
Stool Culture and Parasitology>>Stool Culture and Sensitivity|Stool for Pinworm (Scotch Tape)|Stool Modified Ziehl-Neelsen (Cryptosporidium)
Stool Pathogen Antigens and PCR>>Stool Rotavirus Ag|Stool Adenovirus Ag|Stool Norovirus PCR|Stool Giardia Ag|Stool Entamoeba histolytica Ag|Stool Cryptosporidium Ag|Stool Clostridioides difficile Toxin|Stool Cholera PCR
#Semen|Semen
Semen Analysis>>Time of Collection|Time Received in Lab|Method of Collection|Abstinence Period|Collected at|Spillage during collection|Color [o:Grayish whit]|Semen Volume|Appearance [o:Normal/Turbi]|Reaction (pH)|Viscosity [o:Normal/Incre]|Liquefaction|Sperm Concentration|Total Sperm Count|Total Motile Sperm Count (TMSC)|Total Progressive Motile Count (TPMC)|Progressive Motility (PR)|Non-Progressive Motility (NP)|Immotile (IM)|Total Motility (PR+NP)|Vitality (live)|Normal Forms (morphology)|Head Defects|Midpiece Defects|Tail Defects|Pus Cells|RBCs [/HPF]|Epithelial Cells [/HPF]|Round Cells|Agglutination|Other Findings|MAR test (IgG)|Fructose|Sperm Count|Sperm Motility|Sperm Morphology|Semen Fructose|Seminal Zinc|Seminal Alpha-Glucosidase|Post-Vasectomy Semen Analysis|Retrograde Ejaculation (Post-Ejaculate Urine)
Sperm Function and Immunology>>Sperm DNA Fragmentation|Semen MAR Test (Anti-Sperm)
Semen Culture>>Semen Culture
#Microbiology|Swab
Vaginal Swab Wet Mount>>Trichomonas [m:Not seen/Tri]|Yeast Cells [m:Not seen/Bud]|Clue Cells|Pus Cells|Epithelial Cells [m:Few/Moderate]|Lactobacilli
Bacterial Vaginosis PCR Panel>>Gardnerella vaginalis|Atopobium vaginae|BVAB-2|Megasphaera-1|Lactobacillus spp.
STD PCR Panel>>Chlamydia trachomatis|Neisseria gonorrhoeae|Trichomonas vaginalis|Mycoplasma genitalium|Ureaplasma urealyticum|Treponema pallidum|HSV-1|HSV-2
Respiratory Pathogen PCR Panel>>Influenza A|Influenza B|RSV|SARS-CoV-2|Adenovirus|Human metapneumovirus|Rhinovirus|Mycoplasma pneumoniae
Meningitis Pathogen PCR Panel>>Streptococcus pneumoniae|Neisseria meningitidis|Haemophilus influenzae|Listeria monocytogenes|E. coli K1|HSV-1|HSV-2|Enterovirus
Blood Cultures>>Blood Culture (Aerobic)|Blood Culture (Anaerobic)|Brucella Blood Culture|Salmonella Blood Culture (Typhoid)
Respiratory Cultures and Stains>>Sputum Culture and Sensitivity|Sputum AFB (Ziehl-Neelsen)|Sputum Gram Stain|Sputum Cytology|Throat Swab Culture|Rapid Strep A Test|Nasal Swab Culture
Swab Cultures (Skin, Ear, Eye, Wound)>>Ear Swab Culture|Eye Swab Culture|Wound Swab Culture and Sensitivity|Pus Culture and Sensitivity|Catheter Tip Culture
Genital Swab Cultures>>High Vaginal Swab Culture|Vaginal Swab Gram Stain (Nugent)|Urethral Swab Culture|Cervical Swab Culture
Mycology>>Candida Culture|Fungal Culture|KOH Mount (Fungal)|Skin Scraping for Fungi|Nail Scraping for Fungi|India Ink Preparation
Direct Stains>>Gram Stain (Smear)|Ziehl-Neelsen Stain (AFB Smear)
Mycobacterial Culture>>Mycobacterial Culture (LJ/MGIT)
Resistance Screening and Susceptibility>>Antibiotic Sensitivity (Isolate)|MRSA Screening|VRE Screening|CRE Screening (Rectal Swab)|MIC Determination
Anaerobic Culture>>Anaerobic Culture
#Body Fluids|Fluid
CSF Analysis>>Appearance [o:Clear/Slight]|Color [o:Colorless/Pa]|Clot Formation|Cell Count [cells/uL]|Neutrophils [%#2]|Lymphocytes [%#2]|RBCs [cells/uL]|Protein [mg/dL]|Glucose [mg/dL]|Chloride [mmol/L#2]|Gram Stain [m:No organisms]|CSF Protein|CSF Glucose|CSF Cell Count|CSF LDH|CSF ADA|CSF India Ink|CSF Cryptococcal Ag|CSF Oligoclonal Bands
Pleural Fluid Analysis>>Appearance [o:$FAPP@3]|Cell Count [cells/uL#2]|Protein [g/dL]|Glucose [mg/dL#2]|LDH|ADA
Ascitic Fluid Analysis>>Appearance [o:$FAPP@3]|Cell Count [cells/uL#2]|Neutrophils (PMN)|Protein [g/dL]|Albumin [g/dL]|Glucose [mg/dL#2]|LDH
Synovial Fluid Analysis>>Appearance [o:$FAPP@3]|Viscosity [o:Normal/Reduc]|WBC Count|Crystals [m:Absent/Monos]|Gram Stain [m:No organisms#2]
CSF Culture>>CSF Culture
Fluid Chemistry Panel>>SAAG|Fluid Protein|Fluid LDH|Fluid ADA|Fluid Amylase|Fluid Triglycerides|Fluid Cholesterol|Fluid Creatinine
Fluid Culture and Cytology>>Fluid Culture and Sensitivity|Fluid Cytology|Bronchoalveolar Lavage Culture
Pericardial and Dialysis Fluid>>Pericardial Fluid Analysis|Peritoneal Dialysis Fluid Cell Count
Amniotic Fluid and Sweat Test>>Amniotic Fluid L/S Ratio|Sweat Chloride Test
#Drug Levels and Toxicology|Serum
Antiepileptic Drug Levels>>Phenytoin|Carbamazepine|Valproic Acid|Phenobarbital|Lamotrigine|Levetiracetam|Topiramate
Antibiotic Levels>>Vancomycin Trough|Vancomycin Peak|Gentamicin Trough|Gentamicin Peak|Amikacin Trough|Tobramycin Trough
Immunosuppressant Levels>>Methotrexate Level|Cyclosporine Trough|Tacrolimus Trough|Sirolimus Trough|Mycophenolic Acid
Toxicology Screen>>Acetaminophen (Paracetamol) Level|Salicylate Level|Alcohol (Ethanol) Level|Carboxyhemoglobin|Methemoglobin|Paraquat Test (Urine)|Hair Drug Screen|Theophylline|Ethylene Glycol
#Special and Genetic|EDTA
Flow Cytometry CD4/CD8>>CD4 Count|CD8 Count|CD4/CD8 Ratio
First Trimester Screen (Double Marker)>>PAPP-A|Free beta-hCG|Nuchal Translucency
Triple Marker Screen>>AFP [MoM]|hCG|Estriol
Quadruple Marker Screen>>AFP [MoM]|hCG|Estriol|Inhibin A
Cytogenetics>>Karyotype (Blood)|FISH Analysis|Chromosomal Microarray
Molecular Hematology (Myeloid)>>BCR-ABL PCR Quantitative|JAK2 V617F Mutation|FLT3 Mutation|NPM1 Mutation|PML-RARA PCR|CALR Mutation
Leukemia Immunophenotyping>>Flow Cytometry Leukemia Panel|CD34 Count
HLA Typing>>HLA Typing Class I|HLA Typing Class II
Genetic Mutation Screen>>Cystic Fibrosis Mutation Panel|Fragile X Testing|Spinal Muscular Atrophy (SMN1)|Thalassemia Mutation Analysis|Hemochromatosis HFE Mutation|MTHFR Mutation|Y-Chromosome Microdeletion
Prenatal Screening>>Non-Invasive Prenatal Test (NIPT)
Newborn Screening>>Newborn Screening TSH|Newborn Screening PKU (Phenylalanine)|Newborn Screening G6PD|Newborn Screening 17-OHP|Newborn Screening Galactosemia|Newborn Screening Biotinidase
Inherited Metabolic Screening>>Amino Acids Plasma|Organic Acids (Urine)|Acylcarnitine Profile|Very Long Chain Fatty Acids|Lysosomal Enzymes Panel|Plasma Free Carnitine
Advanced Genomic Testing>>Whole Exome Sequencing
#Other Tests|Serum
Osmolal Gap>>Serum Osmolality|Sodium|Glucose Fasting (FBS)|Urea|Osmolal Gap
Urine Calcium/Creatinine Ratio>>Urine Calcium (Spot)|Urine Creatinine (Spot)|Urine Calcium/Creatinine Ratio
Liver and Protein Markers>>Serum Bile Acids|Serum Free Hemoglobin|Haptoglobin|Pre-Albumin
Enzyme Isoenzymes>>Amylase Isoenzymes|Alkaline Phosphatase Isoenzymes|LDH Isoenzymes
Bone Turnover Markers>>Bone Alkaline Phosphatase|Osteocalcin|CTX (Beta-CrossLaps)|P1NP|Urine NTx
Inflammation and Sepsis Markers>>Procalcitonin Rapid|Presepsin|Interleukin-6|Serum Amyloid A|Neopterin
Miscellaneous Proteins>>Lysozyme|ACE (Angiotensin Converting Enzyme)|Zonulin|IGFBP-3
Neonatal Bilirubin>>Cord Blood Bilirubin|Neonatal Bilirubin Total|Neonatal Bilirubin Direct
Blood Bank and Transfusion>>Fetal Hemoglobin (Kleihauer-Betke)|Rh Antibody Titer|Antibody Screen (Blood Bank)|Cross-Match Compatibility|Direct Antiglobulin Test (DAT) IgG|Direct Antiglobulin Test (DAT) C3d|Weak D (Du) Test|ABO Reverse Grouping|Platelet Antibody
Glycemic Markers>>Glycated Albumin|1,5-Anhydroglucitol
Renal Tubular Markers (Urine)>>Beta-2 Microglobulin (Urine)|Alpha-1 Microglobulin (Urine)|NGAL (Urine)
Metabolic Intermediates>>Pyruvate
#Calculated Parameters|Serum
HOMA-B>>Glucose Fasting (FBS)|Insulin Fasting|HOMA-B
QUICKI>>Glucose Fasting (FBS)|Insulin Fasting|QUICKI
FIB-4 Index>>AST (SGOT)|ALT (SGPT)|Platelet Count|FIB-4 Index
APRI>>AST (SGOT)|Platelet Count|APRI
Free Androgen Index>>Testosterone Total|SHBG|Free Androgen Index
Calcium Corrected (for Albumin)>>Calcium Total|Albumin [g/dL]|Calcium Corrected (for Albumin)
TG/HDL Ratio>>Triglycerides|HDL Cholesterol|TG/HDL Ratio
BUN/Creatinine Ratio>>Creatinine|Urea|BUN/Creatinine Ratio
Osmolality (Calculated)>>Sodium|Glucose Fasting (FBS)|Urea|Osmolality (Calculated)
FeUrea>>Urine Urea (Spot)|Creatinine|Urea|Urine Creatinine (Spot)|FeUrea
24-Hour Urine Collection (Calculated)>>Urine Volume 24h|Urine Creatinine (conc.)|Urine Protein (conc.)|Urine Urea (conc.)|Urine Uric Acid (conc.)|Urine Sodium (conc.)|Urine Potassium (conc.)|Urine Calcium (conc.)|Urine Phosphorus (conc.)|Serum Creatinine (for clearance)|Urine Protein 24h|Urine Creatinine 24h|Urine Urea 24h|Urine Uric Acid 24h|Urine Sodium 24h|Urine Potassium 24h|Urine Calcium 24h|Urine Phosphorus 24h|Creatinine Clearance
#Common additions|Serum
Anemia Profile>>Hemoglobin|MCV|Ferritin|Serum Iron|TIBC|UIBC|Transferrin Saturation|Vitamin B12|Folate (Serum)|Reticulocyte Count|Erythropoietin
Celiac Profile>>Tissue Transglutaminase IgA|Anti-Endomysial IgA|Anti-Gliadin IgG (Deamidated)|Total IgA
Hepatitis B Profile>>HBsAg|Anti-HBs|HBeAg|Anti-HBe|Anti-HBc Total|Anti-HBc IgM
PCOS Profile>>LH|FSH|Prolactin|Testosterone Total|DHEA-S|AMH
Bone Profile>>Calcium|Phosphorus|Alkaline Phosphatase (ALP)|Vitamin D 25-OH|PTH (Intact)
Arthritis Profile>>Rheumatoid Factor (RF)|Anti-CCP|ASO Titre|CRP|Uric Acid|ESR (1st hour)
Pre-Operative Profile>>Hemoglobin|Platelets|PT|INR|aPTT|Creatinine|eGFR (CKD-EPI)|Random Blood Glucose|HBsAg|HCV Antibody|HIV Ag/Ab (4th Generation)
Antenatal Profile>>Hemoglobin|Blood Group ABO|Rh Factor|Random Blood Glucose|HBsAg|HCV Antibody|Rubella IgG [IU/mL]|Urine Complete Analysis
Histopathology Report>>Biopsy Histopathology Report
Additional Serology Screen>>Varicella Zoster IgG|Varicella Zoster IgM|Syphilis TPHA|Schistosoma Antibody|TB Quantiferon
#!master|Master records
@Hemoglobin	Hemoglobin;g/dL;13-17/12-15.5;h=Polycythemia: correlate clinically.;l=Anemia: correlate with MCV/MCH and iron studies.
@RBC	RBC;10^6/uL;4.5-5.9/4.1-5.1
@HCT	HCT;%;40-52/36-46
@MCV	MCV;fL;80-100
@MCH	MCH;pg;27-33
@MCHC	MCHC;g/dL;32-36
@RDW-CV	RDW-CV;%;11.5-14.5
@RDW-SD	RDW-SD;fL;39-46
@Platelets	Platelets;10^3/uL;150-450
@MPV	MPV;fL;7.5-11.5
@PDW	PDW;fL;9-17
@PCT	PCT;%;0.15-0.4
@P-LCR	P-LCR;%;13-43
@WBC	WBC;10^3/uL;4-11
@Neutrophils [%]	Neutrophils;%;40-75
@Segmented	Segmented;%;40-75
@Bands	Bands;%;0-5
@Lymphocytes [%]	Lymphocytes;%;20-45
@Monocytes	Monocytes;%;2-10
@Eosinophils	Eosinophils;%;1-6
@Basophils	Basophils;%;0-1
@Metamyelocytes	Metamyelocytes;%;0-0
@Myelocytes	Myelocytes;%;0-0
@Promyelocytes	Promyelocytes;%;0-0
@Blasts [%]	Blasts;%;0-0
@Atypical Lymphocytes	Atypical Lymphocytes;%;0-0
@NRBC	NRBC;/100 WBC;0-0
@Neutrophils Absolute	Neutrophils Absolute;10^3/uL;1.8-7.7
@Segmented Absolute	Segmented Absolute;10^3/uL;1.8-7.0
@Bands Absolute	Bands Absolute;10^3/uL;0-0.7
@Lymphocytes Absolute	Lymphocytes Absolute;10^3/uL;1-4.8
@Monocytes Absolute	Monocytes Absolute;10^3/uL;0.2-1
@Eosinophils Absolute	Eosinophils Absolute;10^3/uL;0-0.5
@Basophils Absolute	Basophils Absolute;10^3/uL;0-0.2
@Plasma Cells	Plasma Cells;%;0-0
@Platelet Estimate	Platelet Estimate;;o:Adequate/Decreased/Increased
@Platelet Clumps	Platelet Clumps;;o:Nil/Present
@Anisocytosis	Anisocytosis;;o:None/Mild/Moderate/Marked
@Hypochromia	Hypochromia;;o:None/Mild/Moderate/Marked
@Microcytosis	Microcytosis;;o:None/Mild/Moderate/Marked
@Macrocytosis	Macrocytosis;;o:None/Mild/Moderate/Marked
@Poikilocytosis	Poikilocytosis;;o:None/Mild/Moderate/Marked
@Polychromasia	Polychromasia;;o:None/Mild/Moderate/Marked
@Other RBC Changes	Other RBC Changes;;m:None/Target cells/Sickle cells/Rouleaux/Spherocytes/Schistocytes/Teardrop cells/Elliptocytes/Basophilic stippling~$QTY@1
@Malaria Parasites	Malaria Parasites;;o:Not seen/+/++/+++/++++
@Toxic Granulation	Toxic Granulation;;o:None/Present
@Vacuolation	Vacuolation;;o:None/Present
@Dohle Bodies	Dohle Bodies;;o:None/Present
@Hypersegmentation	Hypersegmentation;;o:None/Present
@Smudge Cells	Smudge Cells;;o:None/Few/Many
@RBC Count	RBC Count;10^6/uL;4.5-5.9/4.1-5.1
@Packed Cell Volume (PCV)	Packed Cell Volume (PCV);%;40-52/36-46
@Total Leucocytic Count (Manual)	Total Leucocytic Count (Manual);10^3/uL;4-11
@Band forms	Band forms;%;0-5
@Immature Granulocytes	Immature Granulocytes;%;0-0.6
@Blasts [%#2]	Blasts;%;o:Absent/Present
@Absolute Neutrophil Count (ANC)	Absolute Neutrophil Count (ANC);/uL;1500-8000;l=Neutropenia: risk of infection.
@Eosinophil Count (Direct)	Eosinophil Count (Direct);/uL;50-400
@Reticulocyte Count	Reticulocyte Count;%;0.5-2.5
@Hematocrit (HCT)	Hematocrit (HCT);%;40-52/36-46
@Corrected Reticulocyte Count	Corrected Reticulocyte Count;%;0.5-2
@Reticulocyte Absolute	Reticulocyte Absolute;10^9/L;25-100
@ESR 1st hour	ESR 1st hour;mm/hr;0-15/0-20;h=Non-specific marker of inflammation.
@ESR 2nd hour	ESR 2nd hour;mm/hr;t:Report
@ESR (Westergren)	ESR (Westergren);mm/hr;0-15/0-20
@ABO Group	ABO Group;;o:A/B/AB/O
@Rh Factor	Rh Factor;;o:Positive/Negative
@HbA	HbA;%;95-98
@HbA2	HbA2;%;2-3.5
@HbF	HbF;%;0-2
@HbS	HbS;%;o:Absent/Present
@HbC	HbC;%;o:Absent/Present
@HbA2 Quantitation	HbA2 Quantitation;%;2-3.5;h=Raised HbA2 suggests beta-thalassemia trait.
@Hemoglobin Variant Screen (HPLC)	Hemoglobin Variant Screen (HPLC);;t:Normal pattern
@Blood Film Examination (CP)	Blood Film Examination (CP);;t:Normocytic normochromic RBCs, normal WBC and platelet morphology
@Peripheral Blood Smear Comment	Peripheral Blood Smear Comment;;t:Normal morphology
@LE Cell Preparation	LE Cell Preparation;;o:Negative/Positive
@Bone Marrow Aspirate Report	Bone Marrow Aspirate Report;;t:Report
@Osmotic Fragility Test	Osmotic Fragility Test;;t:Normal
@G6PD Quantitative	G6PD Quantitative;U/g Hb;4.6-13.5;l=G6PD deficiency: avoid oxidant drugs.
@G6PD Screening	G6PD Screening;;o:Normal/Deficient
@Heinz Bodies	Heinz Bodies;;o:Negative/Positive
@Direct Coombs Test	Direct Coombs Test;;o:Negative/Positive
@Indirect Coombs Test	Indirect Coombs Test;;o:Negative/Positive
@Cold Agglutinins	Cold Agglutinins;;o:Negative/Positive
@Sickle Cell Test (Solubility)	Sickle Cell Test (Solubility);;o:Negative/Positive;a=Positive: confirm with Hb electrophoresis.
@Sickling Test	Sickling Test;;o:Negative/Positive
@Malaria Film (Thick/Thin)	Malaria Film (Thick/Thin);;o:No parasites seen/Plasmodium falciparum/Plasmodium vivax/Plasmodium malariae
@Malaria Rapid Antigen	Malaria Rapid Antigen;;o:Negative/Positive
@Platelet Aggregation	Platelet Aggregation;;t:Normal
@PT (Patient)	PT (Patient);sec;11-13.5;h=Prolonged PT: warfarin therapy, liver disease or vitamin K deficiency.
@PT Control (Normal)	PT Control (Normal);sec;
@PT Concentration	PT Concentration;%;70-120
@PT Ratio	PT Ratio;;
@ISI	ISI;;
@INR	INR;;0.8-1.2;h=Therapeutic range on warfarin is usually 2.0-3.0.
@aPTT (Patient)	aPTT (Patient);sec;25-35;h=Prolonged aPTT: heparin, factor deficiency or inhibitor.
@aPTT Control (Normal)	aPTT Control (Normal);sec;
@aPTT Ratio	aPTT Ratio;;0.8-1.2
@TT (Patient)	TT (Patient);sec;14-19
@TT Control (Normal)	TT Control (Normal);sec;t:Report
@TT Ratio	TT Ratio;;t:Report
@Fibrinogen	Fibrinogen;mg/dL;200-400
@D-Dimer	D-Dimer;ng/mL FEU;0-500;h=Raised D-dimer is non-specific. Normal value helps exclude VTE.
@Bleeding Time	Bleeding Time;min;2-7
@Clotting Time	Clotting Time;min;4-9
@Mixing Study PT/aPTT	Mixing Study PT/aPTT;;o:Corrects/Partially corrects/Does not correct
@Heparin Anti-Xa	Heparin Anti-Xa;IU/mL;0.3-0.7
@Protein C Activity	Protein C Activity;%;70-140
@Protein S Activity	Protein S Activity;%;60-140
@Antithrombin III	Antithrombin III;%;80-120
@Lupus Anticoagulant	Lupus Anticoagulant;;o:Negative/Positive
@Anticardiolipin IgG	Anticardiolipin IgG;GPL;0-12
@Anticardiolipin IgM	Anticardiolipin IgM;MPL;0-12
@Beta-2 Glycoprotein IgG	Beta-2 Glycoprotein IgG;U/mL;0-20
@Factor V Leiden Mutation	Factor V Leiden Mutation;;o:Not detected/Heterozygous/Homozygous
@Prothrombin G20210A Mutation	Prothrombin G20210A Mutation;;o:Not detected/Heterozygous/Homozygous
@Factor VIII Activity	Factor VIII Activity;%;50-150;l=Reduced: hemophilia A or von Willebrand disease.
@Factor IX Activity	Factor IX Activity;%;50-150;l=Reduced: hemophilia B.
@Factor VII Activity	Factor VII Activity;%;50-150
@Factor X Activity	Factor X Activity;%;70-120
@Factor XI Activity	Factor XI Activity;%;50-150
@Factor XII Activity	Factor XII Activity;%;50-150
@Von Willebrand Factor Antigen	Von Willebrand Factor Antigen;%;50-160
@Von Willebrand Factor Activity (RCo)	Von Willebrand Factor Activity (RCo);%;50-160
@Fasting [mg/dL]	Fasting;mg/dL;70-100
@1 hour	1 hour;mg/dL;<180
@2 hour [mg/dL]	2 hour;mg/dL;<140
@GCT 50g (1 hour)	GCT 50g (1 hour);mg/dL;<140
@Fasting [mg/dL#2]	Fasting;mg/dL;<95
@2 hour [mg/dL#2]	2 hour;mg/dL;<155
@3 hour	3 hour;mg/dL;<140
@HbA1c	HbA1c;%;4-5.6;h=5.7-6.4% prediabetes
@Estimated Average Glucose (eAG)	Estimated Average Glucose (eAG);mg/dL;70-126
@Creatinine	Creatinine;mg/dL;0.7-1.3/0.6-1.1;h=Raised creatinine: correlate with eGFR.
@eGFR (CKD-EPI)	eGFR (CKD-EPI);mL/min/1.73m2;>90;l=Reduced eGFR: suggests chronic kidney disease if persistent for more than 3 months.
@Cystatin C	Cystatin C;mg/L;0.5-1.0
@Total Protein	Total Protein;g/dL;6.4-8.3
@Albumin [g/dL]	Albumin;g/dL;3.5-5.2;l=Hypoalbuminemia.
@Globulin	Globulin;g/dL;2-3.5
@A/G Ratio	A/G Ratio;;1.1-2.2
@Bilirubin Total	Bilirubin Total;mg/dL;0.1-1.2;h=Hyperbilirubinemia: check direct fraction.
@Bilirubin Direct	Bilirubin Direct;mg/dL;0-0.3
@Bilirubin Indirect	Bilirubin Indirect;mg/dL;0.1-0.9
@AST (SGOT)	AST (SGOT);U/L;0-40/0-32
@ALT (SGPT)	ALT (SGPT);U/L;0-41/0-33
@AST/ALT Ratio	AST/ALT Ratio;;0.7-1.4
@ALP	ALP;U/L;40-129/35-104
@GGT	GGT;U/L;8-61/5-36
@Cholinesterase	Cholinesterase;U/L;5300-12900
@5'-Nucleotidase	5'-Nucleotidase;U/L;0-11
@Ammonia	Ammonia;umol/L;16-60
@Urea	Urea;mg/dL;15-45
@Uric Acid	Uric Acid;mg/dL;3.5-7.2/2.6-6;h=Hyperuricemia: risk of gout.
@Sodium	Sodium;mmol/L;135-145
@Potassium	Potassium;mmol/L;3.5-5.1;h=Check for hemolysis before reporting hyperkalemia.
@BUN	BUN;mg/dL;7-21
@BUN/Creatinine Ratio	BUN/Creatinine Ratio;;10-20
@Cholesterol Total	Cholesterol Total;mg/dL;<200;h=Desirable <200
@Triglycerides	Triglycerides;mg/dL;<150;h=Fasting sample recommended. >500 risk of pancreatitis.
@HDL	HDL;mg/dL;>40
@LDL (calculated)	LDL (calculated);mg/dL;<130
@VLDL	VLDL;mg/dL;<30
@Non-HDL Cholesterol	Non-HDL Cholesterol;mg/dL;<160
@Cholesterol/HDL Ratio	Cholesterol/HDL Ratio;;<5
@LDL/HDL Ratio	LDL/HDL Ratio;;<3.5
@TG/HDL Ratio	TG/HDL Ratio;;<2
@Apolipoprotein A1	Apolipoprotein A1;mg/dL;105-205
@Apolipoprotein B	Apolipoprotein B;mg/dL;55-140
@Lipoprotein (a)	Lipoprotein (a);mg/dL;<30
@HDL Cholesterol	HDL Cholesterol;mg/dL;>40;l=Low HDL: cardiovascular risk factor.
@LDL Cholesterol (Calculated)	LDL Cholesterol (Calculated);mg/dL;<130
@LDL Cholesterol (Direct)	LDL Cholesterol (Direct);mg/dL;<130
@Amylase	Amylase;U/L;28-100
@Lipase	Lipase;U/L;13-60
@Lactate	Lactate;mmol/L;0.5-2.2
@Homocysteine	Homocysteine;umol/L;5-15
@Ceruloplasmin	Ceruloplasmin;mg/dL;20-60
@Alpha-1 Antitrypsin	Alpha-1 Antitrypsin;mg/dL;90-200
@Fructosamine	Fructosamine;umol/L;205-285
@Acid Phosphatase Total	Acid Phosphatase Total;U/L;0-6.5
@Prostatic Acid Phosphatase	Prostatic Acid Phosphatase;U/L;0-3.5
@Chloride [mmol/L]	Chloride;mmol/L;98-107
@Bicarbonate	Bicarbonate;mmol/L;22-29
@Anion Gap	Anion Gap;mmol/L;8-16
@Potassium (K)	Potassium (K);mmol/L;3.5-5.1;h=Check for hemolysis before reporting hyperkalemia.
@Calcium Ionized	Calcium Ionized;mmol/L;1.12-1.32
@Magnesium	Magnesium;mg/dL;1.7-2.2
@pH [7.35-7.45]	pH;;7.35-7.45
@pCO2	pCO2;mmHg;35-45
@pO2	pO2;mmHg;80-100
@HCO3	HCO3;mmol/L;22-26
@O2 Saturation	O2 Saturation;%;95-100
@Base Excess	Base Excess;mmol/L;-2-2
@Zinc	Zinc;ug/dL;70-120
@Copper	Copper;ug/dL;70-140/80-155
@Selenium	Selenium;ug/L;70-150
@Lead (Blood)	Lead (Blood);ug/dL;<5
@Mercury (Blood)	Mercury (Blood);ug/L;<10
@Lithium	Lithium;mmol/L;0.6-1.2
@Serum Iron	Serum Iron;ug/dL;65-175/50-170
@TIBC	TIBC;ug/dL;250-450
@UIBC	UIBC;ug/dL;110-370
@Transferrin Saturation	Transferrin Saturation;%;20-50
@Ferritin	Ferritin;ng/mL;30-400/13-150;h=Raised ferritin: iron overload or inflammation.;l=Low ferritin: iron deficiency.
@Transferrin	Transferrin;mg/dL;200-360
@Soluble Transferrin Receptor	Soluble Transferrin Receptor;mg/L;1.9-4.4
@Vitamin D 1,25-Dihydroxy	Vitamin D 1,25-Dihydroxy;pg/mL;18-78
@Folate (RBC)	Folate (RBC);ng/mL;>280
@Vitamin A	Vitamin A;ug/dL;30-80
@Vitamin E	Vitamin E;mg/L;5.5-17
@Vitamin K	Vitamin K;ng/mL;0.1-2.2
@Vitamin C	Vitamin C;mg/dL;0.4-2
@Vitamin B1 (Thiamine)	Vitamin B1 (Thiamine);nmol/L;70-180
@Vitamin B6	Vitamin B6;ng/mL;5-50
@Methylmalonic Acid	Methylmalonic Acid;nmol/L;<370
@Biotin	Biotin;ng/L;200-500
@Beta-Carotene	Beta-Carotene;ug/dL;40-160
@CK Total	CK Total;U/L;39-308/26-192
@CK-MB	CK-MB;U/L;0-25
@CK-MB Mass	CK-MB Mass;ng/mL;0-5
@Troponin I (hs)	Troponin I (hs);ng/L;0-34;h=Raised troponin: correlate with ECG and symptoms
@Troponin T (hs)	Troponin T (hs);ng/L;0-14
@Troponin I Rapid	Troponin I Rapid;;o:Negative/Positive
@Myoglobin	Myoglobin;ng/mL;28-72
@BNP	BNP;pg/mL;<100
@NT-proBNP	NT-proBNP;pg/mL;<125
@hs-CRP	hs-CRP;mg/L;<3;h=1-3 average, >3 high cardiovascular risk.
@Digoxin Level	Digoxin Level;ng/mL;0.8-2
@Glucose Fasting (FBS)	Glucose Fasting (FBS);mg/dL;70-100;h=100-125 impaired fasting glucose;l=Hypoglycemia.
@Urine Glucose - Fasting	Urine Glucose - Fasting;;o:$DIPNS
@Urine Acetone - Fasting	Urine Acetone - Fasting;;o:$DIPNS
@Glucose Random (RBS)	Glucose Random (RBS);mg/dL;70-140;h=>=200 with symptoms suggests diabetes.
@Urine Glucose - Random	Urine Glucose - Random;;o:$DIPNS
@Urine Acetone - Random	Urine Acetone - Random;;o:$DIPNS
@Glucose 2h Postprandial (2hPP)	Glucose 2h Postprandial (2hPP);mg/dL;70-140
@Urine Glucose - 2hPP	Urine Glucose - 2hPP;;o:$DIPNS
@Urine Acetone - 2hPP	Urine Acetone - 2hPP;;o:$DIPNS
@Insulin Fasting	Insulin Fasting;uIU/mL;2.6-24.9
@HOMA-IR	HOMA-IR;;0-1.9
@HOMA2-IR	HOMA2-IR;;0-1.7
@HOMA2-%S	HOMA2-%S;%;50-999
@HOMA2-%B	HOMA2-%B;%;50-150
@HOMA-B	HOMA-B;%;t:Report
@QUICKI	QUICKI;;t:Report
@Insulin 2h PP	Insulin 2h PP;uIU/mL;<100
@C-Peptide	C-Peptide;ng/mL;0.8-3.5
@Microalbumin (Urine)	Microalbumin (Urine);mg/L;<20
@Urine Creatinine (Spot)	Urine Creatinine (Spot);mg/dL;t:Report
@Albumin/Creatinine Ratio (Urine)	Albumin/Creatinine Ratio (Urine);mg/g;<30
@Anti-GAD Antibodies	Anti-GAD Antibodies;U/mL;<5
@Islet Cell Antibodies	Islet Cell Antibodies;;o:Negative/Positive
@Ketones (Blood) Beta-Hydroxybutyrate	Ketones (Blood) Beta-Hydroxybutyrate;mmol/L;<0.6
@Glucagon	Glucagon;pg/mL;50-150
@TSH	TSH;uIU/mL;0.27-4.2;h=Raised TSH: consider primary hypothyroidism.;l=Low TSH: consider hyperthyroidism.
@Total T3	Total T3;ng/dL;80-200
@Total T4	Total T4;ug/dL;5.1-14.1
@Free T3	Free T3;pg/mL;2-4.4
@Free T4	Free T4;ng/dL;0.93-1.7
@T3 Uptake	T3 Uptake;%;24-39
@Free Thyroxine Index	Free Thyroxine Index;;1.2-4.5
@Anti-TPO	Anti-TPO;IU/mL;0-34;h=Raised: autoimmune thyroiditis (Hashimoto).
@Anti-Thyroglobulin	Anti-Thyroglobulin;IU/mL;0-115
@TSH Receptor Antibodies (TRAb)	TSH Receptor Antibodies (TRAb);IU/L;<1.75
@Anti-Thyroid Microsomal	Anti-Thyroid Microsomal;IU/mL;<35
@Thyroglobulin	Thyroglobulin;ng/mL;1.4-78
@Calcitonin	Calcitonin;pg/mL;<10
@FSH	FSH;mIU/mL;1.5-12.4;c=Female ranges depend on cycle phase.
@LH	LH;mIU/mL;1.7-8.6
@Prolactin	Prolactin;ng/mL;4-15.2/4.8-23.3;h=Raised prolactin: exclude pregnancy, drugs and macroprolactin.
@Progesterone	Progesterone;ng/mL;<1.4;c=Female ranges depend on cycle phase.
@Testosterone [ng/dL]	Testosterone;ng/dL;8-60
@Estradiol (E2)	Estradiol (E2);pg/mL;<40;c=Female ranges depend on cycle phase.
@Testosterone Total	Testosterone Total;ng/dL;249-836/8-60
@Cortisol AM	Cortisol AM;ug/dL;6.2-19.4
@DHEA-S	DHEA-S;ug/dL;80-560/35-430
@Testosterone [ng/dL#2]	Testosterone;ng/dL;249-836
@Cortisol PM	Cortisol PM;ug/dL;2.3-11.9
@Cortisol Free (Urine 24h)	Cortisol Free (Urine 24h);ug/24h;20-90
@ACTH	ACTH;pg/mL;7.2-63.3
@Aldosterone	Aldosterone;ng/dL;3-16
@Renin Activity	Renin Activity;ng/mL/h;0.5-4
@Parathyroid Hormone (PTH)	Parathyroid Hormone (PTH);pg/mL;15-65
@Growth Hormone (GH)	Growth Hormone (GH);ng/mL;0-8
@Growth Hormone 0 min	Growth Hormone 0 min;ng/mL;
@Growth Hormone 30 min	Growth Hormone 30 min;ng/mL;
@Growth Hormone 60 min	Growth Hormone 60 min;ng/mL;
@Growth Hormone 90 min	Growth Hormone 90 min;ng/mL;
@Growth Hormone 120 min	Growth Hormone 120 min;ng/mL;
@IGF-1	IGF-1;ng/mL;100-300
@Macroprolactin	Macroprolactin;%;<60
@Testosterone Free	Testosterone Free;pg/mL;47-244/0.3-1.9
@17-OH Progesterone	17-OH Progesterone;ng/mL;<2
@Androstenedione	Androstenedione;ng/mL;0.5-3.4
@Inhibin B	Inhibin B;pg/mL;25-325
@Beta-hCG Quantitative	Beta-hCG Quantitative;mIU/mL;<5;h=Positive in pregnancy. Correlate with gestational age and scan.
@Pregnancy Test Urine (hCG)	Pregnancy Test Urine (hCG);;o:Negative/Positive
@Pregnancy Test Serum (hCG)	Pregnancy Test Serum (hCG);;o:Negative/Positive
@Estriol (Unconjugated)	Estriol (Unconjugated);ng/mL;0-5
@Oxytocin	Oxytocin;pg/mL;0-5
@Catecholamines Plasma Epinephrine	Catecholamines Plasma Epinephrine;pg/mL;<50
@Metanephrines (Urine 24h)	Metanephrines (Urine 24h);ug/24h;<400
@VMA (Urine 24h)	VMA (Urine 24h);mg/24h;<6.8
@5-HIAA (Urine 24h)	5-HIAA (Urine 24h);mg/24h;<6
@Serotonin	Serotonin;ng/mL;50-220
@Gastrin	Gastrin;pg/mL;<100
@Leptin	Leptin;ng/mL;2-20
@Melatonin	Melatonin;pg/mL;10-60
@PSA Free	PSA Free;ng/mL;0-1
@PSA Total	PSA Total;ng/mL;0-4;h=Raised PSA: correlate with age, prostatitis and DRE.
@Free/Total PSA Ratio	Free/Total PSA Ratio;%;>25
@Albumin [%]	Albumin;%;55-65
@Alpha-1	Alpha-1;%;2-4
@Alpha-2	Alpha-2;%;7-11
@Beta	Beta;%;8-13
@Gamma	Gamma;%;11-21
@M-Band	M-Band;;o:Not detected/Detected
@Bence Jones Protein (Urine)	Bence Jones Protein (Urine);;o:Negative/Positive
@Immunofixation Electrophoresis	Immunofixation Electrophoresis;;t:No monoclonal band detected
@Free Light Chains Kappa	Free Light Chains Kappa;mg/L;3.3-19.4
@Free Light Chains Lambda	Free Light Chains Lambda;mg/L;5.7-26.3
@Kappa/Lambda Ratio	Kappa/Lambda Ratio;;0.26-1.65
@IgG	IgG;mg/dL;700-1600
@IgA	IgA;mg/dL;70-400
@IgM	IgM;mg/dL;40-230
@IgE Total	IgE Total;IU/mL;0-100
@IgG Subclasses	IgG Subclasses;mg/dL;t:By subclass
@CEA	CEA;ng/mL;0-5;h=Raised CEA: smokers may have mild elevation.
@CA 19-9	CA 19-9;U/mL;0-37
@CA 72-4	CA 72-4;U/mL;0-6.9
@AFP [ng/mL]	AFP;ng/mL;0-8
@CA 125	CA 125;U/mL;0-35
@CA 15-3	CA 15-3;U/mL;0-30
@CA 27.29	CA 27.29;U/mL;0-38
@HE4	HE4;pmol/L;<70
@ROMA Index	ROMA Index;%;<11
@NSE	NSE;ng/mL;<16.3
@Cyfra 21-1	Cyfra 21-1;ng/mL;<3.3
@SCC Antigen	SCC Antigen;ng/mL;<1.5
@Chromogranin A	Chromogranin A;ng/mL;<100
@Beta-2 Microglobulin	Beta-2 Microglobulin;mg/L;0.8-2.2
@Thyroglobulin (Tumor Marker)	Thyroglobulin (Tumor Marker);ng/mL;1.4-78
@LDH (Tumor Marker)	LDH (Tumor Marker);U/L;135-225
@Beta-hCG (Tumor Marker)	Beta-hCG (Tumor Marker);mIU/mL;<5
@ANA Titer	ANA Titer;;o:Negative/Positive 1:80/Positive 1:160/Positive 1:320/Positive 1:640;a=Positive ANA: correlate with pattern and specific antibodies.
@ANA Pattern	ANA Pattern;;t:Homogeneous / Speckled / Nucleolar / Centromere
@Anti-dsDNA	Anti-dsDNA;IU/mL;0-30
@Anti-Sm	Anti-Sm;U/mL;<7
@Anti-RNP	Anti-RNP;U/mL;<7
@Anti-SSA (Ro)	Anti-SSA (Ro);U/mL;<7
@Anti-SSB (La)	Anti-SSB (La);U/mL;<7
@Anti-Scl-70	Anti-Scl-70;U/mL;<7
@Anti-Centromere	Anti-Centromere;U/mL;<7
@Anti-Jo-1	Anti-Jo-1;U/mL;<7
@ENA Profile	ENA Profile;;o:Negative/Positive
@Anti-Histone	Anti-Histone;U/mL;<7
@Rheumatoid Factor (Quantitative)	Rheumatoid Factor (Quantitative);IU/mL;0-14
@RF Latex	RF Latex;;o:Negative/Positive
@ASO Titer	ASO Titer;IU/mL;0-200
@ASO Latex	ASO Latex;;o:Negative/Positive
@CRP Quantitative	CRP Quantitative;mg/L;0-5
@CRP Latex	CRP Latex;;o:Negative/Positive
@C3 Complement	C3 Complement;mg/dL;90-180
@C4 Complement	C4 Complement;mg/dL;10-40
@CH50	CH50;U/mL;31-66
@C1 Inhibitor	C1 Inhibitor;mg/dL;21-39
@HLA-B27	HLA-B27;;o:Negative/Positive
@HLA-B51	HLA-B51;;o:Negative/Positive
@HLA-DQ2/DQ8	HLA-DQ2/DQ8;;o:Negative/Positive
@ANCA c-ANCA (PR3)	ANCA c-ANCA (PR3);U/mL;<20
@ANCA p-ANCA (MPO)	ANCA p-ANCA (MPO);U/mL;<20
@Anti-GBM	Anti-GBM;U/mL;<20
@AMA (Anti-Mitochondrial)	AMA (Anti-Mitochondrial);;o:Negative/Positive
@ASMA (Anti-Smooth Muscle)	ASMA (Anti-Smooth Muscle);;o:Negative/Positive
@Anti-LKM1	Anti-LKM1;;o:Negative/Positive
@Anti-Parietal Cell	Anti-Parietal Cell;;o:Negative/Positive
@Anti-Intrinsic Factor	Anti-Intrinsic Factor;;o:Negative/Positive
@Anti-Tissue Transglutaminase IgA (tTG)	Anti-Tissue Transglutaminase IgA (tTG);U/mL;<20;h=Positive: suggests celiac disease
@Anti-Tissue Transglutaminase IgG	Anti-Tissue Transglutaminase IgG;U/mL;<20
@Anti-Gliadin IgA (DGP)	Anti-Gliadin IgA (DGP);U/mL;<20
@Anti-Gliadin IgG (DGP)	Anti-Gliadin IgG (DGP);U/mL;<20
@Anti-Phospholipid IgG	Anti-Phospholipid IgG;GPL;<15
@Anti-Phospholipid IgM	Anti-Phospholipid IgM;MPL;<15
@Anti-Ovarian Antibodies	Anti-Ovarian Antibodies;;o:Negative/Positive
@Anti-Sperm Antibodies	Anti-Sperm Antibodies;;o:Negative/Positive
@Anti-Acetylcholine Receptor	Anti-Acetylcholine Receptor;nmol/L;<0.4
@Anti-Insulin Antibodies	Anti-Insulin Antibodies;U/mL;<10
@Anti-Adrenal Antibodies	Anti-Adrenal Antibodies;;o:Negative/Positive
@Anti-Neuronal Antibodies	Anti-Neuronal Antibodies;;o:Negative/Positive
@Cryoglobulins	Cryoglobulins;;o:Negative/Positive
@Allergy Panel Food (Specific IgE)	Allergy Panel Food (Specific IgE);kU/L;<0.35
@Allergy Panel Inhalant (Specific IgE)	Allergy Panel Inhalant (Specific IgE);kU/L;<0.35
@Specific IgE Egg White	Specific IgE Egg White;kU/L;<0.35
@Specific IgE Milk	Specific IgE Milk;kU/L;<0.35
@Specific IgE Wheat	Specific IgE Wheat;kU/L;<0.35
@Specific IgE Peanut	Specific IgE Peanut;kU/L;<0.35
@Specific IgE House Dust Mite	Specific IgE House Dust Mite;kU/L;<0.35
@Specific IgE Pollen	Specific IgE Pollen;kU/L;<0.35
@Tryptase	Tryptase;ug/L;<11.4
@Eosinophil Cationic Protein	Eosinophil Cationic Protein;ug/L;<15
@Nasal Smear for Eosinophils	Nasal Smear for Eosinophils;;o:Negative/Positive
@Toxoplasma IgG [o:Negative/Pos]	Toxoplasma IgG;;o:Negative/Positive
@Toxoplasma IgM	Toxoplasma IgM;;o:Negative/Positive
@Rubella IgG [o:Negative/Pos]	Rubella IgG;;o:Negative/Positive
@Rubella IgM	Rubella IgM;;o:Negative/Positive
@CMV IgG	CMV IgG;;o:Negative/Positive/Equivocal
@CMV IgM	CMV IgM;;o:Negative/Positive/Equivocal
@HSV IgG	HSV IgG;;o:Negative/Positive
@HSV IgM	HSV IgM;;o:Negative/Positive
@HAV IgM	HAV IgM;;o:Non-reactive/Reactive
@HAV IgG	HAV IgG;;o:Non-reactive/Reactive
@HBsAg	HBsAg;;o:Non-reactive/Reactive;a=Reactive: confirm and evaluate HBV DNA and LFT.
@HBsAb (Anti-HBs)	HBsAb (Anti-HBs);mIU/mL;>10;l=<10 not immune.
@HBeAg	HBeAg;;o:Non-reactive/Reactive
@HBeAb (Anti-HBe)	HBeAb (Anti-HBe);;o:Non-reactive/Reactive
@HBcAb Total	HBcAb Total;;o:Non-reactive/Reactive
@HBcAb IgM	HBcAb IgM;;o:Non-reactive/Reactive
@HBV DNA PCR Quantitative	HBV DNA PCR Quantitative;IU/mL;<20
@HCV Ab	HCV Ab;;o:Non-reactive/Reactive;a=Reactive: confirm with HCV RNA PCR.
@HCV RNA PCR Quantitative	HCV RNA PCR Quantitative;IU/mL;<15
@HCV Genotype	HCV Genotype;;t:Not applicable
@HDV Ab	HDV Ab;;o:Non-reactive/Reactive
@HEV IgM	HEV IgM;;o:Non-reactive/Reactive
@HEV IgG	HEV IgG;;o:Non-reactive/Reactive
@CMV DNA PCR	CMV DNA PCR;copies/mL;t:Not detected
@EBV VCA IgM	EBV VCA IgM;;o:Negative/Positive
@EBV VCA IgG	EBV VCA IgG;;o:Negative/Positive
@EBV EBNA IgG	EBV EBNA IgG;;o:Negative/Positive
@EBV DNA PCR	EBV DNA PCR;copies/mL;t:Not detected
@HSV 1 IgM	HSV 1 IgM;;o:Negative/Positive
@HSV 1 IgG	HSV 1 IgG;;o:Negative/Positive
@HSV 2 IgM	HSV 2 IgM;;o:Negative/Positive
@HSV 2 IgG	HSV 2 IgG;;o:Negative/Positive
@VZV IgM	VZV IgM;;o:Negative/Positive
@VZV IgG	VZV IgG;;o:Negative/Positive
@Rubella IgG [IU/mL]	Rubella IgG;IU/mL;>10
@Toxoplasma IgG [IU/mL]	Toxoplasma IgG;IU/mL;<1
@Toxoplasma IgG Avidity	Toxoplasma IgG Avidity;%;t:High avidity excludes recent infection
@COVID-19 PCR	COVID-19 PCR;;o:Not detected/Detected
@COVID-19 Rapid Antigen	COVID-19 Rapid Antigen;;o:Negative/Positive
@COVID-19 IgG (Spike)	COVID-19 IgG (Spike);AU/mL;<50
@COVID-19 IgM	COVID-19 IgM;;o:Negative/Positive
@Influenza A/B Rapid Antigen	Influenza A/B Rapid Antigen;;o:Negative/Influenza A/Influenza B
@RSV Rapid Antigen	RSV Rapid Antigen;;o:Negative/Positive
@Mycoplasma pneumoniae IgM	Mycoplasma pneumoniae IgM;;o:Negative/Positive
@Chlamydia trachomatis PCR	Chlamydia trachomatis PCR;;o:Not detected/Detected
@Chlamydia IgG	Chlamydia IgG;;o:Negative/Positive
@Chlamydia IgM	Chlamydia IgM;;o:Negative/Positive
@Neisseria gonorrhoeae PCR	Neisseria gonorrhoeae PCR;;o:Not detected/Detected
@Mycoplasma genitalium PCR	Mycoplasma genitalium PCR;;o:Not detected/Detected
@Ureaplasma PCR	Ureaplasma PCR;;o:Not detected/Detected
@HPV DNA PCR High-Risk	HPV DNA PCR High-Risk;;o:Not detected/Detected
@HPV Genotyping	HPV Genotyping;;t:Not detected
@VDRL/RPR	VDRL/RPR;;o:Non-reactive/Reactive
@RPR Titer	RPR Titer;;t:Not applicable
@TPHA	TPHA;;o:Non-reactive/Reactive
@FTA-ABS	FTA-ABS;;o:Non-reactive/Reactive
@Syphilis Total Ab (Treponemal)	Syphilis Total Ab (Treponemal);;o:Non-reactive/Reactive
@Tuberculosis IGRA (QuantiFERON)	Tuberculosis IGRA (QuantiFERON);;o:Negative/Positive/Indeterminate
@TB PCR (GeneXpert MTB/RIF)	TB PCR (GeneXpert MTB/RIF);;o:Not detected/Detected/Rifampicin resistance detected
@Tuberculin Skin Test (Mantoux)	Tuberculin Skin Test (Mantoux);mm;<10
@TB IgG/IgM Rapid	TB IgG/IgM Rapid;;o:Negative/Positive
@H. pylori Ag (Stool)	H. pylori Ag (Stool);;o:Negative/Positive
@H. pylori IgG	H. pylori IgG;;o:Negative/Positive
@H. pylori IgA	H. pylori IgA;;o:Negative/Positive
@H. pylori Urea Breath Test	H. pylori Urea Breath Test;;o:Negative/Positive
@Brucella Agglutination (Standard Tube)	Brucella Agglutination (Standard Tube);;o:Negative/1:40/1:80/1:160/1:320/1:640;c=Titer >=1:160 is significant.
@Brucella IgM	Brucella IgM;;o:Negative/Positive
@Brucella IgG	Brucella IgG;;o:Negative/Positive
@Salmonella typhi O	Salmonella typhi O;;o:Negative/1:20/1:40/1:80/1:160/1:320
@Salmonella typhi H	Salmonella typhi H;;o:Negative/1:20/1:40/1:80/1:160/1:320
@Paratyphi AO	Paratyphi AO;;o:Negative/1:20/1:40/1:80/1:160
@Paratyphi AH	Paratyphi AH;;o:Negative/1:20/1:40/1:80/1:160
@Paratyphi BO	Paratyphi BO;;o:Negative/1:20/1:40/1:80/1:160
@Paratyphi BH	Paratyphi BH;;o:Negative/1:20/1:40/1:80/1:160;c=Interpret with clinical picture
@Typhoid IgM Rapid	Typhoid IgM Rapid;;o:Negative/Positive
@Bartonella IgG	Bartonella IgG;;o:Negative/Positive
@Leptospira IgM	Leptospira IgM;;o:Negative/Positive
@Rickettsia IgG	Rickettsia IgG;;o:Negative/Positive
@Q Fever IgG	Q Fever IgG;;o:Negative/Positive
@Procalcitonin	Procalcitonin;ng/mL;<0.5;h=>2 suggests systemic bacterial infection/sepsis.
@Leishmania Ab	Leishmania Ab;;o:Negative/Positive
@Schistosoma IgG	Schistosoma IgG;;o:Negative/Positive
@Echinococcus (Hydatid) IgG	Echinococcus (Hydatid) IgG;;o:Negative/Positive
@Entamoeba histolytica IgG	Entamoeba histolytica IgG;;o:Negative/Positive
@Toxocara IgG	Toxocara IgG;;o:Negative/Positive
@Fasciola IgG	Fasciola IgG;;o:Negative/Positive
@Trichinella IgG	Trichinella IgG;;o:Negative/Positive
@Cysticercosis IgG	Cysticercosis IgG;;o:Negative/Positive
@Dengue NS1 Ag	Dengue NS1 Ag;;o:Negative/Positive
@Dengue IgM	Dengue IgM;;o:Negative/Positive
@Dengue IgG	Dengue IgG;;o:Negative/Positive
@Chikungunya IgM	Chikungunya IgM;;o:Negative/Positive
@Measles IgG	Measles IgG;;o:Negative/Positive
@Mumps IgG	Mumps IgG;;o:Negative/Positive
@Parvovirus B19 IgM	Parvovirus B19 IgM;;o:Negative/Positive
@Parvovirus B19 IgG	Parvovirus B19 IgG;;o:Negative/Positive
@Infectious Mononucleosis (Monospot)	Infectious Mononucleosis (Monospot);;o:Negative/Positive
@HIV Rapid Test	HIV Rapid Test;;o:Negative/Positive
@HIV RNA PCR	HIV RNA PCR;copies/mL;<50
@HIV 1/2 Ag/Ab (4th gen)	HIV 1/2 Ag/Ab (4th gen);;o:Non-reactive/Reactive;a=Reactive screen requires confirmatory testing.
@HIV 1/2	HIV 1/2;;o:Non-reactive/Reactive
@VDRL	VDRL;;o:Non-reactive/Reactive
@Rose Bengal (Brucella Screen)	Rose Bengal (Brucella Screen);;o:Negative/Positive
@Lyme IgG	Lyme IgG;;o:Negative/Positive
@Volume	Volume;;o:Normal/Decreased/Increased
@Color [o:$UCOL@3]	Color;;o:$UCOL@3
@Odor [o:Aromatic/Amm]	Odor;;o:Aromatic/Ammoniacal/Fruity/Foul
@Aspect	Aspect;;o:$APP
@Deposit	Deposit;;o:Nil/Present
@Reaction [pH]	Reaction;pH;4.5-8
@Protein [o:$DIP]	Protein;;o:$DIP
@Sugar	Sugar;;o:$DIP
@Acetone	Acetone;;o:$DIP
@Nitrite	Nitrite;;o:Negative/Positive
@Specific Gravity	Specific Gravity;;1010-1030
@Bilirubin	Bilirubin;;o:Negative/+1/+2/+3
@Urobilinogen	Urobilinogen;;o:Normal/Increased
@Leucocytes	Leucocytes;;o:$DIP
@Blood	Blood;;o:$DIP
@Pus Cells	Pus Cells;/HPF;c:0-5
@R.B.Cs	R.B.Cs;/HPF;c:0-2
@Epithelial Cells [m:Nil/Present~]	Epithelial Cells;;m:+/++/+++/++++~$QTY@1;n=1;p=Squamous|Transitional|Renal tubular;t=Nil
@Casts	Casts;;m:+/++/+++/++++~$CGRADE@1;n=1;p=Hyaline|Granular|Cellular|Other|Waxy|Fatty;t=Nil
@Crystal	Crystal;;m:+/++/+++/++++~$QTY@1;n=1;p=Calcium oxalate monohydrate|Calcium oxalate dihydrate|Uric acid|Amorphous urates|Amorphous phosphates|Triple phosphate|Calcium phosphate|Calcium carbonate|Ammonium biurate|Cystine|Leucine|Tyrosine|Cholesterol|Sulfonamide|Bilirubin;t=Nil
@Amorphous	Amorphous;;m:+/++/+++/++++~$QTY@1;n=1;p=Amorphous phosphate|Amorphous urate;t=Nil
@Ova [m:Nil/Present~]	Ova;;m:+/++/+++/++++~$QTY@1;n=1;p=Schistosoma haematobium|Ascaris lumbricoides|Trichuris trichiura|Enterobius vermicularis|Hymenolepis nana|Taenia species;t=Nil
@Trophozoite	Trophozoite;;m:+/++/+++/++++~$QTY@1;n=1;p=Trichomonas vaginalis|Entamoeba histolytica|Giardia lamblia;t=Nil
@Mucus [m:Nil/Present~]	Mucus;;m:+/++/+++/++++~$QTY@1;n=1;p=Present;t=Nil
@Urine Artifacts	Urine Artifacts;;m:+/++/+++/++++~$QTY@1;n=1;p=Present;t=Nil
@Fungi	Fungi;;m:+/++/+++/++++~$QTY@1;n=1;p=Yeast cells|Budding yeast|Pseudohyphae;t=Nil
@Bacteria	Bacteria;;m:+/++/+++/++++~$QTY@1;n=1;p=Bacilli|Cocci|Mixed;t=Nil
@Appearance [o:$APP]	Appearance;;o:$APP
@Reaction [m:Acidic/Neutr]	Reaction;;m:Acidic/Neutral/Alkaline~$PH@2
@pH [4.5-8]	pH;;4.5-8
@Urine Specific Gravity	Urine Specific Gravity;;1010-1030
@Urine pH	Urine pH;;4.5-8
@Glucose [o:$DIP]	Glucose;;o:$DIP
@Ketones	Ketones;;o:$DIP
@Leukocyte Esterase	Leukocyte Esterase;;o:$DIP
@Urine Protein (Qualitative)	Urine Protein (Qualitative);;o:$DIP
@Urine Sugar (Qualitative)	Urine Sugar (Qualitative);;o:$DIP
@Urine Ketones	Urine Ketones;;o:$DIP
@Urine Bile Salts and Pigments	Urine Bile Salts and Pigments;;o:Negative/Positive
@Urine Urobilinogen	Urine Urobilinogen;;o:Normal/Increased
@Urine Occult Blood	Urine Occult Blood;;o:Negative/Positive
@RBCs [/HPF]	RBCs;/HPF;c:0-2
@Pus Cell Type	Pus Cell Type;;m:Not seen/Intact pus cells/Degenerated pus cells (ghost cells)/Pus cell clumps/Neutrophils predominant/Lymphocytes predominant/Eosinophils (Hansel stain)/Mononuclear cells~$QTY@1;x=Intact pus cells::Intact pus cells indicate active inflammation or infection in the urinary tract. Correlate with urine culture and clinical findings.##Degenerated pus cells (ghost cells)::Degenerated (ghost) pus cells are seen with cell lysis in old, dilute or alkaline urine and still indicate pyuria. Re-examine a fresh sample and correlate with culture.##Pus cell clumps::Pus cell clumps indicate significant pyuria. Correlate with urine culture and clinical findings.##Neutrophils predominant::Neutrophil predominance is typical of bacterial urinary tract infection and acute inflammation.##Lymphocytes predominant::Lymphocyte predominance can be seen with chronic inflammation, viral infection, or chronic interstitial nephritis. Clinical correlation is advised.##Eosinophils (Hansel stain)::Urinary eosinophils may be associated with acute interstitial nephritis but are neither sensitive nor specific. Clinical correlation is required.##Mononuclear cells::Mononuclear cells (lymphocytes and monocytes) in urine are non-specific and may reflect chronic inflammation or renal parenchymal disease. Clinical correlation is advised.
@RBC Morphology	RBC Morphology;;m:Not seen/Isomorphic RBCs (non-glomerular)/Dysmorphic RBCs (glomerular)/Mixed isomorphic and dysmorphic/Acanthocytes/Crenated RBCs/Ghost (lysed) RBCs~Few/Moderate/Many/<5%/5-20%/>20%/>40%@1;x=Isomorphic RBCs (non-glomerular)::Isomorphic RBCs with normal shape suggest a non-glomerular (urologic) source of bleeding such as stones, infection or lower tract lesions. Clinical correlation is advised.##Dysmorphic RBCs (glomerular)::Dysmorphic RBCs suggest a glomerular source of hematuria such as glomerulonephritis. Correlate with proteinuria, RBC casts, blood pressure and renal function, and consider nephrology review. Cut-offs for the percentage vary between references.##Mixed isomorphic and dysmorphic::A mixed population of isomorphic and dysmorphic RBCs does not clearly separate glomerular from non-glomerular bleeding. Correlate with other urine findings and clinical context.##Acanthocytes::Acanthocytes (ring-shaped RBCs with blebs) are the most specific dysmorphic form. A level of 5% or more supports glomerular bleeding. Correlate clinically.##Crenated RBCs::Crenated RBCs are usually an artifact of concentrated (hypertonic) urine and do not by themselves indicate glomerular disease.##Ghost (lysed) RBCs::Ghost (lysed) RBCs are seen in dilute or alkaline urine and may indicate older bleeding. The true RBC count may be underestimated, so correlate with the dipstick blood result.
@Squamous Epithelial Cells	Squamous Epithelial Cells;;m:Nil/Present~$QTY@2
@Transitional Epithelial Cells	Transitional Epithelial Cells;;m:Nil/Present~$QTY@2
@Renal Tubular Epithelial Cells	Renal Tubular Epithelial Cells;;m:Nil/Present~$QTY@2
@Hyaline Casts	Hyaline Casts;;m:Nil/Present~$CAST@1
@Granular Casts	Granular Casts;;m:Nil/Fine granular/Coarse granular~$CAST@1
@Cellular Casts	Cellular Casts;;m:Nil/RBC casts/WBC casts/Epithelial casts~$CAST@1
@Other Casts	Other Casts;;m:Nil/Waxy/Fatty~$CAST@1
@Crystals [m:$CRYS~$QTY@1]	Crystals;;m:$CRYS~$QTY@1
@Yeast Cells [m:Nil/Budding ]	Yeast Cells;;m:Nil/Budding yeast/Pseudohyphae~$QTY@1
@Mucus Threads	Mucus Threads;;m:Nil/Present~$QTY@2
@Trichomonas [m:Nil/Trichomo]	Trichomonas;;m:Nil/Trichomonas vaginalis~$QTY@1
@Sperms	Sperms;;m:Nil/Present~$QTY@2
@Urine Protein (Spot)	Urine Protein (Spot);mg/dL;t:Report
@Urine Protein/Creatinine Ratio	Urine Protein/Creatinine Ratio;mg/g;<200
@Urine Albumin (Spot)	Urine Albumin (Spot);mg/L;t:Report
@Amphetamines	Amphetamines;;o:Negative/Positive
@Cannabis (THC)	Cannabis (THC);;o:Negative/Positive
@Cocaine	Cocaine;;o:Negative/Positive
@Opiates	Opiates;;o:Negative/Positive
@Benzodiazepines	Benzodiazepines;;o:Negative/Positive
@Barbiturates	Barbiturates;;o:Negative/Positive
@Methadone	Methadone;;o:Negative/Positive
@Tramadol	Tramadol;;o:Negative/Positive;c=Screening result only
@Urine Oxalate 24h	Urine Oxalate 24h;mg/24h;<45
@Urine Citrate 24h	Urine Citrate 24h;mg/24h;320-1240
@Urine Cystine	Urine Cystine;;o:Negative/Positive
@Urine Osmolality	Urine Osmolality;mOsm/kg;300-900
@Urine Amylase	Urine Amylase;U/L;<450
@Urine Myoglobin	Urine Myoglobin;;o:Negative/Positive
@Urine Hemosiderin	Urine Hemosiderin;;o:Negative/Positive
@Urine Porphobilinogen	Urine Porphobilinogen;;o:Negative/Positive
@Urine Culture and Sensitivity	Urine Culture and Sensitivity;;m:No growth/$ORG~$GROW@1;c=Significant bacteriuria >=10^5 CFU/mL.
@Urine Cytology	Urine Cytology;;t:Negative for malignant cells
@Urine Electrolytes (Na, K, Cl)	Urine Electrolytes (Na, K, Cl);mmol/L;t:Report
@Fractional Excretion of Sodium (FeNa)	Fractional Excretion of Sodium (FeNa);%;<1
@Urine Chloride	Urine Chloride;mmol/L;t:Report
@Urine Sodium (Spot)	Urine Sodium (Spot);mmol/L;t:Report
@Urine Potassium (Spot)	Urine Potassium (Spot);mmol/L;t:Report
@Urine Catecholamines (24h)	Urine Catecholamines (24h);ug/24h;t:Report
@Color [o:$SCOL@3]	Color;;o:$SCOL@3
@Consistency	Consistency;;o:Formed/Semi-formed/Soft/Pasty/Loose/Watery/Hard/Mucoid@3
@Odor [o:Normal/Offen]	Odor;;o:Normal/Offensive/Foul
@Reaction [m:Acidic/Neutr#2]	Reaction;;m:Acidic/Neutral/Alkaline@3
@Mucus [m:Absent/Prese]	Mucus;;m:Absent/Present~Few/Moderate/Many@1
@Blood (Macroscopic)	Blood (Macroscopic);;m:Absent/Present~Streaks/Mixed/Frank@1
@Vegetable Fibers	Vegetable Fibers;;o:Nil/Few/Moderate/Many
@Muscle Fibers	Muscle Fibers;;o:Nil/Few/Moderate/Many
@Starch Granules	Starch Granules;;o:Nil/Few/Moderate/Many
@Fat Globules	Fat Globules;;o:Nil/Few/Moderate/Many
@Ova [m:Not seen/Asc]	Ova;;m:+/++/+++/++++~$QTY@1;n=1;p=Ascaris lumbricoides|Trichuris trichiura|Enterobius vermicularis|Hymenolepis nana|Taenia species|Ancylostoma duodenale|Schistosoma mansoni|Schistosoma haematobium|Fasciola;t=Not seen
@Cysts	Cysts;;m:+/++/+++/++++~$QTY@1;n=1;p=Entamoeba histolytica/dispar|Entamoeba coli|Giardia lamblia|Endolimax nana|Iodamoeba butschlii;t=Not seen
@Trophozoites	Trophozoites;;m:+/++/+++/++++~$QTY@1;n=1;p=Entamoeba histolytica|Giardia lamblia|Entamoeba coli|Trichomonas hominis|Dientamoeba fragilis;t=Not seen
@Oocysts	Oocysts;;m:+/++/+++/++++~$QTY@1;n=1;p=Cryptosporidium|Cyclospora|Isospora belli;t=Not seen
@Larvae	Larvae;;m:+/++/+++/++++~$QTY@1;n=1;p=Strongyloides stercoralis|Hookworm;t=Not seen
@Other Parasites	Other Parasites;;m:+/++/+++/++++~$QTY@1;n=1;p=Blastocystis hominis|Adult worm (macroscopic);t=Not seen
@Yeast Cells [m:Nil/Budding #2]	Yeast Cells;;m:+/++/+++/++++~$QTY@1;n=1;p=Budding yeast|Pseudohyphae;t=Nil
@Charcot-Leyden Crystals	Charcot-Leyden Crystals;;m:+/++/+++/++++~$QTY@1;n=1;p=Charcot-Leyden crystals;t=Nil
@Bacterial Flora	Bacterial Flora;;o:Normal/Increased/Decreased
@Stool Occult Blood (FOBT)	Stool Occult Blood (FOBT);;o:Negative/Positive
@Stool pH	Stool pH;;5.5-7.5
@Stool Reducing Substances	Stool Reducing Substances;;o:Negative/Positive
@Stool Concentration Technique	Stool Concentration Technique;;m:$PARA~$QTY@1
@Stool Calprotectin	Stool Calprotectin;ug/g;<50;h=Raised: suggests intestinal inflammation.
@Stool Lactoferrin	Stool Lactoferrin;;o:Negative/Positive
@Fecal Elastase	Fecal Elastase;ug/g;>200;l=Low: exocrine pancreatic insufficiency.
@Stool Fat (Sudan III)	Stool Fat (Sudan III);;o:Negative/Positive
@Stool FIT (Immunochemical)	Stool FIT (Immunochemical);;o:Negative/Positive
@Stool Culture and Sensitivity	Stool Culture and Sensitivity;;m:No pathogens isolated/$SORG~$GROW@1
@Stool for Pinworm (Scotch Tape)	Stool for Pinworm (Scotch Tape);;o:Negative/Positive
@Stool Modified Ziehl-Neelsen (Cryptosporidium)	Stool Modified Ziehl-Neelsen (Cryptosporidium);;o:Negative/Positive
@Stool Rotavirus Ag	Stool Rotavirus Ag;;o:Negative/Positive
@Stool Adenovirus Ag	Stool Adenovirus Ag;;o:Negative/Positive
@Stool Norovirus PCR	Stool Norovirus PCR;;o:Not detected/Detected
@Stool Giardia Ag	Stool Giardia Ag;;o:Negative/Positive
@Stool Entamoeba histolytica Ag	Stool Entamoeba histolytica Ag;;o:Negative/Positive
@Stool Cryptosporidium Ag	Stool Cryptosporidium Ag;;o:Negative/Positive
@Stool Clostridioides difficile Toxin	Stool Clostridioides difficile Toxin;;o:Negative/Positive
@Stool Cholera PCR	Stool Cholera PCR;;o:Not detected/Detected
@Time of Collection	Time of Collection;;t:Report
@Time Received in Lab	Time Received in Lab;;t:Report
@Method of Collection	Method of Collection;;o:Masturbation/Condom/Other
@Abstinence Period	Abstinence Period;days;2-7
@Collected at	Collected at;;o:In lab/Outside
@Spillage during collection	Spillage during collection;;o:No/Yes
@Color [o:Grayish whit]	Color;;o:Grayish white/Opalescent/Yellowish/Brownish/Reddish@2
@Semen Volume	Semen Volume;mL;1.5-6
@Appearance [o:Normal/Turbi]	Appearance;;o:Normal/Turbid/Bloody
@Reaction (pH)	Reaction (pH);;7.2-8
@Viscosity [o:Normal/Incre]	Viscosity;;o:Normal/Increased
@Liquefaction	Liquefaction;;o:Complete/Incomplete/Not liquefied
@Sperm Concentration	Sperm Concentration;million/mL;>15
@Total Sperm Count	Total Sperm Count;million;>39
@Total Motile Sperm Count (TMSC)	Total Motile Sperm Count (TMSC);million;t:Report
@Total Progressive Motile Count (TPMC)	Total Progressive Motile Count (TPMC);million;t:Report
@Progressive Motility (PR)	Progressive Motility (PR);%;>32
@Non-Progressive Motility (NP)	Non-Progressive Motility (NP);%;t:Report
@Immotile (IM)	Immotile (IM);%;t:Report
@Total Motility (PR+NP)	Total Motility (PR+NP);%;>40
@Vitality (live)	Vitality (live);%;>58
@Normal Forms (morphology)	Normal Forms (morphology);%;>4
@Head Defects	Head Defects;%;t:Report
@Midpiece Defects	Midpiece Defects;%;t:Report
@Tail Defects	Tail Defects;%;t:Report
@Epithelial Cells [/HPF]	Epithelial Cells;/HPF;t:Report
@Round Cells	Round Cells;/HPF;c:0-5
@Agglutination	Agglutination;;m:Absent/Present~+1/+2/+3/+4@1
@Other Findings	Other Findings;;t:Report
@MAR test (IgG)	MAR test (IgG);%;t:Report
@Fructose	Fructose;µmol/ejaculate;t:Report;c=Reference values: WHO 5th edition lower reference limits (volume 1.5 mL, concentration 15 M/mL in the 2010 edition). The limits shown follow the catalog and must be confirmed by the laboratory. Total count = concentration x volume. Total motility = PR + NP.
@Sperm Count	Sperm Count;million/mL;>15
@Sperm Motility	Sperm Motility;%;>40
@Sperm Morphology	Sperm Morphology;%;>4
@Semen Fructose	Semen Fructose;mg/dL;>13
@Seminal Zinc	Seminal Zinc;umol/ejaculate;>2.4
@Seminal Alpha-Glucosidase	Seminal Alpha-Glucosidase;mU/ejaculate;>20
@Post-Vasectomy Semen Analysis	Post-Vasectomy Semen Analysis;;o:No sperm seen/Sperm seen
@Retrograde Ejaculation (Post-Ejaculate Urine)	Retrograde Ejaculation (Post-Ejaculate Urine);;o:Negative/Positive
@Sperm DNA Fragmentation	Sperm DNA Fragmentation;%;<30
@Semen MAR Test (Anti-Sperm)	Semen MAR Test (Anti-Sperm);%;<50
@Semen Culture	Semen Culture;;m:No growth/$ORG~$GROW@1
@Trichomonas [m:Not seen/Tri]	Trichomonas;;m:+/++/+++/++++~$QTY@1;n=1;p=Trichomonas vaginalis;t=Not seen
@Yeast Cells [m:Not seen/Bud]	Yeast Cells;;m:+/++/+++/++++~$QTY@1;n=1;p=Budding yeast|Pseudohyphae;t=Not seen
@Clue Cells	Clue Cells;;m:+/++/+++/++++~$QTY@1;n=1;p=Clue cells;t=Not seen
@Epithelial Cells [m:Few/Moderate]	Epithelial Cells;;m:Few/Moderate/Many@3
@Lactobacilli	Lactobacilli;;o:Present/Reduced/Absent
@Gardnerella vaginalis	Gardnerella vaginalis;;o:Not detected/Detected
@Atopobium vaginae	Atopobium vaginae;;o:Not detected/Detected
@BVAB-2	BVAB-2;;o:Not detected/Detected
@Megasphaera-1	Megasphaera-1;;o:Not detected/Detected
@Lactobacillus spp.	Lactobacillus spp.;;o:Not detected/Detected
@Chlamydia trachomatis	Chlamydia trachomatis;;o:Not detected/Detected
@Neisseria gonorrhoeae	Neisseria gonorrhoeae;;o:Not detected/Detected
@Trichomonas vaginalis	Trichomonas vaginalis;;o:Not detected/Detected
@Mycoplasma genitalium	Mycoplasma genitalium;;o:Not detected/Detected
@Ureaplasma urealyticum	Ureaplasma urealyticum;;o:Not detected/Detected
@Treponema pallidum	Treponema pallidum;;o:Not detected/Detected
@HSV-1	HSV-1;;o:Not detected/Detected
@HSV-2	HSV-2;;o:Not detected/Detected
@Influenza A	Influenza A;;o:Not detected/Detected
@Influenza B	Influenza B;;o:Not detected/Detected
@RSV	RSV;;o:Not detected/Detected
@SARS-CoV-2	SARS-CoV-2;;o:Not detected/Detected
@Adenovirus	Adenovirus;;o:Not detected/Detected
@Human metapneumovirus	Human metapneumovirus;;o:Not detected/Detected
@Rhinovirus	Rhinovirus;;o:Not detected/Detected
@Mycoplasma pneumoniae	Mycoplasma pneumoniae;;o:Not detected/Detected
@Streptococcus pneumoniae	Streptococcus pneumoniae;;o:Not detected/Detected
@Neisseria meningitidis	Neisseria meningitidis;;o:Not detected/Detected
@Haemophilus influenzae	Haemophilus influenzae;;o:Not detected/Detected
@Listeria monocytogenes	Listeria monocytogenes;;o:Not detected/Detected
@E. coli K1	E. coli K1;;o:Not detected/Detected
@Enterovirus	Enterovirus;;o:Not detected/Detected
@Blood Culture (Aerobic)	Blood Culture (Aerobic);;m:No growth after 5 days/$ORG~$GROW@1
@Blood Culture (Anaerobic)	Blood Culture (Anaerobic);;m:No growth after 5 days/$ORG~$GROW@1
@Brucella Blood Culture	Brucella Blood Culture;;m:No growth/$ORG~$GROW@1
@Salmonella Blood Culture (Typhoid)	Salmonella Blood Culture (Typhoid);;m:No growth/$ORG~$GROW@1
@Sputum Culture and Sensitivity	Sputum Culture and Sensitivity;;m:Normal flora/$ORG~$GROW@1
@Sputum AFB (Ziehl-Neelsen)	Sputum AFB (Ziehl-Neelsen);;o:Negative/1+/2+/3+
@Sputum Gram Stain	Sputum Gram Stain;;t:No organisms seen
@Sputum Cytology	Sputum Cytology;;t:Negative for malignant cells
@Throat Swab Culture	Throat Swab Culture;;m:Normal flora/$ORG~$GROW@1
@Rapid Strep A Test	Rapid Strep A Test;;o:Negative/Positive
@Nasal Swab Culture	Nasal Swab Culture;;m:Normal flora/$ORG~$GROW@1
@Ear Swab Culture	Ear Swab Culture;;m:Normal flora/$ORG~$GROW@1
@Eye Swab Culture	Eye Swab Culture;;m:Normal flora/$ORG~$GROW@1
@Wound Swab Culture and Sensitivity	Wound Swab Culture and Sensitivity;;m:Normal flora/$ORG~$GROW@1
@Pus Culture and Sensitivity	Pus Culture and Sensitivity;;m:No growth/$ORG~$GROW@1
@Catheter Tip Culture	Catheter Tip Culture;;m:No growth/$ORG~$GROW@1
@High Vaginal Swab Culture	High Vaginal Swab Culture;;m:Normal flora/$ORG~$GROW@1
@Vaginal Swab Gram Stain (Nugent)	Vaginal Swab Gram Stain (Nugent);;t:Score 0-3 normal
@Urethral Swab Culture	Urethral Swab Culture;;m:Normal flora/$ORG~$GROW@1
@Cervical Swab Culture	Cervical Swab Culture;;m:Normal flora/$ORG~$GROW@1
@Candida Culture	Candida Culture;;m:No growth/$ORG~$GROW@1
@Fungal Culture	Fungal Culture;;m:No growth/$ORG~$GROW@1
@KOH Mount (Fungal)	KOH Mount (Fungal);;o:Negative/Positive
@Skin Scraping for Fungi	Skin Scraping for Fungi;;o:Negative/Positive
@Nail Scraping for Fungi	Nail Scraping for Fungi;;o:Negative/Positive
@India Ink Preparation	India Ink Preparation;;o:Negative/Positive
@Gram Stain (Smear)	Gram Stain (Smear);;t:No organisms seen
@Ziehl-Neelsen Stain (AFB Smear)	Ziehl-Neelsen Stain (AFB Smear);;o:Negative/Positive
@Mycobacterial Culture (LJ/MGIT)	Mycobacterial Culture (LJ/MGIT);;m:No growth/$ORG~$GROW@1
@Antibiotic Sensitivity (Isolate)	Antibiotic Sensitivity (Isolate);;t:See organism sensitivity table
@MRSA Screening	MRSA Screening;;o:Not detected/Detected
@VRE Screening	VRE Screening;;o:Not detected/Detected
@CRE Screening (Rectal Swab)	CRE Screening (Rectal Swab);;o:Not detected/Detected
@MIC Determination	MIC Determination;;t:See report
@Anaerobic Culture	Anaerobic Culture;;m:No growth/$ORG~$GROW@1
@Appearance [o:Clear/Slight]	Appearance;;o:Clear/Slightly turbid/Turbid/Bloody/Xanthochromic@1
@Color [o:Colorless/Pa]	Color;;o:Colorless/Pale yellow/Yellow/Pink/Red@1
@Clot Formation	Clot Formation;;o:Absent/Present
@Cell Count [cells/uL]	Cell Count;cells/uL;0-5
@Neutrophils [%#2]	Neutrophils;%;0-6
@Lymphocytes [%#2]	Lymphocytes;%;40-80
@RBCs [cells/uL]	RBCs;cells/uL;0-0
@Protein [mg/dL]	Protein;mg/dL;15-45
@Glucose [mg/dL]	Glucose;mg/dL;40-70
@Chloride [mmol/L#2]	Chloride;mmol/L;118-132
@Gram Stain [m:No organisms]	Gram Stain;;m:No organisms seen/Gram positive cocci/Gram negative cocci/Gram positive bacilli/Gram negative bacilli/Gram negative diplococci/Yeast cells~Few/Moderate/Many@1
@CSF Protein	CSF Protein;mg/dL;15-45
@CSF Glucose	CSF Glucose;mg/dL;40-70
@CSF Cell Count	CSF Cell Count;cells/uL;0-5
@CSF LDH	CSF LDH;U/L;<40
@CSF ADA	CSF ADA;U/L;<10
@CSF India Ink	CSF India Ink;;o:Negative/Positive
@CSF Cryptococcal Ag	CSF Cryptococcal Ag;;o:Negative/Positive
@CSF Oligoclonal Bands	CSF Oligoclonal Bands;;o:Absent/Present
@Appearance [o:$FAPP@3]	Appearance;;o:$FAPP@3
@Cell Count [cells/uL#2]	Cell Count;cells/uL;t:Report
@Protein [g/dL]	Protein;g/dL;t:Report
@Glucose [mg/dL#2]	Glucose;mg/dL;t:Report
@LDH	LDH;U/L;135-225
@ADA	ADA;U/L;<40;c=Light criteria: exudate if fluid/serum protein >0.5, fluid/serum LDH >0.6 or fluid LDH >2/3 upper serum limit.
@Neutrophils (PMN)	Neutrophils (PMN);cells/uL;<250
@Viscosity [o:Normal/Reduc]	Viscosity;;o:Normal/Reduced
@WBC Count	WBC Count;cells/uL;<200
@Crystals [m:Absent/Monos]	Crystals;;m:Absent/Monosodium urate/Calcium pyrophosphate~Few/Moderate/Many@1
@Gram Stain [m:No organisms#2]	Gram Stain;;m:No organisms seen/Gram positive cocci/Gram negative bacilli~Few/Moderate/Many@1
@CSF Culture	CSF Culture;;m:No growth/$ORG~$GROW@1
@SAAG	SAAG;g/dL;<1.1;h=>=1.1 suggests portal hypertension.
@Fluid Protein	Fluid Protein;g/dL;t:Report
@Fluid LDH	Fluid LDH;U/L;t:Report
@Fluid ADA	Fluid ADA;U/L;<40
@Fluid Amylase	Fluid Amylase;U/L;t:Report
@Fluid Triglycerides	Fluid Triglycerides;mg/dL;<110
@Fluid Cholesterol	Fluid Cholesterol;mg/dL;t:Report
@Fluid Creatinine	Fluid Creatinine;mg/dL;t:Report
@Fluid Culture and Sensitivity	Fluid Culture and Sensitivity;;m:No growth/$ORG~$GROW@1
@Fluid Cytology	Fluid Cytology;;t:Negative for malignant cells
@Bronchoalveolar Lavage Culture	Bronchoalveolar Lavage Culture;;m:No growth/$ORG~$GROW@1
@Pericardial Fluid Analysis	Pericardial Fluid Analysis;;t:Report
@Peritoneal Dialysis Fluid Cell Count	Peritoneal Dialysis Fluid Cell Count;cells/uL;<100
@Amniotic Fluid L/S Ratio	Amniotic Fluid L/S Ratio;;>2
@Sweat Chloride Test	Sweat Chloride Test;mmol/L;<30;c=30-59 intermediate
@Phenytoin	Phenytoin;ug/mL;10-20
@Carbamazepine	Carbamazepine;ug/mL;4-12
@Valproic Acid	Valproic Acid;ug/mL;50-100
@Phenobarbital	Phenobarbital;ug/mL;15-40
@Lamotrigine	Lamotrigine;ug/mL;3-14
@Levetiracetam	Levetiracetam;ug/mL;12-46
@Topiramate	Topiramate;ug/mL;5-20
@Vancomycin Trough	Vancomycin Trough;ug/mL;10-20
@Vancomycin Peak	Vancomycin Peak;ug/mL;30-40
@Gentamicin Trough	Gentamicin Trough;ug/mL;<2
@Gentamicin Peak	Gentamicin Peak;ug/mL;5-10
@Amikacin Trough	Amikacin Trough;ug/mL;<5
@Tobramycin Trough	Tobramycin Trough;ug/mL;<2
@Methotrexate Level	Methotrexate Level;umol/L;t:Per protocol
@Cyclosporine Trough	Cyclosporine Trough;ng/mL;100-400
@Tacrolimus Trough	Tacrolimus Trough;ng/mL;5-15
@Sirolimus Trough	Sirolimus Trough;ng/mL;4-12
@Mycophenolic Acid	Mycophenolic Acid;mg/L;1-3.5
@Acetaminophen (Paracetamol) Level	Acetaminophen (Paracetamol) Level;ug/mL;<20
@Salicylate Level	Salicylate Level;mg/dL;<30
@Alcohol (Ethanol) Level	Alcohol (Ethanol) Level;mg/dL;<10
@Carboxyhemoglobin	Carboxyhemoglobin;%;<3
@Methemoglobin	Methemoglobin;%;<1.5
@Paraquat Test (Urine)	Paraquat Test (Urine);;o:Negative/Positive
@Hair Drug Screen	Hair Drug Screen;;o:Negative/Positive
@Theophylline	Theophylline;ug/mL;10-20
@Ethylene Glycol	Ethylene Glycol;mg/dL;<10
@CD4 Count	CD4 Count;cells/uL;500-1500
@CD8 Count	CD8 Count;cells/uL;150-1000
@CD4/CD8 Ratio	CD4/CD8 Ratio;;1-3
@PAPP-A	PAPP-A;MoM;0.5-2
@Free beta-hCG	Free beta-hCG;MoM;0.5-2
@Nuchal Translucency	Nuchal Translucency;mm;<3;c=Risk calculation requires gestational age and ultrasound.
@AFP [MoM]	AFP;MoM;0.5-2
@hCG	hCG;MoM;0.5-2
@Estriol	Estriol;MoM;0.5-2
@Inhibin A	Inhibin A;MoM;0.5-2
@Karyotype (Blood)	Karyotype (Blood);;t:46,XX / 46,XY
@FISH Analysis	FISH Analysis;;t:See report
@Chromosomal Microarray	Chromosomal Microarray;;t:See report
@BCR-ABL PCR Quantitative	BCR-ABL PCR Quantitative;%;t:Not detected
@JAK2 V617F Mutation	JAK2 V617F Mutation;;o:Not detected/Detected
@FLT3 Mutation	FLT3 Mutation;;o:Not detected/Detected
@NPM1 Mutation	NPM1 Mutation;;o:Not detected/Detected
@PML-RARA PCR	PML-RARA PCR;;o:Not detected/Detected
@CALR Mutation	CALR Mutation;;o:Not detected/Detected
@Flow Cytometry Leukemia Panel	Flow Cytometry Leukemia Panel;;t:See report
@CD34 Count	CD34 Count;cells/uL;t:Report
@HLA Typing Class I	HLA Typing Class I;;t:See report
@HLA Typing Class II	HLA Typing Class II;;t:See report
@Cystic Fibrosis Mutation Panel	Cystic Fibrosis Mutation Panel;;o:Not detected/Detected
@Fragile X Testing	Fragile X Testing;;o:Normal/Abnormal
@Spinal Muscular Atrophy (SMN1)	Spinal Muscular Atrophy (SMN1);;o:Normal/Abnormal
@Thalassemia Mutation Analysis	Thalassemia Mutation Analysis;;t:See report
@Hemochromatosis HFE Mutation	Hemochromatosis HFE Mutation;;o:Not detected/Heterozygous/Homozygous
@MTHFR Mutation	MTHFR Mutation;;o:Not detected/Heterozygous/Homozygous
@Y-Chromosome Microdeletion	Y-Chromosome Microdeletion;;o:Absent/Present
@Non-Invasive Prenatal Test (NIPT)	Non-Invasive Prenatal Test (NIPT);;o:Low risk/High risk
@Newborn Screening TSH	Newborn Screening TSH;mIU/L;<10
@Newborn Screening PKU (Phenylalanine)	Newborn Screening PKU (Phenylalanine);mg/dL;<2
@Newborn Screening G6PD	Newborn Screening G6PD;;o:Normal/Deficient
@Newborn Screening 17-OHP	Newborn Screening 17-OHP;ng/mL;<30
@Newborn Screening Galactosemia	Newborn Screening Galactosemia;;o:Normal/Abnormal
@Newborn Screening Biotinidase	Newborn Screening Biotinidase;;o:Normal/Deficient
@Amino Acids Plasma	Amino Acids Plasma;umol/L;t:See report
@Organic Acids (Urine)	Organic Acids (Urine);;t:See report
@Acylcarnitine Profile	Acylcarnitine Profile;;t:See report
@Very Long Chain Fatty Acids	Very Long Chain Fatty Acids;;t:See report
@Lysosomal Enzymes Panel	Lysosomal Enzymes Panel;;t:See report
@Plasma Free Carnitine	Plasma Free Carnitine;umol/L;25-60
@Whole Exome Sequencing	Whole Exome Sequencing;;t:See report
@Serum Osmolality	Serum Osmolality;mOsm/kg;275-295
@Osmolal Gap	Osmolal Gap;mOsm/kg;<10
@Urine Calcium (Spot)	Urine Calcium (Spot);mg/dL;t:Report
@Urine Calcium/Creatinine Ratio	Urine Calcium/Creatinine Ratio;mg/mg;<0.2
@Serum Bile Acids	Serum Bile Acids;umol/L;<10
@Serum Free Hemoglobin	Serum Free Hemoglobin;mg/dL;<5
@Haptoglobin	Haptoglobin;mg/dL;30-200
@Pre-Albumin	Pre-Albumin;mg/dL;20-40
@Amylase Isoenzymes	Amylase Isoenzymes;U/L;t:Report
@Alkaline Phosphatase Isoenzymes	Alkaline Phosphatase Isoenzymes;U/L;t:Report
@LDH Isoenzymes	LDH Isoenzymes;U/L;t:Report
@Bone Alkaline Phosphatase	Bone Alkaline Phosphatase;ug/L;5.5-22.9
@Osteocalcin	Osteocalcin;ng/mL;11-46
@CTX (Beta-CrossLaps)	CTX (Beta-CrossLaps);ng/mL;<0.7
@P1NP	P1NP;ng/mL;20-100
@Urine NTx	Urine NTx;nmol BCE/mmol Cr;<65
@Procalcitonin Rapid	Procalcitonin Rapid;;o:Negative/Positive
@Presepsin	Presepsin;pg/mL;<300
@Interleukin-6	Interleukin-6;pg/mL;<7
@Serum Amyloid A	Serum Amyloid A;mg/L;<10
@Neopterin	Neopterin;nmol/L;<10
@Lysozyme	Lysozyme;mg/L;4-13
@ACE (Angiotensin Converting Enzyme)	ACE (Angiotensin Converting Enzyme);U/L;8-52
@Zonulin	Zonulin;ng/mL;<50
@IGFBP-3	IGFBP-3;ug/mL;2.5-5.5
@Cord Blood Bilirubin	Cord Blood Bilirubin;mg/dL;<2
@Neonatal Bilirubin Total	Neonatal Bilirubin Total;mg/dL;<12
@Neonatal Bilirubin Direct	Neonatal Bilirubin Direct;mg/dL;<0.6
@Fetal Hemoglobin (Kleihauer-Betke)	Fetal Hemoglobin (Kleihauer-Betke);%;t:0 (adult)
@Rh Antibody Titer	Rh Antibody Titer;;t:Negative
@Antibody Screen (Blood Bank)	Antibody Screen (Blood Bank);;o:Negative/Positive
@Cross-Match Compatibility	Cross-Match Compatibility;;o:Compatible/Incompatible
@Direct Antiglobulin Test (DAT) IgG	Direct Antiglobulin Test (DAT) IgG;;o:Negative/Positive
@Direct Antiglobulin Test (DAT) C3d	Direct Antiglobulin Test (DAT) C3d;;o:Negative/Positive
@Weak D (Du) Test	Weak D (Du) Test;;o:Negative/Positive
@ABO Reverse Grouping	ABO Reverse Grouping;;t:Concordant
@Platelet Antibody	Platelet Antibody;;o:Negative/Positive
@Glycated Albumin	Glycated Albumin;%;11-16
@1,5-Anhydroglucitol	1,5-Anhydroglucitol;ug/mL;10-30
@Beta-2 Microglobulin (Urine)	Beta-2 Microglobulin (Urine);ug/L;<300
@Alpha-1 Microglobulin (Urine)	Alpha-1 Microglobulin (Urine);mg/L;<12
@NGAL (Urine)	NGAL (Urine);ng/mL;<150
@Pyruvate	Pyruvate;mg/dL;0.3-0.9
@Platelet Count	Platelet Count;10^3/uL;150-450;h=Thrombocytosis.;l=Thrombocytopenia: confirm on smear.
@FIB-4 Index	FIB-4 Index;;<1.3
@APRI	APRI;;<0.5
@SHBG	SHBG;nmol/L;18-54/32-128
@Free Androgen Index	Free Androgen Index;%;t:Report
@Calcium Total	Calcium Total;mg/dL;8.6-10.2
@Calcium Corrected (for Albumin)	Calcium Corrected (for Albumin);mg/dL;8.6-10.2
@Osmolality (Calculated)	Osmolality (Calculated);mOsm/kg;275-295
@Urine Urea (Spot)	Urine Urea (Spot);mg/dL;t:Report
@FeUrea	FeUrea;%;t:Report
@Urine Volume 24h	Urine Volume 24h;mL;800-2000
@Urine Creatinine (conc.)	Urine Creatinine (conc.);mg/dL;t:Report
@Urine Protein (conc.)	Urine Protein (conc.);mg/dL;t:Report
@Urine Urea (conc.)	Urine Urea (conc.);mg/dL;t:Report
@Urine Uric Acid (conc.)	Urine Uric Acid (conc.);mg/dL;t:Report
@Urine Sodium (conc.)	Urine Sodium (conc.);mmol/L;t:Report
@Urine Potassium (conc.)	Urine Potassium (conc.);mmol/L;t:Report
@Urine Calcium (conc.)	Urine Calcium (conc.);mg/dL;t:Report
@Urine Phosphorus (conc.)	Urine Phosphorus (conc.);mg/dL;t:Report
@Serum Creatinine (for clearance)	Serum Creatinine (for clearance);mg/dL;t:Report
@Urine Protein 24h	Urine Protein 24h;mg/24h;<150
@Urine Creatinine 24h	Urine Creatinine 24h;g/24h;0.8-2.0
@Urine Urea 24h	Urine Urea 24h;g/24h;12-20
@Urine Uric Acid 24h	Urine Uric Acid 24h;mg/24h;250-750
@Urine Sodium 24h	Urine Sodium 24h;mmol/24h;40-220
@Urine Potassium 24h	Urine Potassium 24h;mmol/24h;25-125
@Urine Calcium 24h	Urine Calcium 24h;mg/24h;100-300
@Urine Phosphorus 24h	Urine Phosphorus 24h;g/24h;0.4-1.3
@Creatinine Clearance	Creatinine Clearance;mL/min;85-125
@Vitamin B12	Vitamin B12;pg/mL;197-771;l=Low B12: consider MMA/homocysteine.
@Folate (Serum)	Folate (Serum);ng/mL;3.9-26.8
@Erythropoietin	Erythropoietin;mIU/mL;4.3-29
@Tissue Transglutaminase IgA	Tissue Transglutaminase IgA;U/mL;<20
@Anti-Endomysial IgA	Anti-Endomysial IgA;;o:Negative/Positive
@Anti-Gliadin IgG (Deamidated)	Anti-Gliadin IgG (Deamidated);U/mL;<20
@Total IgA	Total IgA;mg/dL;70-400
@Anti-HBs	Anti-HBs;mIU/mL;>10
@Anti-HBe	Anti-HBe;;o:Negative/Positive
@Anti-HBc Total	Anti-HBc Total;;o:Negative/Positive
@Anti-HBc IgM	Anti-HBc IgM;;o:Negative/Positive
@AMH	AMH;ng/mL;1-10;l=Low AMH: reduced ovarian reserve.
@Calcium	Calcium;mg/dL;8.6-10.2
@Phosphorus	Phosphorus;mg/dL;2.5-4.5
@Alkaline Phosphatase (ALP)	Alkaline Phosphatase (ALP);U/L;40-129
@Vitamin D 25-OH	Vitamin D 25-OH;ng/mL;30-100;l=<20 deficiency
@PTH (Intact)	PTH (Intact);pg/mL;15-65
@Rheumatoid Factor (RF)	Rheumatoid Factor (RF);IU/mL;<14
@Anti-CCP	Anti-CCP;U/mL;0-17;h=Positive anti-CCP is specific for rheumatoid arthritis.
@ASO Titre	ASO Titre;IU/mL;<200
@CRP	CRP;mg/L;<5
@ESR (1st hour)	ESR (1st hour);mm/hr;0-20
@PT	PT;sec;11-14
@aPTT	aPTT;sec;25-35
@Random Blood Glucose	Random Blood Glucose;mg/dL;<140
@HCV Antibody	HCV Antibody;;o:Negative/Positive
@HIV Ag/Ab (4th Generation)	HIV Ag/Ab (4th Generation);;o:Non-reactive/Reactive
@Blood Group ABO	Blood Group ABO;;o:A/B/AB/O
@Urine Complete Analysis	Urine Complete Analysis;;t:Report
@Biopsy Histopathology Report	Biopsy Histopathology Report;;t:Report
@Varicella Zoster IgG	Varicella Zoster IgG;;o:Negative/Positive
@Varicella Zoster IgM	Varicella Zoster IgM;;o:Negative/Positive
@Syphilis TPHA	Syphilis TPHA;;o:Non-reactive/Reactive
@Schistosoma Antibody	Schistosoma Antibody;;o:Negative/Positive
@TB Quantiferon	TB Quantiferon;;o:Negative/Positive/Indeterminate`;
