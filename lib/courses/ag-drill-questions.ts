export interface AGDrillQuestion {
  id: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lawReference: string;
  category: string;
}

export const agDrillQuestions: AGDrillQuestion[] = [
  {
    id: 'ag-drill-001',
    question: 'What is the authority of AG Instructions in military administration?',
    options: [
      'Advisory only',
      'Optional guidance',
      'Mandatory and binding',
      'Only applies to certain units',
    ],
    correctIndex: 2,
    explanation: 'AG Instructions have the force of law and are mandatory for all units.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Administrative Compliance',
  },
  {
    id: 'ag-drill-002',
    question: 'What should be done when receiving a new AG Instruction?',
    options: [
      'File it and continue current procedures',
      'Implement it within the specified timeframe',
      'Wait to see if it is enforced',
      'Modify it to suit your unit',
    ],
    correctIndex: 1,
    explanation: 'AG Instructions must be implemented within the timeframe specified.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Administrative Compliance',
  },
  {
    id: 'ag-drill-003',
    question: 'How often should personnel records be updated according to AG INSTR 20 OF 66-1?',
    options: [
      'Whenever convenient',
      'Only when requested',
      'According to the prescribed schedule',
      'Annually only',
    ],
    correctIndex: 2,
    explanation: 'Records must be updated according to the prescribed schedule in the instruction.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Records Management',
  },
  {
    id: 'ag-drill-004',
    question: 'In AG returns, what takes priority - accuracy or timeliness?',
    options: [
      'Timeliness',
      'Accuracy',
      'They are equally important',
      'Depends on the situation',
    ],
    correctIndex: 1,
    explanation: 'Accuracy is paramount in AG returns. Timely submission of inaccurate data is worse than delayed accurate data.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Reporting',
  },
  {
    id: 'ag-drill-005',
    question: 'What is the correct channel for personnel reassignments?',
    options: [
      'Direct arrangement between units',
      'Through AG channels with proper documentation',
      'Verbal approval from senior officer',
      'No documentation needed',
    ],
    correctIndex: 1,
    explanation: 'All personnel movements must be processed through proper AG channels.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Personnel Authority',
  },
  {
    id: 'ag-drill-006',
    question: 'What should be done when data is incomplete in an AG return?',
    options: [
      'Estimate to fill gaps',
      'Leave blank',
      'Submit with exceptions clearly noted',
      'Delay the entire return',
    ],
    correctIndex: 2,
    explanation: 'Incomplete data should be submitted with exceptions clearly documented and explained.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Reporting',
  },
  {
    id: 'ag-drill-007',
    question: 'What is the consequence of non-compliance with AG Instructions?',
    options: [
      'Nothing if justified',
      'Audit failure and administrative penalties',
      'Only if repeatedly non-compliant',
      'Verbal warning only',
    ],
    correctIndex: 1,
    explanation: 'Non-compliance can result in audit failures and administrative penalties.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Audit',
  },
  {
    id: 'ag-drill-008',
    question: 'Who is responsible for unit compliance with AG Instructions?',
    options: [
      'Only the AG office',
      'The unit commander',
      'Only senior officers',
      'The clerk',
    ],
    correctIndex: 1,
    explanation: 'Unit commanders are ultimately responsible for compliance within their units.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Administrative Compliance',
  },
  {
    id: 'ag-drill-009',
    question: 'What does AG stand for in military administration?',
    options: [
      'Administration General',
      'Adjutant General',
      'Audit and Governance',
      'Authority and Command',
    ],
    correctIndex: 1,
    explanation: 'AG stands for Adjutant General - the head of military administrative services.',
    lawReference: 'Military Administration Structure',
    category: 'General Knowledge',
  },
  {
    id: 'ag-drill-010',
    question: 'What should a unit do to prepare for an AG audit?',
    options: [
      'Hope for a favorable auditor',
      'Maintain compliance continuously',
      'Only prepare when audit is announced',
      'Delegate to the clerk',
    ],
    correctIndex: 1,
    explanation: 'Units should maintain audit-ready records continuously, not just when audits are announced.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Audit',
  },
  {
    id: 'ag-drill-011',
    question: 'Can personnel be transferred informally to avoid paperwork?',
    options: [
      'Yes, if both units agree',
      'Yes, in urgent situations',
      'No, all movements must be documented',
      'Yes, for short periods',
    ],
    correctIndex: 2,
    explanation: 'All personnel movements, regardless of circumstances, must be properly documented.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'Personnel Authority',
  },
  {
    id: 'ag-drill-012',
    question: 'What is the purpose of AG INSTR 20 OF 66-1?',
    options: [
      'Regulate combat operations',
      'Standardize military administration',
      'Manage equipment',
      'Command tactical units',
    ],
    correctIndex: 1,
    explanation: 'AG INSTR 20 OF 66-1 standardizes military administrative procedures.',
    lawReference: 'AG INSTR 20 OF 66-1',
    category: 'General Knowledge',
  },
];
