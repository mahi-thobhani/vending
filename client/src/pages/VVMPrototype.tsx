import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, AlertTriangle, Scale, Leaf, RefreshCw, Heart, UserCheck, Brain, ShoppingBag, Check, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// --- Types ---
type Step = 'START' | 'QBC' | 'DATA_INPUT' | 'SHOCK' | 'TRANSLATION' | 'RESOLUTION' | 'RESOURCES' | 'IDENTITY' | 'FINAL';
type Path = 'DIET' | 'CONSUMPTION' | null;

// --- Components ---

const StartScreen = ({ onStart }: { onStart: () => void }) => (
  <div className="flex flex-col items-center justify-center h-full text-center p-6 max-w-3xl mx-auto">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <div className="w-20 h-20 bg-primary text-primary-foreground flex items-center justify-center rounded-full mx-auto mb-8 shadow-xl">
        <Scale className="w-10 h-10" />
      </div>
      <h1 className="text-5xl md:text-7xl font-black font-mono tracking-tighter mb-6 text-primary">VIRTUE VENDING MACHINE</h1>
      <p className="text-xl md:text-2xl text-muted-foreground font-serif italic leading-relaxed">
        "Where the stories we cling to soften into the clarity we need"
      </p>
    </motion.div>
    
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      <Button size="lg" onClick={onStart} className="text-lg px-10 py-8 rounded-full border-2 border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all shadow-lg">
        BEGIN ASSESSMENT <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </motion.div>
  </div>
);

const QBCScreen = ({ onNext }: { onNext: () => void }) => {
  const [value, setValue] = useState<string>("");
  
  return (
    <div className="flex flex-col h-full max-w-xl mx-auto justify-center p-6">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4 text-muted-foreground font-mono text-xs uppercase">
          <Brain className="w-4 h-4" /> Step 1: Bias Confrontation
        </div>
        <h2 className="text-3xl font-bold mb-6 font-mono tracking-tight">Is your daily consumption driven mainly by convenience or ethics?</h2>
        <p className="text-muted-foreground mb-8">Be honest. This data establishes your baseline Ego Investment.</p>
      </div>

      <RadioGroup onValueChange={setValue} className="space-y-4 mb-8">
        <div className="flex items-center space-x-2 border p-4 hover:bg-accent cursor-pointer transition-colors">
          <RadioGroupItem value="convenience" id="r1" />
          <Label htmlFor="r1" className="flex-1 cursor-pointer font-mono">Primarily Convenience</Label>
        </div>
        <div className="flex items-center space-x-2 border p-4 hover:bg-accent cursor-pointer transition-colors">
          <RadioGroupItem value="mixed" id="r2" />
          <Label htmlFor="r2" className="flex-1 cursor-pointer font-mono">A Mix of Both</Label>
        </div>
        <div className="flex items-center space-x-2 border p-4 hover:bg-accent cursor-pointer transition-colors">
          <RadioGroupItem value="ethics" id="r3" />
          <Label htmlFor="r3" className="flex-1 cursor-pointer font-mono">Primarily Ethics</Label>
        </div>
      </RadioGroup>

      <Button onClick={onNext} disabled={!value} className="w-full rounded-none" size="lg">
        CONFIRM BIAS <ArrowRight className="ml-2 w-4 h-4" />
      </Button>
    </div>
  );
};

const DataInputScreen = ({ onNext }: { onNext: () => void }) => {
  return (
    <div className="flex flex-col h-full max-w-xl mx-auto justify-center p-6">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4 text-muted-foreground font-mono text-xs uppercase">
          <ShoppingBag className="w-4 h-4" /> Step 2: Data Input
        </div>
        <h2 className="text-3xl font-bold mb-6 font-mono tracking-tight">Weekly Consumption Metrics</h2>
      </div>

      <div className="space-y-8 mb-10">
        <div className="space-y-4">
          <Label className="font-mono uppercase text-xs">Meat-based meals per week</Label>
          <Slider defaultValue={[10]} max={21} step={1} className="py-4" />
          <div className="flex justify-between text-xs text-muted-foreground font-mono">
            <span>0</span>
            <span>10</span>
            <span>21+</span>
          </div>
        </div>

        <div className="space-y-4">
          <Label className="font-mono uppercase text-xs">Packaged snacks per week</Label>
          <Slider defaultValue={[15]} max={30} step={1} className="py-4" />
          <div className="flex justify-between text-xs text-muted-foreground font-mono">
            <span>0</span>
            <span>15</span>
            <span>30+</span>
          </div>
        </div>

        <div className="space-y-4">
          <Label className="font-mono uppercase text-xs">New clothing items per month</Label>
          <Slider defaultValue={[4]} max={10} step={1} className="py-4" />
          <div className="flex justify-between text-xs text-muted-foreground font-mono">
            <span>0</span>
            <span>5</span>
            <span>10+</span>
          </div>
        </div>
      </div>

      <Button onClick={onNext} className="w-full rounded-none" size="lg">
        CALCULATE IMPACT <ArrowRight className="ml-2 w-4 h-4" />
      </Button>
    </div>
  );
};

