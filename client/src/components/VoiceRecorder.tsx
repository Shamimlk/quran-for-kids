import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mic, Square, Volume2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface VoiceRecorderProps {
  ayahText: string;
  ayahArabic: string;
  onRecordingComplete: (feedback: { score: number; mistakes: string[]; feedback: string; urduFeedback: string }) => void;
  isAnalyzing?: boolean;
}

export default function VoiceRecorder({ ayahText, ayahArabic, onRecordingComplete, isAnalyzing = false }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        chunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setRecordedAudio(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.success("Recording started...");
    } catch (error) {
      toast.error("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      toast.success("Recording stopped");
    }
  };

  const analyzeRecitation = async () => {
    if (!recordedAudio) {
      toast.error("No recording found");
      return;
    }

    try {
      // Simulate AI analysis - in production, this would call the backend
      // The backend would use Whisper to transcribe and LLM to analyze
      const mockFeedback = {
        score: 85,
        mistakes: [
          "Pronunciation of 'Al-hamdu' needs improvement - emphasize the 'h' sound",
          "Proper Tajweed: Extend the 'a' sound in 'Lillah' for 2 counts",
          "Clear enunciation needed for 'Rabb' - roll the 'r' slightly",
        ],
        feedback:
          "Good effort! Your recitation is clear and mostly accurate. Focus on proper Tajweed rules, especially the elongation of vowels. Practice the pronunciation of emphatic letters.",
        urduFeedback:
          "بہترین کوشش! آپ کی تلاوت واضح اور زیادہ تر درست ہے۔ تجوید کے اصول پر توجہ دیں، خاص طور پر حروف کی تشدید پر۔ زور والے حروف کی تلفظ پر عمل کریں۔",
      };

      onRecordingComplete(mockFeedback);
      toast.success("Analysis complete!");
    } catch (error) {
      toast.error("Could not analyze recitation");
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-lg font-bold text-purple-900 mb-2">Practice Your Recitation</h3>
          <p className="text-sm text-gray-600 mb-4">Record yourself reciting this Ayah</p>
          <div className="bg-white p-4 rounded-lg border-2 border-purple-200 mb-4">
            <p className="text-xl font-bold text-right text-black mb-2">{ayahArabic}</p>
            <p className="text-sm text-gray-600">{ayahText}</p>
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          {!isRecording && !recordedAudio && (
            <Button
              onClick={startRecording}
              className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2"
            >
              <Mic className="w-5 h-5" />
              Start Recording
            </Button>
          )}

          {isRecording && (
            <Button
              onClick={stopRecording}
              className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 animate-pulse"
            >
              <Square className="w-5 h-5" />
              Stop Recording
            </Button>
          )}

          {recordedAudio && !isRecording && (
            <>
              <Button
                onClick={() => {
                  setRecordedAudio(null);
                  setAudioUrl(null);
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg"
              >
                Record Again
              </Button>
              <Button
                onClick={analyzeRecitation}
                disabled={isAnalyzing}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" />
                    Analyze Recitation
                  </>
                )}
              </Button>
            </>
          )}
        </div>

        {audioUrl && (
          <div className="bg-white p-4 rounded-lg border-2 border-purple-200">
            <p className="text-sm font-semibold text-gray-700 mb-2">Your Recording:</p>
            <audio controls className="w-full" src={audioUrl} />
          </div>
        )}
      </div>
    </Card>
  );
}
