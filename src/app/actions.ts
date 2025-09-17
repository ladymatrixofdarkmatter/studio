"use server";

import { automatedMiningSetup, AutomatedMiningSetupInput } from "@/ai/flows/automated-mining-setup";
import { hardwareCompatibilityAssessment, HardwareCompatibilityAssessmentInput } from "@/ai/flows/hardware-compatibility-assessment";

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
