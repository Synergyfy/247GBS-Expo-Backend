import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class DemosService {
  constructor(private prisma: PrismaService) {}

  private async getBoothForUser(userId: string) {
    const booth = await this.prisma.booth.findUnique({
      where: { ownerId: userId },
    });
    if (!booth) throw new NotFoundException('Business booth not found');
    return booth;
  }

  async createDemo(userId: string, data: any) {
    const booth = await this.getBoothForUser(userId);
    return this.prisma.demo.create({
      data: {
        ...data,
        boothId: booth.id,
        eventId: data.eventId, // Ensure eventId is passed from frontend
        startTime: new Date(data.startTime),
        endTime: data.endTime ? new Date(data.endTime) : undefined,
      },
    });
  }

  async getMyDemos(userId: string) {
    const booth = await this.getBoothForUser(userId);
    return this.prisma.demo.findMany({
      where: { boothId: booth.id },
      orderBy: { startTime: 'desc' },
    });
  }

  async getDemoById(userId: string, id: string) {
    const booth = await this.getBoothForUser(userId);
    const demo = await this.prisma.demo.findUnique({
      where: { id },
    });

    if (!demo || demo.boothId !== booth.id) {
      throw new NotFoundException('Demo not found or access denied');
    }

    return demo;
  }

  async updateDemo(userId: string, id: string, data: any) {
    await this.getDemoById(userId, id);
    return this.prisma.demo.update({
      where: { id },
      data: {
        ...data,
        startTime: data.startTime ? new Date(data.startTime) : undefined,
        endTime: data.endTime ? new Date(data.endTime) : undefined,
      },
    });
  }

  async deleteDemo(userId: string, id: string) {
    await this.getDemoById(userId, id);
    return this.prisma.demo.delete({
      where: { id },
    });
  }

  async startDemo(userId: string, id: string) {
    await this.getDemoById(userId, id);
    return this.prisma.demo.update({
      where: { id },
      data: { status: 'LIVE' },
    });
  }

  async endDemo(userId: string, id: string) {
    await this.getDemoById(userId, id);
    return this.prisma.demo.update({
      where: { id },
      data: { status: 'ENDED' },
    });
  }

  async getDemoAnalytics(userId: string, id: string) {
    const demo = await this.getDemoById(userId, id);
    return {
      views: demo.views,
      leads: demo.leads,
      interactions: demo.interactions,
      avgWatchTime: demo.avgWatchTime,
    };
  }
}
