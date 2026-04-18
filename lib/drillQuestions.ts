// Drill-specific questions focused on direct recall of legal text and definitions
// These complement the scenario-based questions

export interface DrillQuestion {
  id: string;
  courseId?: string;  // Optional - set for course-specific questions
  type?: string;      // Optional type discriminator
  question: string;
  options: string[];
  correctIndex: number;
  category: string;
  explanation: string;
  lawReference: string;
}

export const drillQuestions: DrillQuestion[] = [
  // Section 27 - Obedience to Orders
  {
    id: 'dq-001',
    question: 'What is the maximum imprisonment term for disobeying a lawful command under Section 27 of the Defence Act?',
    options: ['6 months', '1 year', '2 years', '5 years'],
    correctIndex: 2,
    category: 'Disobedience',
    explanation: 'Section 27 provides that disobedience to a lawful command is liable to imprisonment for a term not exceeding two years.',
    lawReference: 'Defence Act - Section 27',
  },
  {
    id: 'dq-002',
    question: 'Which of the following is NOT a defense to a charge of disobeying a lawful command?',
    options: [
      'The command was not lawful',
      'The person giving the command was not authorized',
      'The soldier was tired',
      'The command was otherwise unlawful'
    ],
    correctIndex: 2,
    category: 'Disobedience',
    explanation: 'Fatigue or inconvenience is not a defense to disobeying a lawful command. Only the command being unlawful is a valid defense.',
    lawReference: 'Defence Act - Section 27',
  },
  {
    id: 'dq-003',
    question: 'A soldier who genuinely believes an order is unlawful but obeys it anyway has:',
    options: [
      'Committed an offence by obeying',
      'Committed no offence',
      'Should be court martialed anyway',
      'Forfeited their right to challenge the order'
    ],
    correctIndex: 1,
    category: 'Disobedience',
    explanation: 'A soldier who obeys a command they believe to be unlawful has committed no offence. The belief must be held genuinely but the duty to obey remains.',
    lawReference: 'Defence Act - Section 27',
  },

  // Section 33 - Aiding the Enemy
  {
    id: 'dq-004',
    question: 'What is the penalty for aiding the enemy under Section 33?',
    options: [
      'Imprisonment up to 2 years',
      'Reduction in rank',
      'Death or such other punishment as may be prescribed',
      'Fine only'
    ],
    correctIndex: 2,
    category: 'Aiding the Enemy',
    explanation: 'Section 33 carries the most severe penalty - death or such other punishment as may be prescribed - reflecting the gravity of this offence.',
    lawReference: 'Defence Act - Section 33',
  },
  {
    id: 'dq-005',
    question: 'Which of the following constitutes "aiding the enemy"?',
    options: [
      'Fighting against enemy forces',
      'Providing food to enemy combatants',
      'Following lawful orders',
      'Defending military installations'
    ],
    correctIndex: 1,
    category: 'Aiding the Enemy',
    explanation: 'Providing any assistance to enemy forces, including food, intelligence, or shelter, constitutes aiding the enemy.',
    lawReference: 'Defence Act - Section 33',
  },
  {
    id: 'dq-006',
    question: 'What intent is required for a charge of aiding the enemy?',
    options: [
      'No intent required - strict liability',
      'Intent to assist the enemy',
      'Intent to harm Zambia',
      'Knowledge that the recipient is enemy'
    ],
    correctIndex: 1,
    category: 'Aiding the Enemy',
    explanation: 'The offence requires intent to assist the enemy. Accidental or unknowing assistance would not constitute this offence.',
    lawReference: 'Defence Act - Section 33',
  },

  // Section 34 - Communication with Enemy
  {
    id: 'dq-007',
    question: 'Communication with the enemy under Section 34:',
    options: [
      'Requires intent to assist',
      'Is a strict liability offence',
      'Only applies to written communication',
      'Requires enemy to be present'
    ],
    correctIndex: 1,
    category: 'Aiding the Enemy',
    explanation: 'Communication with the enemy is a strict liability offence - intent is not required for this specific charge.',
    lawReference: 'Defence Act - Section 34',
  },
  {
    id: 'dq-008',
    question: 'Which of the following could constitute communication with the enemy?',
    options: [
      'Calling for fire support',
      'Passing intelligence to hostile agents',
      'Surrendering to enemy forces',
      'Refusing to fight'
    ],
    correctIndex: 1,
    category: 'Aiding the Enemy',
    explanation: 'Passing intelligence or information to hostile agents constitutes communication with the enemy, even without intent to assist.',
    lawReference: 'Defence Act - Section 34',
  },

  // Section 37 - POW through Disobedience
  {
    id: 'dq-009',
    question: 'What specific conduct leads to charges under Section 37 (Prisoner of War through Disobedience)?',
    options: [
      'Surrendering to enemy forces',
      'Being captured through disobedience to orders',
      'Failing to fight bravely',
      'Speaking to enemy soldiers'
    ],
    correctIndex: 1,
    category: 'POW through Disobedience',
    explanation: 'Section 37 specifically covers being captured as a result of disobeying orders or willful neglect of duty.',
    lawReference: 'Defence Act - Section 37',
  },
  {
    id: 'dq-010',
    question: 'The key element of Section 37 is:',
    options: [
      'Willfulness only',
      'Neglect only',
      'Causal connection between disobedience and capture',
      'Knowledge of enemy presence'
    ],
    correctIndex: 2,
    category: 'POW through Disobedience',
    explanation: 'The offence requires a direct causal link between the soldier\'s disobedience or neglect and their subsequent capture.',
    lawReference: 'Defence Act - Section 37',
  },

  // Section 38 - Mutiny
  {
    id: 'dq-011',
    question: 'What is mutiny under Section 38?',
    options: [
      'Disobeying orders',
      'Taking part in a collective refusal to obey lawful authority',
      'Speaking against superiors',
      'Leaving post'
    ],
    correctIndex: 1,
    category: 'Mutiny',
    explanation: 'Mutiny is specifically about collective action - taking part in a mutiny means participating in a collective refusal to submit to lawful authority.',
    lawReference: 'Defence Act - Section 38',
  },
  {
    id: 'dq-012',
    question: 'The penalty for mutiny may be:',
    options: [
      'Imprisonment up to 2 years',
      'Reduction in rank only',
      'Death',
      'Fine'
    ],
    correctIndex: 2,
    category: 'Mutiny',
    explanation: 'Mutiny is one of the most serious offences and can carry the death penalty, reflecting the threat it poses to military discipline and safety.',
    lawReference: 'Defence Act - Section 38',
  },
  {
    id: 'dq-013',
    question: 'Which of the following constitutes mutiny?',
    options: [
      'One soldier refusing an order',
      'A group refusing to deploy',
      'Asking questions about orders',
      'Filing a grievance'
    ],
    correctIndex: 1,
    category: 'Mutiny',
    explanation: 'A collective refusal by a group of soldiers to obey lawful orders constitutes mutiny, even if individual concerns may be legitimate.',
    lawReference: 'Defence Act - Section 38',
  },

  // Section 39 - Insubordination
  {
    id: 'dq-014',
    question: 'Insubordination under Section 39 includes:',
    options: [
      'Private complaints about superiors',
      'Using threatening language to a superior',
      'Following orders incorrectly',
      'Requesting clarification of orders'
    ],
    correctIndex: 1,
    category: 'Insubordination',
    explanation: 'Using threatening or insulting language toward a superior officer constitutes insubordination.',
    lawReference: 'Defence Act - Section 39',
  },
  {
    id: 'dq-015',
    question: 'What is the maximum imprisonment for insubordination under Section 39?',
    options: [
      '6 months',
      '1 year',
      '2 years',
      '5 years'
    ],
    correctIndex: 2,
    category: 'Insubordination',
    explanation: 'Section 39 provides for imprisonment for a term not exceeding two years.',
    lawReference: 'Defence Act - Section 39',
  },
  {
    id: 'dq-016',
    question: 'Insulting language calculated to undermine respect for a superior constitutes:',
    options: [
      'Disobedience',
      'Insubordination',
      'Conduct to prejudice',
      'Neglect of duty'
    ],
    correctIndex: 1,
    category: 'Insubordination',
    explanation: 'Section 39 specifically covers language calculated to undermine the respect due to a superior officer.',
    lawReference: 'Defence Act - Section 39',
  },

  // Section 40 - Conduct to Prejudice
  {
    id: 'dq-017',
    question: '"Conduct to the prejudice of good order and discipline" under Section 40 is:',
    options: [
      'Limited to specific listed offences',
      'A catch-all provision for misconduct',
      'Only applicable to officers',
      'Defined as explicit acts only'
    ],
    correctIndex: 1,
    category: 'Conduct to Prejudice',
    explanation: 'Section 40 is a broad catch-all provision that covers any act, omission, or neglect prejudicial to good order and discipline.',
    lawReference: 'Defence Act - Section 40',
  },
  {
    id: 'dq-018',
    question: 'Which of the following could be charged under Section 40?',
    options: [
      'Stealing military property',
      'Properly challenging an unlawful order',
      'Refusing a promotion',
      'Resigning from service'
    ],
    correctIndex: 0,
    category: 'Conduct to Prejudice',
    explanation: 'Theft of military property is conduct prejudicial to good order and discipline, even though it may also constitute a specific offence.',
    lawReference: 'Defence Act - Section 40',
  },
  {
    id: 'dq-019',
    question: 'The scope of Section 40 includes:',
    options: [
      'Acts only, not omissions',
      'Omissions only, not acts',
      'Acts, omissions, and neglect',
      'Only intentional conduct'
    ],
    correctIndex: 2,
    category: 'Conduct to Prejudice',
    explanation: 'Section 40 specifically covers acts, omissions, AND neglect - making it very broad in scope.',
    lawReference: 'Defence Act - Section 40',
  },

  // Section 42 - Desertion
  {
    id: 'dq-020',
    question: 'Desertion under Section 42 requires:',
    options: [
      'Physical leaving only',
      'Intent to permanently abandon service',
      'Witnesses only',
      'Written notice'
    ],
    correctIndex: 1,
    category: 'Desertion',
    explanation: 'Desertion requires the intent to permanently abandon military service. Simply leaving without permission is AWOL until intent is established.',
    lawReference: 'Defence Act - Section 42',
  },
  {
    id: 'dq-021',
    question: 'The maximum imprisonment for desertion is:',
    options: [
      '6 months',
      '1 year',
      '2 years',
      '5 years'
    ],
    correctIndex: 2,
    category: 'Desertion',
    explanation: 'Section 42 provides for imprisonment not exceeding two years or such other punishment as may be prescribed.',
    lawReference: 'Defence Act - Section 42',
  },
  {
    id: 'dq-022',
    question: 'Evidence of intent to permanently abandon service includes:',
    options: [
      'Taking all personal belongings',
      'Being late to parade once',
      'Requesting leave',
      'Complaining about duty'
    ],
    correctIndex: 0,
    category: 'Desertion',
    explanation: 'Taking all personal belongings combined with failure to return is strong evidence of intent to desert permanently.',
    lawReference: 'Defence Act - Section 42',
  },

  // Section 43 - AWOL
  {
    id: 'dq-023',
    question: 'Absence without leave (AWOL) differs from desertion in that:',
    options: [
      'AWOL requires intent, desertion does not',
      'Desertion requires intent, AWOL does not',
      'Both require the same intent',
      'Neither requires intent'
    ],
    correctIndex: 1,
    category: 'Absence without Leave',
    explanation: 'AWOL is the lesser offence - it requires only the absence without authorization, not the specific intent to permanently abandon service.',
    lawReference: 'Defence Act - Section 43',
  },
  {
    id: 'dq-024',
    question: 'A soldier who is AWOL for 14 days without explanation will typically be:',
    options: [
      'Still just AWOL',
      'Presumed to have deserted',
      'Automatically court martialed',
      'Given extra duties'
    ],
    correctIndex: 1,
    category: 'Desertion',
    explanation: 'Extended AWOL (typically 14 days or more) without contact may be treated as presumption of desertion.',
    lawReference: 'Defence Act - Section 42',
  },

  // Section 47 - Malingering
  {
    id: 'dq-025',
    question: 'Malingering under Section 47 requires:',
    options: [
      'Any illness during duty',
      'Feigning illness with intent to avoid duty',
      'Being genuinely sick',
      'Reporting illness to medical'
    ],
    correctIndex: 1,
    category: 'Malingering',
    explanation: 'Malingering specifically requires feigning or producing illness with the intent to render oneself unfit for duty.',
    lawReference: 'Defence Act - Section 47',
  },
  {
    id: 'dq-026',
    question: 'What is the maximum imprisonment for malingering?',
    options: [
      '6 months',
      '1 year',
      '2 years',
      '5 years'
    ],
    correctIndex: 1,
    category: 'Malingering',
    explanation: 'Section 47 provides for imprisonment not exceeding one year.',
    lawReference: 'Defence Act - Section 47',
  },
  {
    id: 'dq-027',
    question: 'A soldier who is genuinely ill but reports to duty anyway has:',
    options: [
      'Committed malingering',
      'Committed no offence',
      'Shown poor judgment',
      'Should be charged anyway'
    ],
    correctIndex: 1,
    category: 'Malingering',
    explanation: 'Genuine illness is not malingering. Reporting to duty when genuinely ill may be inadvisable but is not an offence.',
    lawReference: 'Defence Act - Section 47',
  },

  // Section 48 - Drunkenness
  {
    id: 'dq-028',
    question: 'Drunkenness on duty under Section 48:',
    options: [
      'Requires visible intoxication only',
      'Is a strict liability offence',
      'Requires intent to be drunk',
      'Requires harm to result'
    ],
    correctIndex: 1,
    category: 'Drunkenness',
    explanation: 'Drunkenness on duty is a strict liability offence - proof of intent or specific harm is not required.',
    lawReference: 'Defence Act - Section 48',
  },
  {
    id: 'dq-029',
    question: 'Drunkenness while on sentry duty is particularly serious because:',
    options: [
      'It involves alcohol',
      'It endangers unit security',
      'It annoys superiors',
      'It requires medical treatment'
    ],
    correctIndex: 1,
    category: 'Drunkenness',
    explanation: 'Drunkenness on sentry duty is especially dangerous as it directly compromises the security of the unit and those within it.',
    lawReference: 'Defence Act - Section 48',
  },

  // Section 49 - Property
  {
    id: 'dq-030',
    question: 'Taking public property without proper authority under Section 49 includes:',
    options: [
      'Using issued equipment for duty',
      'Taking property for personal use without permission',
      'Returning damaged property',
      'Requesting new equipment'
    ],
    correctIndex: 1,
    category: 'Property',
    explanation: 'Unauthorized taking or use of public or service property for personal purposes constitutes an offence under Section 49.',
    lawReference: 'Defence Act - Section 49',
  },
  {
    id: 'dq-031',
    question: 'The maximum imprisonment for property offences under Section 49 is:',
    options: [
      '6 months',
      '1 year',
      '2 years',
      '5 years'
    ],
    correctIndex: 2,
    category: 'Property',
    explanation: 'Section 49 provides for imprisonment not exceeding two years.',
    lawReference: 'Defence Act - Section 49',
  },

  // General Military Law
  {
    id: 'dq-032',
    question: 'The burden of proving a command is UNLAWFUL rests with:',
    options: [
      'The commander giving the order',
      'The soldier disobeying the order',
      'The military police',
      'The court'
    ],
    correctIndex: 1,
    category: 'Disobedience',
    explanation: 'The soldier claiming an order is unlawful bears the burden of proving it. Orders are presumed lawful until proven otherwise.',
    lawReference: 'Defence Act - Section 27',
  },
  {
    id: 'dq-033',
    question: 'Which is the correct sequence for addressing a potentially unlawful order?',
    options: [
      'Disobey, then report',
      'Report concerns, obey anyway, then grieve',
      'Refuse until given written orders',
      'Negotiate better terms'
    ],
    correctIndex: 1,
    category: 'Disobedience',
    explanation: 'A soldier should obey the lawful order, report concerns through chain of command, and grieve if necessary - but not refuse to obey.',
    lawReference: 'Defence Act - Section 27',
  },
  {
    id: 'dq-034',
    question: 'A superior officer giving an order must be:',
    options: [
      'In the same unit only',
      'In the chain of command',
      'Of senior rank only',
      'A friend'
    ],
    correctIndex: 1,
    category: 'Disobedience',
    explanation: 'The order must come from someone in the soldier\'s chain of command and who has authority over them.',
    lawReference: 'Defence Act - Section 27',
  },
  {
    id: 'dq-035',
    question: 'What must a soldier do if they believe an order is unlawful?',
    options: [
      'Disobey immediately',
      'Obey but report concerns through chain of command',
      'Ignore the order',
      'Challenge the order publicly'
    ],
    correctIndex: 1,
    category: 'Disobedience',
    explanation: 'The proper procedure is to obey the order (assuming it appears lawful), then report concerns through the chain of command.',
    lawReference: 'Defence Act - Section 27',
  },
  {
    id: 'dq-036',
    question: 'The Defence Act applies to:',
    options: [
      'Officers only',
      'Soldiers only',
      'All persons subject to military law',
      'Civilians only'
    ],
    correctIndex: 2,
    category: 'General',
    explanation: 'The Defence Act applies to all persons subject to military law, which includes both officers and soldiers.',
    lawReference: 'Defence Act - General Application',
  },
  {
    id: 'dq-037',
    question: 'Which of the following is NOT a defence to a military offence?',
    options: [
      'Lawful command',
      'Ignorance of the law',
      'Duress',
      'Necessity'
    ],
    correctIndex: 1,
    category: 'General',
    explanation: 'Ignorance of the law is generally not a defence. Military law requires knowledge of and compliance with legal obligations.',
    lawReference: 'Defence Act - General Principles',
  },
  {
    id: 'dq-038',
    question: 'A soldier who is arrested has the right to:',
    options: [
      'Immediate release',
      'Be informed of charges',
      'Refuse questioning',
      'Call media'
    ],
    correctIndex: 1,
    category: 'General',
    explanation: 'Any person arrested must be informed of the grounds for arrest and the specific charges they face.',
    lawReference: 'Defence Act - Arrest Procedures',
  },
  {
    id: 'dq-039',
    question: 'Summary Trial can be conducted by:',
    options: [
      'Any officer',
      'Only senior officers',
      'Any officer authorized by rank or appointment',
      'Only court martial'
    ],
    correctIndex: 2,
    category: 'General',
    explanation: 'Summary trials can only be conducted by officers with the proper authority based on their rank and appointment.',
    lawReference: 'Defence Act - Summary Trial',
  },
  {
    id: 'dq-040',
    question: 'The maximum sentence a Summary Trial can impose is:',
    options: [
      'Any term of imprisonment',
      '14 days detention',
      '28 days detention or reduction by one rank',
      'Life imprisonment'
    ],
    correctIndex: 2,
    category: 'General',
    explanation: 'Summary Trial jurisdiction is limited - typically 28 days detention or reduction by one rank for junior ranks.',
    lawReference: 'Defence Act - Summary Trial Powers',
  },
  {
    id: 'dq-041',
    question: 'Court Martial is required for which offences?',
    options: [
      'Minor infractions only',
      'Speeding',
      'Capital offences like mutiny',
      'Late reporting'
    ],
    correctIndex: 2,
    category: 'General',
    explanation: 'Capital offences and serious charges requiring higher sentences must be tried by Court Martial, not Summary Trial.',
    lawReference: 'Defence Act - Court Martial',
  },
  {
    id: 'dq-042',
    question: 'When is a soldier justified in refusing to obey an order?',
    options: [
      'When tired or hungry',
      'When the order is clearly unlawful',
      'When given by someone younger',
      'When it is inconvenient'
    ],
    correctIndex: 1,
    category: 'Disobedience',
    explanation: 'Only when the order is clearly unlawful - meaning it exceeds the commander\'s authority or requires criminal conduct.',
    lawReference: 'Defence Act - Section 27',
  },
  {
    id: 'dq-043',
    question: 'Compelling a superior officer to act through force constitutes:',
    options: [
      'Disobedience',
      'Insubordination',
      'Mutiny',
      'Neglect'
    ],
    correctIndex: 2,
    category: 'Mutiny',
    explanation: 'Using force or compulsion against a superior officer constitutes mutiny, which is a capital offence.',
    lawReference: 'Defence Act - Section 38',
  },
  {
    id: 'dq-044',
    question: 'Failing to suppress a mutiny when able to do so constitutes:',
    options: [
      'No offence',
      'A separate offence',
      'Negligence only',
      'AWOL'
    ],
    correctIndex: 1,
    category: 'Mutiny',
    explanation: 'Failure to take action to suppress a mutiny when in a position to do so is a separate disciplinary offence.',
    lawReference: 'Defence Act - Section 38',
  },
  {
    id: 'dq-045',
    question: 'Disclosing military information to unauthorized persons is prohibited under:',
    options: [
      'Section 27 only',
      'Section 34',
      'Section 40 only',
      'Section 48'
    ],
    correctIndex: 1,
    category: 'Aiding the Enemy',
    explanation: 'Section 34 prohibits communication with the enemy, which includes unauthorized disclosure of military information.',
    lawReference: 'Defence Act - Section 34',
  },
  {
    id: 'dq-046',
    question: 'The relationship between Sections 42 (Desertion) and 43 (AWOL) is:',
    options: [
      'They are the same offence',
      'AWOL can become desertion when intent is proven',
      'Desertion is less serious',
      'There is no relationship'
    ],
    correctIndex: 1,
    category: 'Desertion',
    explanation: 'AWOL is the initial absence; when evidence establishes intent to permanently abandon service, the classification escalates to desertion.',
    lawReference: 'Defence Act - Sections 42, 43',
  },
  {
    id: 'dq-047',
    question: 'Which section specifically addresses conduct prejudicial to military efficiency?',
    options: [
      'Section 27',
      'Section 37',
      'Section 40',
      'Section 48'
    ],
    correctIndex: 2,
    category: 'Conduct to Prejudice',
    explanation: 'Section 40 is the broad provision covering conduct to the prejudice of good order and military discipline.',
    lawReference: 'Defence Act - Section 40',
  },
  {
    id: 'dq-048',
    question: 'Neglect of duty is specifically covered by:',
    options: [
      'Section 27 only',
      'Section 37 only',
      'Section 40 generally',
      'Section 49'
    ],
    correctIndex: 2,
    category: 'Conduct to Prejudice',
    explanation: 'While neglect of duty may be addressed under various provisions, Section 40 broadly covers omissions to the prejudice of good order.',
    lawReference: 'Defence Act - Section 40',
  },
  {
    id: 'dq-049',
    question: 'Using rank or position for personal gain constitutes:',
    options: [
      'No specific offence',
      'Conduct to the prejudice',
      'AWOL',
      'Malingering'
    ],
    correctIndex: 1,
    category: 'Conduct to Prejudice',
    explanation: 'Abuse of position for personal gain is conduct prejudicial to good order and military discipline.',
    lawReference: 'Defence Act - Section 40',
  },
  {
    id: 'dq-050',
    question: 'The key distinction between Section 38 (Mutiny) and Section 39 (Insubordination) is:',
    options: [
      'Mutiny requires violence',
      'Mutiny is collective action against authority',
      'Insubordination is more serious',
      'There is no distinction'
    ],
    correctIndex: 1,
    category: 'Mutiny',
    explanation: 'Mutiny involves collective action against lawful authority; insubordination can be individual defiance or threatening behavior.',
    lawReference: 'Defence Act - Sections 38, 39',
  },
];

export function getDrillQuestionsByCategory(category: string): DrillQuestion[] {
  if (category === 'All') return drillQuestions;
  return drillQuestions.filter(q => q.category.toLowerCase() === category.toLowerCase());
}

export function getDrillCategories(): string[] {
  const categories = new Set(drillQuestions.map(q => q.category));
  return Array.from(categories);
}
