'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

/**
 * SetName页面组件
 * 用户进入聊天室前需要设置自己的昵称
 */
export default function SetNamePage() {
  const [nickname, setNickname] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  /**
   * 处理表单提交
   * 验证昵称并跳转到聊天室页面
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 昵称验证
    if (!nickname.trim()) {
      alert('请输入昵称！');
      return;
    }

    if (nickname.trim().length < 2) {
      alert('昵称至少需要2个字符！');
      return;
    }

    if (nickname.trim().length > 20) {
      alert('昵称不能超过20个字符！');
      return;
    }

    // 检查昵称是否包含特殊字符
    const validNicknameRegex = /^[a-zA-Z0-9\u4e00-\u9fa5_-]+$/;
    if (!validNicknameRegex.test(nickname.trim())) {
      alert('昵称只能包含中英文字符、数字、下划线和连字符！');
      return;
    }

    setIsSubmitting(true);

    try {
      // 将昵称存储到localStorage，用于后续的API请求
      localStorage.setItem('chatroom_username', nickname.trim());
      
      // 跳转到聊天室页面
      router.push('/chat');
    } catch (error) {
      console.error('设置昵称失败:', error);
      alert('设置昵称失败，请重试！');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1">
        {/* 顶部装饰条 */}
        <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <div className="p-8">
          {/* 聊天图标 */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
              欢迎来到聊天室
            </h1>
            <p className="text-gray-600 leading-relaxed">
              请设置您的昵称开始聊天之旅
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="nickname" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                昵称
              </label>
              <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="请输入您的昵称"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm 
                         placeholder-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-indigo-500 focus:border-transparent text-gray-900
                         transition-all duration-200 hover:border-indigo-200"
                maxLength={20}
                disabled={isSubmitting}
                autoComplete="off"
                autoFocus
              />
              <p className="mt-2 text-sm text-gray-500">
                2-20个字符，支持中英文、数字、下划线和连字符
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !nickname.trim()}
              className="w-full flex justify-center py-3 px-6 border border-transparent 
                       rounded-lg shadow-md text-base font-medium text-white 
                       bg-gradient-to-r from-indigo-600 to-purple-600 
                       hover:from-indigo-700 hover:to-purple-700 focus:outline-none 
                       focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  正在进入...
                </>
              ) : (
                '进入聊天室'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">
              进入聊天室即表示您同意遵守聊天规则
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
