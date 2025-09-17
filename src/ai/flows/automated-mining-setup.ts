
'use server';

/**
 * @fileOverview Automated mining setup flow using AI to determine optimal mining parameters.
 *
 * - automatedMiningSetup - A function that handles the automated mining setup process.
 * - AutomatedMiningSetupInput - The input type for the automatedMiningSetup function.
 * - AutomatedMiningSetupOutput - The return type for the automatedMiningSetup function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatedMiningSetupInputSchema = z.object({
  cpuModel: z.string().describe('The model name of the CPU.'),
  gpuModel: z.string().describe('The model name of the GPU.'),
  ramCapacityGB: z.number().describe('The RAM capacity in GB.'),
  storageType: z.enum(['SSD', 'HDD']).describe('The type of storage drive (SSD or HDD).'),
});
export type AutomatedMiningSetupInput = z.infer<typeof AutomatedMiningSetupInputSchema>;

const MiningParametersSchema = z.object({
  algorithm: z.string().describe('The optimal mining algorithm for the hardware.'),
  threads: z.number().describe('The optimal number of threads to use for mining.'),
  intensity: z.string().describe('The optimal mining intensity setting.'),
});

const HardwareCompatibilityResultSchema = z.object({
  isCompatible: z.boolean().describe('Whether the hardware is compatible with the mining application.'),
  recommendations: z.string().describe('Recommendations for hardware upgrades or configuration changes.'),
});

const AutomatedMiningSetupOutputSchema = z.object({
  miningParameters: MiningParametersSchema.describe('Optimal mining parameters for the given hardware.'),
  hardwareCompatibility: HardwareCompatibilityResultSchema.describe('Hardware compatibility assessment and recommendations.'),
});
export type AutomatedMiningSetupOutput = z.infer<typeof AutomatedMiningSetupOutputSchema>;


const identifyOptimalMiningParameters = ai.defineTool(
    {
        name: 'identifyOptimalMiningParameters',
        description: 'Analyzes hardware specifications to determine optimal mining algorithm, number of threads, and intensity.',
        inputSchema: AutomatedMiningSetupInputSchema,
        outputSchema: MiningParametersSchema,
    },
    async (input) => {
        // Placeholder implementation - replace with actual logic to determine optimal parameters
        // based on CPU, GPU, RAM, and storage.
        return {
            algorithm: 'SHA-256',
            threads: 8,
            intensity: 'high',
        };
    }
);

const assessHardwareCompatibility = ai.defineTool(
    {
        name: 'assessHardwareCompatibility',
        description: 'Validates hardware configuration for compatibility and provides recommendations.',
        inputSchema: AutomatedMiningSetupInputSchema,
        outputSchema: HardwareCompatibilityResultSchema,
    },
    async (input) => {
        // Placeholder implementation - replace with actual logic to assess hardware compatibility
        // and provide recommendations.
        return {
            isCompatible: true,
            recommendations: 'Ensure drivers are up to date.',
        };
    }
);

export async function automatedMiningSetup(input: AutomatedMiningSetupInput): Promise<AutomatedMiningSetupOutput> {
  return automatedMiningSetupFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatedMiningSetupPrompt',
  input: {schema: AutomatedMiningSetupInputSchema},
  output: {schema: AutomatedMiningSetupOutputSchema},
  tools: [identifyOptimalMiningParameters, assessHardwareCompatibility],
  prompt: `You are an AI assistant that helps users set up Bitcoin mining on their Windows PC.

The user will provide their hardware specifications, including CPU model, GPU model, RAM capacity, and storage type.

Use the identifyOptimalMiningParameters tool to determine the optimal mining algorithm, number of threads, and intensity for the user's hardware.

Use the assessHardwareCompatibility tool to assess the hardware compatibility and provide recommendations.

Present the results to the user in a clear and concise manner.
`,
});

const automatedMiningSetupFlow = ai.defineFlow(
  {
    name: 'automatedMiningSetupFlow',
    inputSchema: AutomatedMiningSetupInputSchema,
    outputSchema: AutomatedMiningSetupOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
