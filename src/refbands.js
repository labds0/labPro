// Age/sex reference rows (pediatric), applied only to built-in tests whose base range was never edited.
// Source for every row below: Children's Minnesota, "Complete Blood Count Reference Values" (Hematology lab table),
// https://www.childrensmn.org/references/lab/hematology/cbc-reference-value-table.pdf
// which cites Nathan & Oski (1981) Hematology of Infancy and Childhood 2nd ed; Dallman (1977) Pediatrics 16th ed;
// Coulter VIEWPOINT 1995 pediatric normal ranges; Children's Hospitals Minneapolis/St Paul 1995 study.
// Adult rows are NOT added: adults keep the program's base range.
// Demo-level data: final ranges depend on the lab's analyzer and kit and need the lab's sign-off.
(function(){
const SRC="Children's Minnesota CBC reference table (childrensmn.org/references/lab/hematology/cbc-reference-value-table.pdf)";
const D=1/365,M=1/12;
// edges in years (half-open rows)
const RB_E=[0,7*D,14*D,M,2*M,3*M,6*M,2,6,12,18];
const RB_L=['Birth-6 d','7-13 d','14 d-1 mo','1-2 mo','2-3 mo','3-6 mo','6 mo-2 y','2-6 y','6-12 y','12-18 y'];
const RB_D=[[0,6,'d'],[7,13,'d'],[14,29,'d'],[1,1,'m'],[2,2,'m'],[3,5,'m'],[6,23,'m'],[2,5,'y'],[6,11,'y'],[12,17,'y']];
// columns: Hb, HCT, RBC, MCV, MCH, MCHC, RDW ; rows by age; 12-18 y has male and female rows
const RBC=[
[[14.5,22.5],[45,67],[4.00,6.60],[95,121],[31,37],[29,37],[13.0,18.0]],
[[13.5,19.5],[42,66],[3.90,6.30],[88,126],[28,40],[28,38],[13.0,18.0]],
[[12.5,20.5],[39,63],[3.60,6.20],[86,124],[28,40],[28,38],[13.0,18.0]],
[[10.0,18.0],[31,55],[3.00,5.40],[85,123],[28,40],[29,37],[11.5,16.0]],
[[9.0,14.0],[28,42],[2.70,4.90],[77,115],[26,34],[29,37],[11.5,16.0]],
[[9.5,13.5],[29,41],[3.10,4.50],[74,108],[25,35],[30,36],[11.5,16.0]],
[[10.5,13.5],[33,49],[3.70,5.30],[70,86],[23,31],[30,36],[11.5,16.0]],
[[11.5,15.5],[34,40],[3.90,5.30],[75,87],[24,30],[32,36],[11.5,15.0]],
[[11.5,15.5],[35,45],[4.00,5.20],[77,95],[25,33],[32,36],[11.5,15.0]]];
const RBC_M=[[13.0,16.0],[36,51],[4.50,5.30],[79,98],[25,35],[32,36],[11.5,14.0]];
const RBC_F=[[12.0,16.0],[33,51],[4.10,5.10],[78,102],[25,35],[32,36],[11.5,14.0]];
function rbcRows(col){const o=[];RBC.forEach((r,i)=>o.push({s:'',a:RB_E[i],b:RB_E[i+1]-1e-6,af:RB_D[i][0],at:RB_D[i][1],u:RB_D[i][2],lo:r[col][0],hi:r[col][1],t:'',src:SRC,keep:1,lab:RB_L[i]}));
 [['M',RBC_M],['F',RBC_F]].forEach(x=>o.push({s:x[0],a:12,b:18-1e-6,af:12,at:17,u:'y',lo:x[1][col][0],hi:x[1][col][1],t:'',src:SRC,keep:1,lab:'12-18 y'}));return o}
// WBC and differential: edges and rows
const WE=[0,4*D,10*D,15*D,M,7*M,25*M,5,9,13,18];
const WL=['0-3 d','4-9 d','10-14 d','15-30 d','1-6 mo','7-24 mo','25-60 mo','5-8 y','9-12 y','13-18 y'];
const WD=[[0,3,'d'],[4,9,'d'],[10,14,'d'],[15,30,'d'],[1,6,'m'],[7,24,'m'],[25,59,'m'],[5,8,'y'],[9,12,'y'],[13,17,'y']];
// columns: WBC, Neut%, Band%, ANC, Eos%, Baso%, Lymph%, ALYC, Mono%
const WBCT=[
[[9.0,35.0],[32,62],[0,18],[2.88,28.0],[0,2],[0,1],[19,29],[1.71,10.15],[6,18]],
[[5.0,21.0],[19,49],[0,15],[0.95,13.44],[0,2],[0,1],[26,36],[1.3,7.56],[7,18]],
[[5.0,20.0],[14,34],[0,14],[0.7,9.6],[0,2],[0,1],[36,45],[1.8,9.0],[4,18]],
[[5.0,19.5],[15,35],[0,12],[0.75,9.17],[0,2],[0,1],[43,53],[2.15,10.34],[4,16]],
[[6.0,17.5],[13,33],[0,11],[0.78,7.7],[0,3],[0,1],[41,71],[2.46,12.43],[4,14]],
[[6.0,17.0],[15,35],[0,11],[0.9,7.82],[0,3],[0,1],[45,76],[2.7,12.92],[4,12]],
[[5.5,15.5],[23,45],[0,11],[1.27,8.68],[0,3],[0,1],[35,65],[1.93,10.08],[4,10]],
[[5.0,14.5],[32,54],[0,11],[1.6,9.43],[0,3],[0,1],[28,48],[1.4,6.96],[4,10]],
[[4.5,13.5],[33,61],[0,11],[1.49,9.72],[0,3],[0,1],[28,48],[1.26,6.48],[4,10]],
[[4.5,13.0],[34,64],[0,11],[1.53,9.75],[0,3],[0,1],[25,45],[1.13,5.85],[4,10]]];
function wbcRows(col){return WBCT.map((r,i)=>({s:'',a:WE[i],b:WE[i+1]-1e-6,af:WD[i][0],at:WD[i][1],u:WD[i][2],lo:r[col][0],hi:r[col][1],t:'',src:SRC,keep:1,lab:WL[i]}))}
// leaf name (lowercase, exact) -> rows
window.REFBANDS={
 'hemoglobin':rbcRows(0),'hematocrit (hct)':rbcRows(1),'hct':rbcRows(1),'rbc count':rbcRows(2),'rbc':rbcRows(2),
 'mcv':rbcRows(3),'mch':rbcRows(4),'mchc':rbcRows(5),'rdw-cv':rbcRows(6),
 'wbc count':wbcRows(0),'wbc':wbcRows(0),'neutrophils (segmented)':wbcRows(1),'bands':wbcRows(2),'neutrophils absolute':wbcRows(3),
 'eosinophils':wbcRows(4),'basophils':wbcRows(5),'lymphocytes':wbcRows(6),'lymphocytes absolute':wbcRows(7),'monocytes':wbcRows(8)
};
window.REFBANDS_SRC=SRC;
})();

