
import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, User, Bot, Loader2, X } from 'lucide-react';
import { Language, Message } from '../types';
import { chatWithBharatAI, startLiveVoiceSession } from '../services/geminiService';
import { encodePCM, decodePCM, decodeAudioData } from '../services/audioService';

const ChatInterface: React.FC<{ lang: Language }> = ({ lang }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', content: `Namaste! I am BharatAI. Ask me about schemes or jobs in ${lang}.`, timestamp: Date.now(), type: 'text' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [liveTranscription, setLiveTranscription] = useState('');
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const liveSessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, liveTranscription]);

  const handleSend = async (textOverride?: string) => {
    const text = textOverride || input;
    if (!text.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: Date.now(), type: 'text' };
    setMessages(prev => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setIsLoading(true);

    try {
      const history = messages.slice(-6).map(m => ({ role: m.role, parts: [{ text: m.content }] }));
      const response = await chatWithBharatAI(text, lang, history);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', content: response || '', timestamp: Date.now(), type: 'text' }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const stopLiveMode = () => {
    if (liveSessionRef.current) {
      liveSessionRef.current.then((session: any) => session.close());
    }
    setIsLiveMode(false);
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
  };

  const startLiveMode = async () => {
    setIsLiveMode(true);
    setLiveTranscription('Connecting to BharatAI Voice...');

    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const inputContext = new AudioContext({ sampleRate: 16000 });
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    liveSessionRef.current = startLiveVoiceSession(lang, {
      onopen: () => {
        setLiveTranscription('I am listening... speak naturally.');
        const source = inputContext.createMediaStreamSource(stream);
        const processor = inputContext.createScriptProcessor(4096, 1, 1);
        processor.onaudioprocess = (e: any) => {
          const inputData = e.inputBuffer.getChannelData(0);
          const pcmBase64 = encodePCM(inputData);
          liveSessionRef.current.then((session: any) => {
            session.sendRealtimeInput({ media: { data: pcmBase64, mimeType: 'audio/pcm;rate=16000' } });
          });
        };
        source.connect(processor);
        processor.connect(inputContext.destination);
      },
      onmessage: async (message: any) => {
        const audioData = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
        if (audioData && audioContextRef.current) {
          const bytes = decodePCM(audioData);
          const buffer = await decodeAudioData(bytes, audioContextRef.current);
          const source = audioContextRef.current.createBufferSource();
          source.buffer = buffer;
          source.connect(audioContextRef.current.destination);
          
          nextStartTimeRef.current = Math.max(nextStartTimeRef.current, audioContextRef.current.currentTime);
          source.start(nextStartTimeRef.current);
          nextStartTimeRef.current += buffer.duration;
          sourcesRef.current.add(source);
        }
        if (message.serverContent?.interrupted) {
          sourcesRef.current.forEach(s => s.stop());
          sourcesRef.current.clear();
        }
      },
      onclose: () => setIsLiveMode(false),
      onerror: () => setIsLiveMode(false)
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] -mx-4 relative overflow-hidden bg-slate-50">
      {isLiveMode && (
        <div className="absolute inset-0 z-40 bg-sky-900/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-white text-center">
          <button onClick={stopLiveMode} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20">
            <X size={24} />
          </button>
          <div className="relative mb-12">
            <div className="w-32 h-32 rounded-full border-4 border-sky-400 flex items-center justify-center animate-pulse">
              <Mic size={48} className="text-white" />
            </div>
            <div className="absolute inset-[-20px] rounded-full border-2 border-sky-400/30 animate-ping"></div>
          </div>
          <h3 className="text-xl font-bold mb-4">{liveTranscription}</h3>
          <p className="text-sky-200 text-sm">Tap the X to return to text chat</p>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-sky-100 text-sky-600' : 'bg-white border border-slate-100 shadow-sm'}`}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl text-sm ${m.role === 'user' ? 'bg-sky-600 text-white rounded-tr-none' : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'}`}>
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-sky-600" />
              <span className="text-xs text-slate-500 italic">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border-t border-slate-100 p-4 pb-8 space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {['Jobs nearby', 'Pension status', 'Ration card help'].map(s => (
            <button key={s} onClick={() => handleSend(s)} className="whitespace-nowrap bg-slate-100 px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-600 hover:bg-sky-50 transition-colors">
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={startLiveMode} className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 active:scale-90 transition-transform">
            <Mic size={22} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type or use mic..."
              className="w-full bg-slate-50 border-none rounded-2xl py-3.5 px-4 pr-12 text-sm outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button onClick={() => handleSend()} disabled={!input.trim() || isLoading} className="absolute right-2 top-1.5 w-9 h-9 bg-sky-600 text-white rounded-xl flex items-center justify-center disabled:opacity-30 transition-all">
              <Send size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
