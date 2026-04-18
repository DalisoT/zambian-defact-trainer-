// Course lessons - study materials before completing scenarios
// Each lesson is a chapter with content that users must read through

export interface LessonChapter {
  id: string;
  title: string;
  content: string;
  order: number;
}

export interface CourseLesson {
  courseId: string;
  title: string;
  description: string;
  chapters: LessonChapter[];
}

export const defenceActLessons: CourseLesson = {
  courseId: 'defence-act',
  title: 'Zambia Defence Act - Study Guide',
  description: 'Master the legal framework governing the Zambia Defence Force',
  chapters: [
    {
      id: 'da-ch1',
      title: 'Introduction to Military Law',
      order: 1,
      content: `Military law is the legal framework that governs the conduct of armed forces personnel. In Zambia, the Zambia Defence Act (Chapter 460) serves as the primary legislation regulating military discipline, conduct, and the administration of justice within the Defence Force.

The Defence Act establishes the legal basis for military command, discipline, and the powers of officers in relation to their subordinates. Every soldier and officer must understand that military law operates alongside civilian law but with distinct provisions appropriate to military service.

Key principles of military law include:
• Subordination to lawful authority
• Discipline and good order
• Accountability for actions
• Protection of military interests

Military law differs from civilian law in several important ways:
• It governs conduct at all times, not just during duty hours
• It imposes obligations beyond those in civilian society
• It provides for rapid administration of justice in operational contexts
• It recognizes the chain of command as the foundation of military effectiveness`,
    },
    {
      id: 'da-ch2',
      title: 'The Chain of Command and Authority',
      order: 2,
      content: `The chain of command is the backbone of military organization. It represents the formal line of authority through which orders are communicated and responsibility is exercised.

Understanding the chain of command is essential because:

1. LAWFUL COMMANDS: Every soldier must understand what constitutes a lawful command. A lawful command is one that:
   - Is given by a superior officer within their authority
   - Does not require the recipient to commit an illegal act
   - Is related to military duty

2. DISCIPLINARY POWERS: Different ranks have different disciplinary powers. These are defined in the Defence Act and include:
   - Power to award minor punishments
   - Power to convene summary trials
   - Power to refer matters to higher authority

3. RESPONSIBILITY: With authority comes responsibility. Officers are accountable for:
   - The actions of their subordinates
   - Proper use of command authority
   - Maintenance of discipline within their command

4. DELEGATION: Authority may be delegated to subordinates for specific purposes, but accountability remains with the delegating officer.

Remember: The chain of command must be respected at all times. Challenges to authority should be made through proper channels, never publicly or in a manner that undermines discipline.`,
    },
    {
      id: 'da-ch3',
      title: 'Offences Against Military Discipline',
      order: 3,
      content: `The Defence Act specifies numerous offences that are unique to military service. Understanding these offences is essential for maintaining discipline and avoiding misconduct.

MAJOR OFFENCES include:

1. DISOBEDIENCE TO LAWFUL COMMANDS (Section 27)
   - Willful disregard of a lawful order
   - Refusal to perform a duty
   - Questioning orders in a manner that undermines authority
   Penalty: Imprisonment up to 2 years

2. INSUBORDINATION (Section 39)
   - Using threatening language to a superior
   - Insulting behavior toward a superior
   - Resistance to a superior in execution of duty
   Penalty: Imprisonment up to 2 years

3. DESERTION (Section 42)
   - Abandoning duty without permission
   - Remaining absent with intent to avoid service
   Penalty: Imprisonment up to 2 years

4. ABSENCE WITHOUT LEAVE (Section 43)
   - Failing to report for duty
   - Overstaying leave
   Penalty: May result in reduction in rank

5. MUTINY (Section 38)
   - Collective refusal to obey orders
   - Use of violence against superior officers
   Penalty: Death or imprisonment

6. DRUNKENNESS ON DUTY (Section 48)
   - Being under influence of alcohol while performing duties
   Penalty: Imprisonment up to 1 year

7. CONDUCT TO PREJUDICE OF GOOD ORDER (Section 40)
   - Any act or omission that undermines discipline
   This is a broad offense covering many situations

Prevention is better than cure. Know the offences and avoid them.`,
    },
    {
      id: 'da-ch4',
      title: 'Rights and Obligations of Servicemen',
      order: 4,
      content: `Every member of the Zambia Defence Force has both rights and obligations. Understanding these helps maintain proper conduct and protects you from injustice.

YOUR OBLIGATIONS include:
• Obedience to lawful commands
• Maintaining discipline
• Proper execution of duties
• Respect for superiors and subordinates
• Protection of military secrets
• Proper use of military equipment
• Reporting for duty as ordered
• Maintaining physical fitness
• Continuous professional development

YOUR RIGHTS include:
• Fair treatment under military law
• Protection from unlawful punishment
• Opportunity to be heard before disciplinary action
• Access to legal advice
• Proper record keeping of disciplinary proceedings
• Medical care and welfare support
• Leave entitlements as regulated
• Proper equipment and resources for duties

IMPORTANT: Rights come with responsibilities. Exercise your rights properly and fulfill your obligations honestly.

If you believe your rights are being violated:
1. Report to your immediate superior
2. If unresolved, escalate through the chain of command
3. Request legal assistance from the Judge Advocate General's office
4. You may also petition the Defence Council

Remember: The military justice system is designed to be fair while maintaining discipline. Cooperate with investigations and seek proper guidance when unsure.`,
    },
    {
      id: 'da-ch5',
      title: 'Procedures and Court Martial',
      order: 5,
      content: `When serious offences are alleged, the military justice system provides for proper adjudication through courts-martial or other military tribunals.

COURTS-MARTIAL TYPES:

1. DISTRICT COURTS-MARTIAL
   - For less serious offences
   - Composed of 3 officers or 1 officer and 2 soldiers
   - Maximum punishment: 2 years imprisonment

2. GENERAL COURTS-MARTIAL
   - For serious offences including mutiny, desertion
   - Composed of not less than 5 officers
   - Can impose any punishment including death

3. SUMMARY appeal COURT
   - Hears appeals from summary authorities
   - Ensures fair application of military law

KEY RIGHTS DURING TRIAL:
• Right to know the specific charges
• Right to be represented (for serious offences)
• Right to present defense
• Right to call witnesses
• Right to challenge evidence
• Right to appeal verdicts

DISCIPLINARY PROCEDURES:
1. Investigation of allegation
2. Preferral of charges
3. Command consultation
4. Trial or summary punishment
5. Recording of findings
6. Appeal if dissatisfied

For minor offences, commanding officers may award summary punishment including:
• Extra duties
• Confinement to camp
• Restriction of privileges
• Stoppage of leave

For serious offences, the matter must be referred to the appropriate court-martial.

Professional conduct and adherence to regulations will keep you clear of these proceedings.`,
    },
  ],
};

