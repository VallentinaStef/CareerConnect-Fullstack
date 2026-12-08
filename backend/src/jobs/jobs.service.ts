import { ForbiddenException,Injectable,NotFoundException } from '@nestjs/common'; import { PrismaService } from '../prisma/prisma.service'; import { CreateJobDto } from './dto/create-job.dto'; import { UpdateJobDto } from './dto/update-job.dto';
@Injectable() export class JobsService{constructor(private prisma:PrismaService){}
 create(dto:CreateJobDto,user:any){return this.prisma.job.create({data:{...dto,employerId:user.sub}})}
 findAll(q?:string,type?:string){return this.prisma.job.findMany({where:{status:'ACTIVE',...(q?{OR:[{title:{contains:q,mode:'insensitive'}},{company:{contains:q,mode:'insensitive'}},{location:{contains:q,mode:'insensitive'}}]}:{}),...(type?{type}: {})},orderBy:{createdAt:'desc'}})}
 async findOne(id:string){const job=await this.prisma.job.findUnique({where:{id}});if(!job)throw new NotFoundException('Lowongan tidak ditemukan');return job}
 async update(id:string,dto:UpdateJobDto,user:any){const job=await this.findOne(id);if(job.employerId!==user.sub)throw new ForbiddenException();return this.prisma.job.update({where:{id},data:dto})}
 async remove(id:string,user:any){const job=await this.findOne(id);if(job.employerId!==user.sub)throw new ForbiddenException();return this.prisma.job.delete({where:{id}})}
}
