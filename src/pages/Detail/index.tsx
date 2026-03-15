import { useState } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Scroll, 
  Crown, 
  Briefcase, 
  MapPin, 
  Users, 
  BookOpen, 
  Sparkles,
  ChevronDown,
  ChevronUp,
  Download
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getSurnameData } from '@/data/surnames';
import { generateIdentityCard, type IdentityCardData } from '@/utils/aiEngine';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface DetailProps {
  surname: string;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: (surname: string) => void;
  onGenerateCard: (cardData: IdentityCardData) => void;
}

interface CardSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

function CardSection({ title, icon, children, defaultExpanded = true }: CardSectionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="card-chinese mb-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#d4af37]/10 flex items-center justify-center">
            {icon}
          </div>
          <h3 className="text-lg font-semibold text-gold-gradient">{title}</h3>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-[#d4af37]" />
        ) : (
          <ChevronDown className="w-5 h-5 text-[#d4af37]" />
        )}
      </button>
      
      {expanded && (
        <div className="px-4 pb-4 border-t border-[#d4af37]/10 pt-4 animate-fade-in-up">
          {children}
        </div>
      )}
    </div>
  );
}

export function Detail({ 
  surname, 
  onBack, 
  isFavorite, 
  onToggleFavorite,
  onGenerateCard 
}: DetailProps) {
  const [showCardDialog, setShowCardDialog] = useState(false);
  const [generatedCard, setGeneratedCard] = useState<IdentityCardData | null>(null);
  const [userName, setUserName] = useState('');

  const data = getSurnameData(surname);

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-ink-gradient p-4">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-xl font-bold text-[#f5f5f5] mb-2">未找到该姓氏</h2>
        <p className="text-[#a0a0a0] mb-4">抱歉，暂时没有找到「{surname}」的详细资料</p>
        <button onClick={onBack} className="btn-gold">
          返回首页
        </button>
      </div>
    );
  }

  const handleGenerateCard = () => {
    const card = generateIdentityCard(data.surname, userName || undefined);
    setGeneratedCard(card);
    onGenerateCard(card);
  };

  const handleDownloadCard = () => {
    // 模拟下载功能
    alert('身份卡片已保存到您的收藏！');
    setShowCardDialog(false);
  };

  return (
    <div className="flex flex-col h-full bg-ink-gradient">
      {/* 顶部导航 */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-[#d4af37]/20 bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#d4af37] hover:text-[#e8d5a3] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">返回</span>
        </button>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleFavorite(data.surname)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              isFavorite
                ? 'bg-[#c45c48]/20 text-[#c45c48]'
                : 'bg-[#1a1a1a] text-[#666666] hover:text-[#c45c48]'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
          <button className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#666666] hover:text-[#d4af37] transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 内容区域 */}
      <ScrollArea className="flex-1">
        <div className="max-w-3xl mx-auto p-4">
          {/* 姓氏标题区 */}
          <div className="text-center py-8 mb-6 relative">
            {/* 装饰背景 */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <div className="w-48 h-48 rounded-full bg-[#d4af37] blur-3xl" />
            </div>
            
            <div className="relative">
              <h1 className="text-6xl md:text-7xl font-bold text-gold-gradient mb-2">
                {data.surname}
              </h1>
              <p className="text-xl text-[#a0a0a0] mb-2">{data.pinyin}</p>
              <div className="flex items-center justify-center gap-4 text-sm text-[#666666]">
                <span className="tag-gold">第{data.rank}大姓</span>
                <span>人口约{data.population}</span>
              </div>
            </div>
          </div>

          {/* 生成身份卡片按钮 */}
          <div className="mb-6">
            <button
              onClick={() => setShowCardDialog(true)}
              className="w-full btn-gold flex items-center justify-center gap-2"
            >
              <Scroll className="w-5 h-5" />
              生成我的古代身份卡片
            </button>
          </div>

          {/* 起源卡片 */}
          <CardSection title="姓氏起源" icon={<Crown className="w-5 h-5 text-[#d4af37]" />}>
            <div className="space-y-3 text-[#e0e0e0]">
              <p className="leading-relaxed">{data.origin.story}</p>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-[#0a0a0a] rounded-lg p-3">
                  <p className="text-xs text-[#666666] mb-1">得姓始祖</p>
                  <p className="text-[#d4af37] font-medium">{data.origin.ancestor}</p>
                </div>
                <div className="bg-[#0a0a0a] rounded-lg p-3">
                  <p className="text-xs text-[#666666] mb-1">起源朝代</p>
                  <p className="text-[#d4af37] font-medium">{data.origin.dynasty}</p>
                </div>
              </div>
            </div>
          </CardSection>

          {/* 祖先职业卡片 */}
          <CardSection title="祖先职业" icon={<Briefcase className="w-5 h-5 text-[#d4af37]" />}>
            <div className="space-y-3 text-[#e0e0e0]">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl font-bold text-gold-gradient">{data.occupation.title}</span>
                <span className="tag-gold text-xs">{data.occupation.level}</span>
              </div>
              <p className="leading-relaxed">{data.occupation.description}</p>
            </div>
          </CardSection>

          {/* 古代身份卡片 */}
          <CardSection title="古代身份" icon={<MapPin className="w-5 h-5 text-[#d4af37]" />}>
            <div className="space-y-4 text-[#e0e0e0]">
              <p className="text-lg text-[#d4af37] font-medium">{data.identity.status}</p>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#0a0a0a] rounded-lg p-3">
                  <p className="text-xs text-[#666666] mb-1">郡望</p>
                  <p className="text-[#e8d5a3]">{data.identity.county}</p>
                </div>
                <div className="bg-[#0a0a0a] rounded-lg p-3">
                  <p className="text-xs text-[#666666] mb-1">堂号</p>
                  <p className="text-[#e8d5a3]">{data.identity.hall}</p>
                </div>
              </div>
              
              <div>
                <p className="text-xs text-[#666666] mb-2">主要分布区域</p>
                <div className="flex flex-wrap gap-2">
                  {data.identity.region.map((region, index) => (
                    <span key={index} className="tag-gold text-xs">
                      {region}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardSection>

          {/* 名人卡片 */}
          <CardSection title="名人故事" icon={<Users className="w-5 h-5 text-[#d4af37]" />}>
            <div className="space-y-4">
              {data.celebrities.map((celebrity, index) => (
                <div
                  key={index}
                  className="bg-[#0a0a0a] rounded-xl p-4 border border-[#d4af37]/10"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-lg font-semibold text-gold-gradient">
                        {celebrity.name}
                      </h4>
                      <p className="text-xs text-[#666666]">
                        {celebrity.dynasty} · {celebrity.title}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                      <span className="text-[#d4af37] text-lg font-bold">
                        {celebrity.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[#e0e0e0] leading-relaxed">
                    {celebrity.story}
                  </p>
                </div>
              ))}
            </div>
          </CardSection>

          {/* 文化卡片 */}
          <CardSection title="文化典故" icon={<BookOpen className="w-5 h-5 text-[#d4af37]" />}>
            <div className="space-y-4 text-[#e0e0e0]">
              <div>
                <p className="text-sm text-[#666666] mb-2">相关成语</p>
                <div className="flex flex-wrap gap-2">
                  {data.culture.idioms.map((idiom, index) => (
                    <span key={index} className="px-3 py-1 rounded-full bg-[#d4af37]/10 text-[#d4af37] text-sm">
                      {idiom}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-[#666666] mb-2">相关诗词</p>
                <div className="space-y-2">
                  {data.culture.poems.map((poem, index) => (
                    <p key={index} className="text-sm text-[#e8d5a3] italic">
                      「{poem}」
                    </p>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-[#666666] mb-2">历史典故</p>
                <div className="flex flex-wrap gap-2">
                  {data.culture.allusions.map((allusion, index) => (
                    <span key={index} className="tag-gold text-xs">
                      {allusion}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardSection>

          {/* 趣味卡片 */}
          <CardSection title="趣味解读" icon={<Sparkles className="w-5 h-5 text-[#d4af37]" />}>
            <div className="space-y-4 text-[#e0e0e0]">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#0a0a0a] rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-gold-gradient">{data.rank}</p>
                  <p className="text-xs text-[#666666]">全国排名</p>
                </div>
                <div className="bg-[#0a0a0a] rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-gold-gradient">{data.trivia.percentage}</p>
                  <p className="text-xs text-[#666666]">人口占比</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-[#666666] mb-2">现代分布</p>
                <p className="text-sm leading-relaxed">{data.trivia.distribution}</p>
              </div>
              
              <div>
                <p className="text-sm text-[#666666] mb-2">有趣事实</p>
                <ul className="space-y-2">
                  {data.trivia.facts.map((fact, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-[#d4af37] mt-1">•</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardSection>

          {/* 底部间距 */}
          <div className="h-8" />
        </div>
      </ScrollArea>

      {/* 生成身份卡片对话框 */}
      <Dialog open={showCardDialog} onOpenChange={setShowCardDialog}>
        <DialogContent className="bg-[#141414] border border-[#d4af37]/30 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gold-gradient text-center">
              生成古代身份卡片
            </DialogTitle>
          </DialogHeader>
          
          {!generatedCard ? (
            <div className="space-y-4 py-4">
              <p className="text-sm text-[#a0a0a0] text-center">
                输入您的名字，为您生成专属的古代身份卡片
              </p>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="请输入您的名字（可选）"
                className="input-chinese w-full"
              />
              <button
                onClick={handleGenerateCard}
                className="w-full btn-gold"
              >
                生成身份卡片
              </button>
            </div>
          ) : (
            <div className="space-y-4 py-4">
              {/* 卡片预览 */}
              <div className="bg-gradient-to-br from-[#f5e6c8] to-[#e8d5a3] rounded-xl p-6 text-[#3d3d3d] relative overflow-hidden">
                {/* 装饰 */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/20 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#d4af37]/20 rounded-full translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative text-center">
                  <p className="text-xs text-[#666666] mb-1">☆ 古代身份凭证 ☆</p>
                  <h3 className="text-2xl font-bold text-[#8b4513] mb-4">
                    {generatedCard.surname} 氏 身 份 牒
                  </h3>
                  
                  <div className="space-y-2 text-left text-sm mb-4">
                    <p><span className="text-[#666666]">姓名：</span>{generatedCard.name}</p>
                    <p><span className="text-[#666666]">身份：</span>{generatedCard.identity}</p>
                  </div>
                  
                  <div className="border-t border-[#d4af37]/30 pt-3 mb-3">
                    <p className="text-xs text-[#666666] mb-1">[家族简介]</p>
                    <p className="text-xs leading-relaxed">{generatedCard.familyIntro}</p>
                  </div>
                  
                  <div className="border-t border-[#d4af37]/30 pt-3">
                    <p className="text-xs text-[#666666] mb-1">[家训]</p>
                    <p className="text-sm font-medium text-[#8b4513]">{generatedCard.motto}</p>
                  </div>
                  
                  {/* 印章 */}
                  <div className="absolute bottom-0 right-2 w-12 h-12 border-2 border-[#c45c48] rounded flex items-center justify-center transform rotate-12 opacity-80">
                    <span className="text-[#c45c48] text-xs font-bold">{generatedCard.surname}氏</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleDownloadCard}
                className="w-full btn-gold flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                保存到收藏
              </button>
              
              <button
                onClick={() => setGeneratedCard(null)}
                className="w-full btn-outline-gold"
              >
                重新生成
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Detail;
