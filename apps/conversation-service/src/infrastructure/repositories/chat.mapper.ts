import {
  Prisma,
  MessageReadStatus,
  Message as PrismaMessage,
} from '@prisma/conversation-client';
import {
  Message,
  type MessageReactionMap,
  type MessageReplyPreview,
} from '../../domain/entities/message.entity';
import { ReadStatus } from '../../domain/entities/read-status.entity';

export class ChatMapper {
  static toDomain(
    prismaMsg: PrismaMessage & {
      readBy?: MessageReadStatus[];
      replyPreview?: Prisma.JsonValue | null;
      reactions?: Prisma.JsonValue | null;
    },
  ): Message {
    return new Message({
      id: prismaMsg.id,
      conversationId: prismaMsg.conversationId,
      senderId: prismaMsg.senderId,

      type: prismaMsg.type,
      signalType: prismaMsg.signalType,
      content: prismaMsg.content,
      registrationId: prismaMsg.registrationId ?? undefined,
      createdAt: prismaMsg.createdAt,
      isRecalled: prismaMsg.isRecalled,
      recalledAt: prismaMsg.recalledAt ?? undefined,
      replyToId: prismaMsg.replyToId ?? undefined,
      replyPreview: ChatMapper.toReplyPreview(prismaMsg.replyPreview),
      readBy: prismaMsg.readBy
        ? prismaMsg.readBy.map(
            (r) => new ReadStatus({ userId: r.userId, at: r.at }),
          )
        : [],
      reactions: ChatMapper.toReactionMap(prismaMsg.reactions),
    });
  }

  static toDto(domain: Message) {
    return {
      id: domain.id,
      conversationId: domain.conversationId,
      senderId: domain.senderId,
      content: domain.content,
      type: domain.type,
      signalType: domain.signalType,
      createdAt: domain.createdAt.toISOString(),
      createdAtMs: domain.createdAt.getTime(),
      readBy: domain.readBy.map((r) => ({
        userId: r.userId,
        at: r.at.toISOString(),
      })),
    };
  }
}
