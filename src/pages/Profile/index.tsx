import { useState } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  History, 
  Trash2, 
  Scroll,
  User,
  Settings,
  ChevronRight,
  X
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getSurnameData } from '@/data/surnames';
import type { IdentityCardData } from '@/utils/aiEngine';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface HistoryItem {
  id: string;
  surname: string;
  question: string;
  answer: string;
  timestamp: number;
}

interface ProfileProps {
  favorites: string[];
  history: HistoryItem[];
  generatedCards: IdentityCardData[];
  onBack: () => void;
  onRemoveFavorite: (surname: string) => void;
  onClearHistory: () => void;
  onRemoveHistoryItem: (id: string) => void;
  onViewSurname: (surname: string) => void;
}

export function Profile({
  favorites,
  history,
  generatedCards,
  onBack,
  onRemoveFavorite,
  onClearHistory,
  onRemoveHistoryItem,
  onViewSurname,
}: ProfileProps) {
  const [activeTab, setActiveTab] = useState('favorites');
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [selectedCard, setSelectedCard] = useState<IdentityCardData | null>(null);

  // 格式化时间
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // 渲染收藏列表
  const renderFavorites = () => {
    if (favorites.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-[#d4af37]" />
          </div>
          <h3 className="text-lg font-medium text-[#f5f5f5] mb-2">暂无收藏</h3>
          <p className="text-sm text-[#666666] max-w-xs">
            在浏览姓氏详情时，点击心形图标即可收藏您感兴趣的姓氏
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {favorites.map((surname) => {
          const data = getSurnameData(surname);
          if (!data) return null;

          return (
            <div
              key={surname}
              className="card-chinese group relative"
            >
              <button
                onClick={() => onRemoveFavorite(surname)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#c45c48]/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4 text-[#c45c48]" />
              </button>
              
              <div
                onClick={() => onViewSurname(surname)}
                className="cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl font-bold text-[#0a0a0a]">
                      {data.surname}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-gold-gradient">
                        {data.surname}姓
                      </h3>
                      <span className="tag-gold text-xs">第{data.rank}位</span>
                    </div>
                    
                    <p className="text-sm text-[#a0a0a0] mb-2">
                      人口约{data.population}
                    </p>
                    
                    <p className="text-xs text-[#666666] line-clamp-2">
                      {data.origin.story.substring(0, 60)}...
                    </p>
                    
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-xs text-[#d4af37]">
                        {data.identity.county.split('、')[0]}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#666666]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 渲染历史记录
  const renderHistory = () => {
    if (history.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 flex items-center justify-center mb-4">
            <History className="w-8 h-8 text-[#d4af37]" />
          </div>
          <h3 className="text-lg font-medium text-[#f5f5f5] mb-2">暂无历史记录</h3>
          <p className="text-sm text-[#666666] max-w-xs">
            开始与AI助手对话，您的查询历史将显示在这里
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-[#666666]">
            共 {history.length} 条记录
          </p>
          <button
            onClick={() => setShowClearDialog(true)}
            className="text-sm text-[#c45c48] hover:text-[#c45c48]/80 flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" />
            清空历史
          </button>
        </div>

        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="card-chinese group relative"
            >
              <button
                onClick={() => onRemoveHistoryItem(item.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#c45c48]/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4 text-[#c45c48]" />
              </button>
              
              <div
                onClick={() => onViewSurname(item.surname)}
                className="cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-8 rounded-lg bg-gold-gradient flex items-center justify-center text-[#0a0a0a] font-bold">
                    {item.surname}
                  </span>
                  <span className="text-sm text-[#a0a0a0]">{formatTime(item.timestamp)}</span>
                </div>
                
                <p className="text-sm text-[#f5f5f5] mb-2">
                  Q: {item.question}
                </p>
                
                <p className="text-xs text-[#666666] line-clamp-2">
                  A: {item.answer.substring(0, 100)}...
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 渲染生成的卡片
  const renderCards = () => {
    if (generatedCards.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 flex items-center justify-center mb-4">
            <Scroll className="w-8 h-8 text-[#d4af37]" />
          </div>
          <h3 className="text-lg font-medium text-[#f5f5f5] mb-2">暂无身份卡片</h3>
          <p className="text-sm text-[#666666] max-w-xs">
            在姓氏详情页生成您的专属古代身份卡片
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {generatedCards.map((card, index) => (
          <div
            key={index}
            onClick={() => setSelectedCard(card)}
            className="cursor-pointer transform hover:scale-[1.02] transition-transform"
          >
            <div className="bg-gradient-to-br from-[#f5e6c8] to-[#e8d5a3] rounded-xl p-4 text-[#3d3d3d] relative overflow-hidden aspect-[3/4]">
              {/* 装饰 */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-[#d4af37]/20 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#d4af37]/20 rounded-full translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative text-center h-full flex flex-col">
                <p className="text-xs text-[#666666] mb-1">☆ 古代身份凭证 ☆</p>
                <h3 className="text-xl font-bold text-[#8b4513] mb-3">
                  {card.surname} 氏 身 份 牒
                </h3>
                
                <div className="space-y-1 text-left text-sm flex-1">
                  <p><span className="text-[#666666]">姓名：</span>{card.name}</p>
                  <p><span className="text-[#666666]">身份：</span>{card.identity}</p>
                </div>
                
                <div className="border-t border-[#d4af37]/30 pt-2 mt-2">
                  <p className="text-xs text-[#666666] mb-1">[家训]</p>
                  <p className="text-sm font-medium text-[#8b4513]">{card.motto}</p>
                </div>
                
                {/* 印章 */}
                <div className="absolute bottom-2 right-2 w-10 h-10 border-2 border-[#c45c48] rounded flex items-center justify-center transform rotate-12 opacity-80">
                  <span className="text-[#c45c48] text-xs font-bold">{card.surname}氏</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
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
        
        <h1 className="text-lg font-bold text-gold-gradient">我的</h1>
        
        <button className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#666666] hover:text-[#d4af37] transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      {/* 用户信息摘要 */}
      <div className="px-4 py-6 border-b border-[#d4af37]/10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center">
            <User className="w-8 h-8 text-[#0a0a0a]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gold-gradient">姓氏探索者</h2>
            <p className="text-sm text-[#a0a0a0]">
              已收藏 {favorites.length} 个姓氏 · 生成 {generatedCards.length} 张卡片
            </p>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full grid grid-cols-3 bg-[#141414] border border-[#d4af37]/20 mb-6">
              <TabsTrigger 
                value="favorites"
                className="data-[state=active]:bg-[#d4af37] data-[state=active]:text-[#0a0a0a]"
              >
                <Heart className="w-4 h-4 mr-1" />
                收藏
              </TabsTrigger>
              <TabsTrigger 
                value="history"
                className="data-[state=active]:bg-[#d4af37] data-[state=active]:text-[#0a0a0a]"
              >
                <History className="w-4 h-4 mr-1" />
                历史
              </TabsTrigger>
              <TabsTrigger 
                value="cards"
                className="data-[state=active]:bg-[#d4af37] data-[state=active]:text-[#0a0a0a]"
              >
                <Scroll className="w-4 h-4 mr-1" />
                卡片
              </TabsTrigger>
            </TabsList>

            <TabsContent value="favorites" className="mt-0">
              {renderFavorites()}
            </TabsContent>

            <TabsContent value="history" className="mt-0">
              {renderHistory()}
            </TabsContent>

            <TabsContent value="cards" className="mt-0">
              {renderCards()}
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>

      {/* 清空历史确认对话框 */}
      <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <AlertDialogContent className="bg-[#141414] border border-[#d4af37]/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-gold-gradient">
              确认清空历史记录？
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[#a0a0a0]">
              此操作将删除所有历史查询记录，无法恢复。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-[#1a1a1a] text-[#e0e0e0] border-[#d4af37]/30 hover:bg-[#1a1a1a]/80">
              取消
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                onClearHistory();
                setShowClearDialog(false);
              }}
              className="bg-[#c45c48] text-white hover:bg-[#c45c48]/80"
            >
              确认清空
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 卡片详情对话框 */}
      {selectedCard && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="bg-gradient-to-br from-[#f5e6c8] to-[#e8d5a3] rounded-xl p-6 text-[#3d3d3d] relative overflow-hidden max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 装饰 */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/20 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#d4af37]/20 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <button
              onClick={() => setSelectedCard(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#3d3d3d]/10 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="relative text-center">
              <p className="text-xs text-[#666666] mb-1">☆ 古代身份凭证 ☆</p>
              <h3 className="text-2xl font-bold text-[#8b4513] mb-4">
                {selectedCard.surname} 氏 身 份 牒
              </h3>
              
              <div className="space-y-2 text-left text-sm mb-4">
                <p><span className="text-[#666666]">姓名：</span>{selectedCard.name}</p>
                <p><span className="text-[#666666]">身份：</span>{selectedCard.identity}</p>
              </div>
              
              <div className="border-t border-[#d4af37]/30 pt-3 mb-3">
                <p className="text-xs text-[#666666] mb-1">[家族简介]</p>
                <p className="text-xs leading-relaxed">{selectedCard.familyIntro}</p>
              </div>
              
              <div className="border-t border-[#d4af37]/30 pt-3">
                <p className="text-xs text-[#666666] mb-1">[家训]</p>
                <p className="text-sm font-medium text-[#8b4513]">{selectedCard.motto}</p>
              </div>
              
              {/* 印章 */}
              <div className="absolute bottom-0 right-2 w-12 h-12 border-2 border-[#c45c48] rounded flex items-center justify-center transform rotate-12 opacity-80">
                <span className="text-[#c45c48] text-xs font-bold">{selectedCard.surname}氏</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
