'use server';

import { automatedMiningSetup, AutomatedMiningSetupInput } from "@/ai/flows/automated-mining-setup";
import { hardwareCompatibilityAssessment, HardwareCompatibilityAssessmentInput } from "@/ai/flows/hardware-compatibility-assessment";
import { threatAssessment, type ThreatAssessmentInput, type ThreatAssessmentOutput } from "@/ai/flows/threat-assessment";


export async function handleAutomatedSetup(input: AutomatedMiningSetupInput) {
    try {
        const result = await automatedMiningSetup(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to run automated setup." };
    }
}

export async function handleCompatibilityCheck(input: HardwareCompatibilityAssessmentInput) {
     try {
        const result = await hardwareCompatibilityAssessment(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to run compatibility check." };
    }
}

export async function handleThreatAssessment(input: ThreatAssessmentInput): Promise<{ success: boolean; data?: ThreatAssessmentOutput; error?: string; }> {
    try {
        const result = await threatAssessment(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to run threat assessment." };
    }
}
