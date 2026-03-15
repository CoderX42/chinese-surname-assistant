import { useState, useCallback, useRef, useEffect } from 'react';

// 简化的SpeechRecognition类型定义
type SpeechRecognitionType = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: { results: { item(index: number): { item(index: number): { transcript: string } } } }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start(): void;
  stop(): void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionType;

interface UseVoiceInputReturn {
  isRecording: boolean;
  transcript: string;
  startRecording: () => void;
  stopRecording: () => void;
  error: string | null;
  supported: boolean;
}

export function useVoiceInput(): UseVoiceInputReturn {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<SpeechRecognitionType | null>(null);

  useEffect(() => {
    // 检查浏览器是否支持语音识别
    const SpeechRecognitionAPI = (window as unknown as { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: SpeechRecognitionConstructor }).webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setSupported(false);
      setError('您的浏览器不支持语音识别功能');
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = 'zh-CN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsRecording(true);
      setError(null);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.onresult = (event) => {
      const result = event.results.item(0).item(0).transcript;
      setTranscript(result);
    };

    recognition.onerror = (event) => {
      setIsRecording(false);
      switch (event.error) {
        case 'no-speech':
          setError('没有检测到语音，请重试');
          break;
        case 'audio-capture':
          setError('无法访问麦克风');
          break;
        case 'not-allowed':
          setError('麦克风权限被拒绝');
          break;
        case 'network':
          setError('网络错误，请检查网络连接');
          break;
        default:
          setError('语音识别出错，请重试');
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (err) {
          // 忽略停止时的错误
        }
      }
    };
  }, []);

  const startRecording = useCallback(() => {
    if (!supported) {
      setError('您的浏览器不支持语音识别');
      return;
    }

    setTranscript('');
    setError(null);
    
    try {
      recognitionRef.current?.start();
    } catch (err) {
      setError('启动语音识别失败');
    }
  }, [supported]);

  const stopRecording = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch (err) {
      // 忽略停止时的错误
    }
    setIsRecording(false);
  }, []);

  return {
    isRecording,
    transcript,
    startRecording,
    stopRecording,
    error,
    supported,
  };
}

export default useVoiceInput;