export const militaryCustomsLessons: CourseLesson = {
  courseId: 'military-customs',
  title: 'Military Customs & Courtesies',
  description: 'Learn the traditions, protocols and courtesies of military life',
  chapters: [
    {
      id: 'mc-ch1',
      title: 'The History and Purpose of Military Customs',
      order: 1,
      content: `Military customs and courtesies are the traditions, conventions, and practices that have developed over centuries of military service. They are not mere formality but serve essential purposes in military organization.

WHY CUSTOMS MATTER:

1. DISCIPLINE: Customs reinforce discipline by requiring certain behaviors that develop self-control and respect for authority.

2. ESPRIT DE CORPS: Unique customs create shared identity and pride among military personnel. They remind us we are part of something larger than ourselves.

3. CHAIN OF COMMAND: Courtesies visually demonstrate the hierarchical structure necessary for effective command.

4. PROFESSIONALISM: Customs distinguish military professionals from civilians. They remind us of the serious nature of our role.

5. UNIT COHESION: Shared customs create bonds between soldiers who serve together.

ORIGINS:
Many military customs originated from practical necessities that evolved into traditions:
• Saluting evolved from medieval knights lifting visors to identify themselves
• Standing when an officer enters a room shows readiness to be inspected
• Night watches were announced with drum beats showing vigilance

KEY CUSTOM PRINCIPLES:
• Always show respect to seniors regardless of personal feelings
• Customs apply even when off-duty when identifiable as military
• Proper conduct reflects on your unit and the service
• Teaching customs to juniors is part of leadership

Understanding why we do things is as important as knowing how to do them. These customs connect us to generations of soldiers who have served before us.`,
    },
    {
      id: 'mc-ch2',
      title: 'Saluting - The Foundation of Military Courtesy',
      order: 2,
      content: `Saluting is the most recognized military courtesy. It is a sign of mutual respect between soldiers and acknowledgment of the chain of command.

WHEN TO SALUTE:
• When you meet an officer of higher rank
• When you are addressed by an officer
• During formal ceremonies
• When the national anthem is played
• When you pass close to an officer's office
• When rendering reports to superiors

WHO SALUTES WHOM:
• Subordinate initiates salute to superior
• Junior rank salutes senior rank
• Soldiers salute all officers regardless of arm/service
• Officers return salutes from subordinates

HOW TO SALUTE:
1. Come to attention (stand straight)
2. Raise right handsmartly with fingers extended
3. Upper arm horizontal, forearm at 45 degrees
4. Hand palm facing down, fingers together
5. Look at the person saluted
6. Hold the salute until acknowledged or until you pass
7. Drop hand smoothly to natural position

SPECIAL SITUATIONS:
• Indoors: Do not salute unless reporting to an officer
• In vehicles: Acknowledge by sitting properly, do not salute
• At work: Salute if the officer speaks to you directly
• During training: Follow the training commander's guidance
• Off duty: Continue courtesy if in uniform or identifiable as military

REMEMBER: A salute is a greeting between professionals. It shows respect for the uniform and the responsibilities that come with rank. Never regard it as beneath you or as meaningless ritual.

Practice makes perfect. Salute crisply and with confidence.`,
    },
    {
      id: 'mc-ch3',
      title: 'Rank, Precedence and Forms of Address',
      order: 3,
      content: `Understanding rank and precedence is fundamental to military courtesy. Proper use of titles and recognition of seniority maintains order.

ENLISTED RANKS - Zambia Army:
• Private (PVT) - Most junior
• Lance Corporal (LCPL) - First promotion
• Corporal (CPL) - Section commander
• Sergeant (SGT) - Platoon sergeant
• Staff Sergeant (SSGT) - Company sergeant
• Warrant Officer Class II (WOII) - Senior NCO
• Warrant Officer Class I (WOI) - Senior most warrant officer
• Sergeant Major (SGM) - Principal NCO advisor

OFFICER RANKS:
• Second Lieutenant (2LT) - Most junior commissioned
• Lieutenant (LT) - Platoon commander
• Captain (CPT) - Company commander
• Major (MAJ) - Battalion staff
• Lieutenant Colonel (LTC) - Battalion commander
• Colonel (COL) - Brigade commander
• Brigadier (BRIG) - Formation commander
• Major General (MGEN) - Division commander

PRECEDENCE IN FORMATION:
When marching together:
• Senior in centre when three abreast
• Senior at right when two abreast
• Senior at back when in single file

IN VEHICLES (Right-hand drive):
• Commander at back left (best observation)
• Senior passenger at front right
• Others arranged by seniority

FORMS OF ADDRESS:
• Officers: Use rank (e.g., "Sir", "Ma'am", "Captain")
• NCOs: Use rank and surname (e.g., "Sergeant Tembo")
• Warrant Officers: Use "Mr." or rank (e.g., "Mr. Banda" or "WO1")
• Never use first names with seniors
• With juniors, use surnames only

COMMON ERRORS TO AVOID:
• Using incorrect titles
• Addressing seniors by first name
• Confusing ranks of different services
• Forgetting precedence in seating or formation`,
    },
    {
      id: 'mc-ch4',
      title: 'Dress and Appearance Regulations',
      order: 4,
      content: `Military dress is not merely clothing - it represents the institution and the nation. Proper dress and grooming standards are essential to military professionalism.

GENERAL PRINCIPLES:
• Uniform must be clean, pressed, and serviceable
• Badges and insignia must be properly worn
• Hair must be neat and in accordance with regulations
• Footwear must be polished
• Medals and decorations must be correctly worn

COMMON DRESS ERRORS:
• Improper wear of medals or badges
• Unpolished footwear
• Untucked shirt or blouse
• Missing rank insignia
• Unauthorized items visible (jewelry, watches)

OFFICER-SPECIFIC RULES:
• Umbrellas not carried in uniform
• Officers do not smoke while walking in public
• Cap must be properly worn (not tilted)
• Medals worn only on designated occasions

SPECIAL CIRCUMSTANCES:
• Mess dress: Formal occasions, dining-in nights
• Battle dress: Training, operational duties
• Working dress: Daily duties, administration
• Civilian clothing: Off-duty only, never when identifiable

GROOMING STANDARDS:
• Hair neat and not below collar
• Sideburns not below ear level
• Clean-shaven or neatly trimmed beard
• No extreme hairstyles or colors
• Nails clean and trimmed

REMEMBER: Your appearance reflects on the entire Defence Force. A well-presented soldier projects confidence and professionalism. Take pride in your uniform.`,
    },
    {
      id: 'mc-ch5',
      title: 'The Sergeant Major - Special Position and Privileges',
      order: 5,
      content: `The Sergeant Major holds a unique position in military hierarchy. Understanding this special role is essential to proper conduct.

RSM/PRINCIPAL NCO POSITION:
The Regimental Sergeant Major (RSM) is the senior enlisted advisor to the Commander. This position carries special privileges and responsibilities.

KEY PRIVILEGES:
• Immediate access to the Commander
• The RSM NEVER waits - always announced immediately
• RSM sits at the Commander's table during formal functions
• RSM is the first to enter and last to leave ceremonies
• RSM receives guards and sentries from commanding officers

DUTIES:
• Maintain discipline and smartness of troops
• Advise Commander on enlisted matters
• Transmit commands and maintain chain of command
• Ensure regulations are observed
• Mentor junior NCOs and soldiers

WHEN DEALING WITH RSM:
• Address formally as "Sergeant Major" or "RSM"
• Stand when RSM enters the office
• Offer immediate attention when RSM requires something
• RSM represents the Commander's standards - show appropriate respect

WHY THE RSM NEVER WAITS:
This tradition recognizes that the RSM is the vital link between commander and troops. Delaying the RSM delays the chain of command and affects unit efficiency. It is one of the most serious protocol breaches to make the RSM wait.

OTHER SENIOR NCOs:
Similar courtesies extend to:
• Company Sergeant Major
• Battalion Sergeant Major
• Warrant Officers Class I and II

Showing respect to senior NCOs is not just protocol - it recognizes the experience and knowledge they bring to the organization.

LEARN FROM SENIOR NCOs: Their knowledge and experience are invaluable. Show appropriate respect and seek their guidance.`,
    },
  ],
};

export const messEtiquetteLessons: CourseLesson = {
  courseId: 'mess-etiquette',
  title: 'Mess & Military Etiquette',
  description: 'Master the customs of the military mess and social situations',
  chapters: [
    {
      id: 'me-ch1',
      title: 'Understanding the Military Mess',
      order: 1,
      content: `The military mess is more than a dining facility - it is a social institution that serves important professional and social functions.

PURPOSE OF THE MESS:
• Provides opportunity for officers/NCOs to socialize
• Reinforces bonds between members of the unit
• Maintains military traditions and courtesies
• Offers formal setting to develop social skills
• Creates sense of belonging and identity

MESS ETIQUETTE BASICS:
• Always show proper courtesy in the mess
• Greet seniors when entering and leaving
• Use proper table manners
• Participate in mess functions when possible
• Maintain dignified conversation

THE OFFICERS' MESS vs OTHER MESSES:
• Officers' Mess: Formal environment with specific protocols
• Sergeants' Mess: Professional but less formal than officers'
• Junior Ranks Mess: More relaxed social atmosphere

KEY DIFFERENCES:
• Dress codes vary by mess type
• Social protocols differ
• Subject matter of conversation appropriate to level
• More formality in officers' mess

Remember: The mess is still a military environment. While social obligations are relaxed compared to duty, military courtesy and professional behavior remain essential. What you say and do in the mess reflects on your professionalism.`,
    },
    {
      id: 'me-ch2',
      title: 'Seating and Protocol in the Mess',
      order: 2,
      content: `Proper seating arrangement in the mess reflects military hierarchy and ensures proper protocol is observed.

GENERAL PRINCIPLES:
• Seniors are always given preference
• Seating may be assigned by seniority for formal dinners
• Guests of honor are seated at the right of the host
• Your position at table reflects your rank

FORMAL DINNER SEATING:
• President (host) at head of table
• Guest of honor at president's right
• Second senior officer at president's left
• Others seated by seniority, alternating sides
• Most junior at foot of table

INFORMAL MESS MEALS:
• Find appropriate seat - don't assume senior positions
• Stand when seniors approach the table
• Remain standing until senior is seated
• Wait for senior to begin eating before you start

DO'S AND DON'TS:
• DO wait for senior to be seated before sitting
• DO remain standing when senior enters
• DO address seniors properly during meals
• DON'T start eating before senior begins
• DON'T leave table without excuse and permission
• DON'T engage in loud or controversial conversation

MESS SERVERS (Messengers):
• Treat mess staff with courtesy and respect
• Ring bell or wait for attention - don't shout
• Request items politely
• Thank staff after meals

Remember: The mess is where military social skills are developed and refined. Proper conduct here demonstrates your understanding of military professionalism.`,
    },
    {
      id: 'me-ch3',
      title: 'Formal Mess Functions and Dining-In',
      order: 3,
      content: `Formal mess functions, particularly dining-in nights, are important traditions that all officers and senior NCOs should understand and participate in.

WHAT IS A DINING-IN?
A dining-in is a formal dinner held in the mess. It combines military ceremony with social dining. It is a privileged occasion reserved for members and their guests.

ATTENDANCE:
• Mess members are expected to attend
• Dress is formal (mess dress or designated uniform)
• Non-attendance without cause may be noted

THE COCKTAIL HOUR:
• Mix and socialize before dinner
• Appropriate to discuss professional matters
• Keep conversation dignified

THE DINING-IN PROCEDURE:
1. President calls members to order
2. Grace is said (often military themed)
3. Toasts are proposed in correct order:
   - The State/The President
   - The Defence Force
   - The Formation/Unit
   - Absent members
   - Ladies (in some messes)
4. Dinner is served
5. After dinner, port is passed
6. Loyalty songs may be sung
7. President declares "Good night"

PROPER BEHAVIOR:
• Always stand for toasts
• Remove headwear indoors (unless armed)
• Keep conversation at appropriate level
• Don't leave without permission from president
• Mobile phones must be silent

CORRECT TOAST ORDER:
The correct sequence of toasts must be observed. If in doubt, wait for the President to initiate.

GUESTS:
• Must be formally introduced
• Should be shown proper courtesy
• Can be invited to propose a toast (with permission)

These functions preserve military tradition and build unit cohesion. Take them seriously and participate fully.`,
    },
    {
      id: 'me-ch4',
      title: 'Communication and Interaction in Military Society',
      order: 4,
      content: `How you communicate and interact with others in the military, especially across ranks, is essential to professional success.

OFFICER-NCO RELATIONSHIP:
• Officers command, NCOs execute
• Mutual respect is essential
• NCOs translate officer intent into action
• Officers should consult NCOs for practical wisdom
• Regular professional interaction strengthens unit

GENERAL RULES:
• Always address seniors with proper titles
• Report through proper channels
• Don't bypass the chain of command unnecessarily
• Be clear and direct in communication
• Listen more than you speak with seniors

INFORMAL INTERACTION:
• Some relaxation of protocol is appropriate off-duty
• Social functions allow more casual interaction
• Knowing when to be formal and when relaxed is wisdom
• Never lose sight of rank relationships even when relaxed

CONVERSATION GUIDELINES:
• Avoid gossip about colleagues
• Don't discuss confidential matters
• Keep opinions professional
• Be supportive of unit morale
• Criticize in private, praise in public

HANDLING DISAGREEMENTS:
• With seniors: Respectfully present views, accept decision
• With peers: Professional discussion, find consensus
• With subordinates: Listen to views, explain decisions

WRITTEN COMMUNICATION:
• Use proper military format
• Address seniors with correct titles
• Be clear and concise
• Follow letter-writing protocols

INTERPERSONAL SKILLS:
These are learned and improved over time. Every interaction is an opportunity to build professional relationships. Invest in developing yours.`,
    },
  ],
};

