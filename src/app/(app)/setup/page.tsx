"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { handleAutomatedSetup } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Zap, Cpu, Settings } from "lucide-react";
import type { AutomatedMiningSetupOutput } from "@/ai/flows/automated-mining-setup";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  cpuModel: z.string().min(2, "CPU model is required."),
  gpuModel: z.string().min(2, "GPU model is required."),
  ramCapacityGB: z.coerce.number().min(4, "RAM must be at least 4GB."),
  storageType: z.enum(["SSD", "HDD"]),
});

export default function SetupPage() {
  const [result, setResult] = useState<AutomatedMiningSetupOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cpuModel: "",
      gpuModel: "",
      ramCapacityGB: 16,
      storageType: "SSD",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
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
          <CardTitle>Simplified Mining Setup</CardTitle>
          <CardDescription>
            Enter your hardware specs to automatically get the best mining configuration.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="cpuModel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CPU Model</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AMD Ryzen 9 5950X" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gpuModel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>GPU Model</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., NVIDIA GeForce RTX 3090" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="ramCapacityGB"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>RAM (GB)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="storageType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Storage Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select storage type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="SSD">SSD</SelectItem>
                          <SelectItem value="HDD">HDD</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Zap className="mr-2 h-4 w-4" />
                )}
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
                <CardTitle className="flex items-center gap-2">
                  <Settings className="text-primary" />
                  Optimal Mining Parameters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Algorithm</span>
                  <span className="font-mono font-bold">{result.miningParameters.algorithm}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Threads</span>
                  <span className="font-mono font-bold">{result.miningParameters.threads}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Intensity</span>
                  <span className="font-mono font-bold capitalize">{result.miningParameters.intensity}</span>
                </div>
              </CardContent>
               <CardFooter>
                 <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Start Mining Now</Button>
               </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="text-primary" />
                  Hardware Compatibility
                </CardTitle>
              </CardHeader>
              <CardContent>
                {result.hardwareCompatibility.isCompatible ? (
                    <div className="text-center text-green-400 font-semibold flex items-center justify-center gap-2">
                        <span>Hardware is compatible</span>
                    </div>
                ) : (
                    <div className="text-center text-red-400 font-semibold">
                        Hardware may not be compatible
                    </div>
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
