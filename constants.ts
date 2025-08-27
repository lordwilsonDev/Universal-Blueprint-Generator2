
import type { BlueprintOptions, ExampleBlueprint } from './types';

export const PROGRESS_MESSAGES: string[] = [
  'Parsing blueprint requirements...',
  'Coordinating with multiple AI architects...',
  'Layer 1: Building foundational architecture...',
  'Applying quantum confidence scoring...',
  'Layer 2: Auditing for every possible failure mode...',
  'Injecting predictive failure analysis...',
  'Layer 3: Future-proofing for the next decade...',
  'Implementing self-optimization models...',
  'Compiling final system design...',
];

export const INITIAL_OPTIONS: BlueprintOptions = {
  scale: 'startup',
  compliance: [],
  frontend: 'React',
  backend: 'Node.js',
  database: 'PostgreSQL',
  hosting: 'AWS',
};

export const EXAMPLE_BLUEPRINTS: ExampleBlueprint[] = [
  {
    name: 'E-Commerce',
    description: 'Multi-vendor marketplace',
    blueprintText: 'Multi-vendor marketplace with real-time inventory, payment processing, and ML recommendations',
    options: {
      scale: 'enterprise',
      compliance: ['PCI-DSS', 'GDPR'],
      frontend: 'React',
      backend: 'Node.js',
      database: 'PostgreSQL',
      hosting: 'AWS',
    },
  },
  {
    name: 'IoT Fleet',
    description: 'Real-time vehicle tracking',
    blueprintText: 'Real-time vehicle tracking with predictive maintenance for a fleet of 10,000 vehicles',
    options: {
      scale: 'global',
      backend: 'Go',
      database: 'DynamoDB',
      hosting: 'AWS',
    },
  },
  {
    name: 'Healthcare',
    description: 'HIPAA-compliant patient data platform',
    blueprintText: 'HIPAA-compliant patient data management platform with ML-powered health analytics and a secure patient portal.',
    options: {
      compliance: ['HIPAA', 'SOC2'],
      frontend: 'Angular',
      backend: 'Java',
      database: 'PostgreSQL',
      hosting: 'Azure',
    },
  },
];

export const COMPLIANCE_OPTIONS = ['GDPR', 'HIPAA', 'PCI-DSS', 'SOC2'];
