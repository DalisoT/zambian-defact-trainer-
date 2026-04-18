// Course-specific drill questions for leadership course
export interface LeadershipDrillQuestion {
  id: string;
  courseId: string;
  type: 'recall';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lawReference: string;
  category: string;
}

export const leadershipDrillQuestions: LeadershipDrillQuestion[] = [
  // Leadership Concepts
  {
    id: 'lead-drill-001',
    courseId: 'leadership',
    type: 'recall',
    question: 'What is the primary role of an officer in an organization?',
    options: [
      'Conceive, decide, plan, direct, control and coordinate execution to achieve military goals',
      'Physically execute all tasks assigned by superiors',
      'Maintain equipment and conduct repairs',
      'Handle all administrative paperwork'
    ],
    correctIndex: 0,
    explanation: 'Officers perform brain work: conceiving, deciding, planning, directing, controlling and coordinating execution to achieve military goals. Other ranks physically execute.',
    lawReference: 'Military Organization Theory',
    category: 'Leadership Concepts',
  },
  {
    id: 'lead-drill-002',
    courseId: 'leadership',
    type: 'recall',
    question: 'What should a newly posted officer do regarding mess customs?',
    options: [
      'Ascertain all customs and dress regulations of the mess they are posted to or visiting',
      'Wait for the mess secretary to brief them on all procedures',
      'Follow what other junior officers do without questioning',
      'Only need to know customs if planning to stay more than one year'
    ],
    correctIndex: 0,
    explanation: 'An officer on posting or attachment to a regiment, or a guest invited to a mess function, should ascertain all customs and dress regulations of that mess.',
    lawReference: "Officer's Mess - Customs and Traditions",
    category: 'Leadership Concepts',
  },
  {
    id: 'lead-drill-003',
    courseId: 'leadership',
    type: 'recall',
    question: 'What should officers do with mess silver (trophies)?',
    options: [
      'Never handle silver on the table during dinner until after coffee has been served',
      'Polish the silver before each mess dinner',
      'Move silver to display cases during meals',
      'Allow junior officers to handle silver for experience'
    ],
    correctIndex: 0,
    explanation: 'Mess silver is by custom not to be handled during dinner till after coffee has been served. Strictly speaking, silver on the table is never touched.',
    lawReference: "Officer's Mess - Silver Protocol",
    category: 'Leadership Concepts',
  },
  // Man Management
  {
    id: 'lead-drill-004',
    courseId: 'leadership',
    type: 'recall',
    question: 'What are the five key areas of soldier welfare that officers must know about?',
    options: [
      'Living conditions, Messing, Mail Service, Pay, Leave',
      'Training, Equipment, Uniform, Housing, Promotion',
      'Food, Uniform, Equipment, Leave, Recreation',
      'Medical, Dental, Housing, Pay, Training'
    ],
    correctIndex: 0,
    explanation: 'Officers must know about: Living conditions, Messing, Mail Service, Pay, and Leave. These are fundamental to soldier welfare and readiness.',
    lawReference: 'Man Management - Welfare Areas',
    category: 'Man Management',
  },
  {
    id: 'lead-drill-005',
    courseId: 'leadership',
    type: 'recall',
    question: 'What should a leader do before discussing orders with subordinates?',
    options: [
      'Give reasons for orders (unless harmful to discuss them) - modern soldiers like to know what is going on',
      'Simply state the order without explanation as military hierarchy dictates',
      'Only explain orders if subordinates ask for clarification',
      'Written orders never need verbal explanation'
    ],
    correctIndex: 0,
    explanation: 'Never discuss orders unless there is harm in giving reasons. Modern soldiers like to know what is going on. Leaders should give reasons for orders.',
    lawReference: 'Man Management - Communication with Subordinates',
    category: 'Man Management',
  },
  {
    id: 'lead-drill-006',
    courseId: 'leadership',
    type: 'recall',
    question: 'What character traits should leaders avoid when dealing with subordinates?',
    options: [
      'Be sarcastic, treat them as inferiors, be self-satisfied, be a "nitpicker"',
      'Be firm, decisive, direct, and commanding',
      'Be friendly, informal, casual, and relaxed',
      'Be quiet, reserved, distant, and professional'
    ],
    correctIndex: 0,
    explanation: 'Leaders should not be sarcastic, treat subordinates as inferiors, be self-satisfied, or be a "nitpicker". These traits damage morale and trust.',
    lawReference: 'Man Management - Leadership Traits',
    category: 'Man Management',
  },
  {
    id: 'lead-drill-007',
    courseId: 'leadership',
    type: 'recall',
    question: 'What does good man-management closely relate to?',
    options: [
      'Leadership',
      'Punishment',
      'Administration',
      'Equipment management'
    ],
    correctIndex: 0,
    explanation: 'Man-Management is closely allied to leadership. If your men think your Management is wanting, they are unlikely to make a good leader of you.',
    lawReference: 'Man Management - Relationship with Leadership',
    category: 'Man Management',
  },
  {
    id: 'lead-drill-008',
    courseId: 'leadership',
    type: 'recall',
    question: 'How should leaders handle their subordinates\' personal hardships?',
    options: [
      'Share their hardships, visit them when wounded in hospital, remember there is no substitute for hard work',
      'Delegate welfare handling to the unit welfare officer completely',
      'Ignore personal matters as they are not military concerns',
      'Only address hardships during official welfare appointments'
    ],
    correctIndex: 0,
    explanation: 'Leaders should: play games with subordinates, share their hardships, visit them when wounded in hospital, and remember there is no substitute for hard work.',
    lawReference: 'Military Leadership - Personal Engagement',
    category: 'Man Management',
  },
  {
    id: 'lead-drill-009',
    courseId: 'leadership',
    type: 'recall',
    question: 'What is important about maintaining correct relationship with subordinates?',
    options: [
      'Your men are your jury and judge - if they find your Management wanting, they are unlikely to make a good leader of you',
      'Subordinates must always agree with their commander to maintain discipline',
      'Strict formality at all times builds respect',
      'The relationship only matters during operations'
    ],
    correctIndex: 0,
    explanation: 'Your men are your jury and judge. If they find your Management wanting, they are unlikely to make a good leader of you. This is probably the most important relationship aspect.',
    lawReference: 'Man Management - Subordinate Relationship',
    category: 'Man Management',
  },
  {
    id: 'lead-drill-010',
    courseId: 'leadership',
    type: 'recall',
    question: 'What should characterize a leader\'s application of discipline?',
    options: [
      'Consistency in both humour and application of discipline, sense of proportion, sincerity',
      'Severity to establish authority and maintain respect',
      'Leniency to build loyalty and appreciation',
      'Random variation to keep subordinates uncertain'
    ],
    correctIndex: 0,
    explanation: 'Leaders must be consistent in both humour and application of discipline, develop a sense of proportion, and be sincere while never allowing Management to appear tiresome.',
    lawReference: 'Military Discipline - Consistent Application',
    category: 'Leadership Style',
  },
  // RSM and Officer-NCO Relationship
  {
    id: 'lead-drill-011',
    courseId: 'leadership',
    type: 'recall',
    question: 'What are the qualities of an effective Regimental Sergeant Major (RSM)?',
    options: [
      'Vigorous, broadly experienced, dedicated, professional, selfless, personal integrity, moral courage - NOT a mere figurehead',
      'Strictly ceremonial, focuses only on parade ground duties',
      'Works independently of the commander',
      'Primarily handles paperwork and administration'
    ],
    correctIndex: 0,
    explanation: 'The RSM should be vigorous, broadly experienced, dedicated, professional, selfless, have personal integrity and moral courage. The RSM must NOT be a mere figurehead.',
    lawReference: 'RSM Role and Responsibilities',
    category: 'OFFR-NCO Relationship',
  },
  {
    id: 'lead-drill-012',
    courseId: 'leadership',
    type: 'recall',
    question: 'What should be the relationship between the Battalion Commander and the RSM?',
    options: [
      'Open confidence between them, share views on all matters concerning the command',
      'Formal relationship only through official channels',
      'RSM should only communicate through the Company Sergeant Major',
      'Minimal interaction to maintain command distance'
    ],
    correctIndex: 0,
    explanation: 'There should be good relationship, open confidence, and shared views between the Battalion Commander and RSM on all matters concerning the command.',
    lawReference: 'Command Structure - Commander/RSM Relationship',
    category: 'OFFR-NCO Relationship',
  },
  {
    id: 'lead-drill-013',
    courseId: 'leadership',
    type: 'recall',
    question: 'What is the role of the RSM in screening cases?',
    options: [
      'RSM assists the commander in screening cases which soldiers do not specifically demand Battalion Commander, about 90% of problems - RSM is the Battalion Commander\'s advisor',
      'RSM makes all decisions on soldier disciplinary matters independently',
      'RSM only handles formal court martial proceedings',
      'RSM refers all cases to external military justice system'
    ],
    correctIndex: 0,
    explanation: 'The RSM assists the commander in screening cases which soldiers do not specifically demand the Battalion Commander. About 90% of problems are handled through the RSM as the Battalion Commander\'s advisor.',
    lawReference: 'RSM Advisory Role',
    category: 'OFFR-NCO Relationship',
  },
  {
    id: 'lead-drill-014',
    courseId: 'leadership',
    type: 'recall',
    question: 'How do good, capable NCOs affect an army?',
    options: [
      'Form a strong backbone of the army - Company Commanders should know that NCOs\' performance is a reflection of their efficiency',
      'Only serve ceremonial purposes in modern warfare',
      'Are being replaced by automated systems',
      'Primarily handle administrative tasks only'
    ],
    correctIndex: 0,
    explanation: 'Good, capable NCOs form a strong backbone of the army. Company Commanders should know that NCOs\' performance is a reflection of their efficiency.',
    lawReference: 'NCO Importance in Military Structure',
    category: 'OFFR-NCO Relationship',
  },
  {
    id: 'lead-drill-015',
    courseId: 'leadership',
    type: 'recall',
    question: 'What two factors determine the personal relationship between a commander and the RSM?',
    options: [
      'Responsibilities (share tasks, CSM implements commander\'s intent) and Loyalty',
      'Rank and seniority only',
      'Age and experience',
      'Education level and training'
    ],
    correctIndex: 0,
    explanation: 'The personal relationship between commander and RSM depends on: 1) Responsibilities - share tasks, CSM implements commander\'s intent; 2) Loyalty.',
    lawReference: 'Commander/RSM Relationship Factors',
    category: 'OFFR-NCO Relationship',
  },
  // Leadership Theories (Brief Origins)
  {
    id: 'lead-drill-016',
    courseId: 'leadership',
    type: 'recall',
    question: 'According to Samuel P. Huntington, what distinguishes officers from enlisted personnel?',
    options: [
      'Officers have intellectual skills and professional responsibility; other ranks specialize in application of violence not management of violence',
      'Officers have longer service tenure',
      'Officers have more combat experience',
      'Officers are physically stronger'
    ],
    correctIndex: 0,
    explanation: "Huntington in 'The Soldier and the State' differentiates officers (with intellectual skills and professional responsibility) from enlisted personnel who specialize in application of violence, not its management.",
    lawReference: 'Military Social Science - Huntington',
    category: 'Leadership Theories',
  },
  {
    id: 'lead-drill-017',
    courseId: 'leadership',
    type: 'recall',
    question: 'What is the etymology of "Lieutenant"?',
    options: [
      'French word divided: Lieu (place/position) + Tenant (holding) = holding position in absence of someone else',
      'Latin word meaning leader of the army',
      'Greek word meaning soldier\'s friend',
      'English word meaning deputy commander'
    ],
    correctIndex: 0,
    explanation: 'Lieutenant comes from French: Lieu means place/position, Tenant means holding. Therefore Lieutenant means holding a position in absence of someone else.',
    lawReference: 'Rank Etymology - Lieutenant',
    category: 'Rank Origins',
  },
  {
    id: 'lead-drill-018',
    courseId: 'leadership',
    type: 'recall',
    question: 'What is the etymology of "Sergeant"?',
    options: [
      'French/Latin meaning "to serve" - Jack of trades for administration',
      'Italian word meaning head of soldiers',
      'Greek word meaning warrior',
      'German word meaning commander'
    ],
    correctIndex: 0,
    explanation: 'Sergeant comes from French/Latin meaning "to serve". They were considered the jack of trades for administration.',
    lawReference: 'Rank Etymology - Sergeant',
    category: 'Rank Origins',
  },
  {
    id: 'lead-drill-019',
    courseId: 'leadership',
    type: 'recall',
    question: 'Why was the rank of Warrant Officer introduced?',
    options: [
      'By a king to assist Captain with administration because they were specialized in different fields such as training, tactics, team building, ceremonial, organizing and controlling others',
      'To give junior officers higher pay',
      'To replace the rank of Sergeant',
      'For ceremonial duties only'
    ],
    correctIndex: 0,
    explanation: 'Warrant Officer was introduced by a king to assist the Captain with administration because they were specialized in fields like training, tactics, team building, ceremonial organizing and controlling others.',
    lawReference: 'Rank History - Warrant Officer Origin',
    category: 'Rank Origins',
  },
  {
    id: 'lead-drill-020',
    courseId: 'leadership',
    type: 'recall',
    question: 'What is the etymology of "Corporal"?',
    options: [
      'Italian word from "coparal" meaning head of a square block of soldiers',
      'Latin word meaning deputy officer',
      'French word meaning commander of cavalry',
      'Greek word meaning soldier leader'
    ],
    correctIndex: 0,
    explanation: 'Corporal comes from Italian "coparal" meaning head of a square block of soldiers.',
    lawReference: 'Rank Etymology - Corporal',
    category: 'Rank Origins',
  },
];

export default leadershipDrillQuestions;