export const leadershipLessons: CourseLesson = {
  courseId: 'leadership',
  title: 'Military Leadership',
  description: 'Develop essential leadership skills for commanding soldiers',
  chapters: [
    {
      id: 'ld-ch1',
      title: 'Foundations of Military Leadership',
      order: 1,
      content: `Military leadership is the backbone of military effectiveness. It is the art and science of influencing people to accomplish the mission.

WHAT IS LEADERSHIP?
Leadership is the process of providing direction, implementing plans, and motivating people to achieve objectives. In the military context, it means:

• Setting the example through personal conduct
• Making sound decisions under pressure
• Caring for the welfare of subordinates
• Maintaining discipline and standards
• Accomplishing the mission

LEADERSHIP PRINCIPLES:

1. KNOW YOUR SOLDIERS AND LOOK OUT FOR THEIR WELFARE
   - Understand their capabilities and limitations
   - Know their families and personal situations
   - Show genuine concern for their wellbeing

2. KEEP YOUR SOLDIERS INFORMED
   - Explain the why behind orders
   - Share relevant information
   - Let them understand the bigger picture

3. SET THE EXAMPLE
   - Your conduct sets the standard
   - Be first in and last out
   - Share hardships, don't ask what you wouldn't do

4. MAKE SOUND AND TIMELY DECISIONS
   - Gather information, then decide
   - Communicate decisions clearly
   - Accept responsibility for outcomes

5. TRAIN YOUR SOLDIERS AS A TEAM
   - Make training realistic and challenging
   - Build trust and cooperation
   - Develop confidence through competence

6. EMPLACE A POSITIVE COMMAND climate
   - Set high but achievable standards
   - Recognize good performance
   - Address problems promptly and fairly

Leadership is not about rank - it is about presence, knowledge, and actions. Every soldier can lead in their own sphere.`,
    },
    {
      id: 'ld-ch2',
      title: 'Discipline and the Maintenance of Standards',
      order: 2,
      content: `Discipline is the bedrock of military effectiveness. As a leader, maintaining discipline is one of your most important responsibilities.

UNDERSTANDING DISCIPLINE:
Discipline in the military context means:
• Obedience to lawful orders
• Adherence to regulations and standards
• Personal self-control and professionalism
• Unit cohesion and order
• Standards maintained consistently

DISCIPLINE VS PUNISHMENT:
Discipline is not just about punishment. Effective discipline involves:

1. PREVENTION: Setting clear standards and expectations
2. POSITIVE REINFORCEMENT: Recognizing good performance
3. CORRECTION: Addressing problems before they escalate
4. PUNISHMENT: When necessary, as a last resort

MAINTAINING STANDARDS:
• Lead by example - your standards become theirs
• Enforce regulations consistently
• Address small problems before they become big ones
• Be fair but firm
• Know when to overlook and when to act

COMMON DISCIPLINE PROBLEMS:
• Insubordination - deal with immediately and firmly
• lateness - address promptly, don't let it become habit
• Poor performance - train, coach, correct
• Dress and appearance - enforce standards daily
• Alcohol-related incidents - serious consequences

CORRECTIVE ACTIONS:
1. Verbal counseling - address minor issues
2. Written counseling - document problems
3. Extra duties - for continued minor issues
4. Restriction of privileges - for serious minor issues
5. UCMJ/Formal punishment - for major breaches only

Remember: The goal of discipline is compliance, not punishment. Choose the minimum force necessary to achieve compliance.

Documentation protects you and the soldier. Keep accurate records.`,
    },
    {
      id: 'ld-ch3',
      title: 'Decision Making and Problem Solving',
      order: 3,
      content: `Leaders are decision makers. The quality of your decisions determines the success of your unit.

THE DECISION-MAKING PROCESS:

1. IDENTIFY THE PROBLEM
   - What is actually happening?
   - What is the root cause?
   - What are the symptoms vs the disease?

2. GATHER INFORMATION
   - Consult appropriate sources
   - Get the facts before acting
   - Consider time constraints

3. ANALYZE OPTIONS
   - What are possible courses of action?
   - What resources are available?
   - What are the risks of each option?

4. MAKE THE DECISION
   - Choose the best course of action
   - Consider your experience and training
   - Trust your judgment

5. COMMUNICATE THE DECISION
   - Make it clear and understood
   - Explain the why if appropriate
   - Allow for questions

6. IMPLEMENT AND MONITOR
   - Assign responsibilities
   - Set deadlines
   - Follow up to ensure execution

COMMON PITFALLS TO AVOID:
• Analysis paralysis - waiting too long for perfect information
• Reactive decision making - acting without thinking
• Groupthink - following the crowd
• Overconfidence - ignoring contrary views

LEADERSHIP STYLES:
• Directive: Make decisions and announce them
• Consultative: Get input before deciding
• Consensus: Build agreement before acting
• Delegative: Let subordinates decide

Choose the appropriate style based on:
• Time available
• Nature of the problem
• Experience of subordinates
• Importance of the decision

When in doubt: Act decisively, communicate clearly, learn from results.`,
    },
    {
      id: 'ld-ch4',
      title: 'Man Management and Team Building',
      order: 4,
      content: `Man management is the art of getting work done through and with soldiers. It is one of the most important skills a leader can develop.

UNDERSTANDING YOUR SOLDIERS:
• Know their strengths and weaknesses
• Understand their career goals
• Learn about their family situations
• Recognize individual motivations

DELEGATION:
• Assign complete tasks, not fragmented pieces
• Match task to soldier's capability
• Give appropriate authority with responsibility
• Follow up but don't hover

MOTIVATION:
• Recognition motivates more than punishment
• Praise good work publicly
• Address problems privately
• Show genuine interest in their development

FEEDBACK:
• Give feedback regularly, not just during evaluations
• Be specific about what was good or needs improvement
• Be honest but fair
• Listen to their perspective

TEAM BUILDING:
• Create shared experiences
• Build trust through competence
• Encourage mutual support
• Address conflict promptly

HANDLING PROBLEM SOLDIERS:
1. Identify the problem clearly
2. Speak with the soldier privately
3. Listen to their explanation
4. Set clear expectations
5. Document the conversation
6. Follow up on progress
7. Take further action if needed

Remember: Soldiers are people, not resources. Treat them with dignity and respect. They will give their best in return.

A leader who understands man management will always have soldiers willing to go the extra mile.`,
    },
    {
      id: 'ld-ch5',
      title: 'Leadership in Difficult Situations',
      order: 5,
      content: `Leadership is tested in difficult situations. How you handle pressure and adversity defines you as a leader.

LEADERSHIP UNDER PRESSURE:
• Stay calm - your composure affects your soldiers
• Think clearly - slow down if possible
• Make decisions based on facts
• Communicate clearly despite stress
• Be confident but not arrogant

IN ADVERSE CONDITIONS:
• Set the example - show you can handle it
• Keep soldiers informed
• Share hardships - don't ask them to do what you won't
• Maintain discipline and standards
• Look for opportunities, not just problems

HANDLING FAILURE:
• Accept responsibility
• Don't blame subordinates
• Analyze what went wrong
• Learn lessons and move on
• Maintain will to succeed

ETHICAL DILEMMAS:
• Always choose the ethical path
• If it's wrong, don't do it
• Seek guidance when unsure
• Report improper conduct
• Be a person of integrity

DIFFICULT CONVERSATIONS:
• Be direct but respectful
• State the issue clearly
• Listen to the other side
• Work toward solution
• Follow up in writing

RECOVERING FROM MISTAKES:
• Acknowledge the mistake
• Make amends where possible
• Move forward with lessons learned
• Don't let failure define you

Remember: Your soldiers learn from how you handle adversity. Be the example they need to see. Every leader faces difficult moments - what matters is how you respond.

True leadership reveals itself under pressure. Prepare yourself for these moments.`,
    },
  ],
};

