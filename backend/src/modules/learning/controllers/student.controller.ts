import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../../common/decorators/current-user.decorator';
import {
  CompleteLessonDto,
  EnrollPathDto,
} from '../dto/learning-assessments.dto';
import { StudentService } from '../services/student.service';

@ApiTags('Learning')
@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get('dashboard')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get student enrollments, progress, and quiz attempts' })
  getDashboard(@CurrentUser() user: AuthenticatedUser) {
    return this.studentService.getDashboard(user.id);
  }

  @Post('enroll')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Enroll authenticated student in a learning path' })
  enroll(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: EnrollPathDto,
  ) {
    return this.studentService.enrollInLearningPath(user.id, dto.learningPathId);
  }

  @Post('lessons/complete')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Mark a lesson as completed for authenticated student' })
  completeLesson(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CompleteLessonDto,
  ) {
    return this.studentService.completeLesson(user.id, dto.lessonId);
  }
}
