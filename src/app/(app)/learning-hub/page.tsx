"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bitcoin, Cpu, Zap, Network } from "lucide-react";
import Image from 'next/image';

export default function LearningHubPage() {
  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline mb-2">Welcome to the Learning Hub</h1>
        <p className="text-lg text-muted-foreground">Your guide to understanding the world of cryptocurrency mining.</p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <Image 
              src="https://picsum.photos/seed/hashrate/600/400"
              alt="Abstract hashrate visualization"
              width={600}
              height={400}
              className="rounded-t-lg object-cover"
              data-ai-hint="abstract hashrate"
            />
            <CardTitle className="pt-4">What is Hashrate?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Hashrate is the speed at which your computer is performing mining operations. A higher hashrate increases your chances of solving a block and earning rewards. It's measured in hashes per second (H/s).
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
             <Image 
              src="https://picsum.photos/seed/blockchain/600/400"
              alt="Blockchain visualization"
              width={600}
              height={400}
              className="rounded-t-lg object-cover"
              data-ai-hint="blockchain visualization"
            />
            <CardTitle className="pt-4">How Mining Works</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Mining is the process of verifying and adding transactions to the blockchain. Miners use powerful hardware to solve complex mathematical problems. The first to solve it gets to add the next block and is rewarded.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
             <Image 
              src="https://picsum.photos/seed/mining-pool/600/400"
              alt="Network of connected nodes"
              width={600}
              height={400}
              className="rounded-t-lg object-cover"
              data-ai-hint="network nodes"
            />
            <CardTitle className="pt-4">Mining Pools</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              A mining pool is a group of miners who combine their hashrate to increase their collective chance of finding a block. Rewards are then distributed proportionally based on the work contributed by each miner.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>Answers to common questions about mining.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger><div className="flex items-center gap-2"><Bitcoin/>What am I earning?</div></AccordionTrigger>
              <AccordionContent>
                You are earning Bitcoin (BTC) for contributing your computing power to secure the network. The amount you earn depends on your hashrate, the network difficulty, and pool fees.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger><div className="flex items-center gap-2"><Cpu />What hardware is best?</div></AccordionTrigger>
              <AccordionContent>
                For Bitcoin, ASIC (Application-Specific Integrated Circuit) miners are the most efficient. However, GPUs can be used for mining other cryptocurrencies. MinerEase helps you optimize for the hardware you have.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger><div className="flex items-center gap-2"><Zap />Is mining profitable?</div></AccordionTrigger>
              <AccordionContent>
                Profitability depends on several factors: your hardware's efficiency, electricity cost, the current price of Bitcoin, and the mining difficulty. Our dashboard provides real-time profitability estimates.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger><div className="flex items-center gap-2"><Network />What is network difficulty?</div></AccordionTrigger>
              <AccordionContent>
                Network difficulty is a measure of how hard it is to find a new block. It adjusts automatically to ensure that blocks are found at a stable rate (approximately every 10 minutes for Bitcoin).
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
