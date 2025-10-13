
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, RefreshCw, Home, RotateCcw, RotateCw, CornerRightUp, CornerLeftUp, CornerRightDown, CornerLeftDown } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const ControlGroup = ({ title, onReset, children }: { title: string, onReset: () => void, children: React.ReactNode }) => (
    <div className="space-y-4 flex flex-col items-center">
        <div className="flex justify-between items-center w-full max-w-xs">
            <Label className="font-semibold text-lg">{title}</Label>
            <Button variant="ghost" size="icon" onClick={onReset} aria-label={`Resetar controles de ${title}`}>
                <RefreshCw className="w-4 h-4" />
            </Button>
        </div>
        {children}
    </div>
);

const DirectionalPad = ({ onMove, label, values }: { onMove: (direction: string) => void, label: string, values: { x: number, y: number } }) => (
    <div className="flex items-center justify-center gap-4">
      <div className="grid gap-2 justify-items-center">
        <div className="grid grid-cols-3 grid-rows-3 gap-2 w-40 h-40">
            <div className="col-start-2 row-start-1">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('up')}>
                    <ArrowUp />
                </Button>
            </div>
            <div className="col-start-1 row-start-2">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('left')}>
                    <ArrowLeft />
                </Button>
            </div>
            <div className="col-start-2 row-start-2 flex flex-col items-center justify-center text-xs text-muted-foreground">
                <span>{label}</span>
                <span>{values.x}, {values.y}</span>
            </div>
            <div className="col-start-3 row-start-2">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('right')}>
                    <ArrowRight />
                </Button>
            </div>
            <div className="col-start-2 row-start-3">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('down')}>
                    <ArrowDown />
                </Button>
            </div>
        </div>
      </div>
    </div>
);

const RobotPad = ({ onMove, values }: { onMove: (direction: string) => void, values: { x: number, y: number } }) => (
    <div className="flex items-center justify-center gap-4">
      <div className="grid gap-2 justify-items-center">
        <div className="grid grid-cols-3 grid-rows-3 gap-2 w-40 h-40">
            <div className="col-start-2 row-start-1">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('forward')}>
                    <ArrowUp />
                </Button>
            </div>
            <div className="col-start-1 row-start-2">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('turn-left')}>
                    <RotateCcw />
                </Button>
            </div>
            <div className="col-start-2 row-start-2 flex flex-col items-center justify-center text-xs text-muted-foreground">
                <span>Robô</span>
                 <span>{values.x}, {values.y}</span>
            </div>
            <div className="col-start-3 row-start-2">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('turn-right')}>
                    <RotateCw />
                </Button>
            </div>
            <div className="col-start-2 row-start-3">
                <Button variant="outline" size="icon" className="w-full h-full" onClick={() => onMove('backward')}>
                    <ArrowDown />
                </Button>
            </div>
        </div>
      </div>
    </div>
);

const ArmColumn = ({ side, onMove, values }: { side: 'Esquerdo' | 'Direito', onMove: (part: string, direction: string) => void, values: { shoulder: number, elbow: number } }) => (
    <div className="flex flex-col items-center space-y-4">
        <Label className="font-semibold">{side}</Label>
        <div className="space-y-2 text-center">
            <Label>Ombro</Label>
            <div className="flex justify-center gap-2">
                <Button variant="outline" size="icon" onClick={() => onMove('shoulder', 'up')}><CornerLeftUp /></Button>
                <Button variant="outline" size="icon" onClick={() => onMove('shoulder', 'down')}><CornerLeftDown /></Button>
            </div>
        </div>
        <div className="space-y-2 text-center">
            <Label>Cotovelo</Label>
            <div className="flex justify-center gap-2">
                <Button variant="outline" size="icon" onClick={() => onMove('elbow', 'up')}><CornerRightUp /></Button>
                <Button variant="outline" size="icon" onClick={() => onMove('elbow', 'down')}><CornerRightDown /></Button>
            </div>
        </div>
        <div className="text-center text-xs text-muted-foreground">
            O:{values.shoulder}, C:{values.elbow}
        </div>
    </div>
);

export function MotorControls() {
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0 });
  const [headPos, setHeadPos] = useState({ x: 0, y: 0 });
  const [leftArm, setLeftArm] = useState({ shoulder: 0, elbow: 0 });
  const [rightArm, setRightArm] = useState({ shoulder: 0, elbow: 0 });

  const resetAll = () => {
    setRobotPos({ x: 0, y: 0 });
    setHeadPos({ x: 0, y: 0 });
    setLeftArm({ shoulder: 0, elbow: 0 });
    setRightArm({ shoulder: 0, elbow: 0 });
  };

  const handleRobotMove = (direction: string) => {
    // Placeholder logic
    console.log("Robot:", direction);
  };
   const handleHeadMove = (direction: string) => {
    setHeadPos(prev => {
        switch (direction) {
            case 'up': return { ...prev, y: Math.min(90, prev.y + 5) };
            case 'down': return { ...prev, y: Math.max(-90, prev.y - 5) };
            case 'left': return { ...prev, x: Math.max(-90, prev.x - 5) };
            case 'right': return { ...prev, x: Math.min(90, prev.x + 5) };
            default: return prev;
        }
    });
  };

  const handleArmMove = (arm: 'left' | 'right', part: string, direction: string) => {
      const setter = arm === 'left' ? setLeftArm : setRightArm;
      setter(prev => {
          const currentVal = prev[part as keyof typeof prev];
          const newVal = direction === 'up' ? Math.min(180, currentVal + 5) : Math.max(0, currentVal - 5);
          return {...prev, [part]: newVal };
      });
  };

  return (
    <Card className="flex flex-col flex-shrink-0">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Controles dos Motores</CardTitle>
        <Button variant="ghost" size="icon" onClick={resetAll} aria-label="Resetar todos os controles">
          <Home className="w-5 h-5" />
          <span className="sr-only">Home Geral</span>
        </Button>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col md:flex-row justify-around items-center gap-4">
        
        <ControlGroup title="Robô" onReset={() => setRobotPos({ x: 0, y: 0 })}>
            <RobotPad onMove={handleRobotMove} values={robotPos} />
        </ControlGroup>
        
        <Separator orientation="vertical" className="hidden md:block self-stretch h-auto" />
        <Separator orientation="horizontal" className="md:hidden" />

        <ControlGroup title="Braços" onReset={() => { setLeftArm({ shoulder: 0, elbow: 0 }); setRightArm({ shoulder: 0, elbow: 0 }); }}>
            <div className="flex flex-row gap-8">
                <ArmColumn side="Esquerdo" onMove={(part, dir) => handleArmMove('left', part, dir)} values={leftArm} />
                <ArmColumn side="Direito" onMove={(part, dir) => handleArmMove('right', part, dir)} values={rightArm} />
            </div>
        </ControlGroup>

        <Separator orientation="vertical" className="hidden md:block self-stretch h-auto" />
        <Separator orientation="horizontal" className="md:hidden" />

        <ControlGroup title="Cabeça" onReset={() => setHeadPos({ x: 0, y: 0 })}>
             <DirectionalPad onMove={handleHeadMove} label="Cabeça" values={headPos} />
        </ControlGroup>
      </CardContent>
    </Card>
  );
}

    