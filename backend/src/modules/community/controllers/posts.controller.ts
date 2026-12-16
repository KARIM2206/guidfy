import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../../common/decorators/current-user.decorator';
import { Public } from '../../../common/decorators/public.decorator';
import {
  CreateAnswerDto,
  CreateCommentDto,
  CreatePostDto,
  CreateQuestionDto,
  VoteDto,
} from '../dto/community.dto';
import { PostsService } from '../services/posts.service';

@ApiTags('Community')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  @Public()
  @ApiQuery({ name: 'communityId', required: false, type: Number })
  @ApiOperation({ summary: 'List community posts' })
  findAll(@Query('communityId') communityId?: string) {
    return this.postsService.findPosts(
      communityId ? Number(communityId) : undefined,
    );
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a single post with comments' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findPost(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Create a community post' })
  createPost(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreatePostDto,
  ) {
    return this.postsService.createPost(user.id, dto);
  }

  @Post(':id/comments')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Add a comment or reply to a post' })
  addComment(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCommentDto,
  ) {
    return this.postsService.addComment(id, user.id, dto);
  }

  @Post('questions')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Ask a Q&A question in a community' })
  createQuestion(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateQuestionDto,
  ) {
    return this.postsService.createQuestion(user.id, dto);
  }

  @Post('questions/:questionId/answers')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Answer a community question' })
  addAnswer(
    @CurrentUser() user: AuthenticatedUser,
    @Param('questionId', ParseIntPipe) questionId: number,
    @Body() dto: CreateAnswerDto,
  ) {
    return this.postsService.addAnswer(questionId, user.id, dto);
  }

  @Post('vote')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Upvote or downvote a post, question, or answer' })
  vote(@CurrentUser() user: AuthenticatedUser, @Body() dto: VoteDto) {
    return this.postsService.vote(user.id, dto);
  }
}
