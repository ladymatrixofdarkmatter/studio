"use client";

import { Activity, Bitcoin, Shield, Zap } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ProfitabilityChart } from "@/components/dashboard/profitability-chart";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
    const [hashrate, setHashrate] = useState(0);

    useEffect(() => {
        // Simulate hashrate fluctuations
        const interval = setInterval(() => {
            setHashrate(Math.random() * 20 + 110); // Random hashrate between 110-130 TH/s
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Mining Status</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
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
                    icon={<Zap className="h-4 w-4 text-muted-foreground" />}
                    footer="SHA-256 Algorithm"
                />
                <StatsCard
                    title="Projected Earnings"
                    value="$22.45"
                    icon={<Bitcoin className="h-4 w-4 text-muted-foreground" />}
                    footer="per 24 hours"
                />
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Threat Monitor</CardTitle>
                        <Shield className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Secure</div>
                        <div className="text-xs text-muted-foreground">
                           <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-none">No threats detected</Badge>
                        </div>
                    </CardContent>
                </Card>

            </div>
            <div>
                <ProfitabilityChart />
            </div>
        </div>
    );
}
