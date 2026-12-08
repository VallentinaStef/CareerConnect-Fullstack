import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { JobsModule } from './jobs/jobs.module';
import { ApplicationsModule } from './applications/applications.module';
import { SavedJobsModule } from './saved-jobs/saved-jobs.module';
import { ProfilesModule } from './profiles/profiles.module';
import { CvModule } from './cv/cv.module';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true}),ThrottlerModule.forRoot([{ttl:60000,limit:10}]),PrismaModule,AuthModule,JobsModule,ApplicationsModule,SavedJobsModule,ProfilesModule,CvModule] })
export class AppModule {}
