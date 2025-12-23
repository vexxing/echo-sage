import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, Volume2, VolumeX, Sparkles, MicOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { querySage, AIResponse } from "@/lib/sage-ai";
import { VoiceVisualizer } from "./VoiceVisualizer";
import { Card } from "@/components/ui/card";
import libraryBg from "@assets/generated_images/futuristic_anime_library_background_with_glowing_scrolls.png";

interface Message {
  role: "user" | "sage";
  content: string;
  data?: any;
}

export function SageInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "sage", content: "I am the Echo-Sage. Ask me of any world, any warrior, any power." }
  ]);
  const [input, setInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synth = window.speechSynthesis;

  // Initialize speech recognition on mount
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.language = "en-US";

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript.trim());
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const speak = (text: string) => {
    if (!voiceEnabled) return;
    
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    const voices = synth.getVoices();
    const preferredVoice = voices.find(v => v.name.includes("Google UK English Male") || v.name.includes("Daniel"));
    if (preferredVoice) utterance.voice = preferredVoice;
    
    utterance.pitch = 0.8;
    utterance.rate = 1.0;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    
    synth.speak(utterance);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    try {
      const response = await querySage(userMsg.content);
      setIsThinking(false);
      
      const sageMsg: Message = { 
        role: "sage", 
        content: response.text,
        data: response.relatedData 
      };
      
      setMessages(prev => [...prev, sageMsg]);
      speak(response.text);
    } catch (e) {
      setIsThinking(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center font-body">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
         <img src={libraryBg} className="w-full h-full object-cover opacity-40" alt="background" />
         <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-4xl h-[90vh] flex flex-col gap-4 p-4">
        
        {/* Header */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-between p-4 glass-panel rounded-lg"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden border-2 border-secondary shadow-[0_0_15px_var(--color-primary)]">
                <Sparkles className="w-6 h-6 text-white animate-pulse" />
              </div>
            </div>
            <div>
              <h1 className="font-display text-2xl text-white tracking-widest text-glow">ECHO-SAGE</h1>
              <p className="font-tech text-xs text-secondary/80 tracking-wider">LEVEL 99 KNOWLEDGE KEEPER</p>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="icon"
            className="text-white hover:bg-white/10"
            onClick={() => {
              setVoiceEnabled(!voiceEnabled);
              if (voiceEnabled) synth.cancel();
            }}
          >
            {voiceEnabled ? <Volume2 /> : <VolumeX />}
          </Button>
        </motion.div>

        {/* Chat Area */}
        <Card className="flex-1 glass-panel border-none bg-black/40 overflow-hidden relative flex flex-col">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50" />
           
           <ScrollArea className="flex-1 p-6" ref={scrollRef}>
             <div className="flex flex-col gap-6">
               <AnimatePresence mode="popLayout">
                 {messages.map((msg, idx) => (
                   <motion.div 
                     key={idx}
                     initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                   >
                     <div className={`max-w-[80%] rounded-2xl p-4 ${
                       msg.role === 'user' 
                         ? 'bg-primary/20 border border-primary/30 text-white rounded-tr-none' 
                         : 'bg-card border border-white/10 text-gray-200 rounded-tl-none shadow-[0_0_20px_rgba(0,0,0,0.5)]'
                     }`}>
                       <p className="text-lg leading-relaxed">{msg.content}</p>
                       
                       {msg.data && (
                         <motion.div 
                           initial={{ height: 0, opacity: 0 }}
                           animate={{ height: "auto", opacity: 1 }}
                           className="mt-3 p-3 bg-black/40 rounded border-l-2 border-secondary"
                         >
                           <p className="font-tech text-xs text-secondary mb-1 uppercase tracking-wider">
                             {msg.data.role || msg.data.topic || "ENTITY"}
                           </p>
                            {msg.data.image && (
                              <img src={msg.data.image} alt="entity" className="w-full h-32 object-cover rounded mb-2 border border-white/10" />
                            )}
                           <p className="text-sm text-gray-400 italic">
                             Source: {msg.data.anime}
                           </p>
                         </motion.div>
                       )}
                     </div>
                   </motion.div>
                 ))}
                 
                 {isThinking && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     className="flex justify-start"
                   >
                     <div className="bg-card border border-white/10 rounded-2xl rounded-tl-none p-4 flex gap-2">
                       <span className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                       <span className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                       <span className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
           </ScrollArea>

           {/* Voice Status */}
           <div className="h-12 flex items-center justify-center border-t border-white/5 bg-black/20">
              <VoiceVisualizer isSpeaking={isSpeaking} />
           </div>
        </Card>

        {/* Input Area */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass-panel p-2 rounded-full flex items-center gap-2 pl-6 pr-2"
        >
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask of lore, characters, or power levels..."
            className="border-none bg-transparent focus-visible:ring-0 text-lg placeholder:text-gray-500 font-tech h-12 flex-1"
          />
          
          <Button 
            size="icon" 
            className={`h-10 w-10 rounded-full transition-all ${
              isListening 
                ? 'bg-accent text-black animate-pulse' 
                : 'bg-primary/40 text-white hover:bg-primary/60'
            }`}
            onClick={toggleListening}
            title={isListening ? "Stop listening" : "Start listening"}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>

          <Button 
            size="icon" 
            className="h-10 w-10 rounded-full bg-secondary text-black hover:bg-secondary/80 hover:scale-105 transition-transform"
            onClick={handleSend}
          >
            <Send className="w-5 h-5" />
          </Button>
        </motion.div>

      </div>
    </div>
  );
}
