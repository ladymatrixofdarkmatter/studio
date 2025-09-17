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
  isSecure: z.boolean().describe('Whether the system is currently considered secure.'),
  assessment: z.string().describe('A brief summary of the security status and any detected threats.'),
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

Based on your analysis, determine if the system is secure. Provide a concise, one-sentence assessment of the current security status.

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
