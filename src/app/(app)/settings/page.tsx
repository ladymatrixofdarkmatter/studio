"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Wallet, Save } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useEffect } from "react";

const formSchema = z.object({
  walletAddress: z.string().min(26, "Please enter a valid Bitcoin address.").max(62, "Please enter a valid Bitcoin address."),
  autoPayout: z.boolean().default(true),
});

export default function SettingsPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      walletAddress: "",
      autoPayout: true,
    },
  });

  useEffect(() => {
    const savedSettings = localStorage.getItem("minerEaseSettings");
    if (savedSettings) {
      try {
        const { walletAddress, autoPayout } = JSON.parse(savedSettings);
        form.reset({ walletAddress, autoPayout });
      } catch (e) {
        console.error("Failed to parse settings from localStorage", e);
      }
    }
  }, [form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    localStorage.setItem("minerEaseSettings", JSON.stringify(values));
    toast({
      title: "Settings Saved",
      description: "Your payout information has been updated.",
    });
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="underline text-glow">Settings</CardTitle>
          <CardDescription>
            Manage your payout settings and preferences.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="walletAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bitcoin Wallet Address</FormLabel>
                     <div className="flex items-center">
                        <Wallet className="h-5 w-5 mr-3 text-icon" />
                        <FormControl>
                          <Input placeholder="Enter your BTC wallet address..." {...field} />
                        </FormControl>
                    </div>
                    <FormDescription>
                      This is where your mined Bitcoin will be sent.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="autoPayout"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <FormLabel>Automated Payouts</FormLabel>
                        <FormDescription>
                        Automatically transfer mined Bitcoin to your wallet daily.
                        </FormDescription>
                    </div>
                    <FormControl>
                        <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        />
                    </FormControl>
                  </FormItem>
                )}
                />
              <Button type="submit" className="w-full">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
