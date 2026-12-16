import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { SendMessageDto } from '../dto/communication.dto';
import { RealtimeService } from '../realtime/realtime.service';

@Injectable()
export class ChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly realtime: RealtimeService,
  ) {}

  getConversation(userId: number, peerId: number) {
    return this.prisma.chatMessage.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: peerId },
          { senderId: peerId, receiverId: userId },
        ],
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async sendMessage(senderId: number, dto: SendMessageDto) {
    const message = await this.prisma.chatMessage.create({
      data: {
        senderId,
        receiverId: dto.receiverId,
        content: dto.content,
      },
    });

    this.realtime.emitToUser(dto.receiverId, 'new_message', message);
    return message;
  }

  markConversationRead(userId: number, peerId: number) {
    return this.prisma.chatMessage.updateMany({
      where: { senderId: peerId, receiverId: userId, read: false },
      data: { read: true },
    });
  }
}