// ===== TACTICAL OPERATIONS LESSONS =====
export const tacticalOperationsLessons: CourseLesson = {
  courseId: 'tactical-operations',
  title: 'Tactical Operations',
  description: 'Master military tactics including ambush response, cordon and search, patrol base, fire and movement, and operation orders',
  chapters: [
    {
      id: 'tac-ch1',
      title: 'Ambush Response and Reaction',
      order: 1,
      content: `Ambushes are among the most dangerous situations a unit can face. Knowing how to react can mean the difference between survival and catastrophe.

UNDERSTANDING AMBUSHES:
An ambush is an attack by fire from concealed positions on a moving or stationary target. Ambushes can be:
• Point ambush - targets a specific location
• Area ambush - covers a larger area with multiple positions
• L-shaped ambush - uses enfilading fire

IMMEDIATE REACTION:
When caught in an ambush, EVERY SECOND COUNTS:

1. GO TO GROUND
   - Immediately drop to prone position
   - Use any available cover
   - Reduce your target profile

2. RETURN FIRE
   - Identify enemy positions
   - Direct fire at the source of firing
   - Suppress the ambush

3. MANEUVER
   - Use fire and movement to close with enemy
   - Outflank the ambush positions
   - Keep moving to prevent being pinned down

4. COMMUNICATE
   - Report contact immediately
   - Request support if needed
   - Coordinate with higher HQ

COMMON MISTAKES:
• Freezing in place - the enemy expects this
• Running straight back - walking into more fire
• Failing to return fire - giving enemy freedom
• Not communicating - isolating your unit

Remember: The best response to an ambush is to disrupt it with immediate aggressive action. Hesitation is fatal.`,
    },
    {
      id: 'tac-ch2',
      title: 'Cordon and Search Operations',
      order: 2,
      content: `Cordon and search is a tactical operation used to isolate an area and systematically search it for personnel, weapons, or intelligence.

PURPOSE:
• Isolate a specific area (compound, village, building)
• Search for enemy personnel, weapons, or intelligence
• Detain suspects for further questioning
• Prevent escape or reinforcement

TACTICAL CONSIDERATIONS:

1. ESTABLISH THE CORDON
   - Position forces at ALL exit points
   - Ensure 360-degree coverage
   - Use terrain to your advantage
   - Establish reserves

2. SEARCH METHOD
   - Systematic room-by-room or building-by-building
   - Use minimum force necessary
   - Protect civilians
   - Document everything found

3. CIVILIAN PROTECTION
   - Separate civilians from combatants
   - Ensure medical access if needed
   - Account for women and children
   - Maintain public order

4. INTELLIGENCE
   - Look for documents, phones, computers
   - Note who lives in the area
   - Identify patterns of behavior
   - Pass intelligence to appropriate channels

COMMAND AND CONTROL:
• Single commander for the operation
• Clear radio communication
• Regular position reporting
• Coordination with higher HQ and other units

SUCCESS CRITERIA:
• No escapes through the cordon
• No civilian casualties
• Weapons and intelligence recovered
• Documentation complete`,
    },
    {
      id: 'tac-ch3',
      title: 'Patrol Base Operations',
      order: 3,
      content: `A patrol base is a location selected for temporary rest and reorganization during a patrol. Proper selection and occupation are critical to security.

SELECTION CRITERIA:
• Good observation of surrounding area
• Natural concealment from enemy observation
• defensible with minimum effort
• Away from main routes enemy might use
• Access to water if possible
• Large enough for the whole patrol

OCCUPATION SEQUENCE:
1. RECONNAISSANCE
   - Send forward scout to confirm suitability
   - Check for signs of enemy presence
   - Identify tentative positions

2. APPROACH
   - Use available cover and concealment
   - Maintain security during movement
   - Approach from unexpected direction

3. ESTABLISH SECURITY
   - Post sentries immediately
   - Establish all-round defense
   - Position weapons to cover likely enemy approaches

4. ORGANIZE THE PATROL BASE
   - Command post location
   - Sentry rotation plan
      - Casualty collection point
   - Sanitation area
   - Rest schedule

SENTRY DUTY:
• Minimum two sentries at all times
• Rotate every 2-4 hours
• Check surrounding area regularly
• Report anything unusual immediately
• Stay alert - fatigue is the enemy

LEAVING THE PATROL BASE:
• Brief all personnel
• Pick up all equipment and rubbish
• Check area for casualties or abandoned equipment
• Leave no trace of presence
• Move out in tactical formation`,
    },
    {
      id: 'tac-ch4',
      title: 'Fire and Movement Tactics',
      order: 4,
      content: `Fire and movement is the fundamental tactic used to close with the enemy while suppressing their ability to fire back.

BASIC PRINCIPLE:
Soldiers move while others provide covering fire. This is done in bounds - alternating groups move while others suppress.

SEQUENCE OF FIRE AND MOVEMENT:
1. FIX
   - One group fixes the enemy with accurate fire
   - Suppressive fire prevents enemy from engaging the moving group

2. MOVE
   - The moving group advances to the next covered position
   - Usually 25-50 meters at a time
   - Use rush technique - move fast, low

3. SUPPRESS
   - The moving group now suppresses while the fixed group moves
   - Continue alternating until contact is close

4. ASSAULT
   - When close enough, conduct final assault
   - Use grenades and close combat
   - Clear position

KEY POINTS:
• NEVER move without fire support
• Keep groups within supporting distance
• Communicate constantly
• Maintain situational awareness
• Know your boundaries

COMMON ERRORS:
• Moving too far at once
• Losing communication between groups
• Not maintaining fire discipline
• Moving to wrong positions
• Losing track of which group should move

Practice makes perfect. Fire and movement must become second nature.`,
    },
    {
      id: 'tac-ch5',
      title: 'Battle Procedure and Operation Orders',
      order: 5,
      content: `The five-paragraph operation order is the standard format for issuing orders in the military. Mastery of this format ensures clear communication.

THE FIVE PARAGRAPHS:

1. SITUATION
   - Enemy forces in the area
   - Friendly forces nearby
   - Attachments and detachments
   - Assumptions

2. MISSION
   - Who - what unit
   - What - the task
   - When - timing
   - Where - location
   - Why - purpose
   KEEP THE MISSION BRIEF AND CLEAR

3. EXECUTION
   - Commanders intent - the big picture
   - Concept of the operation
   - Phase of the operation
   - Tasks to subordinate units
   - Coordinating instructions

4. ADMINISTRATION AND LOGISTICS
   - Supply requirements
   - Medical support
   - Transportation
   - Special equipment

5. COMMAND AND SIGNAL
   - Chain of command
   - Radio frequencies
   - Call signs
   - Passwords and code words
   - Succession of command

GIVING THE ORDER:
• Use terrain model or map
• Speak clearly and at measured pace
• Allow subordinates to take notes
• Confirm understanding by asking questions
• Allow time for questions

SIMPLICITY:
Orders must be simple and clear. If your soldiers don't understand the order, they cannot execute it properly. Keep it simple, clear, and achievable.`,
    },
  ],
};

