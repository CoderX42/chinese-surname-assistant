import { useState, useCallback } from 'react';
import { Home } from './pages/Home';
import { Detail } from './pages/Detail';
import { Profile } from './pages/Profile';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { IdentityCardData } from './utils/aiEngine';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

// 页面类型
type PageType = 'home' | 'detail' | 'profile';

// 历史记录项类型
interface HistoryItem {
  id: string;
  surname: string;
  question: string;
  answer: string;
  timestamp: number;
}

function App() {
  // 当前页面状态
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentSurname, setCurrentSurname] = useState<string>('');
  
  // 使用localStorage持久化数据
  const [favorites, setFavorites] = useLocalStorage<string[]>('surname-favorites', []);
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('surname-history', []);
  const [generatedCards, setGeneratedCards] = useLocalStorage<IdentityCardData[]>('surname-cards', []);

  // 导航到详情页
  const navigateToDetail = useCallback((surname: string) => {
    setCurrentSurname(surname);
    setCurrentPage('detail');
  }, []);

  // 导航到我的页面
  const navigateToProfile = useCallback(() => {
    setCurrentPage('profile');
  }, []);

  // 返回首页
  const navigateToHome = useCallback(() => {
    setCurrentPage('home');
    setCurrentSurname('');
  }, []);

  // 移除收藏
  const removeFromFavorites = useCallback((surname: string) => {
    setFavorites(prev => {
      toast.success(`已取消收藏${surname}姓`);
      return prev.filter(s => s !== surname);
    });
  }, [setFavorites]);

  // 切换收藏状态
  const toggleFavorite = useCallback((surname: string) => {
    setFavorites(prev => {
      if (prev.includes(surname)) {
        toast.success(`已取消收藏${surname}姓`);
        return prev.filter(s => s !== surname);
      }
      toast.success(`已收藏${surname}姓`);
      return [...prev, surname];
    });
  }, [setFavorites]);

  // 添加到历史记录
  const addToHistory = useCallback((message: { 
    content: string; 
    surnameData?: { surname: string };
  }) => {
    if (message.surnameData) {
      setHistory(prev => {
        const newItem: HistoryItem = {
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          surname: message.surnameData!.surname,
          question: '', // 可以从消息中解析
          answer: message.content,
          timestamp: Date.now(),
        };
        // 限制历史记录数量
        const updated = [newItem, ...prev].slice(0, 50);
        return updated;
      });
    }
  }, [setHistory]);

  // 移除历史记录项
  const removeHistoryItem = useCallback((id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  }, [setHistory]);

  // 清空历史记录
  const clearHistory = useCallback(() => {
    setHistory([]);
    toast.success('历史记录已清空');
  }, [setHistory]);

  // 添加生成的卡片
  const addGeneratedCard = useCallback((card: IdentityCardData) => {
    setGeneratedCards(prev => {
      // 检查是否已存在相同姓氏的卡片
      const exists = prev.some(c => c.surname === card.surname && c.name === card.name);
      if (exists) {
        toast.info('您已生成过该姓氏的身份卡片');
        return prev;
      }
      toast.success('身份卡片已保存到收藏');
      return [card, ...prev].slice(0, 20); // 限制卡片数量
    });
  }, [setGeneratedCards]);

  // 渲染当前页面
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            onNavigateToDetail={navigateToDetail}
            onNavigateToProfile={navigateToProfile}
            onAddToHistory={addToHistory}
          />
        );
      
      case 'detail':
        return (
          <Detail
            surname={currentSurname}
            onBack={navigateToHome}
            isFavorite={favorites.includes(currentSurname)}
            onToggleFavorite={toggleFavorite}
            onGenerateCard={addGeneratedCard}
          />
        );
      
      case 'profile':
        return (
          <Profile
            favorites={favorites}
            history={history}
            generatedCards={generatedCards}
            onBack={navigateToHome}
            onRemoveFavorite={removeFromFavorites}
            onClearHistory={clearHistory}
            onRemoveHistoryItem={removeHistoryItem}
            onViewSurname={navigateToDetail}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-screen bg-[#0a0a0a] overflow-y-auto overflow-x-hidden">
      {/* 水墨纹理背景 */}
      <div className="fixed inset-0 bg-ink-texture pointer-events-none" />
      
      {/* 主内容区 */}
      <main className="relative h-full w-full">
        {renderPage()}
      </main>
      
      {/* Toast通知 */}
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#141414',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            color: '#f5f5f5',
          },
        }}
      />
    </div>
  );
}

export default App;