const ShockScreen = ({ onNext }: { onNext: () => void }) => {
  const [count, setCount] = useState(0);
  const target = 4.5;

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= target) {
          clearInterval(interval);
          return target;
        }
        return prev + 0.1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-full justify-center items-center bg-destructive text-destructive-foreground p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10 mix-blend-multiply"></div>
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="z-10 text-center max-w-2xl w-full"
      >
        <div className="flex justify-center mb-4">
          <AlertTriangle className="w-16 h-16 animate-pulse text-white" />
        </div>
        <h2 className="text-lg md:text-xl font-mono uppercase tracking-widest mb-2 font-bold opacity-90">Your Actual Ethical Cost:</h2>
        
        <div className="mb-6">
          <span className="text-xl md:text-2xl font-medium font-serif italic block mb-1">Consumes the resource share of</span>
          <span className="text-7xl md:text-8xl font-black font-mono leading-none block my-2 text-white drop-shadow-lg">
            {count.toFixed(1)}
          </span>
          <span className="text-2xl md:text-4xl font-bold font-mono uppercase block">ENTITIES</span>
        </div>
        
        <div className="bg-black/20 p-6 backdrop-blur-md border-l-4 border-white mb-8 text-left max-w-xl mx-auto shadow-xl">
          <p className="font-mono text-sm md:text-base leading-relaxed text-white">
             This level of consumption is mathematically unsustainable and contributes directly to systemic resource inequity.
          </p>
        </div>

        <Button 
          onClick={onNext} 
          variant="secondary" 
          size="lg"
          className="rounded-full border-2 border-white bg-white text-destructive hover:bg-transparent hover:text-white font-bold text-lg px-8 py-6 shadow-lg transition-all hover:scale-105"
        >
          UNDERSTAND WHY <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </motion.div>
    </div>
  );
};

const TranslationScreen = ({ onNext }: { onNext: () => void }) => (
  <div className="flex flex-col h-full max-w-2xl mx-auto justify-center p-6">
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4 text-muted-foreground font-mono text-xs uppercase">
        <Scale className="w-4 h-4" /> Step 4: Ethical Translation
      </div>
      <h2 className="text-4xl font-bold mb-8 font-mono tracking-tight">The Hidden Cost of Entitlement</h2>
      
      <div className="grid gap-6 mb-8">
        <div className="border-l-4 border-destructive pl-6 py-2">
          <h3 className="font-bold font-mono text-lg mb-2">Systemic Impact</h3>
          <p className="text-muted-foreground">Your "convenience" relies on an invisible supply chain of labor exploitation and environmental degradation. The 4.5 entities figure isn't just a number; it represents land stolen from future generations.</p>
        </div>
        
        <div className="border-l-4 border-primary pl-6 py-2">
          <h3 className="font-bold font-mono text-lg mb-2">The Equity Gap</h3>
          <p className="text-muted-foreground">While you consume 450% of your share, 3.2 billion people consume less than 15%. This imbalance is maintained by your daily choices.</p>
        </div>
      </div>
    </div>

    <Button onClick={onNext} className="w-full rounded-none" size="lg">
      RESOLVE DISSONANCE <ArrowRight className="ml-2 w-4 h-4" />
    </Button>
  </div>
);

