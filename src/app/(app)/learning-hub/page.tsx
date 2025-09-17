
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Bitcoin, Cpu, Zap, Network, HelpCircle, ArrowRight, Clock, Box } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HashPowerDistributionChart } from "@/components/learning-hub/hash-power-distribution-chart";

const StatCard = ({ title, value, tooltip, icon }: { title: string, value: string, tooltip: string, icon: React.ReactNode }) => (
    <Card>
        <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center justify-between underline text-glow">
                <div className="flex items-center gap-2">
                    {icon}
                    <span>{title}</span>
                </div>
                 <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <HelpCircle className="h-4 w-4 text-icon cursor-pointer" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{tooltip}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-3xl font-bold font-mono">{value}</p>
        </CardContent>
    </Card>
);

const Block = ({ height, transactions, size, miner }: { height: number, transactions: number, size: string, miner: string }) => (
    <div className="bg-card p-4 rounded-lg border flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Box className="h-8 w-8 text-primary" />
            <div>
                <p className="font-semibold font-mono text-primary">Block #{height}</p>
                <p className="text-sm text-muted-foreground">{transactions} transactions</p>
            </div>
        </div>
        <div className="text-right hidden sm:block">
            <p className="text-sm font-mono">{size}</p>
            <p className="text-xs text-muted-foreground">Mined by <span className="font-semibold text-accent">{miner}</span></p>
        </div>
        <ArrowRight className="h-5 w-5 text-icon" />
    </div>
)


export default function LearningHubPage() {
  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline mb-2 underline text-glow">Blockchain Explorer</h1>
        <p className="text-lg text-muted-foreground">An interactive overview of the mining process.</p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
                title="Hashrate"
                value="125.3 TH/s"
                tooltip="The total combined computational power being used to mine and process transactions on the network."
                icon={<Zap className="text-icon" />}
            />
            <StatCard
                title="Difficulty"
                value="83.1 T"
                tooltip="A relative measure of how difficult it is to find a new block. The difficulty adjusts to keep block times stable."
                icon={<Cpu className="text-icon" />}
            />
             <StatCard
                title="Next Block"
                value="~8 min"
                tooltip="The estimated time until the next block is found and added to the blockchain."
                icon={<Clock className="text-icon" />}
            />
             <StatCard
                title="Reward"
                value="3.125 BTC"
                tooltip="The amount of new Bitcoin rewarded to the miner who successfully solves a block. This halves approximately every four years."
                icon={<Bitcoin className="text-icon" />}
            />
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="underline text-glow">Key Concepts</CardTitle>
                        <CardDescription>Understand the fundamentals of blockchain and mining.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger>What is a Hash?</AccordionTrigger>
                                <AccordionContent>
                                A hash is a unique, fixed-size string of characters that is generated from a piece of data. In Bitcoin, the SHA-256 algorithm is used to hash transaction data. It's a one-way function, meaning you can't reverse it to get the original data. Miners compete to find a specific hash to create a new block.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger>What is Proof-of-Work?</AccordionTrigger>
                                <AccordionContent>
                                Proof-of-Work (PoW) is the consensus mechanism that Bitcoin uses to secure its network. It requires miners to perform a huge number of computations to find a valid hash for the next block. This "work" proves they have expended computational effort, which prevents spam and secures the network.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3">
                                <AccordionTrigger>What is a Block Reward?</AccordionTrigger>
                                <AccordionContent>
                                The block reward is a fixed amount of new Bitcoin that is awarded to the miner who successfully solves the computational puzzle and adds a new block to the blockchain. This reward, combined with transaction fees, is the economic incentive for miners to maintain the network. The reward halves approximately every four years in an event called the "halving".
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <HashPowerDistributionChart />
            </div>
        </div>

      <Card>
        <CardHeader>
            <CardTitle className="underline text-glow">Latest Blocks</CardTitle>
            <CardDescription>A real-time feed of new blocks being added to the blockchain.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Block height={840225} transactions={2451} size="1.78 MB" miner="HashForge Pool" />
            <Block height={840224} transactions={3102} size="2.01 MB" miner="Foundry USA" />
            <Block height={840223} transactions={1988} size="1.55 MB" miner="AntPool" />
             <Block height={840222} transactions={2873} size="1.92 MB" miner="ViaBTC" />
        </CardContent>
      </Card>
    </div>
  );
}
