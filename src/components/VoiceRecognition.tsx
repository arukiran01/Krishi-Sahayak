import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VoiceRecognitionProps {
  onResult: (text: string) => void;
  isListening: boolean;
  onToggleListening: () => void;
  language?: string;
}

const VoiceRecognition = ({ onResult, isListening, onToggleListening, language = "en-US" }: VoiceRecognitionProps) => {
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      
      const recognition = recognitionRef.current;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-US';

      recognition.onstart = () => {
        toast({
          title: "Listening... / వింటున్నాను...",
          description: "Speak your farming question / మీ వ్యవసాయ ప్రశ్న చెప్పండి",
        });
      };

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          }
        }
        
        if (currentTranscript) {
          setTranscript(currentTranscript);
          onResult(currentTranscript);
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        toast({
          title: "Voice Error / వాయిస్ లోపం",
          description: "Please try again / దయచేసి మళ్లీ ప్రయత్నించండి",
          variant: "destructive"
        });
        onToggleListening();
      };

      recognition.onend = () => {
        if (isListening) {
          // Restart if we're supposed to be listening
          recognition.start();
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language, isListening, onResult, onToggleListening, toast]);

  useEffect(() => {
    if (isSupported && recognitionRef.current) {
      if (isListening) {
        try {
          recognitionRef.current.start();
        } catch (error) {
          console.error('Error starting recognition:', error);
        }
      } else {
        recognitionRef.current.stop();
      }
    }
  }, [isListening, isSupported]);

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
    }
  };

  if (!isSupported) {
    return (
      <div className="text-center p-4">
        <p className="text-muted-foreground">Voice recognition not supported in this browser</p>
        <p className="text-sm text-muted-foreground">వాయిస్ గుర్తింపు ఈ బ్రౌజర్‌లో మద్దతు లేదు</p>
      </div>
    );
  }

  return (
    <div className="text-center space-y-4">
      <Button
        size="lg"
        onClick={onToggleListening}
        className={`w-20 h-20 rounded-full ${
          isListening 
            ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
            : 'bg-primary hover:bg-primary/90'
        }`}
      >
        {isListening ? (
          <MicOff className="w-8 h-8" />
        ) : (
          <Mic className="w-8 h-8" />
        )}
      </Button>
      
      <div>
        <p className="text-sm font-medium">
          {isListening ? "Listening... / వింటున్నాను..." : "Tap to speak / మాట్లాడటానికి నొక్కండి"}
        </p>
        {transcript && (
          <div className="mt-2 p-2 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">"{transcript}"</p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => speakText(transcript)}
              className="mt-1"
            >
              <Volume2 className="w-4 h-4 mr-1" />
              Repeat / మళ్లీ వినండి
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceRecognition;