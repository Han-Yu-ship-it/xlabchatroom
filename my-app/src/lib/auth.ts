/**
 * 简化的认证工具函数
 * 在完整的项目中，这里应该使用NextAuth.js或类似的认证库
 */

import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

// 简化的用户会话类型
export interface UserSession {
  username: string;
  id: string;
}

/**
 * 从请求中提取用户信息
 * 这里使用简化的方式，实际项目中应该使用JWT或session
 */
export function getUserFromRequest(request: NextRequest): string | null {
  // 从头部获取用户名（简化版本）
  const username = request.headers.get('x-username');
  return username;
}

/**
 * 验证用户会话
 * 简化版本，实际项目中应该验证JWT token
 */
export function validateUserSession(username: string): boolean {
  // 简化版本：只要有用户名就认为是有效的
  return Boolean(username && username.trim().length > 0);
}

/**
 * 创建用户会话cookie（客户端使用）
 */
export function createUserSession(username: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('chatroom_username', username);
  }
}

/**
 * 获取用户会话（客户端使用）
 */
export function getUserSession(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('chatroom_username');
  }
  return null;
}

/**
 * 清除用户会话（客户端使用）
 */
export function clearUserSession() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('chatroom_username');
    localStorage.removeItem('chatroom_last_room_id');
  }
}

/**
 * 检查用户名是否有效
 */
export function isValidUsername(username: string): boolean {
  if (!username || username.trim().length < 2 || username.trim().length > 20) {
    return false;
  }
  
  // 检查用户名是否包含有效字符
  const validUsernameRegex = /^[a-zA-Z0-9\u4e00-\u9fa5_-]+$/;
  return validUsernameRegex.test(username.trim());
}