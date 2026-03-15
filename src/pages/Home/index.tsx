import { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Sparkles, 
  History, 
  User, 
  Bot,
  ChevronRight,
  X
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useVoiceInput } from '@/hooks/useVoiceInput';
import { 
  generateAIResponse, 
  generateWelcomeMessage, 
  getExampleQuestions,
  type IdentityCardData 
} from '@/utils/aiEngine';
import { getHotSurnames, type SurnameData } from '@/data/surnames';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: number;
  cardData?: IdentityCardData;
  surnameData?: SurnameData;
}

interface HomeProps {
  onNavigateToDetail: (surname: string) => void;
  onNavigateToProfile: () => void;
  onAddToHistory: (message: Message) => void;
}

export function Home({ onNavigateToDetail, onNavigateToProfile, onAddToHistory }: HomeProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showExamples, setShowExamples] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { 
    isRecording, 
    transcript, 
    startRecording, 
    stopRecording, 
    error: voiceError 
  } = useVoiceInput();

  // 初始化欢迎消息
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        type: 'ai',
        content: generateWelcomeMessage(),
        timestamp: Date.now(),
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  // 语音输入处理
  useEffect(() => {
    if (transcript && !isRecording) {
      setInputValue(transcript);
      handleSend(transcript);
    }
  }, [transcript, isRecording]);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // 生成唯一ID
  const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // 发送消息
  const handleSend = useCallback(async (text: string = inputValue) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: generateId(),
      type: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setShowExamples(false);
    setIsTyping(true);

    // 模拟AI思考延迟
    setTimeout(() => {
      const response = generateAIResponse(text);
      
      const aiMessage: Message = {
        id: generateId(),
        type: 'ai',
        content: response.content,
        timestamp: Date.now(),
        cardData: response.cardData,
        surnameData: response.surname ? {
          surname: response.surname,
          id: response.surname,
        } as SurnameData : undefined,
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
      onAddToHistory(aiMessage);
    }, 800 + Math.random() * 400);
  }, [inputValue, onAddToHistory]);

  // 处理语音按钮点击
  const handleVoiceClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  // 处理示例问题点击
  const handleExampleClick = (question: string) => {
    setInputValue(question);
    handleSend(question);
  };

  // 处理热门姓氏点击
  const handleSurnameClick = (surname: string) => {
    const question = `${surname}姓的起源是什么？`;
    handleSend(question);
  };

  // 处理查看详情
  const handleViewDetail = (surname: string) => {
    onNavigateToDetail(surname);
  };

  // 格式化时间
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex flex-col h-full bg-ink-gradient">
      {/* 顶部导航 */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-[#d4af37]/20 bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
            <span className="text-[#0a0a0a] font-bold text-lg">姓</span>
          </div>
          <div>
            <h1 className="text-gold-gradient font-bold text-lg">百家姓AI溯源</h1>
            <p className="text-xs text-[#a0a0a0]">探寻姓氏根源，追溯千年传承</p>
          </div>
        </div>
        <button
          onClick={onNavigateToProfile}
          className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37]/10 transition-colors"
        >
          <History className="w-5 h-5" />
        </button>
      </header>

      {/* 消息区域 */}
      <ScrollArea className="flex-1 px-4 py-4">
        <div className="space-y-4 max-w-3xl mx-auto">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex gap-3 animate-fade-in-up ${
                message.type === 'user' ? 'flex-row-reverse' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* 头像 */}
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                message.type === 'user' 
                  ? 'bg-[#1a1a1a] border border-[#d4af37]/30' 
                  : 'bg-gold-gradient'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-[#d4af37]" />
                ) : (
                  <Bot className="w-4 h-4 text-[#0a0a0a]" />
                )}
              </div>

              {/* 消息内容 */}
              <div className={`flex flex-col max-w-[80%] ${
                message.type === 'user' ? 'items-end' : 'items-start'
              }`}>
                <div className={`rounded-2xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-[#1a1a1a] border border-[#d4af37]/20 text-[#f5f5f5]'
                    : 'bg-[#141414] border-l-4 border-[#d4af37] text-[#e0e0e0]'
                }`}>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">
                    {message.content}
                  </div>
                  
                  {/* 操作按钮 */}
                  {message.type === 'ai' && message.surnameData && (
                    <div className="mt-3 pt-3 border-t border-[#d4af37]/20 flex gap-2">
                      <button
                        onClick={() => handleViewDetail(message.surnameData?.surname || '')}
                        className="text-xs text-[#d4af37] hover:text-[#e8d5a3] flex items-center gap-1 transition-colors"
                      >
                        查看详细档案
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
                <span className="text-xs text-[#666666] mt-1">
                  {formatTime(message.timestamp)}
                </span>
              </div>
            </div>
          ))}

          {/* 打字中指示器 */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gold-gradient flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#0a0a0a]" />
              </div>
              <div className="bg-[#141414] rounded-2xl px-4 py-3 border-l-4 border-[#d4af37]">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* 示例问题和热门姓氏 */}
      {showExamples && messages.length <= 1 && (
        <div className="px-4 py-3 border-t border-[#d4af37]/10 bg-[#0a0a0a]/50">
          {/* 热门姓氏 */}
          <div className="mb-4">
            <p className="text-xs text-[#a0a0a0] mb-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#d4af37]" />
              热门姓氏
            </p>
            <div className="flex flex-wrap gap-2">
              {getHotSurnames().map((surname) => (
                <button
                  key={surname}
                  onClick={() => handleSurnameClick(surname)}
                  className="tag-gold hover:bg-[#d4af37]/20 transition-colors"
                >
                  {surname}姓
                </button>
              ))}
            </div>
          </div>

          {/* 示例问题 */}
          <div>
            <p className="text-xs text-[#a0a0a0] mb-2">试试这样问</p>
            <div className="space-y-2">
              {getExampleQuestions().slice(0, 3).map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleExampleClick(question)}
                  className="w-full text-left px-3 py-2 rounded-lg bg-[#141414] border border-[#d4af37]/10 text-sm text-[#e0e0e0] hover:border-[#d4af37]/30 hover:bg-[#1a1a1a] transition-all"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 输入区域 */}
      <div className="px-4 py-3 border-t border-[#d4af37]/20 bg-[#0a0a0a]/90 backdrop-blur-sm pb-safe">
        {voiceError && (
          <div className="mb-2 px-3 py-2 rounded-lg bg-[#c45c48]/10 border border-[#c45c48]/30 text-xs text-[#c45c48]">
            {voiceError}
          </div>
        )}
        
        <div className="flex items-center gap-2 max-w-3xl mx-auto">
          <button
            onClick={handleVoiceClick}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              isRecording
                ? 'bg-[#c45c48] animate-pulse-gold'
                : 'bg-[#1a1a1a] border border-[#d4af37]/30 hover:bg-[#d4af37]/10'
            }`}
            title={isRecording ? '点击停止录音' : '点击开始语音输入'}
          >
            {isRecording ? (
              <MicOff className="w-5 h-5 text-white" />
            ) : (
              <Mic className="w-5 h-5 text-[#d4af37]" />
            )}
          </button>

          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={isRecording ? '正在听您说...' : '输入您想了解的姓氏...'}
              className="input-chinese w-full pr-10"
              disabled={isRecording}
            />
            {inputValue && (
              <button
                onClick={() => setInputValue('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#a0a0a0]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => handleSend()}
            disabled={!inputValue.trim() || isTyping}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              inputValue.trim() && !isTyping
                ? 'btn-gold'
                : 'bg-[#1a1a1a] text-[#666666] cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        <p className="text-center text-xs text-[#666666] mt-2">
          AI助手基于本地知识库回答，持续学习中
        </p>
      </div>
    </div>
  );
}

export default Home;
