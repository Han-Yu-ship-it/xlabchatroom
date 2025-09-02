import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { RoomAddArgs, RoomAddRes } from '@/types';

/**
 * POST /api/room/add - 创建新房间
 * 需要提供用户名和房间名称
 */
export async function POST(request: NextRequest) {
  try {
    const body: RoomAddArgs = await request.json();
    const { user, roomName } = body;

    // 参数验证
    if (!user || !roomName) {
      return NextResponse.json({
        message: "用户名和房间名称不能为空",
        code: 400,
        data: null
      }, { status: 400 });
    }

    if (roomName.length < 2 || roomName.length > 50) {
      return NextResponse.json({
        message: "房间名称长度必须在2-50字符之间",
        code: 400,
        data: null
      }, { status: 400 });
    }

    // 检查房间名称是否已存在
    const existingRoom = await prisma.room.findFirst({
      where: {
        roomName: roomName
      }
    });

    if (existingRoom) {
      return NextResponse.json({
        message: "房间名称已存在，请选择其他名称",
        code: 409,
        data: null
      }, { status: 409 });
    }

    // 查找或创建用户
    let dbUser = await prisma.user.findUnique({
      where: { username: user }
    });

    if (!dbUser) {
      // 如果用户不存在，创建新用户
      dbUser = await prisma.user.create({
        data: {
          username: user
        }
      });
    }

    // 创建新房间
    const newRoom = await prisma.room.create({
      data: {
        roomName: roomName,
        createdById: dbUser.id
      }
    });

    const result: RoomAddRes = {
      roomId: newRoom.id
    };

    return NextResponse.json({
      message: "房间创建成功",
      code: 0,
      data: result
    });

  } catch (error) {
    console.error('创建房间失败:', error);
    return NextResponse.json({
      message: "创建房间失败",
      code: 500,
      data: null
    }, { status: 500 });
  }
}