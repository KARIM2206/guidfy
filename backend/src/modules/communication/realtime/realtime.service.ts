import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';

@Injectable()
export class RealtimeService implements OnModuleDestroy {
  private readonly logger = new Logger(RealtimeService.name);
  private io: SocketIOServer | null = null;

  attachServer(httpServer: HttpServer, allowedOrigins: string[]): SocketIOServer {
    this.io = new SocketIOServer(httpServer, {
      cors: {
        origin: allowedOrigins,
        credentials: true,
      },
    });

    this.io.on('connection', (socket) => {
      const userId = socket.handshake.auth?.userId ?? socket.handshake.query?.userId;
      if (userId) {
        const room = `user_${userId}`;
        socket.join(room);
        this.logger.log(`Socket ${socket.id} joined room ${room}`);
      }

      socket.on('join_room', (roomName: string) => {
        if (typeof roomName === 'string' && roomName.trim()) {
          socket.join(roomName.trim());
        }
      });

      socket.on('disconnect', () => {
        this.logger.debug(`Socket ${socket.id} disconnected`);
      });
    });

    return this.io;
  }

  emitToUser(userId: number, eventName: string, payload: unknown): void {
    if (!this.io) {
      return;
    }
    this.io.to(`user_${userId}`).emit(eventName, payload);
  }

  getActiveRooms(): { totalConnectedSockets: number; activeRooms: Record<string, string[]> } {
    if (!this.io) {
      return { totalConnectedSockets: 0, activeRooms: {} };
    }
    const activeRooms: Record<string, string[]> = {};
    for (const [roomName, socketsSet] of this.io.sockets.adapter.rooms.entries()) {
      activeRooms[roomName] = Array.from(socketsSet);
    }
    return {
      totalConnectedSockets: this.io.sockets.adapter.sids.size,
      activeRooms,
    };
  }

  onModuleDestroy(): void {
    if (this.io) {
      this.io.close();
      this.io = null;
    }
  }
}
