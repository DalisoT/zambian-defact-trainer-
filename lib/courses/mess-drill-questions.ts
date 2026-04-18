// Course-specific drill questions extend the base DrillQuestion interface
export interface CourseDrillQuestion {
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

export const messDrillQuestions: CourseDrillQuestion[] = [
  // Mess Functions
  {
    id: 'mess-drill-001',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What are the TWO portraits that should be displayed in a military mess?',
    options: [
      'The Commander-in-Chief and the Army Commander',
      'The President and the Minister of Defence',
      'The Battalion Commander and the RSM',
      'The founding father and current commander'
    ],
    correctIndex: 0,
    explanation: 'The mess should display two portraits - the Commander-in-Chief on the right of the Army Commander\'s portrait. This tradition honors the chain of command.',
    lawReference: 'Military Mess Traditions - Portrait Display',
    category: 'Mess Functions',
  },
  {
    id: 'mess-drill-002',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'Which boards must be displayed in a military mess?',
    options: [
      'Menu Board, Commanders Roll, Notice Board, Location Board, General Board',
      'Duty Roster, Training Schedule, Pay Board, Equipment Register',
      'NOK Register, Medical Record, Leave Book, Mess Rules',
      'War Stories, Battle Honours, Unit History, Memorial Board'
    ],
    correctIndex: 0,
    explanation: 'A mess must have five boards: Menu Board, Commanders Roll, Notice Board, Location Board, and General Board for information display.',
    lawReference: 'Mess Functions - Required Boards',
    category: 'Mess Functions',
  },
  {
    id: 'mess-drill-003',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What is the composition of a military mess?',
    options: [
      'Bar, Lounge, Kitchen, Dining Room, Toilets, Parlor, Sleeping quarters, Portraits, Games, PMC and Committee',
      'Office, Store, Guard room, Parade ground, Canteen',
      'Classroom, Library, Gymnasium, Medical station, Chapel',
      'Workshop, Armory, Vehicle shed, Equipment room, Messengers room'
    ],
    correctIndex: 0,
    explanation: 'A military mess comprises: Bar, Lounge, Kitchen, Dining Room, Toilets, Parlor, Sleeping quarters, Portraits, Mess games, and PMC/Committee members.',
    lawReference: 'Military Training Establishment of Zambia - Mess Composition',
    category: 'Mess Functions',
  },
  // Mess Etiquette
  {
    id: 'mess-drill-004',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What does RSVP mean?',
    options: [
      '"Répondez s\'il vous plaît" - Please respond',
      '"Ready Soon Very Promptly" - Emergency response',
      '"Regimental Service Very Professional" - Official protocol',
      '"Reciprocal Special Visiting Permission" - Guest regulation'
    ],
    correctIndex: 0,
    explanation: 'RSVP stands for the French phrase "Répondez s\'il vous plaît" meaning "Please respond". It is essential for mess dinner planning.',
    lawReference: 'Mess Etiquette - RSVP Protocol',
    category: 'Mess Etiquette',
  },
  {
    id: 'mess-drill-005',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What is the status of attendance at mess dinners?',
    options: [
      'Compulsory except for members excused by the CO - it is considered a parade',
      'Optional but encouraged for all mess members',
      'Only required for officers below Captain rank',
      'Only mandatory during operational periods'
    ],
    correctIndex: 0,
    explanation: 'By custom and tradition, mess dinners are considered a parade, making attendance compulsory except for members officially excused by the Commanding Officer.',
    lawReference: 'Mess Etiquette - Attendance Requirements',
    category: 'Mess Etiquette',
  },
  {
    id: 'mess-drill-006',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'Who is responsible for discipline in the mess?',
    options: [
      'The senior officer present',
      'The PMC (President Mess Committee)',
      'The Regimental Sergeant Major',
      'The Mess Secretary'
    ],
    correctIndex: 0,
    explanation: 'The senior officer present is responsible for the maintenance of discipline in the mess at all times.',
    lawReference: 'Mess Committee Constitution - Discipline',
    category: 'Mess Management',
  },
  // Mess Committee
  {
    id: 'mess-drill-007',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'Who are the honorary members of a military mess?',
    options: [
      'The Republican President (Commander-in-Chief), Permanent Secretary Defence, Regular officers of ZDF, Regular officers of Home Guard, Officers of Zambia National Service',
      'All retired officers regardless of service',
      'All civilian government officials',
      'All visiting foreign military officers'
    ],
    correctIndex: 0,
    explanation: 'Honorary members include the Commander-in-Chief, Permanent Secretary Defence, regular ZDF officers, Home Guard officers, and ZNS officers.',
    lawReference: 'Mess Committee - Honorary Membership',
    category: 'Mess Management',
  },
  {
    id: 'mess-drill-008',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What are the positions in the Mess Committee?',
    options: [
      'President (PMC), Secretary, Treasurer, Wines member, Messing member, House member, Gardens member, Entertainment member',
      'Chairman, Vice Chairman, Financial Secretary, PRO, Organizer, Caterer',
      'Commanding Officer, Executive Officer, Quartermaster, Training Officer, Adjutant',
      'Team Leader, Deputy Team Leader, Secretary, Treasurer, Welfare Officer'
    ],
    correctIndex: 0,
    explanation: 'The Mess Committee consists of President (PMC), Secretary, Treasurer, Wines member, Messing member, House member, Gardens member, and Entertainment member.',
    lawReference: 'Mess Committee Constitution',
    category: 'Mess Management',
  },
  {
    id: 'mess-drill-009',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What is the duty of the Mess Treasurer?',
    options: [
      'Maintain the mess account (AB 395), ensure cash, cheque books, paying in books and receipts are properly maintained',
      'Organize sports and recreational activities for mess members',
      'Manage the kitchen and dining arrangements',
      'Coordinate entertainment events and guest speakers'
    ],
    correctIndex: 0,
    explanation: 'The Mess Treasurer maintains the mess account (AB 395) and ensures all financial records and resources are properly kept.',
    lawReference: 'Mess Committee Duties - Treasurer',
    category: 'Mess Management',
  },
  {
    id: 'mess-drill-010',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'Which two Mess Committee positions are normally required to be living-in offices?',
    options: [
      'The Messing member and the House member',
      'The President and the Secretary',
      'The Treasurer and the Wines member',
      'The Entertainment member and the Gardens member'
    ],
    correctIndex: 0,
    explanation: 'The Messing member and the House member are normally required to be living-in office to ensure daily mess management.',
    lawReference: 'Mess Committee Constitution - Living-in Requirements',
    category: 'Mess Management',
  },
  // Officer-NCO Relationship
  {
    id: 'mess-drill-011',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'According to Samuel P. Huntington, what distinguishes officers from enlisted personnel?',
    options: [
      'Officers have intellectual skills and professional responsibility; other ranks specialize in application of violence not management of violence',
      'Officers are physically stronger than enlisted personnel',
      'Officers have longer service tenure',
      'Officers have more combat experience'
    ],
    correctIndex: 0,
    explanation: 'Huntington describes officers as having intellectual skills and professional responsibility, while other ranks specialize in the application of violence, not its management.',
    lawReference: 'Military Social Science - Officer-Enlisted Distinction',
    category: 'OFFR-NCO Relations',
  },
  {
    id: 'mess-drill-012',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What is the role of officers in an organizational structure?',
    options: [
      'Conceive, perceive, make decisions, plan, direct/motivate, control and coordinate execution to achieve military goals',
      'Physically execute plans formulated by others',
      'Maintain equipment and conduct repairs',
      'Provide medical and administrative support'
    ],
    correctIndex: 0,
    explanation: 'Officers perform brain work: conceiving, deciding, planning, directing, controlling and coordinating execution to achieve military goals.',
    lawReference: 'Organizational Command Structure',
    category: 'OFFR-NCO Relations',
  },
  {
    id: 'mess-drill-013',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What is the purpose of an Officer\'s Mess?',
    options: [
      'To promote cordiality, comradeship and esprit-de-corps; a home to all officers, particularly living-in officers',
      'To conduct military trials and courts-martial',
      'To store weapons and ammunition securely',
      'To train junior officers in drill and ceremony'
    ],
    correctIndex: 0,
    explanation: 'The Officer\'s Mess promotes cordiality, comradeship and esprit-de-corps. It serves as a home to officers, especially those who eat their meals there.',
    lawReference: 'Officer\'s Mess - General Purpose',
    category: 'OFFR-NCO Relations',
  },
  {
    id: 'mess-drill-014',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What is the role of the Regimental Sergeant Major (RSM)?',
    options: [
      'RSM is the commander\'s principal advisor on enlisted matters, keeps commander informed, assists screening cases, and should be vigorous, experienced, dedicated and have moral courage',
      'RSM is primarily a ceremonial position for parade purposes only',
      'RSM handles all administrative paperwork for the battalion',
      'RSM commands all NCOs in the absence of officers'
    ],
    correctIndex: 0,
    explanation: 'The RSM is the Commander\'s principal advisor on enlisted matters, keeping the commander informed and assisting with screening cases. The RSM should be vigorous, experienced, dedicated, selfless with personal integrity and moral courage.',
    lawReference: 'Battalion Commander and RSM Relationship',
    category: 'OFFR-NCO Relations',
  },
  {
    id: 'mess-drill-015',
    courseId: 'mess-etiquette',
    type: 'recall',
    question: 'What should determine the personal relationship between a commander and the RSM?',
    options: [
      'Open confidence between them, sharing views on all matters concerning the command',
      'Strict formality and minimal personal interaction',
      'Complete separation of duties with no overlap',
      'The RSM should only communicate through formal written channels'
    ],
    correctIndex: 0,
    explanation: 'There should be open confidence between the commander and RSM, with shared views on all matters concerning the command.',
    lawReference: 'OFFR-NCO Relationship - Commander/RSM',
    category: 'OFFR-NCO Relations',
  },
];

export default messDrillQuestions;