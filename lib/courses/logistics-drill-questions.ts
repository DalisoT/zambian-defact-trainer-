export interface LogisticsDrillQuestion {
  id: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lawReference: string;
  category: string;
}

export const logisticsDrillQuestions: LogisticsDrillQuestion[] = [
  {
    id: 'log-drill-001',
    question: 'What is POL in military logistics?',
    options: [
      'Police and Law enforcement',
      'Patrol and Observation Log',
      'Petroleum, Oils, and Lubricants',
      'Personnel and Operations Log',
    ],
    correctIndex: 2,
    explanation: 'POL refers to Petroleum, Oils, and Lubricants - critical operational supplies.',
    lawReference: 'ZDF Logistics Manual',
    category: 'Supply Management',
  },
  {
    id: 'log-drill-002',
    question: 'What is a combat supply point?',
    options: [
      'Location where civilians buy supplies',
      'Designated point for distributing combat-essential supplies',
      'Soldiers personal supply storage',
      'Location for disposing of used supplies',
    ],
    correctIndex: 1,
    explanation: 'Combat supply points are designated locations for distributing essential combat supplies.',
    lawReference: 'ZDF Logistics Manual',
    category: 'Supply Distribution',
  },
  {
    id: 'log-drill-003',
    question: 'What is the role of the Quartermaster?',
    options: [
      'Command combat operations',
      'Manage supplies, equipment, and logistics',
      'Handle personnel matters only',
      'Conduct medical operations',
    ],
    correctIndex: 1,
    explanation: 'The Quartermaster is responsible for all supply and logistics management.',
    lawReference: 'ZDF Quartermaster Regulations',
    category: 'Supply Management',
  },
  {
    id: 'log-drill-004',
    question: 'What must be done before diverting medical supplies from their designated purpose?',
    options: [
      'Nothing, take what you need',
      'Get authorization through proper command channels',
      'Inform the local hospital',
      'Nothing, military needs come first',
    ],
    correctIndex: 1,
    explanation: 'Diversion of medical supplies requires proper authorization.',
    lawReference: 'ZDF Medical Supply Regulations',
    category: 'Supply Management',
  },
  {
    id: 'log-drill-005',
    question: 'What is the purpose of a control point in logistics?',
    options: [
      'Stop all civilian traffic',
      'Verify and control distribution of supplies',
      'Store excess equipment',
      'Command post for operations',
    ],
    correctIndex: 1,
    explanation: 'Control points verify and regulate the distribution of supplies.',
    lawReference: 'ZDF Logistics Manual',
    category: 'Supply Distribution',
  },
  {
    id: 'log-drill-006',
    question: 'When ammunition is low during combat, what is the correct procedure?',
    options: [
      'Send soldiers to scavenge from enemy',
      'Request emergency resupply through proper coordination',
      'Cease fire to conserve ammunition',
      'Send soldiers without cover to retrieve ammunition',
    ],
    correctIndex: 1,
    explanation: 'Emergency resupply requires proper coordination and security.',
    lawReference: 'ZDF Logistics Manual',
    category: 'Supply Distribution',
  },
  {
    id: 'log-drill-007',
    question: 'What is the proper accounting method for POL?',
    options: [
      'Estimate usage',
      'Maintain accurate written records of all issuances and consumption',
      'No records needed',
      'Only record large transactions',
    ],
    correctIndex: 1,
    explanation: 'POL accounting requires accurate documentation of all transactions.',
    lawReference: 'ZDF POL Accounting Regulations',
    category: 'Supply Management',
  },
  {
    id: 'log-drill-008',
    question: 'What is a standing order in logistics?',
    options: [
      'Temporary supply request',
      'Permanent directive that remains in effect until cancelled',
      'Order from higher headquarters only',
      'Verbal supply instructions',
    ],
    correctIndex: 1,
    explanation: 'Standing orders are permanent directives that remain in effect until formally cancelled.',
    lawReference: 'ZDF Administrative Manual',
    category: 'Supply Management',
  },
  {
    id: 'log-drill-009',
    question: 'When establishing a supply distribution point, what is priority?',
    options: [
      'Speed of distribution',
      'Security of the distribution point',
      'Comfort of receiving soldiers',
      'Distance from enemy',
    ],
    correctIndex: 1,
    explanation: 'Security of supply points is critical to prevent ambush and loss.',
    lawReference: 'ZDF Logistics Manual',
    category: 'Supply Distribution',
  },
  {
    id: 'log-drill-010',
    question: 'What should be done with damaged equipment?',
    options: [
      'Continue using it until it breaks completely',
      'Report and document damage, remove from service for repair',
      'Give to other units',
      'Ignore the damage',
    ],
    correctIndex: 1,
    explanation: 'Damaged equipment must be reported and removed from service for repair.',
    lawReference: 'ZDF Equipment Maintenance Regulations',
    category: 'Maintenance',
  },
  {
    id: 'log-drill-011',
    question: 'What is the purpose of combat supplies distribution?',
    options: [
      'Profit from selling supplies',
      'Ensure combat units have necessary materials to conduct operations',
      'Show off military wealth',
      'Get rid of excess inventory',
    ],
    correctIndex: 1,
    explanation: 'Distribution ensures combat units maintain operational capability.',
    lawReference: 'ZDF Logistics Manual',
    category: 'Supply Distribution',
  },
  {
    id: 'log-drill-012',
    question: 'What is the QMG Standing Order about?',
    options: [
      'Combat tactics',
      'Quartermaster policies and procedures',
      'Personnel management',
      'Medical procedures',
    ],
    correctIndex: 1,
    explanation: 'QMG Standing Orders govern quartermaster policies and procedures.',
    lawReference: 'ZDF QMG Standing Orders',
    category: 'Supply Management',
  },
];