// ===== ADMIN & STAFF DUTIES LESSONS =====
export const adminStaffDutiesLessons: CourseLesson = {
  courseId: 'admin-staff-duties',
  title: 'Administration & Staff Duties',
  description: 'Learn military administration including service writing, records management, and staff procedures',
  chapters: [
    {
      id: 'admin-ch1',
      title: 'Introduction to Service Writing',
      order: 1,
      content: `Service writing is the formal correspondence system used in the military. Every officer and senior NCO must master this skill.

PURPOSE OF SERVICE WRITING:
• Provides permanent record of communications
• Ensures accountability
• Maintains chain of command
• Creates legal record when needed
• Enables efficient administration

TYPES OF SERVICE CORRESPONDENCE:
• Letters - formal communications
• Memoranda (Memos) - internal communications
• Signals - urgent communications
• Orders - directive communications
• Reports - informational communications

BASIC FORMAT:
1. HEADER
   - From: [Originator]
   - To: [Recipient]
   - Date: [Date]
   - Reference: [File/Subject number]

2. SUBJECT
   - Clear, concise statement
   - Reference previous correspondence if applicable

3. BODY
   - State purpose clearly
   - Provide necessary background
   - Request or directive
   - Give deadline if applicable

4. CLOSE
   - State required action
   - Provide point of contact
   - Express courtesy

5. SIGNATURE
   - Rank, name, appointment
   - Unit

REMEMBER:
• Be clear and concise
• Use proper military format
• Follow the chain of command
• Keep copies of all correspondence
• Use official channels only`,
    },
    {
      id: 'admin-ch2',
      title: 'Record Management',
      order: 2,
      content: `Military records are the memory of the organization. Proper record management ensures accountability and institutional continuity.

WHY RECORDS MATTER:
• Provide evidence of actions and decisions
• Enable continuity when personnel change
• Support legal and disciplinary proceedings
• Enable audit and inspection
• Document organizational history

TYPES OF MILITARY RECORDS:
• Personnel records - individual service history
• Unit records - administrative history
• Financial records - pay and allowances
• Equipment records - property accountability
• Training records - qualifications and courses
• Medical records - health history

RECORD KEEPING PRINCIPLES:
1. ACCURACY - Record only verified information
2. COMPLETENESS - Record all relevant facts
3. TIMELINESS - Record promptly, not later
4. SECURITY - Protect sensitive information
5. ACCESSIBILITY - Enable retrieval when needed

STORAGE AND FILING:
• Use proper filing system (alphabetical, numerical, or subject)
• Store in secure, dry location
• Protect from fire and theft
• Limit access to authorized personnel
• Maintain electronic backups

RETENTION:
• Follow retention schedules
• Destroy records properly when due
• Never destroy records under investigation
• Maintain permanent records permanently

COMMON MISTAKES:
• Losing records
• Recording inaccurate information
• Not updating records
• Unauthorized access
• Improper destruction`,
    },
    {
      id: 'admin-ch3',
      title: 'Staff Duties and Responsibilities',
      order: 3,
      content: `The military staff system enables commanders to exercise command by organizing, planning, and coordinating the use of resources.

THE STAFF SYSTEM:

1. EXECUTIVE/PERSONAL STAFF
   - Aides and personal staff
   - Direct reporting to commander
   - Personal matters

2. GENERAL STAFF (G Staff)
   - G1 - Personnel
   - G2 - Intelligence
   - G3 - Operations and Training
   - G4 - Logistics
   - G5 - Plans
   - G6 - Signal/Communications

3. SPECIAL STAFF
   - Judge Advocate
   - Medical Officer
   - Chaplain
   - Others as required

STAFF RESPONSIBILITIES:

PLANS AND ORDERS:
• Prepare operation orders
• Coordinate between staff sections
• Maintain situation awareness
• Brief commander on options

INFORMATION MANAGEMENT:
• Receive and process reports
• Distribute information appropriately
• Maintain current picture
• Filter information for commander

COORDINATION:
• Coordinate between staff sections
• Ensure unity of effort
• Resolve conflicts
• Facilitate decision-making

SUPERVISION:
• Monitor implementation
• Report progress
• Identify problems
• Recommend adjustments

KEY SKILLS:
• Writing clearly
• Briefing effectively
• Coordinating diverse activities
• Managing time
• Working under pressure`,
    },
    {
      id: 'admin-ch4',
      title: 'Message Writing and Communication',
      order: 4,
      content: `Effective military communication ensures orders reach the right people at the right time. Message writing is a fundamental skill.

PRINCIPLES OF MILITARY MESSAGES:
• Brevity - say only what is necessary
• Clarity - avoid ambiguity
• Accuracy - verify all information
• Security - protect sensitive content
• Promptness - send when needed

MESSAGE FORMAT:
1. PREAMBLE (Transmission Instructions)
   - Date-time group
   - From/To
   - Priority
   - Security classification

2. REFERENCE
   - Previous messages
   - Operation order numbers

3. SUBJECT
   - Clear, specific

4. TEXT
   - Main message content
   - Numbered paragraphs
   - State required action

5. SIGNATURE
   - Rank and appointment

PRIORITY:
• FLASH - Immediate, critical
• IMMEDIATE - Urgent
• PRIORITY - Important
• ROUTINE - Normal

SECURITY CLASSIFICATION:
• TOP SECRET - Very serious compromise
• SECRET - Serious compromise
• CONFIDENTIAL - damaging compromise
• RESTRICTED - limited distribution
• UNCLASSIFIED - public information

VERIFICATION:
• Always verify receipt of critical messages
• Confirm understanding when possible
• Query if unclear
• Acknowledge all messages`,
    },
    {
      id: 'admin-ch5',
      title: 'Office Management in the Military',
      order: 5,
      content: `Military offices must function efficiently to support operations. Proper office management ensures administrative effectiveness.

OFFICE ORGANIZATION:
• Maintain clean, organized workspace
• Establish efficient filing system
• Have necessary supplies available
• Keep equipment functional
• Display duty officer information

WORKFLOW:
• Establish clear procedures
• Prioritize tasks
• Handle each item once when possible
• Delegate appropriately
• Follow up on pending items

VISITORS AND APPOINTMENTS:
• Greet visitors professionally
• Determine purpose of visit
• Check appointment status
• Notify the person being sought
• Keep visits to reasonable duration

TELEPHONE ETIQUETTE:
• Identify yourself and your unit
• Be courteous and professional
• Take messages accurately
• Return calls promptly
• Use phone for official business only

ELECTRONIC COMMUNICATION:
• Use official email for official business
• Be professional in all communications
• Do not open suspicious attachments
• Secure electronic devices
• Follow social media policies

TIME MANAGEMENT:
• Start with priority tasks
• Schedule routine tasks
• Avoid procrastination
• Set deadlines
• Know when to delegate or escalate

SECURITY:
• Secure classified material
• Clear desk at end of day
• Challenge unknown visitors
• Report suspicious activity
• Maintain visitor logs`,
    },
  ],
};

