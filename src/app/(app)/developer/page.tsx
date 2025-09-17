"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Terminal, HardDrive, Zap, Code } from "lucide-react";

export default function DeveloperPage() {
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState<string[]>(["Welcome to the HashForge developer console.", "Type 'help' to see available commands."]);
  const outputRef = useRef<HTMLDivElement>(null);

  const executeCommand = (cmd: string) => {
    const newOutput = [...output, `> ${cmd}`];
    let response = "";

    switch (cmd.toLowerCase()) {
      case "help":
        response = "Available commands: help, status, clear, test-connection";
        break;
      case "status":
        response = "System status: OK. Hashrate: 125.3 TH/s. Temp: 68°C.";
        break;
      case "clear":
        setOutput([]);
        return;
      case "test-connection":
        response = "Pinging mining-pool.hashforge.io... Reply received. Connection successful.";
        break;
      default:
        response = `Command not found: ${cmd}. Type 'help' for a list of commands.`;
    }
    setOutput([...newOutput, response]);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (command.trim()) {
      executeCommand(command);
      setCommand("");
    }
  };
  
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);


  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 underline text-glow">
            <Terminal className="text-icon" />
            Developer Console
          </CardTitle>
          <CardDescription>
            An interface for advanced debugging and system interaction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            ref={outputRef}
            className="h-64 bg-black rounded-md p-4 font-code text-sm text-green-400 overflow-y-auto mb-4"
          >
            {output.map((line, index) => (
              <p key={index} className="whitespace-pre-wrap">{line}</p>
            ))}
          </div>
          <form onSubmit={handleCommandSubmit} className="flex gap-2">
            <span className="text-green-400 font-code text-lg mt-1">&gt;</span>
            <Input
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Type a command..."
              className="font-code bg-black border-gray-700 text-green-400 focus:ring-primary"
            />
            <Button type="submit">Send</Button>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 underline text-glow"><Zap className="text-icon" /> Advanced Settings</CardTitle>
            <CardDescription>Fine-tune the application's behavior.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-3">
                <Label htmlFor="debug-mode" className="flex flex-col space-y-1">
                    <span>Debug Mode</span>
                    <span className="font-normal leading-snug text-muted-foreground">Enable verbose logging to the console.</span>
                </Label>
                <Switch id="debug-mode" />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-3">
                <Label htmlFor="beta-features" className="flex flex-col space-y-1">
                    <span>Beta Features</span>
                    <span className="font-normal leading-snug text-muted-foreground">Access new, unstable features.</span>
                </Label>
                <Switch id="beta-features" />
            </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 underline text-glow"><HardDrive className="text-icon" /> Mining Endpoint</CardTitle>
            <CardDescription>Configure the connection to the mining pool.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <Label htmlFor="endpoint-url">Endpoint URL</Label>
                <Input id="endpoint-url" defaultValue="stratum+tcp://us-east.hashforge-pool.io:3333" />
            </div>
             <Button className="w-full">Update Endpoint</Button>
        </CardContent>
      </Card>
    </div>
  );
}
