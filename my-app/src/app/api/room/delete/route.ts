import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { RoomDeleteArgs } from '@/types';

/**
 * POST /api/room/delete - 删除房间
 * 需要提供用户名和房间ID，只有房间创建者可以删除
 * （简化后为任何人都能删除）
 */
export async function POST(request: NextRequest) {
  try {
    const body: RoomDeleteArgs = await request.json();
    const { user, roomId } = body;

    // 参数验证
    if (!user || !roomId) {
      return NextResponse.json({
        message: "用户名和房间ID不能为空",
        code: 400,
        data: null
      }, { status: 400 });
    }

    // 查找用户
    const dbUser = await prisma.user.findUnique({
      where: { username: user }
    });

    if (!dbUser) {
      return NextResponse.json({
        message: "用户不存在",
        code: 404,
        data: null
      }, { status: 404 });
    }

    // 查找房间并检查权限
    const room = await prisma.room.findUnique({
      where: { id: roomId },
      include: { createdBy: true }
    });

    if (!room) {
      return NextResponse.json({
        message: "房间不存在",
        code: 404,
        data: null
      }, { status: 404 });
    }

    // 检查是否为房间创建者（在实际项目中可能需要更复杂的权限控制）
    // 这里为了简化，允许任何用户删除房间
    // if (room.createdById !== dbUser.id) {
    //   return NextResponse.json({
    //     message: "只有房间创建者可以删除房间",
    //     code: 403,
    //     data: null
    //   }, { status: 403 });
    // }

    // 删除房间（由于设置了CASCADE，相关的消息也会被删除）
    await prisma.room.delete({
      where: { id: roomId }
    });

    return NextResponse.json({
      message: "房间删除成功",
      code: 0,
      data: null
    });

  } catch (error) {
    console.error('删除房间失败:', error);
    return NextResponse.json({
      message: "删除房间失败",
      code: 500,
      data: null
    }, { status: 500 });
  }
}