const ResolutionScreen = ({ onSelect }: { onSelect: (path: Path) => void }) => (
  <div className="flex flex-col h-full max-w-4xl mx-auto justify-center p-6">
    <div className="mb-10 text-center">
      <div className="flex justify-center gap-2 mb-4 text-muted-foreground font-mono text-xs uppercase">
        <RefreshCw className="w-4 h-4" /> Step 5: Ethical Resolutions
      </div>
      <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono tracking-tight">Choose Your Path to Resolution</h2>
      <p className="text-muted-foreground">You cannot undo the past, but you can change the trajectory. Select a commitment.</p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div 
        onClick={() => onSelect('DIET')}
        className="group border-2 border-border p-8 hover:border-primary cursor-pointer transition-all hover:bg-secondary relative"
      >
        <div className="mb-6 bg-secondary group-hover:bg-background w-12 h-12 flex items-center justify-center rounded-sm">
          <Leaf className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold font-mono mb-2 group-hover:text-primary transition-colors">Plant-Forward Commitment</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Radically reduce animal product consumption. Shift to a Satvic/Vegan diet to minimize suffering units and water usage immediately.
        </p>
        <div className="font-mono text-xs uppercase tracking-wider font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
          Select Path <ArrowRight className="ml-2 w-3 h-3" />
        </div>
      </div>

      <div 
        onClick={() => onSelect('CONSUMPTION')}
        className="group border-2 border-border p-8 hover:border-primary cursor-pointer transition-all hover:bg-secondary relative"
      >
        <div className="mb-6 bg-secondary group-hover:bg-background w-12 h-12 flex items-center justify-center rounded-sm">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold font-mono mb-2 group-hover:text-primary transition-colors">Minimalist Consumption</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Reject fast fashion and disposable culture. Commit to the "Buy It For Life" philosophy and radical repair/reuse practices.
        </p>
        <div className="font-mono text-xs uppercase tracking-wider font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
          Select Path <ArrowRight className="ml-2 w-3 h-3" />
        </div>
      </div>
    </div>
  </div>
);

const ResourcesScreen = ({ path, onNext }: { path: Path; onNext: () => void }) => (
  <div className="flex flex-col h-full max-w-2xl mx-auto justify-center p-6">
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4 text-muted-foreground font-mono text-xs uppercase">
        {path === 'DIET' ? <Leaf className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />} 
        Step 6: Actionable Resources
      </div>
      <h2 className="text-3xl font-bold mb-4 font-mono tracking-tight">
        {path === 'DIET' ? 'Tools for a Plant-Forward Life' : 'Tools for Ethical Durability'}
      </h2>
      <p className="text-muted-foreground mb-8">Here are the practical guides to support your commitment.</p>
      
      <div className="space-y-4 mb-8">
        {path === 'DIET' ? (
          <>
            <div className="border p-4 flex items-center gap-4 hover:bg-secondary cursor-pointer">
              <div className="w-10 h-10 bg-green-100 text-green-700 flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold font-mono">Satvic Diet Starter Kit</h4>
                <p className="text-xs text-muted-foreground">High-energy, cruelty-free recipes.</p>
              </div>
              <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground" />
            </div>
            <div className="border p-4 flex items-center gap-4 hover:bg-secondary cursor-pointer">
              <div className="w-10 h-10 bg-green-100 text-green-700 flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold font-mono">Local Sourcing Guide</h4>
                <p className="text-xs text-muted-foreground">Find farmers markets near you.</p>
              </div>
              <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground" />
            </div>
          </>
        ) : (
          <>
            <div className="border p-4 flex items-center gap-4 hover:bg-secondary cursor-pointer">
              <div className="w-10 h-10 bg-blue-100 text-blue-700 flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold font-mono">The Repair Manifesto</h4>
                <p className="text-xs text-muted-foreground">Techniques for extending object life.</p>
              </div>
              <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground" />
            </div>
            <div className="border p-4 flex items-center gap-4 hover:bg-secondary cursor-pointer">
              <div className="w-10 h-10 bg-blue-100 text-blue-700 flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold font-mono">Ethical Brand Directory</h4>
                <p className="text-xs text-muted-foreground">Verified fair-labor supply chains.</p>
              </div>
              <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground" />
            </div>
          </>
        )}
      </div>
    </div>

    <Button onClick={onNext} className="w-full rounded-none" size="lg">
      AFFIRM IDENTITY <ArrowRight className="ml-2 w-4 h-4" />
    </Button>
  </div>
);

