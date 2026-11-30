export type Thought = {
  id: string;
  text: string;
  time: string;
  competencies: number[];
};

export type Competency = {
  id: string;
  skill: string;
  description: string;
};