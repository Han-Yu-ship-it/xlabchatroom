import { useState } from 'react';

interface AddRoomButtonProps {
  onAddRoom: (roomName: string) => Promise<void>;
  isLoading?: boolean;
}

/**
 * 添加房间按钮组件
 * 提供创建新聊天房间的UI界面
 */
export default function AddRoomButton({ onAddRoom, isLoading = false }: AddRoomButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roomName, setRoomName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * 处理表单提交
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证房间名称
    if (!roomName.trim()) {
      alert('请输入房间名称！');
      return;
    }

    if (roomName.trim().length < 2) {
      alert('房间名称至少需要2个字符！');
      return;
    }

    if (roomName.trim().length > 50) {
      alert('房间名称不能超过50个字符！');
      return;
    }

    // 检查房间名称是否包含特殊字符
    const validRoomNameRegex = /^[a-zA-Z0-9\u4e00-\u9fa5\s_-]+$/;
    if (!validRoomNameRegex.test(roomName.trim())) {
      alert('房间名称只能包含中英文字符、数字、空格、下划线和连字符！');
      return;
    }

    setIsSubmitting(true);

    try {
      await onAddRoom(roomName.trim());
      // 成功后关闭模态框并重置表单
      setIsModalOpen(false);
      setRoomName('');
    } catch (error) {
      console.error('创建房间失败:', error);
      // 错误处理在父组件中进行
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * 关闭模态框
   */
  const handleClose = () => {
    if (isSubmitting) return;
    setIsModalOpen(false);
    setRoomName('');
  };

  /**
   * 处理键盘事件
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleClose();
    }
  };

  return (
    <>
      {/* 添加房间按钮 */}
      <button
        onClick={() => setIsModalOpen(true)}
        disabled={isLoading}
        className="w-full p-3 mb-4 flex items-center justify-center gap-2
                   bg-indigo-600 text-white rounded-lg hover:bg-indigo-700
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-colors duration-200"
        title="创建新房间"
      >
        <svg 
          className="w-5 h-5" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M12 4v16m8-8H4"
          />
        </svg>
        创建房间
      </button>

      {/* 模态框遮罩 */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={handleClose}
        >
          {/* 模态框内容 */}
          <div 
            className="bg-white rounded-lg shadow-xl max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  创建新房间
                </h2>
                <button
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
                >
                  <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth="2" 
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label 
                    htmlFor="roomName" 
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    房间名称
                  </label>
                  <input
                    id="roomName"
                    type="text"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    placeholder="请输入房间名称"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
                               placeholder-gray-400 focus:outline-none focus:ring-indigo-500 
                               focus:border-indigo-500 text-gray-900"
                    maxLength={50}
                    disabled={isSubmitting}
                    autoComplete="off"
                    autoFocus
                  />
                  <p className="mt-1 text-sm text-gray-500">
                    2-50个字符，支持中英文、数字、空格、下划线和连字符
                  </p>
                </div>

                <div className="flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={isSubmitting}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 
                               rounded-md hover:bg-gray-200 disabled:opacity-50 
                               disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || !roomName.trim()}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 
                               rounded-md hover:bg-indigo-700 disabled:opacity-50 
                               disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        创建中...
                      </>
                    ) : (
                      '创建房间'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}