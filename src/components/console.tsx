
"use client";

import type { FormEvent } from 'react';
import { useState, useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send } from 'lucide-react';

type LogEntry = {
  timestamp: string;
  source: 'SYSTEM' | 'USER';
  message: string;
};

export function Console() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [input, setInput] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial logs
    const now = new Date();
    const initialLogs = [
      { timestamp: new Date(now.getTime() - 2000).toLocaleTimeString(), source: 'SYSTEM', message: 'Connecting to Ambrosio OS...' },
      { timestamp: new Date(now.getTime() - 1000).toLocaleTimeString(), source: 'SYSTEM', message: 'Firmware: v1.0.2' },
      { timestamp: new Date(now.getTime()).toLocaleTimeString(), source: 'SYSTEM', message: 'Connection established. Ready for commands.' },
    ];
    setLogs(initialLogs);
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [logs]);

  const addLog = (source: 'SYSTEM' | 'USER', message: string) => {
    setLogs(prev => [...prev, { timestamp: new Date().toLocaleTimeString(), source, message }]);
  };

  const handleCommand = (command: string) => {
    addLog('USER', command);
    setInput('');
    
    // Simulate system response
    setTimeout(() => {
      switch (command.toLowerCase().trim()) {
        case 'help':
          addLog('SYSTEM', 'Available commands: help, status, clear, motor.test');
          break;
        case 'status':
          addLog('SYSTEM', 'Status: OK. All systems operational.');
          break;
        case 'clear':
          setLogs([]);
          addLog('SYSTEM', 'Console cleared.');
          break;
        case 'motor.test':
            addLog('SYSTEM', 'Running motor diagnostics...');
            setTimeout(() => addLog('SYSTEM', 'Pan/Tilt: OK'), 500);
            setTimeout(() => addLog('SYSTEM', 'Zoom/Focus: OK'), 1000);
            setTimeout(() => addLog('SYSTEM', 'Diagnostics complete.'), 1500);
            break;
        default:
          addLog('SYSTEM', `Unknown command: "${command}"`);
      }
    }, 300);
  };
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      handleCommand(input);
    }
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle>Console</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col min-h-0">
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-4 font-mono text-xs">
            {logs.map((log, index) => (
              <div key={index} className="flex">
                <span className="text-muted-foreground mr-2">{log.timestamp}</span>
                <span className={log.source === 'USER' ? 'text-primary' : 'text-foreground/80'}>{log.source === 'USER' ? `> ${log.message}` : log.message}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
          <Input 
            placeholder="Enter command..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="font-mono text-sm"
          />
          <Button type="submit" size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
