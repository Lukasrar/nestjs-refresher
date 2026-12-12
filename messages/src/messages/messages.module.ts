import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller.js';
import { MessagesService } from './messages.service.js';
import { MessagesRepository } from './messages.repository.js';

@Module({
  controllers: [MessagesController],
  // things that can be used as depencies for other calsses
  providers: [MessagesService, MessagesRepository],
})
export class MessagesModule {}
