// User Generated Content Storage
// Stores AI-generated content from uploaded materials

import { Scenario } from './scenarios';

export interface GeneratedContent {
  materialId: string;
  materialTitle: string;
  scenarios: Scenario[];
  drillQuestions: GeneratedDrillQuestion[];
  lessons: GeneratedLessons | null;
  generatedAt: string;
}

export interface GeneratedDrillQuestion {
  id: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference: string;
  category: string;
}

export interface GeneratedLessons {
  title: string;
  description: string;
  chapters: {
    id: string;
    title: string;
    content: string;
    order: number;
  }[];
}

// Get all generated content
export function getAllGeneratedContent(): GeneratedContent[] {
  const data = localStorage.getItem('generatedContent');
  return data ? JSON.parse(data) : [];
}

// Get generated content for specific material
export function getGeneratedContent(materialId: string): GeneratedContent | null {
  const all = getAllGeneratedContent();
  return all.find(c => c.materialId === materialId) || null;
}

// Save generated content
export function saveGeneratedContent(content: GeneratedContent): void {
  const all = getAllGeneratedContent();
  const index = all.findIndex(c => c.materialId === content.materialId);

  if (index >= 0) {
    all[index] = content;
  } else {
    all.push(content);
  }

  localStorage.setItem('generatedContent', JSON.stringify(all));
}

// Delete generated content
export function deleteGeneratedContent(materialId: string): void {
  const all = getAllGeneratedContent();
  const filtered = all.filter(c => c.materialId !== materialId);
  localStorage.setItem('generatedContent', JSON.stringify(filtered));
}

// Get all scenarios from user-generated content
export function getAllUserScenarios(): Scenario[] {
  const all = getAllGeneratedContent();
  return all.flatMap(c => c.scenarios || []);
}

// Get all drill questions from user-generated content
export function getAllUserDrillQuestions(): GeneratedDrillQuestion[] {
  const all = getAllGeneratedContent();
  return all.flatMap(c => c.drillQuestions || []);
}

// Create a course from generated content
export function createCourseFromGenerated(
  materialId: string,
  courseId: string
): {
  scenarios: Scenario[];
  drillQuestions: GeneratedDrillQuestion[];
  lessons: GeneratedLessons | null;
} | null {
  const content = getGeneratedContent(materialId);
  if (!content) return null;

  // Update scenarios with courseId
  const scenarios = (content.scenarios || []).map((s: Scenario) => ({
    ...s,
    courseId,
    consequence_tree_id: null,
    is_active: true,
  }));

  return {
    scenarios,
    drillQuestions: content.drillQuestions || [],
    lessons: content.lessons,
  };
}
