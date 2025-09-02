import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { MessageAddArgs } from '@/types';

/**
 * POST /api/message/add - 发送新消息
 * 需要提供房间ID、消息内容和发送者用户名
 */
export async function POST(request: NextRequest) {
  try {
    const body: MessageAddArgs = await request.json();
    const { roomId, content, sender } = body;

    // 参数验证
    if (!roomId || !content || !sender) {
      return NextResponse.json({
        message: "房间ID、消息内容和发送者不能为空",
        code: 400,
        data: null
      }, { status: 400 });
    }

    if (content.length > 1000) {
      return NextResponse.json({
        message: "消息内容不能超过1000字符",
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

    // 查找或创建用户
    let dbUser = await prisma.user.findUnique({
      where: { username: sender }
    });

    if (!dbUser) {
      // 如果用户不存在，创建新用户
      dbUser = await prisma.user.create({
        data: {
          username: sender
        }
      });
    }

    // 使用事务同时创建消息和更新房间的更新时间
    const result = await prisma.$transaction(async (prisma) => {
      // 创建新消息
      const newMessage = await prisma.message.create({
        data: {
          content: content,
          senderId: dbUser.id,
          roomId: roomId
        },
        include: {
          sender: true
        }
      });

      // 更新房间的更新时间（用于排序）
      await prisma.room.update({
        where: { id: roomId },
        data: {
          updatedAt: new Date()
        }
      });

      return newMessage;
    });

    return NextResponse.json({
      message: "消息发送成功",
      code: 0,
      data: null
    });

  } catch (error) {
    console.error('发送消息失败:', error);
    return NextResponse.json({
      message: "发送消息失败",
      code: 500,
      data: null
    }, { status: 500 });
  }
}