"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AlertTriangle } from "lucide-react";

export function BetaDisclaimerDialog({ onAcknowledge }: { onAcknowledge: () => void }) {
  return (
    <AlertDialog open={true}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <AlertTriangle className="text-primary" />
            Beta Software Notice
          </AlertDialogTitle>
          <AlertDialogDescription className="pt-4">
            Welcome to MinerEase! Please be aware that this software is currently in beta and is intended for demonstration and educational purposes only.
            <br /><br />
            As a beta version, it may contain bugs, errors, or inaccuracies. All features, including simulated mining and financial data, are illustrative and should not be considered real financial advice or results. By using this application, you acknowledge that you are doing so at your own risk. The developers assume no liability for any issues, damages, or losses that may arise from its use.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onAcknowledge}>Acknowledge & Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
