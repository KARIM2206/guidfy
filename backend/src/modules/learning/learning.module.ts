import { Module } from '@nestjs/common';
import { LearningPathsController } from './controllers/learning-paths.controller';
import { LessonsController } from './controllers/lessons.controller';
import { ProjectsController } from './controllers/projects.controller';
import { QuizzesController } from './controllers/quizzes.controller';
import { RoadmapsController } from './controllers/roadmaps.controller';
import { StepsController } from './controllers/steps.controller';
import { StudentController } from './controllers/student.controller';
import { LearningPathsService } from './services/learning-paths.service';
import { LessonsService } from './services/lessons.service';
import { ProjectsService } from './services/projects.service';
import { QuizzesService } from './services/quizzes.service';
import { RoadmapsService } from './services/roadmaps.service';
import { StepsService } from './services/steps.service';
import { StudentService } from './services/student.service';

@Module({
  controllers: [
    LearningPathsController,
    RoadmapsController,
    StepsController,
    LessonsController,
    QuizzesController,
    ProjectsController,
    StudentController,
  ],
  providers: [
    LearningPathsService,
    RoadmapsService,
    StepsService,
    LessonsService,
    QuizzesService,
    ProjectsService,
    StudentService,
  ],
  exports: [
    LearningPathsService,
    RoadmapsService,
    StepsService,
    LessonsService,
    QuizzesService,
    ProjectsService,
    StudentService,
  ],
})
export class LearningModule {}
