'use server';

/**
 * @fileOverview A threat assessment AI agent for monitoring mining security.
 *
 * - threatAssessment - A function that handles the threat assessment process.
 * - ThreatAssessmentInput - The input type for the threatAssessment function.
 * - ThreatAssessmentOutput - The return type for the threatAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const ThreatAssessmentInputSchema = z.object({
  simulatedLog: z.string().describe('A simulated log of network activity to be analyzed for threats.'),
});
export type ThreatAssessmentInput = z.infer<typeof ThreatAssessmentInputSchema>;

export const ThreatAssessmentOutputSchema = z.object({
  threatLevel: z.enum(["None", "Low", "Medium", "High"]).describe("The assessed threat level."),
  threatType: z.string().describe("The category of the threat, e.g., 'Malware', 'Unauthorized Access', 'Network Anomaly', or 'None'."),
  recommendation: z.string().describe("A specific, actionable step to mitigate the threat."),
  summary: z.string().describe('A brief, one-sentence summary of the security status.'),
});
export type ThreatAssessmentOutput = z.infer<typeof ThreatAssessmentOutputSchema>;

export async function threatAssessment(
  input: ThreatAssessmentInput
): Promise<ThreatAssessmentOutput> {
  return threatAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'threatAssessmentPrompt',
  input: {schema: ThreatAssessmentInputSchema},
  output: {schema: ThreatAssessmentOutputSchema},
  prompt: `You are a cybersecurity expert specializing in crypto mining operations.

Analyze the following simulated network log for any potential threats, such as malware, unauthorized access, or network intrusions.

Based on your analysis, determine the threat level, threat type, a specific recommendation for mitigation, and a concise, one-sentence summary of the security status.

If no threats are found, the threat level should be "None", the type should be "None", the recommendation should be "No action required", and the summary should state that the system is secure.

Simulated Log: "{{{simulatedLog}}}"
`,
});

const threatAssessmentFlow = ai.defineFlow(
  {
    name: 'threatAssessmentFlow',
    inputSchema: ThreatAssessmentInputSchema,
    outputSchema: ThreatAssessmentOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
