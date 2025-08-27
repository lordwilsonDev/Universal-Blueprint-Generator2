
export interface BlueprintOptions {
  scale: 'startup' | 'enterprise' | 'global';
  compliance: string[];
  frontend: 'React' | 'Vue' | 'Svelte' | 'Angular' | 'None';
  backend: 'Node.js' | 'Python' | 'Go' | 'Java' | 'None';
  database: 'PostgreSQL' | 'MongoDB' | 'MySQL' | 'DynamoDB' | 'None';
  hosting: 'AWS' | 'GCP' | 'Azure' | 'Vercel' | 'None';
}

export interface ExampleBlueprint {
  name: string;
  description: string;
  blueprintText: string;
  options: Partial<BlueprintOptions>;
}
