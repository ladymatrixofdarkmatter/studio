'use server';

/**
 * @fileOverview A hardware compatibility assessment AI agent.
 *
 * - hardwareCompatibilityAssessment - A function that handles the hardware compatibility assessment process.
 * - HardwareCompatibilityAssessmentInput - The input type for the hardwareCompatibilityAssessment function.
 * - HardwareCompatibilityAssessmentOutput - The return type for the hardwareCompatibilityAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HardwareCompatibilityAssessmentInputSchema = z.object({
  cpuModel: z.string().describe('The model name of the CPU.'),
  gpuModel: z.string().describe('The model name of the GPU.'),
  ramCapacityGB: z.number().describe('The RAM capacity in GB.'),
  osName: z.string().describe('The name of the operating system.'),
  miningSoftware: z.string().describe('The name of the mining software.'),
});
export type HardwareCompatibilityAssessmentInput = z.infer<
  typeof HardwareCompatibilityAssessmentInputSchema
>;

const HardwareCompatibilityAssessmentOutputSchema = z.object({
  isCompatible: z.boolean().describe('Whether the hardware is compatible.'),
  recommendations: z
    .string()
    .describe('Recommendations for optimizing hardware performance.'),
  reason: z.string().describe('The reason for the compatibility assessment.'),
});
export type HardwareCompatibilityAssessmentOutput = z.infer<
  typeof HardwareCompatibilityAssessmentOutputSchema
>;

export async function hardwareCompatibilityAssessment(
  input: HardwareCompatibilityAssessmentInput
): Promise<HardwareCompatibilityAssessmentOutput> {
  return hardwareCompatibilityAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'hardwareCompatibilityAssessmentPrompt',
  input: {schema: HardwareCompatibilityAssessmentInputSchema},
  output: {schema: HardwareCompatibilityAssessmentOutputSchema},
  prompt: `You are an AI expert in assessing hardware compatibility for Bitcoin mining.

You will use the provided hardware information to determine if the configuration is compatible with the specified mining software. You will provide recommendations for optimizing hardware performance. If the configuration is not compatible, explain the reason.

Hardware Information:
CPU Model: {{{cpuModel}}}
GPU Model: {{{gpuModel}}}
RAM Capacity: {{{ramCapacityGB}}} GB
Operating System: {{{osName}}}
Mining Software: {{{miningSoftware}}}
`,
});

const hardwareCompatibilityAssessmentFlow = ai.defineFlow(
  {
    name: 'hardwareCompatibilityAssessmentFlow',
    inputSchema: HardwareCompatibilityAssessmentInputSchema,
    outputSchema: HardwareCompatibilityAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
