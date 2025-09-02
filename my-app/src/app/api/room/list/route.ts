import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { RoomListRes } from '@/types';

/**
 * GET /api/room/list - 获取所有房间列表
 * 返回包含最后一条消息的房间信息
 */
export async function GET(request: NextRequest) {
  try {
    // 从数据库获取所有房间，包含最后一条消息
    const rooms = await prisma.room.findMany({
      include: {
        messages: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 1, // 只获取最后一条消息
          include: {
            sender: true
          }
        },
        createdBy: true
      },
      orderBy: {
        updatedAt: 'desc' // 按更新时间倒序排列
      }
    });

    // 转换数据格式以匹配前端类型
    const roomList: RoomListRes = {
      rooms: rooms.map(room => ({
        roomId: room.id,
        roomName: room.roomName,
        lastMessage: room.messages.length > 0 ? {
          messageId: room.messages[0].id,
          roomId: room.id,
          sender: room.messages[0].sender.username,
          content: room.messages[0].content,
          time: room.messages[0].createdAt.getTime()
        } : null
      }))
    };

    return NextResponse.json({
      message: "获取房间列表成功",
      code: 0,
      data: roomList
    });

  } catch (error) {
    console.error('获取房间列表失败:', error);
    return NextResponse.json({
      message: "获取房间列表失败",
      code: 500,
      data: null
    }, { status: 500 });
  }
}