// ===== Stage 2: hormones (pediatric rows, birth to <18 y; adults keep the program's base range) =====
(function(){
const M=1/12,D=1/365;
const SRC_T="Bokulic et al., Biochem Med 2021;31(3):030702, Abbott Architect i2000, Croatian children, CLSI EP28-A3c (pmc.ncbi.nlm.nih.gov/articles/PMC8340503), Table 2; units converted";
const SRC_S="Zhao et al., Transl Pediatr 2025, Wuhan Children's Hospital, Mindray CL-6000i, Table 4 (tp.amegroups.org/article/view/133602/html); P2.5-P97.5; units converted where needed";
function ages(a,b){let u,af,at;if(a<M-1e-9){u='d';af=Math.round(a/D);at=Math.round(b/D)-1}else if(a<1-1e-9){u='m';af=Math.round(a*12);at=Math.round(b*12)-1}else{u='y';af=Math.round(a);at=Math.round(b)-1}return [af,at,u]}
function row(s,a,b,lo,hi,src,lab){const x=ages(a,b);return {s:s,a:a,b:b-1e-6,af:x[0],at:x[1],u:x[2],lo:lo,hi:hi,t:'',src:src,keep:1,lab:lab}}
const r=(n,d)=>+n.toFixed(d);
// Croatian table: [a,b(years),lo,hi,sex]
const cv={f4:v=>r(v/12.87,2),f3:v=>r(v/1.536,2),t3:v=>Math.round(v*65.1/100*100/100*1)/1,t4:v=>r(v/12.87,1),id:v=>v};
// total T3 nmol/L -> ng/dL: x65.1
const TT3=v=>Math.round(v*65.1);
const TSH=[[2*D,2*M,0.50,6.54],[2*M,14,0.80,4.61],[14,18,0.58,3.60]];
const T3=[[2*D,1,1.0,3.6],[1,6,1.7,2.9],[6,14,1.4,2.8],[14,18,1.3,2.3]];
const T4=[[7*D,1,82,188],[1,9,81,147],[9,18,68,126]];
const F3=[[2*D,1,2.4,7.4,''],[1,12,3.5,6.6,''],[12,18,3.4,6.0,'M'],[12,18,3.2,5.5,'F']];
const F4=[[2*D,15*D,11.8,28.0],[15*D,1,11.3,18.9],[1,18,10.5,15.9]];
const mk=(arr,f,src)=>arr.map(x=>row(x[4]||'',x[0],x[1],f(x[2]),f(x[3]),src,''));
// Wuhan: [sex,a,b,lo,hi] (b in years, clipped at 18)
const W=(sx,list,f)=>list.map(x=>row(sx,x[0],x[1],f?f(x[2]):x[2],f?f(x[3]):x[3],SRC_S,''));
const dl=v=>Math.round(v*100); // ng/mL -> ng/dL
const E2={M:[[0,M,16.78,61.53],[M,12,6.92,35.43],[12,15,2.77,62.82],[15,18,10.05,64.22]],F:[[0,M,13.51,67.44],[M,12,10.00,48.01],[12,15,4.73,168.04],[15,18,23.06,224.44]]};
const FSH={M:[[0,M,0.50,12.02],[M,1,0.39,9.53],[1,9,0.42,4.98],[9,12,0.50,5.73],[12,18,1.68,9.53]],F:[[0,1,0.04,22.73],[1,12,0.62,9.00],[12,18,1.00,10.38]]};
const LH={M:[[0,M,0.09,12.27],[M,1,0.05,6.60],[1,9,0.04,0.67],[9,12,0.03,2.89],[12,15,0.83,11.55],[15,18,2.00,10.52]],F:[[0,M,0.09,7.14],[M,1,0.03,5.21],[1,9,0.03,0.51],[9,12,0.07,4.44],[12,18,1.00,19.49]]};
const PRL={M:[[0,M,5.12,322.45],[M,1,6.12,63.50],[1,3,4.77,34.24],[3,9,4.16,25.89],[9,18,3.49,27.37]],F:[[0,M,5.91,333.29],[M,1,6.09,70.31],[1,3,5.05,40.20],[3,9,4.50,26.51],[9,15,1.00,30.77],[15,18,6.29,41.04]]};
const PRG={M:[[0,M,0.16,6.04],[M,1,0.12,3.50],[1,3,0.08,0.46],[3,12,0.14,0.96],[12,15,0.19,1.34],[15,18,0.31,1.30]],F:[[0,M,0.21,5.62],[M,6,0.11,2.11],[6,15,0.19,3.43],[15,18,0.35,14.24]]};
const TES={M:[[0,M,0,1.80],[M,9,0,0.75],[9,12,0,0.30],[12,15,0.08,7.11],[15,18,0.87,9.47]],F:[[0,1,0,0.74],[1,12,0,0.15],[12,18,0.04,0.85]]};
const both=(o,f)=>W('M',o.M,f).concat(W('F',o.F,f));
const tsh=mk(TSH,cv.id,SRC_T),ft3=mk(F3,cv.f3,SRC_T),ft4=mk(F4,cv.f4,SRC_T),tt3=mk(T3,TT3,SRC_T),tt4=mk(T4,cv.t4,SRC_T);
const H={'tsh':tsh,'free t3 (ft3)':ft3,'free t3':ft3,'free t4 (ft4)':ft4,'free t4':ft4,'total t3':tt3,'total t4':tt4,
 'estradiol (e2)':both(E2),'estradiol':both(E2),'fsh':both(FSH),'lh':both(LH),'prolactin':both(PRL),'progesterone':both(PRG),
 'testosterone total':both(TES,dl),'testosterone':both(TES,dl)};
Object.keys(H).forEach(k=>{window.REFBANDS[k]=H[k]});
window.REFBANDS_HORM=1;
})();