// ===== INTERNAL SECURITY LESSONS =====
export const internalSecurityLessons: CourseLesson = {
  courseId: 'internal-security',
  title: 'Internal Security & Counter-Insurgency',
  description: 'Understand internal security operations including curfews, road blocks, crowd dispersal, and counter-insurgency',
  chapters: [
    {
      id: 'is-ch1',
      title: 'Understanding Internal Security Operations',
      order: 1,
      content: `Internal security operations maintain public order and protect the state from internal threats. These operations require specialized training and restrained force.

WHAT IS INTERNAL SECURITY?
Internal security encompasses all measures taken by the state to maintain public order, protect citizens, and counter internal threats. In the military context, this includes:
• Counter-insurgency operations
• Support to civil authorities
• Crowd dispersal
• Curfew enforcement
• Road block operations

KEY PRINCIPLES:
1. LEGITIMACY
   - Operations must be legally authorized
   - Must be perceived as necessary by the public
   - Command responsibility for all actions

2. PROPORTIONALITY
   - Use minimum force necessary
   - Escalate force only as required
   - Consider potential for harm vs benefit

3. PRECISION
   - Target specific threats
   - Avoid civilian casualties
   - Protect non-combatants

4. DISCLOSURE
   - Document all actions
   - Report accurately
   - Investigate allegations

CIVIL-MILITARY RELATIONS:
• Military should support, not supplant civil authorities
• Maintain professional boundaries
• Respect human rights
• Build public trust

REMEMBER:
Military involvement in internal security should be a last resort and conducted with restraint. Our legitimacy depends on professional conduct.`,
    },
    {
      id: 'is-ch2',
      title: 'Counter-Insurgency Operations',
      order: 2,
      content: `Counter-insurgency (COIN) operations are among the most complex military missions. They require patience, precision, and political awareness.

INSURGENCY BASICS:
An insurgency is an organized movement aimed at overthrowing the established order through subversion and armed conflict.

PHASES OF INSURGENCY:
1. POLITICAL PHASE
   - Build support
   - Recruit members
   - Establish infrastructure
   - Spread propaganda

2. GUERRILLA PHASE
   - Small attacks
   - Harassment operations
   - Sabotage
   - Intimidation

3. CONVENTIONAL PHASE
   - Large-scale attacks
   - Territorial control
   - Direct confrontation

COIN PRINCIPLES:

1. CLEAR
   - Secure the area
   - Remove insurgent control
   - Establish government presence

2. HOLD
   - Maintain security
   - Prevent insurgent return
   - Establish governance

3. BUILD
   - Develop institutions
   - Economic development
   - Win hearts and minds

4. TRANSFER
   - Transition to legitimate authority
   - Ensure sustainability
   - Maintain support if needed

INTELLIGENCE:
• Community engagement
• Informer networks
• Technical surveillance
• Pattern analysis

CIVILIAN PROTECTION:
• This is paramount
• Reduces insurgent support
• Wins population to government
• Moral and strategic imperative

SUCCESS METRICS:
• Security improvements
• Public confidence
• Governance delivery
• Economic activity
• Not just body counts`,
    },
    {
      id: 'is-ch3',
      title: 'Curfew Enforcement',
      order: 3,
      content: `Curfews restrict civilian movement during specific hours to prevent hostile activity, maintain order, or protect public safety.

LEGAL BASIS:
Curfews must be declared by proper authority (civilian government or military command) with clear:
• Geographic scope
• Time period
• Exemptions
• Enforcement authority

PURPOSES:
• Prevent night-time insurgent activity
• Protect civilians from harm
• Facilitate security operations
• Show presence of authority

ENFORCEMENT GUIDELINES:
1. ANNOUNCE CURFEW CLEARLY
   - Use loudhailers
   - Post notices
   - Use local leaders to spread word

2. ESTABLISH CHECKPOINTS
   - At key entry/exit points
   - 24-hour operation if ordered
   - Proper documentation

3. INTERACT WITH PUBLIC
   - Explain the curfew
   - Show courtesy
   - Listen to concerns
   - Help where possible

4. DEAL WITH VIOLATIONS
   - First violation - warn and document
   - Subsequent - detain and process
   - Exemptions - verify and record

EXEMPTIONS:
• Medical emergencies
• Essential workers
• Security forces on duty
• Those with special permits

BEST PRACTICES:
• Minimum force necessary
• Treat civilians with dignity
• Document all encounters
• Report any force used
• Protect vulnerable persons

REMEMBER:
Curfews protect both security and civilians. Enforcement must be firm but fair.`,
    },
    {
      id: 'is-ch4',
      title: 'Crowd Dispersal Operations',
      order: 4,
      content: `Crowd dispersal requires the highest degree of discipline and restraint. Improper handling can turn a manageable situation into a tragedy.

GRADUATED FORCE:
Always use minimum force necessary. The force continuum:

LEVEL 1 - PRESENCE
• Show of force
• Visible security presence
• Loudhailer announcements
• Presence alone may disperse crowd

LEVEL 2 - VERBAL
• Demand crowd disperse
• Explain consequences
• Give reasonable time to comply
• Continue dialogue

LEVEL 3 - MINIMAL PHYSICAL
• Non-lethal weapons (tear gas, water cannon)
• Shield pushes
• kettling (containing)
• Arrest key troublemakers

LEVEL 4 - LETHAL (ONLY AS LAST RESORT)
• Only when life is at immediate risk
• Shoot at legs, not center mass
• Authorize at highest level possible

CROWD TACTICS:
• kettling - contain crowd, then process
• negotiated surrender - encourage individuals to leave
• soft cordon - allow egress while containing
• hard cordon - contain all

KEY PRINCIPLES:
• Protect life - always
• Avoid escalation
• Target only violent individuals
• Protect bystanders
• Document everything
• Medical support on standby

COMMON MISTAKES:
• Using maximum force immediately
• Attacking whole crowd for actions of few
• Ignoring early warning signs
• Failing to have withdrawal plan
• Not documenting for later investigation

MORALE:
Use only as necessary. Our legitimacy depends on restraint.`,
    },
    {
      id: 'is-ch5',
      title: 'Road Block Operations',
      order: 5,
      content: `Road blocks (checkpoints) are critical security measures that control movement and enable information gathering.

PURPOSE:
• Check vehicles and pedestrians
• Search for contraband or wanted persons
• Control traffic flow
• Gather intelligence
• Establish security presence

TYPES:
1. FULL CHECKPOINT
   - Stop all traffic
   - Check all occupants
   - Search vehicles

2. SPOT CHECK
   - Stop selected vehicles
   - Random checks
   - Intelligence-led

3. THROW-LOG
   - Quick check while moving
   - Observe and report
   - Minimal delay

LOCATION:
• Choose defensible position
• Good visibility
• Enough space to operate
• Cover from enemy fire
• Escape route for security forces

PROCEDURES:
1. APPROACH
   - Warn traffic in advance
   - Show visible signs
   - Prepare to observe reactions

2. STOP
   - Signal vehicle to stop
   - Remain alert
   - Observe occupants

3. CHECK
   - Check documents
   - Question occupants
   - Search if required

4. SEARCH
   - Systematic vehicle search
   - Look for weapons, drugs, wanted persons
   - Document findings

5. RELEASE OR DETAIN
   - Clear vehicle to proceed
   - Detain suspicious persons
   - Call for support if needed

SAFETY:
• Always assume vehicles may contain threats
• Position weapons to cover vehicle
• Stay behind cover
• Watch for vehicle ramming
• Maintain alertness

DOCUMENTATION:
• Log all vehicles checked
• Record any detentions
• Report intelligence findings
• Complete any required forms`,
    },
  ],
};

// ===== MEDICAL & SUPPORT SERVICES LESSONS =====
export const medicalServicesLessons: CourseLesson = {
  courseId: 'medical-services',
  title: 'Medical & Support Services',
  description: 'Learn military medical services, essential services maintenance, and medical evacuation procedures',
  chapters: [
    {
      id: 'med-ch1',
      title: 'Military Medical Services',
      order: 1,
      content: `Military medical services ensure the health and medical readiness of the force. Every soldier should understand the medical support system.

STRUCTURE:
• Unit Medical Officer - primary care
• Battalion Aid Post - forward medical support
• Field Ambulance - evacuation and treatment
• Field Hospital - definitive care
• Military Hospital - specialist care

PRINCIPLES OF MILITARY MEDICINE:
1. CONSERVATION OF MANPOWER
   - Treat and return to duty when possible
   - Evacuate only when necessary
   - Keep soldiers in the fight

2. TRIAGE
   - Sort casualties by priority
   - Treat the most serious first
   - Manage limited resources

3. FORWARD TREATMENT
   - Treat as close to point of injury as possible
   - Stabilize before evacuation
   - Prevent further injury

4. EVACUATION
   - Move casualties safely
   - Maintain treatment during transport
   - Use appropriate means

MEDICAL SUPPORT IN OPERATIONS:
• Medical support plan is part of every operation
• Medical personnel wear Red Cross - NEVER attack
• Medical evacuation routes must be protected
• Non-combatants may receive medical care

RESPONSIBILITIES:
• All soldiers learn basic first aid
• Report injuries immediately
• Assist with casualty evacuation
• Protect medical personnel and facilities

DOCUMENTATION:
• DA Form 1380 - Field Medical Card
• Report all injuries
• Maintain medical records
• Document treatments given`,
    },
    {
      id: 'med-ch2',
      title: 'Medical Evacuation Procedures',
      order: 2,
      content: `Medical evacuation (MEDEVAC) saves lives by getting casualties to definitive care. Proper procedures ensure timely evacuation.

TYPES OF EVACUATION:
1. CASUALTY COLLECTION POINT (CCP)
   - Where casualties are gathered
   - Initial treatment
   - Preparation for transport

2. GROUND EVACUATION
   - Ambulances
   - Military vehicles
   - Casualty can walk or litter

3. AIR EVACUATION
   - Helicopter (preferred in combat)
   - Fixed wing (longer distances)
   - Faster but weather dependent

REQUESTING MEDEVAC:
Use 9-line MEDEVAC request:

LINE 1 - Location of pickup site
LINE 2 - Radio frequency call sign
LINE 3 - Number of patients by precedence
LINE 4 - Special equipment required
LINE 5 - Number of patients (litter/ambulatory)
LINE 6 - Security at pickup site
LINE 7 - Method of marking pickup site
LINE 8 - Patient nationality and status
LINE 9 - Chemical contamination

PRECEDENCE:
URGENT - Life threatening, immediate evacuation
PRIORITY - Serious but not life threatening
ROUTINE - Can wait for scheduled evacuation
CONVENIENT - No military necessity

PREPARATION:
• Stabilize patient before movement
• Apply tourniquets if bleeding
• Open airways
• Check for shock
• Secure litter
• Brief bearers

DURING EVACUATION:
• Monitor patient
• Continue treatment
• Protect from further injury
• Report changes to higher HQ

Remember: Every minute counts. Request evacuation early but accurately.`,
    },
    {
      id: 'med-ch3',
      title: 'Triage in Mass Casualty Situations',
      order: 3,
      content: `Triage means sorting casualties by treatment priority when resources are limited. It saves the most lives.

THE TRIAGE CATEGORIES:

IMMEDIATE (RED) - Life threatening but treatable
• Severe bleeding
• Airway obstruction
• Tension pneumothorax
• Treat these first

DELAYED (YELLOW) - Serious but can wait
• Burns without airway involvement
• Moderate bleeding
• Fractures requiring surgery
• Can wait for Immediate cases

MINIMAL (GREEN) - Walking wounded
• Minor injuries
• Minor bleeding
• Can help themselves or others

DECEASED/EXPECTANT (BLACK)
• Injuries incompatible with life
• No treatment available
• Palliative care only

PRACTICAL TIPS:
• Move through casualties quickly
• Assess and tag immediately
• Don't treat during assessment
• Get patients to right treatment area
• Reassess regularly - priorities change

COMMON MISTAKES:
• Treating friends or seniors first
• Spending too much time on one casualty
• Not reassessing
• Ignoring the walking wounded
• Emotional decisions

INFORMATION SHARING:
• Report casualty count to higher HQ
• Describe severity
• Request additional medical support
• Update as situation changes

ETHICAL CONSIDERATIONS:
• Treat based on medical need, not rank
• Use resources for maximum lives saved
• Be prepared for difficult decisions
• Document your decisions`,
    },
    {
      id: 'med-ch4',
      title: 'Maintenance of Essential Services',
      order: 4,
      content: `Military forces deployed in operational areas often must maintain or restore essential civilian services. This builds goodwill and supports operations.

WHAT ARE ESSENTIAL SERVICES?
• Water supply and purification
• Sanitation and waste management
• Electrical power
• Healthcare facilities
• Food distribution
• Road maintenance

WHY MILITARY INVOLVEMENT?
• Civil authorities may be disrupted
• Insurgents target infrastructure
• Essential services win civilian support
• Prevents humanitarian crisis

PRINCIPLES:
1. ASSESS
   - What services are affected?
   - What resources exist?
   - What is needed?

2. PRIORITIZE
   - Life-saving services first
   - Services supporting operations
   - Services affecting civilians most

3. COORDINATE
   - Work with civil authorities
   - Coordinate between units
   - Request specialist support

4. IMPLEMENT
   - Use available resources
   - Protect critical infrastructure
   - Train locals to maintain

WATER OPERATIONS:
• Locate clean water sources
• Establish purification if needed
• Protect water points
• Prevent contamination
• Distribute to population

MEDICAL FACILITIES:
• Support existing facilities
• Establish temporary clinics if needed
• Ensure medical supply chain
• Protect healthcare workers

Remember: Winning hearts and minds requires providing real benefits. Essential services are tangible results of good governance.`,
    },
    {
      id: 'med-ch5',
      title: 'Medical Supply Management',
      order: 5,
      content: `Proper medical supply management ensures medical units can treat casualties. Shortages can cost lives.

MEDICAL SUPPLY CATEGORIES:
• Pharmaceutical (medicines)
• Surgical (instruments, dressings)
• Equipment (stretchers, beds)
• Consumables (bandages, gloves)
• Blood products

CHAIN OF SUPPLY:
1. RESERVES - Pre-positioned stocks
2. THEATER - Area medical stores
3. UNIT - Battalion aid post supplies
4. PATIENT - What they carry

MANAGEMENT PRINCIPLES:
1. FORECAST
   - Anticipate needs based on operation
   - Consider casualty estimates
   - Plan for contingencies

2. STOCK
   - Maintain required levels
   - Rotate stock (FIFO - first in, first out)
   - Store properly

3. DISTRIBUTE
   - Deliver to point of need
   - Maintain cold chain for medicines
   - Issue against proper authorization

4. ACCOUNT
   - Record all receipts and issues
   - Report consumption
   - Reconcile regularly

REQUISITIONING:
• Use proper forms
• Follow supply chain
• Justify requests
• Track delivery

EMERGENCIES:
• Request emergency resupply
• Redistribute from lower priority
• Request from higher HQ
• Scavenge from captured enemy supplies

SECURITY:
• Protect medical supplies
• Prevent theft
• Secure controlled substances
• Report losses

Never divert medical supplies from their intended purpose. Lives depend on their availability.`,
    },
  ],
};

