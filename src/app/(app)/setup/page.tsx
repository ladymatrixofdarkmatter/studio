"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { handleAutomatedSetup, handleCompatibilityCheck } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Zap, Cpu, Settings, FileQuestion, CheckCircle, XCircle } from "lucide-react";
import type { AutomatedMiningSetupOutput } from "@/ai/flows/automated-mining-setup";
import type { HardwareCompatibilityAssessmentOutput } from "@/ai/flows/hardware-compatibility-assessment";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const setupSchema = z.object({
  cpuModel: z.string().min(2, "CPU model is required."),
  gpuModel: z.string().min(2, "GPU model is required."),
  ramCapacityGB: z.coerce.number().min(4, "RAM must be at least 4GB."),
  storageType: z.enum(["SSD", "HDD"]),
});

const compatibilitySchema = z.object({
  cpuModel: z.string().min(2, "CPU model is required."),
  gpuModel: z.string().min(2, "GPU model is required."),
  ramCapacityGB: z.coerce.number().min(4, "RAM must be at least 4GB."),
  osName: z.string().min(2, "OS name is required."),
  miningSoftware: z.string().min(2, "Mining software name is required."),
});

function AutomatedSetupForm() {
  const [result, setResult] = useState<AutomatedMiningSetupOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof setupSchema>>({
    resolver: zodResolver(setupSchema),
    defaultValues: {
      cpuModel: "",
      gpuModel: "",
      ramCapacityGB: 16,
      storageType: "SSD",
    },
  });

  async function onSubmit(values: z.infer<typeof setupSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await handleAutomatedSetup(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: "Setup Complete",
        description: "Optimal mining parameters have been identified.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error,
      });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="underline text-glow">Simplified Mining Setup</CardTitle>
          <CardDescription>
            Enter your hardware specs to automatically get the best mining configuration.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField control={form.control} name="cpuModel" render={({ field }) => (
                  <FormItem>
                    <FormLabel>CPU Model</FormLabel>
                    <FormControl><Input placeholder="e.g., AMD Ryzen 9 5950X" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
              )}/>
              <FormField control={form.control} name="gpuModel" render={({ field }) => (
                  <FormItem>
                    <FormLabel>GPU Model</FormLabel>
                    <FormControl><Input placeholder="e.g., NVIDIA GeForce RTX 3090" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
              )}/>
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="ramCapacityGB" render={({ field }) => (
                    <FormItem>
                      <FormLabel>RAM (GB)</FormLabel>
                      <FormControl><Input type="number" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="storageType" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Storage Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select storage type" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="SSD">SSD</SelectItem>
                          <SelectItem value="HDD">HDD</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                )}/>
              </div>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                Find Optimal Settings
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className="space-y-6">
        {isLoading && (
            <Card className="flex flex-col items-center justify-center h-full">
                <CardContent className="text-center p-6">
                    <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary mb-4" />
                    <p className="text-lg font-semibold">Analyzing your hardware...</p>
                    <p className="text-muted-foreground">Our AI is finding the best settings for you.</p>
                </CardContent>
            </Card>
        )}
        {result && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 underline text-glow"><Settings className="text-icon" />Optimal Mining Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Algorithm</span><span className="font-mono font-bold">{result.miningParameters.algorithm}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Threads</span><span className="font-mono font-bold">{result.miningParameters.threads}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Intensity</span><span className="font-mono font-bold capitalize">{result.miningParameters.intensity}</span></div>
              </CardContent>
               <CardFooter>
                 <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Start Mining Now</Button>
               </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 underline text-glow"><Cpu className="text-icon" />Hardware Compatibility</CardTitle>
              </CardHeader>
              <CardContent>
                {result.hardwareCompatibility.isCompatible ? (
                    <div className="text-center text-accent font-semibold flex items-center justify-center gap-2"><span>Hardware is compatible</span></div>
                ) : (
                    <div className="text-center text-destructive font-semibold">Hardware may not be compatible</div>
                )}
                <p className="mt-2 text-sm text-muted-foreground text-center">{result.hardwareCompatibility.recommendations}</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

function CompatibilityForm() {
  const [result, setResult] = useState<HardwareCompatibilityAssessmentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof compatibilitySchema>>({
    resolver: zodResolver(compatibilitySchema),
    defaultValues: {
      cpuModel: "AMD Ryzen 9 5950X",
      gpuModel: "NVIDIA GeForce RTX 3090",
      ramCapacityGB: 16,
      osName: "Windows 11",
      miningSoftware: "MinerEase v1.0",
    },
  });

  async function onSubmit(values: z.infer<typeof compatibilitySchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await handleCompatibilityCheck(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({ variant: "destructive", title: "Error", description: response.error });
    }
  }
  
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="underline text-glow">Hardware Compatibility Checker</CardTitle>
          <CardDescription>Let our AI expert validate if your hardware is ready for mining.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="cpuModel" render={({ field }) => ( <FormItem><FormLabel>CPU Model</FormLabel><FormControl><Input placeholder="e.g., AMD Ryzen 9 5950X" {...field} /></FormControl><FormMessage /></FormItem> )}/>
              <FormField control={form.control} name="gpuModel" render={({ field }) => ( <FormItem><FormLabel>GPU Model</FormLabel><FormControl><Input placeholder="e.g., NVIDIA GeForce RTX 3090" {...field} /></FormControl><FormMessage /></FormItem> )}/>
              <FormField control={form.control} name="ramCapacityGB" render={({ field }) => ( <FormItem><FormLabel>RAM (GB)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )}/>
              <FormField control={form.control} name="osName" render={({ field }) => ( <FormItem><FormLabel>Operating System</FormLabel><FormControl><Input placeholder="e.g., Windows 11" {...field} /></FormControl><FormMessage /></FormItem> )}/>
              <FormField control={form.control} name="miningSoftware" render={({ field }) => ( <FormItem><FormLabel>Mining Software</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )}/>
              <Button type="submit" disabled={isLoading} className="w-full !mt-6">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Cpu className="mr-2 h-4 w-4" />}
                Check Compatibility
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {isLoading && (
          <Card className="flex flex-col items-center justify-center h-full">
            <CardContent className="text-center p-6"><Loader2 className="mx-auto h-12 w-12 animate-spin text-primary mb-4" /><p className="text-lg font-semibold">Assessing compatibility...</p><p className="text-muted-foreground">Our AI is checking your hardware against requirements.</p></CardContent>
          </Card>
        )}
        {!isLoading && !result && ( <Card className="flex flex-col items-center justify-center h-full"><CardContent className="text-center p-6"><FileQuestion className="mx-auto h-12 w-12 text-muted-foreground mb-4" /><p className="text-lg font-semibold">Awaiting Check</p><p className="text-muted-foreground">Fill out the form to see your compatibility report.</p></CardContent></Card> )}
        {result && (
          <Card className="h-full">
            <CardHeader><CardTitle className="underline text-glow">Compatibility Report</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
              {result.isCompatible ? (
                <><CheckCircle className="h-16 w-16 text-accent" /><h3 className="text-2xl font-bold">Compatible</h3><Badge variant="outline" className="border-accent text-accent">Ready to Mine!</Badge></>
              ) : (
                <><XCircle className="h-16 w-16 text-destructive" /><h3 className="text-2xl font-bold">Incompatible</h3><Badge variant="destructive">Action Required</Badge></>
              )}
               <div className="text-left w-full pt-4">
                    <h4 className="font-semibold">Reason:</h4><p className="text-sm text-muted-foreground">{result.reason}</p>
                    <h4 className="font-semibold mt-4">Recommendations:</h4><p className="text-sm text-muted-foreground">{result.recommendations}</p>
                </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}


export default function SetupPage() {
    return (
        <Tabs defaultValue="setup">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="setup">Automated Setup</TabsTrigger>
                <TabsTrigger value="compatibility">Compatibility Check</TabsTrigger>
            </TabsList>
            <TabsContent value="setup" className="pt-6">
                <AutomatedSetupForm />
            </TabsContent>
            <TabsContent value="compatibility" className="pt-6">
                <CompatibilityForm />
            </TabsContent>
        </Tabs>
    )
}
