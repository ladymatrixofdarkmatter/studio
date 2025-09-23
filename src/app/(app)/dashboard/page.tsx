"use client";

import { Activity, Bitcoin, Shield, Zap, Clock, List, Wallet, AlertTriangle } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ProfitabilityChart } from "@/components/dashboard/profitability-chart";
import { MiningHistoryChart } from "@/components/dashboard/mining-history-chart";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { handleThreatAssessment } from "@/app/actions";
import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// In a real app, this would be imported from the flow file.
// We are defining it here to avoid the "use server" export error.
type ThreatAssessmentOutput = {
  threatLevel: "None" | "Low" | "Medium" | "High";
  threatType: string;
  recommendation: string;
  summary: string;
}
type ThreatLevel = "None" | "Low" | "Medium" | "High";

export default function DashboardPage() {
    const [hashrate, setHashrate] = useState<number | null>(null);
    const [threatAssessment, setThreatAssessment] = useState<ThreatAssessmentOutput | null>(null);
    const [isCheckingThreats, setIsCheckingThreats] = useState(true);

    useEffect(() => {
        const setInitialHashrate = () => {
             setHashrate(Math.random() * 20 + 110);
        }
        setInitialHashrate();
        const interval = setInterval(setInitialHashrate, 2000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const checkThreats = async () => {
            setIsCheckingThreats(true);
            const response = await handleThreatAssessment({ simulatedLog: "immediately investigate the miner process on the source host for unauthorized activity or compromise, and block the outbound connection to 192.168.1.105:8080" });
            if (response.success && response.data) {
                setThreatAssessment(response.data);
            } else {
                setThreatAssessment({
                    threatLevel: "High",
                    threatType: "System Error",
                    recommendation: "Threat monitor is offline. Restart the application.",
                    summary: "Could not assess network threats."
                });
            }
            setIsCheckingThreats(false);
        };
        checkThreats();
    }, []);

    const getThreatBadgeVariant = (level: ThreatLevel) => {
        switch (level) {
            case "None":
                return "outline";
            case "Low":
                return "secondary";
            case "Medium":
                return "default";
            case "High":
                return "destructive";
            default:
                return "secondary";
        }
    };
     const getThreatColor = (level: ThreatLevel) => {
        switch (level) {
            case "None":
                return "text-accent";
            case "Low":
                 return "text-yellow-500";
            case "Medium":
                return "text-primary";
            case "High":
                return "text-destructive";
            default:
                return "text-muted-foreground";
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="grid gap-4 lg:grid-cols-2">
                <ProfitabilityChart />
                <MiningHistoryChart />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="p-2">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium underline text-glow">Mining Status</CardTitle>
                        <Activity className="h-4 w-4 text-icon" />
                    </CardHeader>
                    <CardContent className="pb-2">
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                            </span>
                            <div className="text-xl font-bold text-accent">Active</div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Your rig is online and mining.
                        </p>
                    </CardContent>
                </Card>
                {hashrate === null ? (
                    <Card className="p-2">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium underline text-glow">Current Hashrate</CardTitle>
                            <Zap className="h-4 w-4 text-icon" />
                        </CardHeader>
                        <CardContent className="pb-2">
                            <Skeleton className="h-7 w-32 mb-1" />
                            <Skeleton className="h-3 w-24" />
                        </CardContent>
                    </Card>
                ) : (
                    <StatsCard
                        title="Current Hashrate"
                        value={`${hashrate.toFixed(2)} TH/s`}
                        icon={<Zap className="h-4 w-4 text-icon" />}
                        footer="SHA-256 Algorithm"
                        className="p-2"
                        valueClassName="text-xl"
                        contentClassName="pb-2"
                    />
                )}
                <StatsCard
                    title="Projected Earnings"
                    value="$22.45"
                    icon={<Bitcoin className="h-4 w-4 text-icon" />}
                    footer="per 24 hours"
                     className="p-2"
                    valueClassName="text-xl"
                    contentClassName="pb-2"
                />
                <Card className="p-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium flex items-center justify-between underline text-glow">
                           <span>Threat Monitor</span>
                           <Shield className="h-4 w-4 text-icon" />
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-2">
                        {isCheckingThreats ? (
                            <div className="flex items-center gap-2">
                                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                                <div className="text-xl font-bold">Analyzing...</div>
                            </div>
                        ) : threatAssessment && (
                           <>
                             <div className={`text-xl font-bold ${getThreatColor(threatAssessment.threatLevel)}`}>{threatAssessment.threatLevel} Threat</div>
                             <div className="text-xs text-muted-foreground space-x-1">
                                <Badge variant={getThreatBadgeVariant(threatAssessment.threatLevel)} className="mt-1">{threatAssessment.threatType}</Badge>
                             </div>
                             {threatAssessment.threatLevel !== "None" && (
                                <div className="mt-1 text-xs border-l-2 border-destructive pl-2 text-destructive flex items-start gap-1.5">
                                    <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0"/>
                                    <div><span className="font-bold">Recommendation:</span> {threatAssessment.recommendation}</div>
                                </div>
                             )}
                           </>
                        )}
                        
                    </CardContent>
                </Card>

            </div>
            <div className="grid gap-4 lg:grid-cols-3">
                 <Card className="lg:col-span-3">
                    <CardHeader className="p-4">
                        <CardTitle className="flex items-center gap-2 underline text-glow text-base">
                            <List className="text-icon"/>
                            Mining Operations
                        </CardTitle>
                        <CardDescription>
                            Details about the current mining tasks.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-3 gap-y-2 text-sm p-4 pt-0">
                        <div className="flex items-center justify-between border-b pb-2 md:border-b-0 md:flex-col md:items-start md:border-r md:pr-4">
                            <span className="text-muted-foreground flex items-center gap-2 text-xs"><Zap className="text-icon"/> Algorithm</span>
                            <span className="font-mono font-bold text-sm">SHA-256</span>
                        </div>
                        <div className="flex items-center justify-between border-b pb-2 md:border-b-0 md:flex-col md:items-start md:border-r md:px-4">
                            <span className="text-muted-foreground flex items-center gap-2 text-xs"><Clock className="text-icon"/> Next Block Est.</span>
                            <span className="font-mono font-bold text-sm">~7 min 45s</span>
                        </div>
                        <div className="flex items-center justify-between md:flex-col md:items-start md:pl-4">
                            <span className="text-muted-foreground flex items-center gap-2 text-xs"><Wallet className="text-icon"/> Next Deposit</span>
                            <span className="font-mono font-bold text-sm">11:30 PM PST</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
