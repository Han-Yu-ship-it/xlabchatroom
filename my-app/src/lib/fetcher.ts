import { ApiResponse } from '@/types';

// API基础URL - 根据环境变量或默认值
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://chatroom.zjuxlab.com';

/**
 * GET请求的fetcher函数，用于SWR
 * @param key - 请求的URL路径
 * @returns Promise<T> - 返回数据
 */
export async function getFetcher<T>(key: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${key}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse<T> = await response.json();
    
    // 检查业务逻辑错误
    if (result.code !== 0) {
      throw new Error(`API error: ${result.message} (code: ${result.code})`);
    }

    return result.data as T;
  } catch (error) {
    console.error('GET request failed:', error);
    throw error;
  }
}

/**
 * POST请求的fetcher函数，用于SWR Mutation
 * @param key - 请求的URL路径
 * @param body - 请求体数据
 * @returns Promise<T> - 返回数据
 */
export async function postFetcher<T>(
  key: string, 
  body: { arg: Record<string, unknown> | Array<unknown> }
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${key}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body.arg),
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse<T> = await response.json();
    
    // 检查业务逻辑错误
    if (result.code !== 0) {
      throw new Error(`API error: ${result.message} (code: ${result.code})`);
    }

    return result.data as T;
  } catch (error) {
    console.error('POST request failed:', error);
    throw error;
  }
}

/**
 * PUT请求的fetcher函数
 * @param key - 请求的URL路径
 * @param body - 请求体数据
 * @returns Promise<T> - 返回数据
 */
export async function putFetcher<T>(
  key: string, 
  body: { arg: Record<string, unknown> | Array<unknown> }
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${key}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body.arg),
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse<T> = await response.json();
    
    if (result.code !== 0) {
      throw new Error(`API error: ${result.message} (code: ${result.code})`);
    }

    return result.data as T;
  } catch (error) {
    console.error('PUT request failed:', error);
    throw error;
  }
}

/**
 * DELETE请求的fetcher函数
 * @param key - 请求的URL路径
 * @param body - 请求体数据
 * @returns Promise<T> - 返回数据
 */
export async function deleteFetcher<T>(
  key: string, 
  body: { arg: Record<string, unknown> | Array<unknown> }
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${key}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body.arg),
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse<T> = await response.json();
    
    if (result.code !== 0) {
      throw new Error(`API error: ${result.message} (code: ${result.code})`);
    }

    return result.data as T;
  } catch (error) {
    console.error('DELETE request failed:', error);
    throw error;
  }
}