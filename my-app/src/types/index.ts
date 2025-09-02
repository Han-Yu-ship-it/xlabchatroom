// API响应的基础格式
export interface ApiResponse<T> {
  message: string;
  code: number;
  data: T | null;
}

// 消息类型定义
export interface Message {
  messageId: number;     // 消息 id
  roomId: number;        // 房间 id  
  sender: string;        // 发送人的 username
  content: string;       // 消息内容
  time: number;          // 消息发送时间戳
}

// 房间预览信息
export interface RoomPreviewInfo {
  roomId: number;
  roomName: string;
  // 房间最后一条消息，可能为空
  lastMessage: Message | null;
}

// 用户信息
export interface User {
  id: string;
  username: string;
  email?: string;
  createdAt: Date;
}

// =============  API 请求和响应类型  =============

// 创建房间
export interface RoomAddArgs {
  user: string;
  roomName: string;
}

export interface RoomAddRes {
  roomId: number;
}

// 获取房间列表
export interface RoomListRes {
  rooms: RoomPreviewInfo[];
}

// 删除房间
export interface RoomDeleteArgs {
  user: string;
  roomId: number;
}

// 添加消息
export interface MessageAddArgs {
  roomId: number;
  content: string;
  sender: string;
}

// 获取房间消息列表
export interface RoomMessageListArgs {
  roomId: number;
}

export interface RoomMessageListRes {
  messages: Message[];
}

// 更新消息列表
export interface RoomMessageGetUpdateArgs {
  roomId: number;
  sinceMessageId: number;
}

export interface RoomMessageGetUpdateRes {
  messages: Message[];
}

// 用户认证相关类型
export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  password: string;
  email?: string;
}

// 组件 Props 类型
export interface RoomEntryProps {
  room: RoomPreviewInfo;
  isSelected: boolean;
  onClick: () => void;
  onDelete?: () => void;
}

export interface MessageItemProps {
  message: Message;
  isOwn?: boolean;
}