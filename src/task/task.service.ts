import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entities';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async getAllTasks() {
    return await this.taskRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async getTask(id: string) {
    return await this.taskRepository.findOne({
      where: { id: parseInt(id) },
    });
  }

  async createTask(body: any) {
    const task = this.taskRepository.create({
      name: body.name,
      description: body.description,
      createdAt: new Date(),
    });
    return await this.taskRepository.save(task);
  }

  async updateTask(id: string, body: any) {
    const task = await this.taskRepository.findOne({
      where: { id: parseInt(id) },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    if (body.completedAt !== undefined) {
      task.completedAt = body.completedAt ? new Date(body.completedAt) : null;
    }

    return await this.taskRepository.save(task);
  }

  async deleteTask(id: string) {
    await this.taskRepository.delete(parseInt(id));
    return { message: 'success' };
  }
}
