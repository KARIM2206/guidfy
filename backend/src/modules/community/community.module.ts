import { Module } from '@nestjs/common';
import { CommunitiesController } from './controllers/communities.controller';
import { PostsController } from './controllers/posts.controller';
import { ReportsController } from './controllers/reports.controller';
import { CommunitiesService } from './services/communities.service';
import { PostsService } from './services/posts.service';
import { ReportsService } from './services/reports.service';

@Module({
  controllers: [CommunitiesController, PostsController, ReportsController],
  providers: [CommunitiesService, PostsService, ReportsService],
  exports: [CommunitiesService, PostsService, ReportsService],
})
export class CommunityModule {}
