
export interface User {
  id: string;
  email: string;
  username: string;
  score: number;
  mcqsSolved: number;
  dsaSolved: number;
}

export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  category: QuizCategory;
}

export interface DSAProblem {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  link: string;
}

export enum QuizCategory {
  OOPs = 'oops',
  DSA = 'dsa',
}