// ===== MILITARY LOGISTICS LESSONS =====
export const logisticsLessons: CourseLesson = {
  courseId: 'military-logistics',
  title: 'Military Logistics & Supplies',
  description: 'Master military logistics including combat supply, POL, equipment maintenance, and supply distribution',
  chapters: [
    {
      id: 'log-ch1',
      title: 'Military Logistics Fundamentals',
      order: 1,
      content: `Logistics is the backbone of military operations. Without logistics, no army can fight. Every officer must understand logistics principles.

DEFINITION:
Logistics is the science of planning and carrying out the movement and maintenance of forces. It includes:
• Supply - providing materiel
• Transportation - moving people and supplies
• Maintenance - keeping equipment operational
• Engineering - building and maintaining infrastructure
• Medical - health services

LOGISTICS PRINCIPLES:
1. SUFFICIENCY
   - Provide what's needed
   - Don't over-supply (waste) or under-supply (crisis)

2. TIMELINESS
   - Deliver supplies when needed, not after
   - Anticipate needs
   - Plan for lead times

3. FLEXIBILITY
   - Adapt to changing situations
   - Have alternatives ready
   - Respond quickly

4. ECONOMY
   - Don't waste resources
   - Use resources wisely
   - Prevent loss and theft

5. PROTECTION
   - Secure supply lines
   - Protect supply points
   - Defend logistics assets

THE LOGISTICS CYCLE:
1. REQUIREMENT - What is needed?
2. ACQUISITION - How to get it?
3. PRODUCTION - Manufacture if needed
4. STORAGE - Keep until required
5. TRANSPORTATION - Move to point of need
6. DISTRIBUTION - Issue to end user
7. MAINTENANCE - Keep equipment running
8. DISPOSAL - Dispose of excess

SUPPLY CLASSES:
• Class I - Food (rations)
• Class II - Clothing and equipment
• Class III - POL (fuel)
• Class IV - Construction materials
• Class V - Ammunition
• Class VI - Personal items
• Class VII - Major equipment
• Class VIII - Medical supplies
• Class IX - Repair parts`,
    },
    {
      id: 'log-ch2',
      title: 'Combat Supply Operations',
      order: 2,
      content: `Combat supply delivers ammunition, fuel, and essential items to units engaged with the enemy. It requires coordination and courage.

COMBAT SUPPLY PRINCIPLES:
• Deliver supplies forward under threat
• Use covered and concealed routes
• Coordinate with tactical commander
• Maintain combat power

SUPPLY METHODS:
1. UNIT RESERVES
   - Each unit carries its own supply
   - Limited but immediately available
   - Good for short operations

2. RESUPPLY POINTS
   - Designated locations behind friendly lines
   - Units collect from there
   - Requires movement away from contact

3. FORWARD SUPPLY
   - Supply comes to the unit
   - Higher risk but maintains combat power
   - Requires security

4. AIRDROP
   - From aircraft
   - For isolated units
   - May be inaccurate

COMBAT SUPPLY PROCEDURE:
1. REQUEST
   - Unit requests via radio
   - Specify items and urgency
   - Give location and route

2. PREPARE
   - Load vehicles
   - Plan route
   - Coordinate with tactical

3. MOVE
   - Use tactical movement
   - Maintain security
   - Report progress

4. TRANSFER
   - Hand over to requesting unit
   - Confirm quantities
   - Get signature

5. RETURN
   - Return empty containers
   - Report any losses
   - Prepare for next mission

AMMUNITION SPECIFIC:
• Separate by type
• Handle carefully (explosives)
• Account for all rounds
• Issue complete units (belts, magazines)`,
    },
    {
      id: 'log-ch3',
      title: 'POL (Petroleum, Oils, Lubricants)',
      order: 3,
      content: `POL is the lifeblood of military operations. Without fuel, vehicles don't move, generators don't run, and operations stop.

POL INCLUDES:
• Petrol/Gasoline
• Diesel
• Aviation fuel
• Lubricating oils
• Grease
• Hydraulic fluid

POL ACCOUNTING:
Accurate POL accounting is critical because:
• It's high-value
• It's easily stolen
• Shortages halt operations
• Wastage is costly

ACCOUNTING PROCEDURES:
1. RECEIPT
   - Check delivery against order
   - Measure actual quantity
   - Document in log book

2. STORAGE
   - Secure storage area
   - Separate by type
   - Keep clean and dry
   - Label clearly

3. ISSUE
   - Issue only on proper authority
   - Measure when issuing
   - Record in log

4. RECONCILIATION
   - Compare receipts vs issues
   - Check for discrepancies
   - Investigate losses

MEASURING FUEL:
• Use dipstick or gauge
• Account for temperature
• Don't estimate - measure
• Document precisely

WASTAGE REDUCTION:
• Fix leaks immediately
• Don't overfill
• Use proper containers
• Train personnel

SECURITY:
• POL points are high-value targets
• Guard POL storage
• Control access
• Report suspicious activity

Remember: POL shortages stop operations. Wastage and theft cause shortages.`,
    },
    {
      id: 'log-ch4',
      title: 'Equipment Maintenance',
      order: 4,
      content: `Equipment is only as good as its maintenance. A well-maintained force is a combat-effective force.

MAINTENANCE LEVELS:
1. UNIT LEVEL (1st Line)
   - Daily checks by operator
   - Simple repairs
   - operator maintains own equipment

2. INTERMEDIATE (2nd Line)
   - Workshop repairs
   - Trained mechanics
   - Specialized tools

3. DEpot (3rd Line)
   - Manufacturer level
   - Major overhauls
   - Return to factory if needed

PREVENTIVE MAINTENANCE:
• Regular servicing schedules
• Follow technical manuals
• Replace worn parts
• Don't wait for breakdown

DAILY CHECKS:
• Fluids (fuel, oil, water)
• Tires/tracks
• Battery
• Lights
• Loose parts
• Proper operation

COMMON PROBLEMS:
• Ignoring warning signs
• Deferred maintenance
• Improper repairs
• Lack of spare parts
• operator ignorance

DOCUMENTATION:
• Maintain log books
• Record all maintenance
• Report defects
• Track repairs

MAINTENANCE SCHEDULE:
• Daily - operator checks
• Weekly - unit service
• Monthly - workshop inspection
• Quarterly - major service

RESPONSIBILITIES:
• Operators - daily care
• Unit commanders - enforce maintenance
• Mechanics - technical repairs
• Logistics - supply parts

A unit that maintains its equipment will always be ready to fight.`,
    },
    {
      id: 'log-ch5',
      title: 'Control Point Operations',
      order: 5,
      content: `Control points regulate the flow of supplies and personnel. They ensure accountability and enable efficient distribution.

PURPOSE:
• Control distribution of supplies
• Verify authorization
• Account for all items
• Prevent theft and fraud
• Maintain security

TYPES OF CONTROL POINTS:
1. CHECKPOINT
   - Stop and verify
   - Check documents
   - Search if required

2. SUPPLY DISTRIBUTION POINT
   - Issue supplies to units
   - Verify authorization
   - Record issue

3. REFRESHMENT POINT
   - Short rest stops
   - Minor repairs
   - Personnel check

4. CASUALTY COLLECTION POINT
   - Gather wounded
   - Initial treatment
   - Prepare for evacuation

LOCATION SELECTION:
• Hidden from enemy observation
• Enough space for vehicles
• Easy to control access
• Cover and concealment available
• Communication with higher HQ

PROCEDURES:
1. PREPARE
   - Set up signs
   - Establish security
   - Prepare documentation
   - Brief personnel

2. OPERATE
   - Stop vehicles
   - Verify documentation
   - Check cargo if required
   - Record passage

3. RELEASE
   - Direct traffic appropriately
   - Note any problems
   - Report as required

DOCUMENTATION:
• Log all vehicles through
• Record supplies issued
• Note any discrepancies
• Report to higher HQ

SECURITY:
• Control point is a target
• Maintain alertness
• Watch for hostile action
• Have extraction plan

Remember: Control points enable logistics. They must be efficient but secure.`,
    },
  ],
};

