// Types for course lessons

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