const IdentityScreen = ({ path, onNext }: { path: Path; onNext: () => void }) => {
  const label = path === 'DIET' ? "I am an Ethical Steward" : "I am a Catalyst for Equity";

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto justify-center p-6 text-center">
      <div className="mb-12">
        <div className="flex justify-center gap-2 mb-6 text-muted-foreground font-mono text-xs uppercase">
          <UserCheck className="w-4 h-4" /> Step 7: Identity Affirmation
        </div>
        <h2 className="text-2xl font-mono mb-8 text-muted-foreground">To solidify this change, you must accept your new role.</h2>
        
        <div className="relative inline-block">
          <div className="absolute -inset-1 bg-primary opacity-10 blur-lg"></div>
          <h1 className="relative text-4xl md:text-6xl font-black font-mono tracking-tighter border-y-4 border-primary py-6 px-4">
            "{label.toUpperCase()}"
          </h1>
        </div>
      </div>

      <Button onClick={onNext} className="w-full max-w-md mx-auto rounded-none text-lg py-8" size="lg">
        I ACCEPT THIS IDENTITY
      </Button>
    </div>
  );
};

const FinalScreen = ({ onRestart }: { onRestart: () => void }) => (
  <div className="flex flex-col h-full max-w-2xl mx-auto justify-center p-6 text-center">
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mb-12"
    >
      <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6">
        <Check className="w-10 h-10" />
      </div>
      <h1 className="text-4xl font-black font-mono mb-4">RESOLUTION ACHIEVED</h1>
      <p className="text-lg text-muted-foreground max-w-lg mx-auto mb-8">
        You have successfully realigned your moral self-image. Remember: Focus on humility over perfection.
      </p>

      <div className="bg-secondary p-6 text-left border-l-4 border-primary mb-8">
        <h3 className="font-bold font-mono text-sm uppercase mb-2 flex items-center gap-2">
          <Heart className="w-4 h-4" /> Sustained Practice
        </h3>
        <p className="text-sm text-muted-foreground">
          Your journey has just begun. We will prompt you for a re-assessment in 30 days to measure your adherence to this new identity.
        </p>
      </div>
    </motion.div>

    <Button onClick={onRestart} variant="outline" className="w-full max-w-xs mx-auto rounded-none">
      <RefreshCw className="mr-2 w-4 h-4" /> RESTART PROTOCOL
    </Button>
  </div>
);


// --- Main Wizard Component ---

export default function VVMPrototype() {
  const [step, setStep] = useState<Step>('START');
  const [path, setPath] = useState<Path>(null);

  const nextStep = () => {
    const flow: Step[] = ['START', 'QBC', 'DATA_INPUT', 'SHOCK', 'TRANSLATION', 'RESOLUTION', 'RESOURCES', 'IDENTITY', 'FINAL'];
    const currentIndex = flow.indexOf(step);
    if (currentIndex < flow.length - 1) {
      setStep(flow[currentIndex + 1]);
    }
  };

  const handleResolutionSelect = (selectedPath: Path) => {
    setPath(selectedPath);
    nextStep();
  };

  const restart = () => {
    setStep('START');
    setPath(null);
  };

  return (
    <div className="h-screen w-full bg-background text-foreground overflow-hidden relative">
      {/* Progress Bar */}
      {step !== 'START' && step !== 'FINAL' && (
        <div className="absolute top-0 left-0 w-full h-1 bg-secondary">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ 
              width: `${(['START', 'QBC', 'DATA_INPUT', 'SHOCK', 'TRANSLATION', 'RESOLUTION', 'RESOURCES', 'IDENTITY', 'FINAL'].indexOf(step) / 8) * 100}%` 
            }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full w-full"
        >
          {step === 'START' && <StartScreen onStart={nextStep} />}
          {step === 'QBC' && <QBCScreen onNext={nextStep} />}
          {step === 'DATA_INPUT' && <DataInputScreen onNext={nextStep} />}
          {step === 'SHOCK' && <ShockScreen onNext={nextStep} />}
          {step === 'TRANSLATION' && <TranslationScreen onNext={nextStep} />}
          {step === 'RESOLUTION' && <ResolutionScreen onSelect={handleResolutionSelect} />}
          {step === 'RESOURCES' && <ResourcesScreen path={path} onNext={nextStep} />}
          {step === 'IDENTITY' && <IdentityScreen path={path} onNext={nextStep} />}
          {step === 'FINAL' && <FinalScreen onRestart={restart} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