// ===== Stage 3: chemistry (pediatric rows, birth to <18 y; adults keep the program's base range) =====
(function(){
const D=1/365;
const SRC_N="NSW Health Pathology paediatric reference intervals, clinical chemistry (Hospital Laboratory Clinical Projects Laboratory Manual, 2019), seslhd.health.nsw.gov.au/sites/default/files/2019-04/NSWHP%20Reference%20Ranges%20Paed%20Chem%202019.pdf; SI units converted";
const M=1/12;
function ages(a,b){let u,af,at;if(a<M-1e-9){u='d';af=Math.round(a/D);at=Math.round(b/D)-1}else if(a<1-1e-9){u='m';af=Math.round(a*12);at=Math.round(b*12)-1}else{u='y';af=Math.round(a);at=Math.round(b)-1}return [af,at,u]}
const r=(n,d)=>+n.toFixed(d);
// list rows: [sex,a(d or y as years),b,lo,hi]
const d=n=>n*D;
function mk(list,f){return list.map(x=>{const g=ages(x[1],x[2]);return {s:x[0],a:x[1],b:x[2]-1e-6,af:g[0],at:g[1],u:g[2],lo:f(x[3]),hi:f(x[4]),t:'',src:SRC_N,keep:1,lab:''}})}
const id=v=>v;
const CRE=[['',0,d(7),22,93],['',d(7),d(28),15,50],['',d(28),2,11,36],['',2,6,20,44],['',6,12,27,58],['M',12,15,35,83],['M',15,18,50,100],['F',12,15,35,74],['F',15,18,38,82]];
const ALP=[['',0,d(7),80,380],['',d(7),d(28),120,550],['',d(28),d(182),120,650],['',d(182),2,120,450],['',2,6,120,370],['',6,10,120,440],['F',10,13,100,460],['F',13,14,70,330],['F',14,15,50,280],['F',15,16,45,170],['F',16,18,35,140],['M',10,14,130,530],['M',14,15,105,480],['M',15,17,80,380],['M',17,18,50,220]];
const CA=[['',0,d(7),1.85,2.80],['',d(7),d(182),2.20,2.80],['',d(182),2,2.20,2.70],['',2,18,2.20,2.65]];
const PH=[['',0,d(7),1.25,2.85],['',d(7),d(28),1.50,2.75],['',d(28),d(182),1.45,2.50],['',d(182),1,1.30,2.30],['',1,4,1.10,2.20],['',4,15,0.90,2.00],['',15,18,0.80,1.85]];
const UA=[['',0,d(28),0.18,0.45],['',d(28),1,0.12,0.21],['',1,6,0.10,0.35],['',6,12,0.13,0.39],['M',12,18,0.18,0.40],['F',12,18,0.16,0.36]];
const K=[['',0,d(7),3.8,6.5],['',d(7),d(182),4.2,6.7],['',d(182),2,3.9,5.6],['',2,18,3.6,5.3]];
const NA=[['',0,d(7),132,147],['',d(7),18,133,144]];
const CL=[['',0,d(7),98,115],['',d(7),18,97,110]];
const MG=[['',0,d(7),0.60,1.00],['',d(7),18,0.65,1.10]];
const TP=[['',1,4,58,78],['',4,16,60,80]];
const BIL=[['',0,d(1),0,85],['',d(1),d(2),0,150],['',d(2),d(5),0,200],['',d(5),1,0,15]];
const C={
 'creatinine':mk(CRE,v=>r(v/88.4,2)),
 'alp':mk(ALP,id),
 'calcium total':mk(CA,v=>r(v*4.008,1)),
 'phosphorus':mk(PH,v=>r(v*3.097,1)),
 'uric acid':mk(UA,v=>r(v*16.81,1)),
 'potassium':mk(K,id),'potassium (k)':mk(K,id),
 'sodium':mk(NA,id),'sodium (na)':mk(NA,id),
 'chloride (cl)':mk(CL,id),'chloride':mk(CL,id),
 'magnesium':mk(MG,v=>r(v*2.431,2)),
 'total protein':mk(TP,v=>r(v/10,1)),
 'bilirubin total':mk(BIL,v=>r(v/17.1,1))
};
Object.keys(C).forEach(k=>{window.REFBANDS[k]=C[k]});
window.REFBANDS_CHEM=1;
})();

