import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../../common/decorators/current-user.decorator';
import { SendMessageDto } from '../dto/communication.dto';
import { ChatService } from '../services/chat.service';

@ApiTags('Communication')
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get(':peerId')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get message history with another user' })
  getConversation(
    @CurrentUser() user: AuthenticatedUser,
    @Param('peerId', ParseIntPipe) peerId: number,
  ) {
    return this.chatService.getConversation(user.id, peerId);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Send a real-time chat message' })
  sendMessage(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: SendMessageDto,
  ) {
    return this.chatService.sendMessage(user.id, dto);
  }

  @Patch(':peerId/read')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Mark messages from peer as read' })
  markRead(
    @CurrentUser() user: AuthenticatedUser,
    @Param('peerId', ParseIntPipe) peerId: number,
  ) {
    return this.chatService.markConversationRead(user.id, peerId);
  }
}
