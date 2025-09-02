import { MessageItemProps } from '@/types';

/**
 * 消息条目组件
 * 显示单条聊天消息，支持自己发送和别人发送的消息样式区分
 */
export default function MessageItem({ message, isOwn = false }: MessageItemProps) {
  
  /**
   * 格式化消息时间显示
   * @param timestamp - 时间戳
   * @returns 格式化后的时间字符串
   */
  const formatMessageTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    if (isToday) {
      // 今天的消息只显示时间
      return date.toLocaleTimeString('zh-CN', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
      });
    } else {
      // 其他日期显示日期+时间
      return date.toLocaleString('zh-CN', {
        month: 'numeric',
        day: 'numeric',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  /**
   * 生成用户头像颜色
   * 基于用户名生成一致的颜色
   */
  const getAvatarColor = (username: string) => {
    // 简单的哈希函数来生成颜色
    let hash = 0;
    for (let i = 0; i < username.length; i++) {
      hash = username.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500',
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
      'bg-orange-500', 'bg-cyan-500'
    ];
    
    return colors[Math.abs(hash) % colors.length];
  };

  /**
   * 处理长链接和换行
   * @param content - 消息内容
   * @returns JSX元素
   */
  const formatMessageContent = (content: string) => {
    // 简单的URL检测正则表达式
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    
    if (urlRegex.test(content)) {
      // 如果包含链接，将链接转换为可点击的元素
      return content.split(urlRegex).map((part, index) => {
        if (part.match(urlRegex)) {
          return (
            <a
              key={index}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline break-all"
            >
              {part}
            </a>
          );
        }
        // 处理普通文本的换行
        return part.split('\n').map((line, lineIndex) => (
          <span key={`${index}-${lineIndex}`}>
            {line}
            {lineIndex < part.split('\n').length - 1 && <br />}
          </span>
        ));
      });
    }
    
    // 处理普通文本的换行
    return content.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < content.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  return (
    <div className={`flex gap-3 mb-4 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* 用户头像 */}
      <div className={`
        flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
        text-white font-medium text-sm
        ${isOwn ? 'bg-indigo-500' : getAvatarColor(message.sender)}
      `}>
        {message.sender.charAt(0).toUpperCase()}
      </div>

      {/* 消息气泡 */}
      <div className={`
        max-w-xs lg:max-w-md flex flex-col
        ${isOwn ? 'items-end' : 'items-start'}
      `}>
        {/* 发送者姓名 */}
        <div className={`
          text-xs text-gray-600 mb-1 px-1
          ${isOwn ? 'text-right' : 'text-left'}
        `}>
          {message.sender}
        </div>

        {/* 消息内容 */}
        <div className={`
          px-4 py-2 rounded-lg shadow-sm break-words
          ${isOwn 
            ? 'bg-indigo-500 text-white rounded-br-sm' 
            : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
          }
        `}>
          <div className="text-sm leading-relaxed">
            {formatMessageContent(message.content)}
          </div>
        </div>

        {/* 消息时间 */}
        <div className={`
          text-xs text-gray-500 mt-1 px-1
          ${isOwn ? 'text-right' : 'text-left'}
        `}>
          {formatMessageTime(message.time)}
        </div>
      </div>
    </div>
  );
}