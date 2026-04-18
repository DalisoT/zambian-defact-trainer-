// Course definitions - this is the main registry for all courses
// Each course references its scenario and drill modules

import { Scenario, Choice } from './scenarios';
import { DrillQuestion } from './drillQuestions';

// Import course-specific scenarios
import { scenarios as defenceActScenarios } from './scenarios';
import { customsScenarios } from './courses/military-customs';
import { messScenarios } from './courses/mess-etiquette';
import { leadershipScenarios } from './courses/leadership';
import { tacticalScenarios } from './courses/tactical-operations';
import { adminScenarios } from './courses/admin-staff-duties';
import { securityScenarios } from './courses/internal-security';
import { medicalScenarios } from './courses/medical-services';
import { logisticsScenarios } from './courses/logistics-supplies';
import { agInstructionsScenarios } from './courses/ag-instructions';

// Course-specific drill questions
interface CourseDrillQuestion {
  id: string;
  courseId?: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lawReference: string;
  category: string;
}

// Import course-specific drill questions
import { drillQuestions } from './drillQuestions';
import { customsDrillQuestions } from './courses/customs-drill-questions';
import { messDrillQuestions } from './courses/mess-drill-questions';
import { leadershipDrillQuestions } from './courses/leadership-drill-questions';
import { tacticalDrillQuestions } from './courses/tactical-drill-questions';
import { adminDrillQuestions } from './courses/admin-drill-questions';
import { securityDrillQuestions } from './courses/security-drill-questions';
import { medicalDrillQuestions } from './courses/medical-drill-questions';
import { logisticsDrillQuestions } from './courses/logistics-drill-questions';
import { agDrillQuestions } from './courses/ag-drill-questions';

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  scenarios: Scenario[];
  drillQuestions: CourseDrillQuestion[];
  totalScenarios: number;
  role: 'officer' | 'soldier' | 'both';
}

export const COURSES: Course[] = [
  {
    id: 'defence-act',
    title: 'Zambia Defence Act',
    description: 'Master the legal framework governing the Zambia Defence Force. Learn about discipline, military offenses, rights and obligations under the Defence Act.',
    icon: '⚖️',
    color: '#4A5D23',
    scenarios: defenceActScenarios,
    drillQuestions: drillQuestions,
    totalScenarios: defenceActScenarios.length,
    role: 'both',
  },
  {
    id: 'military-customs',
    title: 'Military Customs & Courtesies',
    description: 'Learn the customs, traditions, and protocols of military life. From historical origins of ranks to saluting, dress regulations, and officer-NCO relations.',
    icon: '🎖️',
    color: '#8B4513',
    scenarios: customsScenarios,
    drillQuestions: customsDrillQuestions,
    totalScenarios: customsScenarios.length,
    role: 'both',
  },
  {
    id: 'mess-etiquette',
    title: 'Mess & Military Etiquette',
    description: 'Master the customs, traditions, and protocols of the military mess. From formal dinners to officer-NCO relationships and social etiquette.',
    icon: '🍷',
    color: '#1B4F72',
    scenarios: messScenarios,
    drillQuestions: messDrillQuestions,
    totalScenarios: messScenarios.length,
    role: 'both',
  },
  {
    id: 'leadership',
    title: 'Military Leadership',
    description: 'Develop essential leadership skills including man management, decision-making, discipline, and the officer-NCO relationship.',
    icon: '⭐',
    color: '#6C3483',
    scenarios: leadershipScenarios,
    drillQuestions: leadershipDrillQuestions,
    totalScenarios: leadershipScenarios.length,
    role: 'both',
  },
  {
    id: 'tactical-operations',
    title: 'Tactical Operations',
    description: 'Master military tactics including ambush response, cordon and search, patrol base establishment, fire and movement, and issuing operation orders.',
    icon: '🎯',
    color: '#1B4F72',
    scenarios: tacticalScenarios,
    drillQuestions: tacticalDrillQuestions,
    totalScenarios: tacticalScenarios.length,
    role: 'officer',
  },
  {
    id: 'admin-staff-duties',
    title: 'Administration & Staff Duties',
    description: 'Learn military administration including service writing, record management, message writing, and field office procedures.',
    icon: '📋',
    color: '#2E4053',
    scenarios: adminScenarios,
    drillQuestions: adminDrillQuestions,
    totalScenarios: adminScenarios.length,
    role: 'officer',
  },
  {
    id: 'internal-security',
    title: 'Internal Security & Counter-Insurgency',
    description: 'Understand internal security operations including curfew enforcement, road blocks, crowd dispersal, intelligence handling, and counter-insurgency tactics.',
    icon: '🛡️',
    color: '#7D6608',
    scenarios: securityScenarios,
    drillQuestions: securityDrillQuestions,
    totalScenarios: securityScenarios.length,
    role: 'officer',
  },
  {
    id: 'medical-services',
    title: 'Medical & Support Services',
    description: 'Learn about military medical services, essential services maintenance, medical evacuation, field hospital administration, and medical supply management.',
    icon: '🏥',
    color: '#922B21',
    scenarios: medicalScenarios,
    drillQuestions: medicalDrillQuestions,
    totalScenarios: medicalScenarios.length,
    role: 'both',
  },
  {
    id: 'military-logistics',
    title: 'Military Logistics & Supplies',
    description: 'Master military logistics including combat supply distribution, POL accounting, control point operations, and equipment maintenance.',
    icon: '🚛',
    color: '#17202A',
    scenarios: logisticsScenarios,
    drillQuestions: logisticsDrillQuestions,
    totalScenarios: logisticsScenarios.length,
    role: 'officer',
  },
  {
    id: 'ag-instructions',
    title: 'AG Instructions & Administration',
    description: 'Master military administration under AG INSTR 20 OF 66-1. Learn about administrative compliance, personnel management, record keeping, reporting requirements, and audit preparation.',
    icon: '📄',
    color: '#1A5276',
    scenarios: agInstructionsScenarios,
    drillQuestions: agDrillQuestions,
    totalScenarios: agInstructionsScenarios.length,
    role: 'officer',
  },
];

export function getCourse(courseId: string): Course | undefined {
  return COURSES.find(c => c.id === courseId);
}

export function getAllCourses(): Course[] {
  return COURSES;
}

// Get scenarios for a specific course
export function getCourseScenarios(courseId: string): Scenario[] {
  const course = getCourse(courseId);
  return course ? course.scenarios : [];
}

// Get drill questions for a specific course
export function getCourseDrillQuestions(courseId: string): DrillQuestion[] {
  const course = getCourse(courseId);
  return course ? course.drillQuestions : [];
}

// Get total scenarios across all courses
export function getTotalScenarios(): number {
  return COURSES.reduce((sum, course) => sum + course.totalScenarios, 0);
}

// Get courses filtered by role
export function getCoursesByRole(role: 'officer' | 'soldier'): Course[] {
  return COURSES.filter(course => course.role === role || course.role === 'both');
}

// Re-export scenario and drill types for consistency
export type { Scenario, Choice } from './scenarios';
export type { DrillQuestion } from './drillQuestions';

// Get a scenario by ID across ALL courses
export function getScenarioByIdFromAnyCourse(scenarioId: string): Scenario | undefined {
  for (const course of COURSES) {
    const found = course.scenarios.find(s => s.id === scenarioId);
    if (found) return found;
  }
  return undefined;
}