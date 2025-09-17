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
    // In a real application, you might add more complex logic here.
    // For this educational example, we'll determine security based on keywords.
    const isMalwareDetected = /malware|virus|trojan/i.test(input.simulatedLog);
    const isUnauthorizedAccess = /unauthorized access|brute-force|intrusion/i.test(input.simulatedLog);

    if (isMalwareDetected || isUnauthorizedAccess) {
        return {
            isSecure: false,
            assessment: 'Potential threat detected. Immediate action recommended.',
        };
    }

    // If no specific threats are found, we call the LLM for a general assessment.
    const { output } = await prompt(input);

    // Provide a default secure message if the LLM returns a generic or empty assessment.
    if (output && output.isSecure && output.assessment.length > 10) {
       return output;
    } else {
       return {
           isSecure: true,
           assessment: 'No threats detected. System is secure.',
       };
    }
  }
);
