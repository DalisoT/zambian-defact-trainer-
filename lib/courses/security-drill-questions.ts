export interface SecurityDrillQuestion {
  id: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lawReference: string;
  category: string;
}

export const securityDrillQuestions: SecurityDrillQuestion[] = [
  {
    id: 'sec-drill-001',
    question: 'What is the FIRST action when establishing a road block?',
    options: [
      'Search vehicles',
      'Establish security and defensive positions',
      'Stop all traffic',
      'Check identification',
    ],
    correctIndex: 1,
    explanation: 'Security and defensive positions must be established before any other checkpoint activities.',
    lawReference: 'ZDF Road Block Procedures',
    category: 'Road Blocks',
  },
  {
    id: 'sec-drill-002',
    question: 'During curfew enforcement, what should take priority?',
    options: [
      'Making arrests',
      'Civilian safety and welfare',
      'Compliance with curfew',
      'Documentation',
    ],
    correctIndex: 1,
    explanation: 'Civilian safety and welfare are always the priority in internal security operations.',
    lawReference: 'ZDF Internal Security Act',
    category: 'Curfews',
  },
  {
    id: 'sec-drill-003',
    question: 'What is the correct graduated force response for crowd dispersal?',
    options: [
      'Maximum force immediately',
      'No force ever',
      'Minimum force starting with verbal warnings',
      'Fire directly into crowd',
    ],
    correctIndex: 2,
    explanation: 'Graduated force starts with verbal warnings and escalates only as necessary.',
    lawReference: 'ZDF Internal Security Manual',
    category: 'Crowd Dispersal',
  },
  {
    id: 'sec-drill-004',
    question: 'What are the three phases of revolutionary warfare?',
    options: [
      'Planning, Execution, Evaluation',
      'Political, Guerrilla, Conventional',
      'Intelligence, Operations, Administration',
      'Simple, Complex, Total',
    ],
    correctIndex: 1,
    explanation: 'Revolutionary warfare progresses through political organization, guerrilla warfare, and conventional warfare phases.',
    lawReference: 'ZDF Counter-Insurgency Manual',
    category: 'Counter-Insurgency',
  },
  {
    id: 'sec-drill-005',
    question: 'When a vehicle attempts to bypass a road block, what action should be taken?',
    options: [
      'Fire on the vehicle',
      'Pursue safely and intercept using authorized procedures',
      'Let it go',
      'Block the road with your body',
    ],
    correctIndex: 1,
    explanation: 'Safe pursuit and authorized interception procedures must be followed.',
    lawReference: 'ZDF Rules of Engagement',
    category: 'Road Blocks',
  },
  {
    id: 'sec-drill-006',
    question: 'What is a curfew purpose in internal security operations?',
    options: [
      'Punish civilians',
      'Restrict movement to prevent hostile activity',
      'Test civilian compliance',
      'Generate revenue through fines',
    ],
    correctIndex: 1,
    explanation: 'Curfews restrict civilian movement to prevent hostile activity during security operations.',
    lawReference: 'ZDF Internal Security Act',
    category: 'Curfews',
  },
  {
    id: 'sec-drill-007',
    question: 'What is the role of NIS in internal security?',
    options: [
      'Direct military operations',
      'Collect and analyze intelligence',
      'Command ground troops',
      'Maintain public relations',
    ],
    correctIndex: 1,
    explanation: 'The National Intelligence Service collects and analyzes intelligence for security operations.',
    lawReference: 'ZDF Intelligence Regulations',
    category: 'Intelligence',
  },
  {
    id: 'sec-drill-008',
    question: 'What should military personnel do with captured intelligence documents?',
    options: [
      'Read them to understand the enemy',
      'Share with fellow soldiers',
      'Secure them and report to intelligence immediately',
      'Keep them as souvenirs',
    ],
    correctIndex: 2,
    explanation: 'Intelligence documents must be secured and reported to intelligence personnel immediately.',
    lawReference: 'ZDF Intelligence Handling Regulations',
    category: 'Intelligence',
  },
  {
    id: 'sec-drill-009',
    question: 'What is a key indicator of insurgent activity in an area?',
    options: [
      'Increased civilian traffic',
      'More weddings and celebrations',
      'Increased civilian hostility and unusual gatherings',
      'Improved local economy',
    ],
    correctIndex: 2,
    explanation: 'Increased hostility and unusual gatherings are early indicators of insurgent activity.',
    lawReference: 'ZDF Counter-Insurgency Manual',
    category: 'Counter-Insurgency',
  },
  {
    id: 'sec-drill-010',
    question: 'In crowd dispersal operations, who should be targeted with minimum force?',
    options: [
      'Women and children',
      'Only aggressive individuals acting against law enforcement',
      'Everyone equally',
      'Elderly persons only',
    ],
    correctIndex: 1,
    explanation: 'Force should only be directed at individuals actively acting against security forces.',
    lawReference: 'ZDF Internal Security Manual',
    category: 'Crowd Dispersal',
  },
  {
    id: 'sec-drill-011',
    question: 'What is the purpose of an advance sheet in security operations?',
    options: [
      'Speed record keeping',
      'Guide personnel on observations and documentation',
      'Equipment inventory',
      'Personnel deployment only',
    ],
    correctIndex: 1,
    explanation: 'Advance sheets guide personnel on what to observe and document during operations.',
    lawReference: 'ZDF Operational Planning Manual',
    category: 'Planning',
  },
  {
    id: 'sec-drill-012',
    question: 'What actions should be avoided during crowd dispersal to maintain legitimacy?',
    options: [
      'Using loudspeakers',
      'Using disproportionate force against civilians',
      'Arresting violators',
      'Documenting the operation',
    ],
    correctIndex: 1,
    explanation: 'Disproportionate force damages military legitimacy and civil-military relations.',
    lawReference: 'ZDF Internal Security Manual',
    category: 'Crowd Dispersal',
  },
];
