export interface Project {
  id: number;
  name: string;
  max_count: number;
  created_at: string;
}

export interface ProjectWithProgress extends Project {
  completed_count: number;
}

export interface Counter {
  id: number;
  project_id: number;
  number: number;
  completed: boolean;
}
