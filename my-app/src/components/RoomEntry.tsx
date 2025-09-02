import { RoomEntryProps } from '@/types';

/**
 * 房间条目组件
 * 显示单个聊天房间的预览信息，包括房间名称和最后一条消息
 */
export default function RoomEntry({ 
  room, 
  isSelected, 
  onClick, 
  onDelete 
}: RoomEntryProps) {
  
  /**
   * 处理右键菜单事件，用于显示删除选项
   */
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onDelete) {
      // 简单的确认删除对话框
      if (window.confirm(`确定要删除房间 "${room.roomName}" 吗？`)) {
        onDelete();
      }
    }
  };

  /**
   * 格式化消息时间显示
   * @param timestamp - 时间戳
   * @returns 格式化后的时间字符串
   */
  const formatMessageTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    // 小于1小时显示分钟
    if (diff < 60 * 60 * 1000) {
      const minutes = Math.floor(diff / (60 * 1000));
      return minutes <= 0 ? '刚刚' : `${minutes}分钟前`;
    }
    
    // 小于24小时显示小时
    if (diff < 24 * 60 * 60 * 1000) {
      const hours = Math.floor(diff / (60 * 60 * 1000));
      return `${hours}小时前`;
    }
    
    // 大于24小时显示日期
    const isThisYear = date.getFullYear() === now.getFullYear();
    if (isThisYear) {
      return date.toLocaleDateString('zh-CN', { 
        month: 'numeric', 
        day: 'numeric' 
      });
    } else {
      return date.toLocaleDateString('zh-CN', { 
        year: 'numeric', 
        month: 'numeric', 
        day: 'numeric' 
      });
    }
  };

  /**
   * 截断长文本显示
   * @param text - 原始文本
   * @param maxLength - 最大长度
   * @returns 截断后的文本
   */
  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div
      className={`
        flex items-center p-3 cursor-pointer transition-colors duration-200
        hover:bg-gray-100 border-b border-gray-200 last:border-b-0
        ${isSelected ? 'bg-indigo-50 border-indigo-200' : 'bg-white'}
        ${isSelected ? 'hover:bg-indigo-100' : ''}
      `}
      onClick={onClick}
      onContextMenu={handleContextMenu}
      title="右键删除房间"
    >
      {/* 房间头像/图标 */}
      <div className={`
        flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center
        text-white font-semibold text-lg mr-3
        ${isSelected ? 'bg-indigo-500' : 'bg-gray-400'}
      `}>
        {room.roomName.charAt(0).toUpperCase()}
      </div>

      {/* 房间信息 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className={`
            font-medium text-sm truncate
            ${isSelected ? 'text-indigo-900' : 'text-gray-900'}
          `}>
            {room.roomName}
          </h3>
          
          {/* 最后消息时间 */}
          {room.lastMessage && (
            <span className={`
              text-xs flex-shrink-0 ml-2
              ${isSelected ? 'text-indigo-600' : 'text-gray-500'}
            `}>
              {formatMessageTime(room.lastMessage.time)}
            </span>
          )}
        </div>

        {/* 最后一条消息预览 */}
        <div className={`
          text-xs flex items-center
          ${isSelected ? 'text-indigo-700' : 'text-gray-600'}
        `}>
          {room.lastMessage ? (
            <>
              <span className="font-medium mr-1">
                {truncateText(room.lastMessage.sender, 8)}:
              </span>
              <span className="truncate">
                {truncateText(room.lastMessage.content, 30)}
              </span>
            </>
          ) : (
            <span className="italic text-gray-400">
              暂无消息
            </span>
          )}
        </div>
      </div>

      {/* 选中状态指示器 */}
      {isSelected && (
        <div className="flex-shrink-0 w-2 h-2 bg-indigo-500 rounded-full ml-2"></div>
      )}
    </div>
  );
}