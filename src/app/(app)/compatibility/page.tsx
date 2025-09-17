"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { handleCompatibilityCheck } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, CheckCircle, XCircle, Cpu, FileQuestion } from "lucide-react";
import type { HardwareCompatibilityAssessmentOutput } from "@/ai/flows/hardware-compatibility-assessment";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const formSchema = z.object({
  cpuModel: z.string().min(2, "CPU model is required."),
  gpuModel: z.string().min(2, "GPU model is required."),
  ramCapacityGB: z.coerce.number().min(4, "RAM must be at least 4GB."),
  osName: z.string().min(2, "OS name is required."),
  miningSoftware: z.string().min(2, "Mining software name is required."),
});

export default function CompatibilityPage() {
  const [result, setResult] = useState<HardwareCompatibilityAssessmentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cpuModel: "AMD Ryzen 9 5950X",
      gpuModel: "NVIDIA GeForce RTX 3090",
      ramCapacityGB: 16,
      osName: "Windows 11",
      miningSoftware: "MinerEase v1.0",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await handleCompatibilityCheck(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: "Check Complete",
        description: "Hardware compatibility has been assessed.",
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
          <CardTitle>Hardware Compatibility Checker</CardTitle>
          <CardDescription>
            Let our AI expert validate if your hardware is ready for mining.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
              <FormField control={form.control} name="ramCapacityGB" render={({ field }) => (
                  <FormItem>
                    <FormLabel>RAM (GB)</FormLabel>
                    <FormControl><Input type="number" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
              )}/>
               <FormField control={form.control} name="osName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Operating System</FormLabel>
                    <FormControl><Input placeholder="e.g., Windows 11" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
              )}/>
               <FormField control={form.control} name="miningSoftware" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mining Software</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
              )}/>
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
            <CardContent className="text-center p-6">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-lg font-semibold">Assessing compatibility...</p>
              <p className="text-muted-foreground">Our AI is checking your hardware against requirements.</p>
            </CardContent>
          </Card>
        )}
        {!isLoading && !result && (
            <Card className="flex flex-col items-center justify-center h-full">
                 <CardContent className="text-center p-6">
                    <FileQuestion className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-lg font-semibold">Awaiting Check</p>
                    <p className="text-muted-foreground">Fill out the form to see your compatibility report.</p>
                </CardContent>
            </Card>
        )}
        {result && (
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Compatibility Report</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
              {result.isCompatible ? (
                <>
                  <CheckCircle className="h-16 w-16 text-accent" />
                  <h3 className="text-2xl font-bold">Compatible</h3>
                  <Badge variant="outline" className="border-accent text-accent">Ready to Mine!</Badge>
                </>
              ) : (
                <>
                  <XCircle className="h-16 w-16 text-destructive" />
                  <h3 className="text-2xl font-bold">Incompatible</h3>
                  <Badge variant="destructive">Action Required</Badge>
                </>
              )}
               <div className="text-left w-full pt-4">
                    <h4 className="font-semibold">Reason:</h4>
                    <p className="text-sm text-muted-foreground">{result.reason}</p>
                    <h4 className="font-semibold mt-4">Recommendations:</h4>
                    <p className="text-sm text-muted-foreground">{result.recommendations}</p>
                </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
