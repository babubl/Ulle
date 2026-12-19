// NCERT chapter lists, 2026-27. Subjects: M maths, P physics, C chemistry, B biology, E earth science / general.
// A chapter that has something to open is [title, subject, link].
const S=(s,t)=>t.split('|').map(x=>{const[a,l]=x.split('>');return[a.trim(),s,l?.trim()]});
export const SYLLABUS={
 9:[
 ...S('M','Orienting Yourself: The Use of Coordinates|Introduction to Linear Polynomials|The World of Numbers|Exploring Algebraic Identities|I’m Up and Down, and Round and Round|Measuring Space: Perimeter and Area|The Mathematics of Maybe: Introduction to Probability|Predicting What Comes Next: Exploring Sequences and Progressions|Propositions and their Converses|How Quantities Combine: Understanding Data|The World of Algorithms|Quadrilaterals|Two Variables, One Line|Math of Space: Surface Area and Volume'),
 ...S('E','Exploration: Entering the World of Secondary Science'),...S('B','Cell: The Building Block of Life|Tissues in Action'),...S('P','Describing Motion Around Us'),...S('C','Exploring Mixtures and their Separation'),...S('P','How Forces Affect Motion|Work, Energy, and Simple Machines'),...S('C','Journey Inside the Atom>atom|Atomic Foundations of Matter'),...S('P','Sound Waves: Characteristics and Applications'),...S('B','Reproduction: How Life Continues|Patterns in Life: Diversity and Classification'),...S('E','Earth as a System: Energy, Matter, and Life')],
 10:[
 ...S('M','Real Numbers|Polynomials|Pair of Linear Equations in Two Variables|Quadratic Equations|Arithmetic Progressions|Triangles|Coordinate Geometry|Introduction to Trigonometry>circle|Some Applications of Trigonometry|Circles|Areas Related to Circles|Surface Areas and Volumes|Statistics|Probability'),
 ...S('C','Chemical Reactions and Equations|Acids, Bases and Salts|Metals and Non-metals|Carbon and its Compounds'),...S('B','Life Processes>digestion|Control and Coordination>body-nervous|How do Organisms Reproduce?>body-reproductive|Heredity'),...S('P','Light: Reflection and Refraction|The Human Eye and the Colourful World|Electricity|Magnetic Effects of Electric Current'),...S('B','Our Environment')],
 11:[
 ...S('M','Sets|Relations and Functions|Trigonometric Functions>circle|Complex Numbers and Quadratic Equations|Linear Inequalities|Permutations and Combinations|Binomial Theorem|Sequences and Series|Straight Lines|Conic Sections|Introduction to Three Dimensional Geometry|Limits and Derivatives|Statistics|Probability'),
 ...S('P','Units and Measurements|Motion in a Straight Line|Motion in a Plane>projectile|Laws of Motion|Work, Energy and Power|System of Particles and Rotational Motion|Gravitation|Mechanical Properties of Solids|Mechanical Properties of Fluids|Thermal Properties of Matter|Thermodynamics|Kinetic Theory|Oscillations|Waves'),
 ...S('C','Some Basic Concepts of Chemistry|Structure of Atom>atom|Classification of Elements and Periodicity in Properties|Chemical Bonding and Molecular Structure|Thermodynamics|Equilibrium|Redox Reactions|Organic Chemistry: Some Basic Principles and Techniques|Hydrocarbons'),
 ...S('B','The Living World|Biological Classification|Plant Kingdom|Animal Kingdom|Morphology of Flowering Plants|Anatomy of Flowering Plants|Structural Organisation in Animals|Cell: The Unit of Life|Biomolecules|Cell Cycle and Cell Division|Photosynthesis in Higher Plants|Respiration in Plants|Plant Growth and Development|Breathing and Exchange of Gases>body-respiratory|Body Fluids and Circulation>body-circulatory|Excretory Products and their Elimination>body-urinary|Locomotion and Movement>body-skeleton|Neural Control and Coordination>body-nervous|Chemical Coordination and Integration>body-endocrine')],
 12:[
 ...S('M','Relations and Functions|Inverse Trigonometric Functions|Matrices|Determinants|Continuity and Differentiability|Application of Derivatives|Integrals|Application of Integrals|Differential Equations|Vector Algebra|Three Dimensional Geometry|Linear Programming|Probability'),
 ...S('P','Electric Charges and Fields|Electrostatic Potential and Capacitance|Current Electricity|Moving Charges and Magnetism|Magnetism and Matter|Electromagnetic Induction|Alternating Current|Electromagnetic Waves|Ray Optics and Optical Instruments|Wave Optics|Dual Nature of Radiation and Matter|Atoms|Nuclei|Semiconductor Electronics'),
 ...S('C','Solutions|Electrochemistry|Chemical Kinetics|The d- and f-Block Elements|Coordination Compounds|Haloalkanes and Haloarenes|Alcohols, Phenols and Ethers|Aldehydes, Ketones and Carboxylic Acids|Amines|Biomolecules'),
 ...S('B','Sexual Reproduction in Flowering Plants|Human Reproduction>body-reproductive|Reproductive Health|Principles of Inheritance and Variation|Molecular Basis of Inheritance|Evolution|Human Health and Disease>body-lymphatic|Microbes in Human Welfare|Biotechnology: Principles and Processes|Biotechnology and its Applications|Organisms and Populations|Ecosystem|Biodiversity and Conservation')]
};

// The topic page that teaches each chapter, in the same order as the lists above.
export const TOPIC={
 9:'lin lin num alg circ mens prob seq logic stat logic tri lin mens scimeth cell tissue mot mix laws work atom mole wave repro classi earth',
 10:'num alg lin quad seq tri lin trig trig circ mens mens stat prob react acid metal orgb life neural repro herit ray ray cur mag ecol',
 11:'setf setf trig cplx ineq pnc bin seq lin conic vec lim stat prob units mot plane laws work rot grav solids fluids heat thermo kin shm wave mole atom peri bond cthermo equi redox orgb hydro classi classi plantk animk plantk tissue tissue cell biom divn photo resp pgrow breath circn excr loco neural hormone',
 12:'setf itrig mat mat lim appd integ integ de vec vec ineq prob elec elec cur mag mag emi emi emw ray wopt dual nuc nuc semi sol echem kinet dblock cplx2 halo alc ald amine biom flower repro rhealth herit dna evol health microbe biotech biotech ecol ecol ecol'
};
for(const c in TOPIC)TOPIC[c]=TOPIC[c].split(' ');
