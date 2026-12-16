import { Module } from '@nestjs/common';
import { ChatController } from './controllers/chat.controller';
import { NotificationsController } from './controllers/notifications.controller';
import { RealtimeService } from './realtime/realtime.service';
import { ChatService } from './services/chat.service';
import { NotificationsService } from './services/notifications.service';

@Module({
  controllers: [ChatController, NotificationsController],
  providers: [RealtimeService, ChatService, NotificationsService],
  exports: [RealtimeService, ChatService, NotificationsService],
})
export class CommunicationModule {}