// ===== AG INSTRUCTIONS LESSONS =====
export const agInstructionsLessons: CourseLesson = {
  courseId: 'ag-instructions',
  title: 'AG Instructions & Administration',
  description: 'Master military administration under AG INSTR 20 OF 66-1, compliance, and audit requirements',
  chapters: [
    {
      id: 'ag-ch1',
      title: 'Understanding AG Instructions',
      order: 1,
      content: `Adjutant General (AG) Instructions are the backbone of military administration. They provide detailed procedures for all administrative matters.

WHAT ARE AG INSTRUCTIONS?
AG Instructions are permanent administrative directives issued by the Adjutant General. They provide:
• Detailed procedures
• Standardized formats
• Regulatory requirements
• Policy guidance

AUTHORITY:
AG Instructions carry the full authority of the Defence Force. They are:
• Mandatory for all units
• Have the force of regulations
• Must be complied with
• Deviations must be authorized

AG INSTR 20 OF 66-1:
This specific instruction covers:
• Personnel administration
• Record keeping
• Reporting requirements
• Compliance standards

COMPLIANCE IS MANDATORY:
• Every unit must comply
• Commanders are accountable
• Audits check compliance
• Non-compliance has consequences

RELATIONSHIP TO OTHER REGULATIONS:
• AG Instructions implement higher policy
• They don't contradict other regulations
• They provide detailed procedures
• Chain of command can add guidance

WHY AG INSTRUCTIONS MATTER:
• Ensure standardization across the force
• Enable proper accountability
• Support legal requirements
• Facilitate coordination between units
• Protect both individual and organization

When you receive an AG Instruction, read it completely and implement it within the specified timeframe.`,
    },
    {
      id: 'ag-ch2',
      title: 'Personnel Administration Under AG',
      order: 2,
      content: `Personnel administration under AG INSTR 20 OF 66-1 covers all aspects of managing military personnel from enlistment to discharge.

KEY AREAS:

1. ENLISTMENT AND INDUCTION
   • Proper documentation on joining
   • Personal资料的准确性
   • Initial records created
   • Assignment to unit

2. PROMOTIONS
   • Eligibility criteria
   • Documentation required
   • Sequence of promotion
   • Recording and reporting

3. TRANSFERS
   • Processing through AG channels
   • Documentation required
   • Timing and coordination
   • Acceptance by gaining unit

4. LEAVE MANAGEMENT
   • Types of leave
   • Recording leave correctly
   • Leave balance tracking
   • Return from leave

5. DISCHARGE AND RETIREMENT
   • Process and documentation
   • Final settlement of accounts
   • Records to be retained
   • Benefits administration

RESPONSIBILITIES:

UNIT COMMANDERS:
• Ensure accurate personnel records
• Submit required reports
• Process personnel actions correctly
• Maintain discipline of records

PERSONNEL OFFICERS:
• Maintain individual records
• Process personnel actions
• Prepare reports
• Advise commanders

INDIVIDUAL SOLDIERS:
• Report changes promptly
• Keep copies of documents
• Know your entitlements
• Query discrepancies

ACCURACY IS CRITICAL:
• Wrong data = wrong decisions
• Late reporting = administrative chaos
• Missing records = legal problems
• Don't guess - verify`,
    },
    {
      id: 'ag-ch3',
      title: 'Record Keeping Requirements',
      order: 3,
      content: `Proper record keeping is not just administrative convenience - it is a legal requirement and protects both the individual and the organization.

WHY RECORD KEEPING MATTERS:
• Legal evidence of actions
• Accountability trail
• Basis for entitlements
• Protection from false claims
• Institutional memory

TYPES OF RECORDS UNDER AG INSTR:

PERSONNEL RECORDS:
• Service records
• Leave records
• Pay records
• Training records
• Disciplinary records

UNIT RECORDS:
• Unit strength reports
• Duty rosters
• Movement logs
• Equipment records
• Financial records

RETENTION REQUIREMENTS:
• Some records - permanent
• Some records - specified period
• Some records - until audit complete
• Know the requirements

UPDATING RECORDS:
• Update at time of event
• Don't backlog entries
• Verify accuracy before filing
• Use proper formats

STORAGE AND SECURITY:
• Protect from damage
• Secure from unauthorized access
• Fire protection
• Organize for retrieval

ELECTRONIC RECORDS:
• Backups essential
• Password protection
• Access controls
• Follow data protection rules

COMMON MISTAKES:
• Not updating promptly
• Losing records
• Wrong information
• Incomplete records
• Unauthorized access

Remember: If it's not recorded, it didn't happen. When in doubt, document.`,
    },
    {
      id: 'ag-ch4',
      title: 'Reporting Requirements',
      order: 4,
      content: `Reports are the information flow that enables command decisions. Accurate and timely reporting is a command responsibility.

WHY REPORTING MATTERS:
• Command needs information to decide
• Higher HQ tracks readiness
• Resources allocation depends on reports
• Legal requirements for reporting
• Accountability mechanism

TYPES OF REPORTS:

PERSONNEL REPORTS:
• Unit strength reports (weekly/monthly)
• Promotion reports
• Transfer reports
• Casualty reports
• Leave reports

OPERATIONAL REPORTS:
• Situation reports (SITREP)
• After action reports
• Intelligence reports
• Logistic reports

FINANCIAL REPORTS:
• Expenditure reports
• Budget reports
• Pay reports

ACCURACY:
• Report only verified information
• Don't estimate
• Don't round numbers
• If unsure, say so

TIMELINESS:
• Submit on time
• If delayed, notify higher HQ
• Know the reporting chain
• Meet deadlines

FORMAT:
• Use prescribed format
• Include all required data
• Follow routing
• Sign and date

COMMON ERRORS:
• Late submission
• Inaccurate data
• Missing information
• Wrong routing
• Verbal over written

When you fail to report accurately, command cannot make informed decisions. Reporting discipline is part of military discipline.`,
    },
    {
      id: 'ag-ch5',
      title: 'Audit and Compliance',
      order: 5,
      content: `Audits verify compliance with AG INSTR 20 OF 66-1. Understanding audits helps you maintain compliance and avoid problems.

WHAT IS AN AUDIT?
An audit is an official examination of records and procedures to verify:
• Compliance with regulations
• Accuracy of records
• Proper use of resources
• Accountability

TYPES OF AUDITS:
1. INTERNAL AUDIT
   • Unit conducts self-check
   • Identifies problems first
   • Prepares for external audit

2. EXTERNAL AUDIT
   • Higher HQ or AG conducts
   • Independent review
   • Formal findings

3. SPECIAL AUDIT
   • Specific issue investigated
   • Triggered by complaint or anomaly
   • Intensive examination

COMMON AUDIT AREAS:
• Personnel records
• Leave accounting
• Promotions and seniorities
• Equipment accounting
• Financial transactions

STAYING COMPLIANT:
• Know the regulations
• Follow procedures exactly
• Keep records current
• Conduct self-audits
• Fix problems immediately

PREPARING FOR AUDIT:
• Review records regularly
• Fix known problems
• Organize files
• Brief personnel
• Have documentation ready

COMMON FINDINGS:
• Records not updated
• Missing documentation
• Improper procedures
• Unauthorized actions
• Non-compliance with deadlines

CONSEQUENCES OF NON-COMPLIANCE:
• Adverse audit findings
• Command responsibility
• Disciplinary action
• Financial liability
• Loss of confidence

Remember: Good administration means audit-ready administration. Maintain compliance continuously, not just when audit is announced.`,
    },
  ],
};

// Helper function to get lessons by course ID
export function getCourseLessons(courseId: string): CourseLesson | undefined {
  const allLessons = [
    defenceActLessons,
    militaryCustomsLessons,
    messEtiquetteLessons,
    leadershipLessons,
    tacticalOperationsLessons,
    adminStaffDutiesLessons,
    internalSecurityLessons,
    medicalServicesLessons,
    logisticsLessons,
    agInstructionsLessons,
  ];
  return allLessons.find(l => l.courseId === courseId);
}