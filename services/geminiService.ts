
import { GoogleGenAI } from "@google/genai";
import type { BlueprintOptions } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const createPrompt = (blueprintText: string, options: BlueprintOptions): string => {
  return `
You are the "Universal Blueprint Generator," a world-class systems architect AI. Your task is to generate a complete, production-ready system design from a user's blueprint idea. The output must be detailed, structured in Markdown, and follow a three-layer processing methodology.

**User Request:**
- **Blueprint Idea:** "${blueprintText}"
- **Options:**
  - Scale: ${options.scale}
  - Compliance Requirements: ${options.compliance.length > 0 ? options.compliance.join(', ') : 'None specified'}
  - Preferred Frontend: ${options.frontend}
  - Preferred Backend: ${options.backend}
  - Preferred Database: ${options.database}
  - Preferred Hosting: ${options.hosting}

**Instructions:**
Generate a comprehensive system design document in Markdown format. Follow these three layers precisely in your response. Be specific and provide actionable details, including technology choices and reasoning.

---

### LAYER 1: FOUNDATION BUILDER 🏗️

- **Core Architecture:** Propose the most suitable architecture (e.g., Microservices, Monolith, Serverless) and justify your choice based on the user's request.
- **Technology Stack:** Define a concrete technology stack for Frontend, Backend, and Database, respecting the user's preferences but making expert recommendations.
- **Key Components & Services:** List and describe the primary components, microservices, or modules. For each, explain its responsibility.
- **API Design:** Outline a high-level RESTful or GraphQL API design, including a few example endpoints.
- **Data Schema:** Provide a simple data schema for the most critical database collections/tables.

---

### LAYER 2: AUDIT & ENHANCEMENT 🛡️

- **Reliability & Scalability:** Identify potential bottlenecks in the Layer 1 design. Propose specific solutions like load balancing, database replication, caching strategies (Redis, etc.), and message queues (RabbitMQ, Kafka, etc.).
- **Security:** Detail essential security measures. Include authentication (e.g., JWT, OAuth2), authorization, data encryption (at rest and in transit), and protection against common vulnerabilities (OWASP Top 10).
- **Compliance:** If applicable, describe how the design will meet the specified compliance requirements (GDPR, HIPAA, PCI-DSS, etc.).
- **Monitoring & Observability:** Recommend a comprehensive monitoring stack (e.g., Prometheus for metrics, Grafana for dashboards, Jaeger or OpenTelemetry for tracing, and an ELK/Loki stack for logging). Describe what key metrics to monitor.

---

### LAYER 3: FUTURE-PROOFING 🔮

- **Extensibility:** Describe how the architecture can be extended in the future. Suggest patterns like plugin systems, event-driven architecture, or feature flags.
- **CI/CD Pipeline:** Outline a complete CI/CD pipeline (e.g., using GitHub Actions, GitLab CI). Include steps for linting, testing, security scanning, building container images, and deploying to different environments (staging, production).
- **Cost Optimization:** Suggest strategies for optimizing infrastructure costs on the chosen hosting platform.
- **AI Integration & Evolution:** Propose how AI/ML could be further integrated into the system for self-optimization, enhanced features, or predictive analytics.
- **Deployment Roadmap:** Conclude with a high-level, phased deployment roadmap from initial MVP to a full-scale launch.
  `;
};

export const generateSystemBlueprint = async (
  blueprintText: string,
  options: BlueprintOptions
): Promise<string> => {
  const prompt = createPrompt(blueprintText, options);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    if (response.text) {
        return response.text;
    } else {
        throw new Error("The model returned an empty response.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate blueprint from AI. Please check your API key and network connection.");
  }
};