// ===== Adult female phase ranges (cycle phase / postmenopausal / pregnancy). Source: Abbott ARCHITECT package inserts (Expected Values). =====
// Rows: k = F follicular, M mid-cycle, L luteal, P postmenopausal, T1/T2/T3 pregnancy trimester. lt = lower limit printed as "<lo".
(function(){
const U='https://medilinkltd.com/wp-content/uploads/2023/07/';
const mk=(f,rows)=>rows.map(r=>({k:r[0],lo:r[1],hi:r[2],lt:!!r[3],src:'Abbott ARCHITECT '+f+' package insert, Expected Values ('+U+f+'.pdf)'}));
const FSH=mk('FSH',[['F',3.03,8.08],['M',2.55,16.69],['L',1.38,5.47],['P',26.72,133.41]]);
const LH=mk('LH',[['F',1.80,11.78],['M',7.59,89.08],['L',0.56,14.00],['P',5.16,61.99]]);
const E2=mk('Estradiol',[['F',21,251],['M',38,649],['L',21,312],['P',10,28,1]]);
const PRG=mk('Progesterone',[['F',0.1,0.3,1],['L',1.2,15.9],['P',0.1,0.2,1],['T1',2.8,147.3],['T2',22.5,95.3],['T3',27.9,242.5]]);
window.REFPH={'fsh':FSH,'lh':LH,'estradiol (e2)':E2,'estradiol':E2,'progesterone':PRG};
})();
