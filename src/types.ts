export interface Task {
  id: number;
  title: string;
  category: string;
  time: string;
  completed: boolean;
  details?: string;
  location?: string;
  tags?: string[];
}

export interface Note {
  id: number;
  title: string;
  content: string;
  date: string;
  color: string;
  tags?: string[];
}
