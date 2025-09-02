import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { RoomMessageListRes } from '@/types';

/**
 * GET /api/room/message/list?roomId=xxx - 获取指定房间的消息列表
 * 支持分页，按时间正序排列
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const roomIdStr = searchParams.get('roomId');

    // 参数验证
    if (!roomIdStr) {
      return NextResponse.json({
        message: "房间ID不能为空",
        code: 400,
        data: null
      }, { status: 400 });
    }

    const roomId = parseInt(roomIdStr, 10);
    if (isNaN(roomId)) {
      return NextResponse.json({
        message: "房间ID格式不正确",
        code: 400,
        data: null
      }, { status: 400 });
    }

    // 检查房间是否存在
    const room = await prisma.room.findUnique({
      where: { id: roomId }
    });

    if (!room) {
      return NextResponse.json({
        message: "房间不存在",
        code: 404,
        data: null
      }, { status: 404 });
    }

    // 获取分页参数（可选）
    const pageStr = searchParams.get('page');
    const limitStr = searchParams.get('limit');
    const page = pageStr ? parseInt(pageStr, 10) : 1;
    const limit = limitStr ? parseInt(limitStr, 10) : 100; // 默认获取100条消息

    const skip = (page - 1) * limit;

    // 获取房间消息，按创建时间正序排列
    const messages = await prisma.message.findMany({
      where: {
        roomId: roomId
      },
      include: {
        sender: true
      },
      orderBy: {
        createdAt: 'asc' // 正序，最早的消息在前
      },
      skip: skip,
      take: limit
    });

    // 转换数据格式
    const result: RoomMessageListRes = {
      messages: messages.map(message => ({
        messageId: message.id,
        roomId: message.roomId,
        sender: message.sender.username,
        content: message.content,
        time: message.createdAt.getTime()
      }))
    };

    return NextResponse.json({
      message: "获取消息列表成功",
      code: 0,
      data: result
    });

  } catch (error) {
    console.error('获取消息列表失败:', error);
    return NextResponse.json({
      message: "获取消息列表失败",
      code: 500,
      data: null
    }, { status: 500 });
  }
}