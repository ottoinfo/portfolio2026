export type TimelinePoint = {
  year: number;
  month?: number; // 1-12, optional for more precise positioning
  title: string;
  description?: string;
  category?: 'education' | 'work' | 'milestone' | 'skill';
  level?: number; // 0-100, for skill/experience level
};
