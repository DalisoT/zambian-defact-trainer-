export interface MedicalDrillQuestion {
  id: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lawReference: string;
  category: string;
}

export const medicalDrillQuestions: MedicalDrillQuestion[] = [
  {
    id: 'med-drill-001',
    question: 'What is the PRIMARY responsibility regarding essential services during deployment?',
    options: [
      'Ignore them, focus on military operations',
      'Maintain them using available resources',
      'Let civilians handle their own services',
      'Only maintain military-specific services',
    ],
    correctIndex: 1,
    explanation: 'Military forces are responsible for maintaining essential civilian services during operations.',
    lawReference: 'ZDF Standing Orders',
    category: 'Service Maintenance',
  },
  {
    id: 'med-drill-002',
    question: 'What is the purpose of triage in mass casualty situations?',
    options: [
      'Treat patients in order of arrival',
      'Treat only military casualties',
      'Prioritize treatment based on severity and survivability',
      'Document all casualties',
    ],
    correctIndex: 2,
    explanation: 'Triage maximizes lives saved by prioritizing cases based on severity.',
    lawReference: 'ZDF Medical Triage Standards',
    category: 'Medical Evacuation',
  },
  {
    id: 'med-drill-003',
    question: 'When should medical evacuation be requested?',
    options: [
      'Only when the patient is dead',
      'When the patient cannot be treated locally and evacuation is tactically feasible',
      'Immediately in all cases',
      'Never, treat in place',
    ],
    correctIndex: 1,
    explanation: 'Evacuation is requested when local treatment is insufficient and tactical situation permits.',
    lawReference: 'ZDF Medical Evacuation Procedures',
    category: 'Medical Evacuation',
  },
  {
    id: 'med-drill-004',
    question: 'What is a field ambulance used for?',
    options: [
      'Transporting healthy soldiers',
      'Transporting supplies only',
      'Medical evacuation and treatment of casualties',
      'Command post operations',
    ],
    correctIndex: 2,
    explanation: 'Field ambulances provide medical evacuation and treatment capabilities.',
    lawReference: 'ZDF Medical Vehicle Regulations',
    category: 'Medical Evacuation',
  },
  {
    id: 'med-drill-005',
    question: 'What is the purpose of a casualty collection point?',
    options: [
      'Punish wounded soldiers',
      'Temporary holding area for casualties before evacuation',
      'Prisoner of war collection',
      'Equipment storage',
    ],
    correctIndex: 1,
    explanation: 'Casualty collection points temporarily hold casualties before further evacuation.',
    lawReference: 'ZDF Medical Evacuation Procedures',
    category: 'Medical Evacuation',
  },
  {
    id: 'med-drill-006',
    question: 'What is meant by "maintenance of essential services"?',
    options: [
      'Letting all services fail',
      'Ensuring critical civilian services continue during military operations',
      'Military-only services',
      'Destroying civilian infrastructure',
    ],
    correctIndex: 1,
    explanation: 'Essential services like water, electricity, and healthcare must be maintained during operations.',
    lawReference: 'ZDF Civil-Military Operations Manual',
    category: 'Service Maintenance',
  },
  {
    id: 'med-drill-007',
    question: 'What action should be taken when medical supplies are running critically low?',
    options: [
      'Continue normal operations',
      'Ignore the situation',
      'Ration supplies and request emergency resupply',
      'Take supplies from local civilians',
    ],
    correctIndex: 2,
    explanation: 'Critical supply situations require immediate rationing and resupply requests.',
    lawReference: 'ZDF Medical Supply Regulations',
    category: 'Supply Management',
  },
  {
    id: 'med-drill-008',
    question: 'What is the correct order of priority for medical evacuation?',
    options: [
      'Walking wounded, then serious, then critical',
      'Critical first, then serious, then walking wounded',
      'All equally, whoever arrives first',
      'Military personnel before civilians',
    ],
    correctIndex: 1,
    explanation: 'Critical cases are evacuated first, followed by serious, then walking wounded.',
    lawReference: 'ZDF Medical Evacuation Procedures',
    category: 'Medical Evacuation',
  },
];
