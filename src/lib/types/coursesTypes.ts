export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  instructor: {
    id: string;
    name: string;
  };
  price: number;
  duration: number; // in minutes
  level: "beginner" | "intermediate" | "advanced";
  status: "draft" | "published" | "archived";
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseData {
  title: string;
  description: string;
  thumbnail?: string;
  price: number;
  duration: number;
  level: "beginner" | "intermediate" | "advanced";
}