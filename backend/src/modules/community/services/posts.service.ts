import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import {
  CreateAnswerDto,
  CreateCommentDto,
  CreatePostDto,
  CreateQuestionDto,
  VoteDto,
} from '../dto/community.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  findPosts(communityId?: number) {
    return this.prisma.post.findMany({
      where: communityId ? { communityId } : undefined,
      include: {
        author: { select: { id: true, name: true, avatar: true } },
        _count: { select: { comments: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findPost(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: { select: { id: true, name: true, avatar: true } },
        comments: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            replies: true,
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });
    if (!post) {
      throw new NotFoundException(`Post #${id} not found.`);
    }
    return post;
  }

  createPost(authorId: number, dto: CreatePostDto) {
    return this.prisma.post.create({
      data: {
        title: dto.title,
        body: dto.body,
        communityId: dto.communityId,
        tags: dto.tags ?? [],
        readTime: dto.readTime,
        authorId,
      },
    });
  }

  addComment(postId: number, authorId: number, dto: CreateCommentDto) {
    return this.prisma.postComment.create({
      data: {
        postId,
        authorId,
        body: dto.body,
        parentId: dto.parentId,
      },
    });
  }

  createQuestion(authorId: number, dto: CreateQuestionDto) {
    return this.prisma.communityQuestion.create({
      data: {
        title: dto.title,
        body: dto.body,
        communityId: dto.communityId,
        tags: dto.tags ?? [],
        authorId,
      },
    });
  }

  addAnswer(questionId: number, authorId: number, dto: CreateAnswerDto) {
    return this.prisma.communityAnswer.create({
      data: {
        questionId,
        authorId,
        body: dto.body,
      },
    });
  }

  vote(userId: number, dto: VoteDto) {
    return this.prisma.vote.upsert({
      where: {
        userId_targetId_targetType: {
          userId,
          targetId: dto.targetId,
          targetType: dto.targetType,
        },
      },
      update: { value: dto.value },
      create: {
        userId,
        targetId: dto.targetId,
        targetType: dto.targetType,
        value: dto.value,
      },
    });
  }
}
