export interface AdminDrillQuestion {
  id: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lawReference: string;
  category: string;
}

export const adminDrillQuestions: AdminDrillQuestion[] = [
  {
    id: 'admin-drill-001',
    question: 'What is the standard format for service writing in the ZDF?',
    options: [
      'Memo format',
      'Five-paragraph format',
      'Letter format with specific headings',
      'Free format as appropriate',
    ],
    correctIndex: 2,
    explanation: 'Service writing uses a standardized letter format with specific headings for official correspondence.',
    lawReference: 'ZDF Administrative Instructions',
    category: 'Service Writing',
  },
  {
    id: 'admin-drill-002',
    question: 'When submitting a service writing request, what is the FIRST step?',
    options: [
      'Contact the quartermaster directly',
      'Prepare the request in proper format',
      'Get verbal approval first',
      'Submit to the commanding officer',
    ],
    correctIndex: 1,
    explanation: 'All requests must first be prepared in the correct format before submission.',
    lawReference: 'ZDF Administrative Instructions',
    category: 'Service Writing',
  },
  {
    id: 'admin-drill-003',
    question: 'What is the purpose of a key point guard in ZDF operations?',
    options: [
      'Guard the entrance to headquarters',
      'Secure critical infrastructure and points',
      'Guard prisoners of war',
      'Guard military vehicles',
    ],
    correctIndex: 1,
    explanation: 'Key point guards secure critical infrastructure, facilities, and points that are essential to operations.',
    lawReference: 'ZDF Guard Duties Manual',
    category: 'Guard Duties',
  },
  {
    id: 'admin-drill-004',
    question: 'How long should military records be retained according to ZDF regulations?',
    options: [
      '1 year',
      '5 years',
      'As specified in the retention schedule',
      'Indefinitely',
    ],
    correctIndex: 2,
    explanation: 'Retention periods vary by record type as specified in the official retention schedule.',
    lawReference: 'ZDF Record Management Regulations',
    category: 'Records',
  },
  {
    id: 'admin-drill-005',
    question: 'What is the proper method for disposing of classified documents?',
    options: [
      'Throw in regular trash',
      'Burn or shred according to security regulations',
      'Give to anyone who asks',
      'Keep indefinitely',
    ],
    correctIndex: 1,
    explanation: 'Classified documents must be destroyed by burning or shredding to prevent unauthorized access.',
    lawReference: 'ZDF Security Regulations',
    category: 'Security',
  },
  {
    id: 'admin-drill-006',
    question: 'What information must be included in an official message header?',
    options: [
      'Sender only',
      'Date, time, sender, recipient, and subject',
      'Personal identification',
      'Classification level only',
    ],
    correctIndex: 1,
    explanation: 'Official messages require complete headers including date, time, sender, recipient, and subject.',
    lawReference: 'ZDF Signal Communication Manual',
    category: 'Communication',
  },
  {
    id: 'admin-drill-007',
    question: 'What is a standing order in ZDF administration?',
    options: [
      'Temporary instructions',
      'Permanent directives that remain in effect until cancelled',
      'Orders from higher headquarters only',
      'Verbal instructions',
    ],
    correctIndex: 1,
    explanation: 'Standing orders are permanent directives that remain in effect until formally cancelled.',
    lawReference: 'ZDF Administrative Manual',
    category: 'Orders',
  },
  {
    id: 'admin-drill-008',
    question: 'What is the purpose of an advance sheet in operations?',
    options: [
      'Speed record',
      'Guide personnel on intelligence collection and documentation',
      'Equipment checkoff',
      'Personnel roster',
    ],
    correctIndex: 1,
    explanation: 'Advance sheets guide personnel on what to observe, document, and report during operations.',
    lawReference: 'ZDF Operational Planning Manual',
    category: 'Planning',
  },
  {
    id: 'admin-drill-009',
    question: 'How should minor services requests be handled?',
    options: [
      'Ignore them',
      'Process through the quartermaster system',
      'Handle personally without documentation',
      'Defer until they become major issues',
    ],
    correctIndex: 1,
    explanation: 'Minor services must still go through proper administrative channels.',
    lawReference: 'ZDF Quartermaster Regulations',
    category: 'Logistics',
  },
  {
    id: 'admin-drill-010',
    question: 'What is the role of the Officer Commanding in staff work?',
    options: [
      'Only make decisions',
      'Command, control, and coordinate all unit activities',
      'Only handle personnel matters',
      'Delegate all administrative work',
    ],
    correctIndex: 1,
    explanation: 'The Officer Commanding is responsible for overall command, control, and coordination.',
    lawReference: 'ZDF Staff Duties Manual',
    category: 'Leadership',
  },
  {
    id: 'admin-drill-011',
    question: 'What is meant by "Svc Writing" in military administration?',
    options: [
      'Service identification writing',
      'Service writing - official military correspondence',
      'Soldier qualification statement',
      'Service record compilation',
    ],
    correctIndex: 1,
    explanation: 'Svc Writing refers to Service Writing - the formal correspondence system used in the military.',
    lawReference: 'ZDF Administrative Instructions',
    category: 'Service Writing',
  },
  {
    id: 'admin-drill-012',
    question: 'What should be done when office records are found to be incomplete?',
    options: [
      'Report immediately and take corrective action',
      'Wait to see if anyone asks',
      'Destroy the incomplete records',
      'Ignore the discrepancy',
    ],
    correctIndex: 0,
    explanation: 'Missing or incomplete records must be reported immediately and corrective action taken.',
    lawReference: 'ZDF Record Management Regulations',
    category: 'Records',
  },
];
