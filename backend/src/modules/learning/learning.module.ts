import { Module } from '@nestjs/common';
import { LearningPathsController } from './controllers/learning-paths.controller';
import { LessonsController } from './controllers/lessons.controller';
import { RoadmapsController } from './controllers/roadmaps.controller';
import { StepsController } from './controllers/steps.controller';
import { LearningPathsService } from './services/learning-paths.service';
import { LessonsService } from './services/lessons.service';
import { RoadmapsService } from './services/roadmaps.service';
import { StepsService } from './services/steps.service';

@Module({
  controllers: [
    LearningPathsController,
    RoadmapsController,
    StepsController,
    LessonsController,
  ],
  providers: [
    LearningPathsService,
    RoadmapsService,
    StepsService,
    LessonsService,
  ],
  exports: [
    LearningPathsService,
    RoadmapsService,
    StepsService,
    LessonsService,
  ],
})
export class LearningModule {}
