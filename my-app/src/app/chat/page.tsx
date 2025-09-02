'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import useSWR, { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

// 组件导入
import RoomEntry from '@/components/RoomEntry';
import MessageItem from '@/components/MessageItem';
import AddRoomButton from '@/components/AddRoomButton';

// 类型和工具函数导入
import {
  RoomListRes,
  RoomMessageListRes,
  RoomAddArgs,
  RoomAddRes,
  RoomDeleteArgs,
  MessageAddArgs,
  Message
} from '@/types';
import { getFetcher, postFetcher } from '@/lib/fetcher';

/**
 * 聊天室主页面组件
 * 包含房间列表和聊天区域的主要界面
 */
export default function ChatRoomPage() {
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 状态管理
  const [username, setUsername] = useState<string>('');
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState('');

  // 从localStorage获取用户名
  useEffect(() => {
    const storedUsername = localStorage.getItem('chatroom_username');
    if (!storedUsername) {
      // 如果没有用户名，重定向到设置页面
      router.push('/');
      return;
    }
    setUsername(storedUsername);
    
    // 尝试从localStorage恢复上次选中的房间
    const lastRoomId = localStorage.getItem('chatroom_last_room_id');
    if (lastRoomId) {
      setSelectedRoomId(parseInt(lastRoomId, 10));
    }
  }, [router]);

    // 获取房间列表数据 - 每秒刷新一次
    const {
      data: roomListData,
      error: roomListError,
      isLoading: roomListLoading
    } = useSWR<RoomListRes>(
      '/api/room/list',
      getFetcher,
      {
        refreshInterval: 1000, // 每秒刷新
        revalidateOnFocus: false,
        revalidateOnReconnect: true,
      }
    );

    // 获取消息列表数据 - 当选中房间时获取，每秒刷新一次
    const {
      data: messageListData,
      error: messageListError,
      isLoading: messageListLoading
    } = useSWR<RoomMessageListRes>(
      // 只有当选中房间时才发起请求
      selectedRoomId ? `/api/room/message/list?roomId=${selectedRoomId}` : null,
      getFetcher,
      {
        refreshInterval: 1000, // 每秒刷新
        revalidateOnFocus: false,
        revalidateOnReconnect: true,
      }
    );

    // 创建房间的Mutation
    const {
      trigger: createRoomTrigger,
      isMutating: isCreatingRoom
    } = useSWRMutation<RoomAddRes, Error, string, RoomAddArgs>(
      '/api/room/add',
      postFetcher
    );

    // 删除房间的Mutation
    const {
      trigger: deleteRoomTrigger,
      isMutating: isDeletingRoom
    } = useSWRMutation<null, Error, string, RoomDeleteArgs>(
      '/api/room/delete',
      postFetcher
    );

    // 发送消息的Mutation
    const {
      trigger: sendMessageTrigger,
      isMutating: isSendingMessage
    } = useSWRMutation<null, Error, string, MessageAddArgs>(
      '/api/message/add',
      postFetcher
    );

    /**
     * 处理创建房间
     */
    const handleCreateRoom = async (roomName: string) => {
      try {
        const result = await createRoomTrigger({
          user: username,
          roomName: roomName
        });

        if (result) {
          // 刷新房间列表
          mutate('/api/room/list');

          // 自动选中新创建的房间
          setSelectedRoomId(result.roomId);
        }
      } catch (error) {
        console.error('创建房间失败:', error);
        alert('创建房间失败，请重试！');
        throw error; // 重新抛出错误，让AddRoomButton处理
      }
    };

    /**
     * 处理删除房间
     */
    const handleDeleteRoom = async (roomId: number) => {
      try {
        await deleteRoomTrigger({
          user: username,
          roomId: roomId
        });

        // 如果删除的是当前选中的房间，清除选中状态
        if (selectedRoomId === roomId) {
          setSelectedRoomId(null);
          localStorage.removeItem('chatroom_last_room_id');
        }

        // 刷新房间列表
        mutate('/api/room/list');
      } catch (error) {
        console.error('删除房间失败:', error);
        alert('删除房间失败，请重试！');
      }
    };

    /**
     * 处理房间选择
     */
    const handleRoomSelect = (roomId: number) => {
      setSelectedRoomId(roomId);
      // 保存到localStorage
      localStorage.setItem('chatroom_last_room_id', roomId.toString());
    };

    /**
     * 处理发送消息
     */
    const handleSendMessage = async (e: React.FormEvent) => {
      e.preventDefault();

      if (!messageInput.trim() || !selectedRoomId) {
        return;
      }

      const messageContent = messageInput.trim();
      setMessageInput(''); // 立即清空输入框

      try {
        await sendMessageTrigger({
          roomId: selectedRoomId,
          content: messageContent,
          sender: username
        });

        // 刷新消息列表
        mutate(`/api/room/message/list?roomId=${selectedRoomId}`);
        // 也需要刷新房间列表，更新lastMessage
        mutate('/api/room/list');

      } catch (error) {
        console.error('发送消息失败:', error);
        // 发送失败时恢复输入框内容
        setMessageInput(messageContent);
        alert('发送消息失败，请重试！');
      }
    };

    /**
     * 自动滚动到消息底部
     */
    useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messageListData?.messages]);

    /**
     * 获取当前选中房间的信息
     */
    const selectedRoom = roomListData?.rooms.find(room => room.roomId === selectedRoomId);

    return (
      <div className="h-screen bg-gradient-to-br from-indigo-50 to-pink-50 flex p-4">
        {/* 左侧房间列表 */}
        <div className="w-80 bg-white border border-gray-100 flex flex-col rounded-xl shadow-sm overflow-hidden">
          {/* 头部 */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-xl font-semibold text-gray-900">聊天室</h1>
              <button
                onClick={() => {
                  localStorage.clear();
                  router.push('/');
                }}
                className="text-sm text-gray-500 hover:text-gray-700"
                title="切换用户"
              >
                {username}
              </button>
            </div>
            <AddRoomButton
              onAddRoom={handleCreateRoom}
              isLoading={isCreatingRoom}
            />
          </div>

          {/* 房间列表 */}
          <div 
            className="flex-1 overflow-y-auto p-2"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#d1d5db #f3f4f6',
            }}
          >
            {roomListLoading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
              </div>
            ) : roomListError ? (
              <div className="p-4 text-center text-red-600">
                <p className="mb-2">加载房间列表失败</p>
                <button
                  onClick={() => mutate('/api/room/list')}
                  className="text-sm text-indigo-600 hover:text-indigo-800"
                >
                  重试
                </button>
              </div>
            ) : roomListData?.rooms.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <p>暂无聊天房间</p>
                <p className="text-sm mt-1">点击上方按钮创建第一个房间</p>
              </div>
            ) : (
              <div>
                {roomListData?.rooms.map((room) => (
                  <RoomEntry
                    key={room.roomId}
                    room={room}
                    isSelected={selectedRoomId === room.roomId}
                    onClick={() => handleRoomSelect(room.roomId)}
                    onDelete={() => handleDeleteRoom(room.roomId)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 右侧聊天区域 */}
        <div className="flex-1 flex flex-col ml-4 bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
          {selectedRoom ? (
            <>
              {/* 聊天头部 */}
              <div className="p-4 bg-white border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  {selectedRoom.roomName}
                </h2>
                <p className="text-sm text-gray-500">
                  {messageListData?.messages.length || 0} 条消息
                </p>
              </div>

              {/* 消息列表区域 */}
              <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                {messageListLoading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
                  </div>
                ) : messageListError ? (
                  <div className="text-center text-red-600">
                    <p className="mb-2">加载消息失败</p>
                    <button
                      onClick={() => mutate(`/api/room/message/list?roomId=${selectedRoomId}`)}
                      className="text-sm text-indigo-600 hover:text-indigo-800"
                    >
                      重试
                    </button>
                  </div>
                ) : messageListData?.messages.length === 0 ? (
                  <div className="text-center text-gray-500 mt-8">
                    <p>还没有消息</p>
                    <p className="text-sm mt-1">发送第一条消息开始聊天吧！</p>
                  </div>
                ) : (
                  <>
                    {messageListData?.messages.map((message: Message) => (
                      <MessageItem
                        key={message.messageId}
                        message={message}
                        isOwn={message.sender === username}
                      />
                    ))}
                    {/* 滚动锚点 */}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </div>

              {/* 消息输入框 */}
              <div className="p-4 bg-white border-t border-gray-100">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="输入消息..."
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-lg 
                             focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-black"
                    disabled={isSendingMessage}
                    maxLength={1000}
                  />
                  <button
                    type="submit"
                    disabled={!messageInput.trim() || isSendingMessage}
                    className="px-5 py-3 bg-indigo-600 text-white rounded-lg 
                             hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed
                             transition-colors duration-200 flex items-center justify-center"
                  >
                    {isSendingMessage ? (
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      '发送'
                    )}
                  </button>
                </form>
              </div>
            </>
          ) : (
            // 未选择房间时的占位内容
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center text-gray-500">
                <svg
                  className="w-16 h-16 mx-auto mb-4 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <p className="text-lg font-medium mb-2">选择一个聊天房间</p>
                <p className="text-sm">从左侧列表中选择房间开始聊天</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }