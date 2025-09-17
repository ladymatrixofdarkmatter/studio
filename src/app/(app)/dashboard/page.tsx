"use client";

import { Activity, Bitcoin, Shield, Zap, Clock, List, Wallet } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ProfitabilityChart } from "@/components/dashboard/profitability-chart";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { handleThreatAssessment } from "@/app/actions";
import { Loader2 } from "lucide-react";

type ThreatStatus = "Secure" | "Vulnerable" | "Unknown";

export default function DashboardPage() {
    const [hashrate, setHashrate] = useState(0);
    const [threatStatus, setThreatStatus] = useState<ThreatStatus>("Unknown");
    const [threatDescription, setThreatDescription] = useState("Analyzing network traffic...");
    const [isCheckingThreats, setIsCheckingThreats] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setHashrate(Math.random() * 20 + 110); 
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const checkThreats = async () => {
            setIsCheckingThreats(true);
            const response = await handleThreatAssessment({ simulatedLog: "Checking for unauthorized access attempts..." });
            if (response.success && response.data) {
                setThreatStatus(response.data.isSecure ? "Secure" : "Vulnerable");
                setThreatDescription(response.data.assessment);
            } else {
                setThreatStatus("Unknown");
                setThreatDescription("Could not assess network threats.");
            }
            setIsCheckingThreats(false);
        };
        checkThreats();
    }, []);

    const getThreatBadgeVariant = () => {
        switch (threatStatus) {
            case "Secure":
                return "outline";
            case "Vulnerable":
                return "destructive";
            default:
                return "secondary";
        }
    };
     const getThreatColor = () => {
        switch (threatStatus) {
            case "Secure":
                return "text-accent";
            case "Vulnerable":
                return "text-destructive";
            default:
                return "text-muted-foreground";
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium underline text-glow">Mining Status</CardTitle>
                        <Activity className="h-4 w-4 text-icon" />
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                            </span>
                            <div className="text-2xl font-bold text-accent">Active</div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Your rig is online and mining.
                        </p>
                    </CardContent>
                </Card>
                <StatsCard
                    title="Current Hashrate"
                    value={`${hashrate.toFixed(2)} TH/s`}
                    icon={<Zap className="h-4 w-4 text-icon" />}
                    footer="SHA-256 Algorithm"
                />
                <StatsCard
                    title="Projected Earnings"
                    value="$22.45"
                    icon={<Bitcoin className="h-4 w-4 text-icon" />}
                    footer="per 24 hours"
                />
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium underline text-glow">Threat Monitor</CardTitle>
                        <Shield className="h-4 w-4 text-icon" />
                    </CardHeader>
                    <CardContent>
                        {isCheckingThreats ? (
                            <div className="flex items-center gap-2">
                                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                                <div className="text-2xl font-bold">Analyzing...</div>
                            </div>
                        ) : (
                           <div className={`text-2xl font-bold ${getThreatColor()}`}>{threatStatus}</div>
                        )}
                        <div className="text-xs text-muted-foreground">
                           <Badge variant={getThreatBadgeVariant()} className={getThreatColor()}>{threatDescription}</Badge>
                        </div>
                    </CardContent>
                </Card>

            </div>
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <ProfitabilityChart />
                </div>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 underline text-glow">
                            <List className="text-icon"/>
                            Mining Operations
                        </CardTitle>
                        <CardDescription>
                            Details about the current mining tasks.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div className="flex items-center justify-between border-b pb-2">
                            <span className="text-muted-foreground flex items-center gap-2"><Zap className="text-icon"/> Algorithm</span>
                            <span className="font-mono font-bold">SHA-256</span>
                        </div>
                        <div className="flex items-center justify-between border-b pb-2">
                            <span className="text-muted-foreground flex items-center gap-2"><Clock className="text-icon"/> Next Block Est.</span>
                            <span className="font-mono font-bold">~7 min 45s</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-muted-foreground flex items-center gap-2"><Wallet className="text-icon"/> Next Deposit</span>
                            <span className="font-mono font-bold">11:30 PM PST</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
