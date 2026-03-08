
import React, { useState, useEffect, useRef } from 'react';

const VoiceView: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [botSpeech, setBotSpeech] = useState('');
  const [bars, setBars] = useState<number[]>(new Array(40).fill(5));
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Basic Web Speech API check
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          }
        }
        if (currentTranscript) setTranscript(currentTranscript);
      };
    }

    // Animation loop for the audio visualizer
    const interval = setInterval(() => {
      if (isListening) {
        setBars(new Array(40).fill(0).map(() => Math.floor(Math.random() * 60) + 10));
      } else {
        setBars(new Array(40).fill(5));
      }
    }, 100);

    return () => {
      clearInterval(interval);
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [isListening]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setBotSpeech('');
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-gradient-to-b from-indigo-600 to-indigo-900 text-white p-8 items-center justify-center relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-400 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px] animate-pulse [animation-delay:1s]"></div>
      </div>

      <div className="z-10 text-center max-w-2xl w-full">
        <h2 className="text-3xl font-bold mb-2">Voice Assistant</h2>
        <p className="text-indigo-200 mb-12">I'm listening to your every word. Just speak naturally.</p>

        {/* Visualizer */}
        <div className="h-48 flex items-center justify-center gap-1 mb-12 px-10">
          {bars.map((height, i) => (
            <div 
              key={i} 
              className="w-1.5 bg-white/60 rounded-full transition-all duration-100 ease-in-out"
              style={{ height: `${height}px`, opacity: isListening ? (i % 2 === 0 ? 0.8 : 0.4) : 0.1 }}
            ></div>
          ))}
        </div>

        <div className="min-h-[80px] bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 mb-12">
          {transcript ? (
            <p className="text-xl font-medium italic text-indigo-50">"{transcript}"</p>
          ) : (
            <p className="text-indigo-300 italic">User: [Waiting for speech...]</p>
          )}
        </div>

        <button 
          onClick={toggleListening}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 group relative
            ${isListening 
              ? 'bg-red-500 shadow-[0_0_50px_rgba(239,68,68,0.5)] scale-110' 
              : 'bg-white shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-110'}`}
        >
          {isListening && (
            <div className="absolute inset-0 rounded-full animate-ping bg-red-400 opacity-20"></div>
          )}
          <svg className={`w-10 h-10 ${isListening ? 'text-white' : 'text-indigo-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isListening ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H10a1 1 0 01-1-1v-4z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            )}
          </svg>
        </button>

        <p className="mt-6 font-bold tracking-widest text-xs uppercase text-indigo-300">
          {isListening ? 'Stop Listening' : 'Tap to Start'}
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-indigo-300 text-xs font-semibold">
        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
        Speech Engine: WebSpeech + Gemini NLP
      </div>
    </div>
  );
};

export default VoiceView;
