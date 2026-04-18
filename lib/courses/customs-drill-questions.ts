// Course-specific drill questions for military customs course
export interface CustomsDrillQuestion {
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

export const customsDrillQuestions: CustomsDrillQuestion[] = [
  // Army Customs and Etiquette
  {
    id: 'cust-drill-001',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the meaning of "First Post" in military tradition?',
    options: [
      'Signified that a patrol was sent out on quest',
      'The first position at a military ceremony',
      'The initial posting of a sentry',
      'A morning roll call signal'
    ],
    correctIndex: 0,
    explanation: 'First Post originated from medieval days when soldiers were sent to patrol the streets. First Post sounded to indicate patrol was being sent out - from "first" and "post" (quest).',
    lawReference: 'Army Customs - Historical Origins',
    category: 'Historical Customs',
  },
  {
    id: 'cust-drill-002',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the meaning of "Last Post" in military tradition?',
    options: [
      'Signaled that the patrol had returned from quest',
      'The final position at end of parade',
      'The last sentry position of the day',
      'An evening message signal'
    ],
    correctIndex: 0,
    explanation: 'Last Post sounded when the patrol returned from their quest - meaning the last post of the day.',
    lawReference: 'Army Customs - Historical Origins',
    category: 'Historical Customs',
  },
  {
    id: 'cust-drill-003',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What does draping the coffin with the national flag at a military funeral symbolize?',
    options: [
      'That the departed soldier died in service and the state accepts full responsibility for what was ordered',
      'That the family has requested military honours',
      'That the soldier was a citizen of the nation',
      'That the soldier achieved highest honours'
    ],
    correctIndex: 0,
    explanation: 'The national flag on the coffin symbolizes that the departed soldier/airman died in service and that the state accepts full responsibility for what was ordered.',
    lawReference: 'Military Funeral Honours - Flag Symbolism',
    category: 'Ceremonial',
  },
  {
    id: 'cust-drill-004',
    courseId: 'military-customs',
    type: 'recall',
    question: 'Why is the rifle reversed at military funerals?',
    options: [
      'It signifies the soldier departed that killing is a shame - barrel reversed acknowledges the soldier died without shame',
      'It is a ceremonial tradition only with no symbolic meaning',
      'It indicates the soldier was a combat veteran',
      'It represents the enemy the soldier fought against'
    ],
    correctIndex: 0,
    explanation: 'The reversed rifle signifies the soldier departed that killing is a shame. The reversed barrel is an acknowledgement that the soldier died without shame.',
    lawReference: 'Military Funeral Honours - Reversed Arms',
    category: 'Ceremonial',
  },
  {
    id: 'cust-drill-005',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is NOT acceptable regarding officers carrying umbrellas in uniform?',
    options: [
      'Carrying umbrella in uniform - it is not customary among officers',
      'Using umbrella to protect medals during rain',
      'Possessing an umbrella in civilian clothes',
      'Carrying umbrella when not on duty'
    ],
    correctIndex: 0,
    explanation: 'It is not accepted custom for officers to carry an umbrella when in uniform. Officers should turn appropriate orders regarding dress to ensure authorized clothing only.',
    lawReference: 'Dress Regulations - Umbrella Prohibition',
    category: 'Dress Regulations',
  },
  {
    id: 'cust-drill-006',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the rule about wearing sunglasses and gloves in uniform?',
    options: [
      'Non-service pattern sunglasses and gloves are not authorized during uniform, especially ceremonial occasions',
      'Sunglasses and gloves are always permitted in uniform',
      'Only senior officers can wear sunglasses in uniform',
      'Sunglasses and gloves are only for combat operations'
    ],
    correctIndex: 0,
    explanation: 'Wearing non-service pattern sunglasses and gloves while in uniform, especially on ceremonial occasions, is not authorized. Only authorized military clothing is permitted.',
    lawReference: 'Military Dress - Authorized Items',
    category: 'Dress Regulations',
  },
  {
    id: 'cust-drill-007',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the rule about wearing jewellery in officer uniform?',
    options: [
      'Officers in uniform should not wear jewellery',
      'Only wedding rings are permitted',
      'Any appropriate jewellery is allowed',
      'Only religious items are permitted'
    ],
    correctIndex: 0,
    explanation: 'Officers in uniform should not wear jewellery. Only items specifically authorized by dress regulations are permitted.',
    lawReference: 'Military Dress - Jewellery',
    category: 'Dress Regulations',
  },
  // Salutes and Courtesy
  {
    id: 'cust-drill-008',
    courseId: 'military-customs',
    type: 'recall',
    question: 'When marching three officers of equivalent rank together, where should the senior be positioned?',
    options: [
      'At the centre',
      'On the left',
      'On the right',
      'In front'
    ],
    correctIndex: 0,
    explanation: 'When three officers of equivalent rank march together, senior place of honour is at the centre. This is an ancient military custom.',
    lawReference: 'Military Courtesy - Senior Place of Honour',
    category: 'Precedence',
  },
  {
    id: 'cust-drill-009',
    courseId: 'military-customs',
    type: 'recall',
    question: 'In a right-hand drive vehicle, where should a commander sit?',
    options: [
      'Back left - to observe traffic and passengers',
      'Front passenger seat',
      'Back right',
      'Any seat is acceptable'
    ],
    correctIndex: 0,
    explanation: 'In a right-hand drive vehicle, the commander sits at the back left position. This allows observation of traffic and passengers while maintaining command position.',
    lawReference: 'Military Protocol - Vehicle Positioning',
    category: 'Precedence',
  },
  {
    id: 'cust-drill-010',
    courseId: 'military-customs',
    type: 'recall',
    question: 'When should salutes be exchanged in public places?',
    options: [
      'In public places like railway stations, cinemas, restaurants, and when national anthem is played',
      'Only during formal military ceremonies',
      'Only when in uniform and on duty',
      'Only when addressed by a superior officer'
    ],
    correctIndex: 0,
    explanation: 'Salutes are exchanged in public places such as railway stations, cinemas, restaurants. When national anthem plays, all military personnel should come to attention.',
    lawReference: 'Military Courtesy - Public Salutes',
    category: 'Saluting',
  },
  // Rank Origins
  {
    id: 'cust-drill-011',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the origin of the rank "Captain"?',
    options: [
      'From Latin word "capitaneus" meaning headman/chief',
      'From French word meaning second in command',
      'From Greek word meaning soldier',
      'From English word meaning cavalry leader'
    ],
    correctIndex: 0,
    explanation: 'Captain comes from Latin "capitaneus" meaning headman or chief. This rank was used to identify the leader of a group of soldiers.',
    lawReference: 'Rank History - Captain',
    category: 'Rank Origins',
  },
  {
    id: 'cust-drill-012',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the origin of the rank "Lieutenant"?',
    options: [
      'French: Lieu (place/position) + Tenant (holding) = holding position in absence of someone else',
      'Latin: Lite (light) +enant (soldier)',
      'Italian: Lega (league) + tenant (holding)',
      'German: Licht (light) +enant (soldier)'
    ],
    correctIndex: 0,
    explanation: 'Lieutenant comes from French: Lieu means place/position, Tenant means holding. Therefore Lieutenant means holding a position in absence of someone else.',
    lawReference: 'Rank History - Lieutenant',
    category: 'Rank Origins',
  },
  {
    id: 'cust-drill-013',
    courseId: 'military-customs',
    type: 'recall',
    question: 'Why was the rank of Warrant Officer originally introduced?',
    options: [
      'By a king to assist Captain with administration, specialized in training, tactics, team building, ceremonial, organizing and controlling',
      'To give senior NCOs higher pay than regular soldiers',
      'To replace the rank of Sergeant during wartime',
      'For ceremonial duties only in royal courts'
    ],
    correctIndex: 0,
    explanation: 'Warrant Officer was introduced by a king to assist Captain with administration because they were specialized in different fields such as training, tactics, team building, ceremonial, organizing and controlling others.',
    lawReference: 'Rank History - Warrant Officer',
    category: 'Rank Origins',
  },
  {
    id: 'cust-drill-014',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the origin of the rank "Sergeant"?',
    options: [
      'French/Latin meaning "to serve" - jack of trades for administration',
      'Italian meaning head of cavalry',
      'Greek meaning warrior elite',
      'German meaning soldier commander'
    ],
    correctIndex: 0,
    explanation: 'Sergeant comes from French/Latin meaning "to serve". They were considered the jack of trades for administration within military units.',
    lawReference: 'Rank History - Sergeant',
    category: 'Rank Origins',
  },
  {
    id: 'cust-drill-015',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the origin of the rank "Corporal"?',
    options: [
      'Italian "coparal" meaning head of a square block of soldiers',
      'Latin meaning commander of infantry',
      'French meaning cavalry leader',
      'Greek meaning soldier chief'
    ],
    correctIndex: 0,
    explanation: 'Corporal comes from Italian "coparal" meaning head of a square block of soldiers. It originally denoted the leader of a small unit formation.',
    lawReference: 'Rank History - Corporal',
    category: 'Rank Origins',
  },
  {
    id: 'cust-drill-016',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the origin of the rank "Lance Corporal"?',
    options: [
      'Italian "pesades" meaning broken spear',
      'French meaning acting corporal',
      'Latin meaning junior officer',
      'German meaning cavalry soldier'
    ],
    correctIndex: 0,
    explanation: 'Lance Corporal comes from Italian "pesades" meaning broken spear. This rank historically indicated a soldier who had "broken" through to a higher position.',
    lawReference: 'Rank History - Lance Corporal',
    category: 'Rank Origins',
  },
  {
    id: 'cust-drill-017',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the origin of the rank "2nd Lieutenant" / "Ensign"?',
    options: [
      'French "insignia" - found in English under Calvary company, duty to carry flag',
      'Latin meaning second soldier',
      'Greek meaning flag bearer',
      'Italian meaning third in command'
    ],
    correctIndex: 0,
    explanation: "2nd Lieutenant is from rank Ensign, French word from insignia, meaning the officer's second in the Calvary company whose duty was to carry the flag.",
    lawReference: 'Rank History - 2nd Lieutenant',
    category: 'Rank Origins',
  },
  {
    id: 'cust-drill-018',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What was the origin of the rank "Field Marshal"?',
    options: [
      'When armies were developed, field (army) granted power by ruler - hence Field Marshal',
      'A medieval knight who commanded the cavalry',
      'An ancient Roman military title',
      'A British colonial rank'
    ],
    correctIndex: 0,
    explanation: 'When armies were developed in the field, the ruler granted power to a General, hence the origin of Field Marshal. It represents the highest military authority in the field.',
    lawReference: 'Rank History - Field Marshal',
    category: 'Rank Origins',
  },
  // Military Customs - General
  {
    id: 'cust-drill-019',
    courseId: 'military-customs',
    type: 'recall',
    question: 'Why is military courtesy important in the mess?',
    options: [
      'Mess is still a military environment where courtesy continues; officers must take personal pride in adhering to customs',
      'It is required by strict military regulations with punishment',
      'Only important during official inspections',
      'It is optional based on personal preference'
    ],
    correctIndex: 0,
    explanation: 'Mess customs and traditions instil loyalty and cooperation. Officers must take personal pride in adhering to mess customs no matter how they may appear. The social life in a station revolves around the officer\'s mess.',
    lawReference: "Officer's Mess - Customs Importance",
    category: 'Mess Protocol',
  },
  {
    id: 'cust-drill-020',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What should an officer do when posted to a new regiment or visiting a mess?',
    options: [
      'Ascertain all customs and dress regulations peculiar to that mess before attending',
      'Wait to be briefed by the mess secretary on arrival',
      'Follow what other junior officers do without questioning',
      'Only need to know customs if staying more than 6 months'
    ],
    correctIndex: 0,
    explanation: 'An officer on posting or attachment to a regiment, or a guest invited to a mess function, should ascertain all he can about the customs peculiar to that mess, and of no less importance, the dress regulations observed in the mess.',
    lawReference: 'Mess Protocol - New Officer Procedure',
    category: 'Mess Protocol',
  },
  // RSM Protocol
  {
    id: 'cust-drill-021',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the key privilege of the Regimental Sergeant Major regarding access to the Commander?',
    options: [
      'The RSM shall never wait and has immediate access to the Commander',
      'The RSM must make an appointment like everyone else',
      'The RSM can enter any office without permission',
      'The RSM only has access during official hours'
    ],
    correctIndex: 0,
    explanation: 'The RSM holds unique status and shall never wait. The RSM has immediate access to the Commander as the principal enlisted advisor on unit matters.',
    lawReference: 'Military Protocol - RSM Status',
    category: 'OFFR-NCO Relations',
  },
  {
    id: 'cust-drill-022',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What is the role of the RSM in the battalion command structure?',
    options: [
      'Commander\'s principal advisor on enlisted matters, keeps commander informed, assists in screening 90% of soldier problems',
      'Handles all disciplinary matters independently',
      'Manages all administrative paperwork for the battalion',
      'Commands all NCOs during ceremonial events only'
    ],
    correctIndex: 0,
    explanation: 'The RSM is the Commander\'s principal advisor on enlisted matters. The RSM keeps the commander informed of all enlisted matters and assists in screening cases - about 90% of all problems go through the RSM.',
    lawReference: 'RSM Role and Responsibilities',
    category: 'OFFR-NCO Relations',
  },
  // General Military Conduct
  {
    id: 'cust-drill-023',
    courseId: 'military-customs',
    type: 'recall',
    question: 'What should determine the personal relationship between a commander and the RSM?',
    options: [
      'Open confidence between them, sharing views on all matters concerning the command',
      'Strict formality to maintain command distance',
      'The RSM should report only through formal written channels',
      'Personal friendship outside work hours'
    ],
    correctIndex: 0,
    explanation: 'There should be good relationship, open confidence, and shared views between the Battalion Commander and RSM on all matters concerning the command.',
    lawReference: 'Command Structure - Commander/RSM Relationship',
    category: 'OFFR-NCO Relations',
  },
  {
    id: 'cust-drill-024',
    courseId: 'military-customs',
    type: 'recall',
    question: 'Why are good, capable NCOs important to an army?',
    options: [
      'They form the strong backbone of the army - Company Commanders should know NCOs\' performance is a reflection of their efficiency',
      'They are mainly important for ceremonial duties',
      'They are being replaced by junior officers in modern armies',
      'They primarily handle paperwork and administration'
    ],
    correctIndex: 0,
    explanation: 'Good, capable NCOs form a strong backbone of the army. Company Commanders should know that NCOs\' performance is a reflection of their efficiency.',
    lawReference: 'NCO Importance in Military Structure',
    category: 'OFFR-NCO Relations',
  },
  {
    id: 'cust-drill-025',
    courseId: 'military-customs',
    type: 'recall',
    question: 'How should a leader respond when a subordinate needs personal support?',
    options: [
      'Play games with them, share their hardships, visit them when wounded in hospital, remember there is no substitute for hard work and be fair',
      'Delegate all welfare matters to the unit welfare officer',
      'Only help during official working hours',
      'Focus only on mission completion regardless of personal circumstances'
    ],
    correctIndex: 0,
    explanation: 'Leaders should: play games with subordinates, share their hardships, visit them when wounded in hospital, and remember there is no substitute for hard work. Fairness and consistency are essential.',
    lawReference: 'Military Leadership - Personal Welfare Engagement',
    category: 'Leadership Conduct',
  },
];

export default customsDrillQuestions;