import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { QueryFailedError, Repository } from 'typeorm';
import { User } from './user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async create(email: string, password: string) {
    const user = this.repo.create({ email, password });

    try {
      return await this.repo.save(user);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        error.driverError.code === 'SQLITE_CONSTRAINT_UNIQUE'
      ) {
        throw new ConflictException('E-mail already in use');
      }

      throw error;
    }
  }

  find(email: string) {
    const users = this.repo.find({ where: { email } });
    return users;
  }

  findOne(id: string) {
    if (!id) return null;

    const users = this.repo.findOne({ where: { id: parseInt(id) } });
    return users;
  }

  async update(id: string, attrs: Partial<User>) {
    const user = await this.findOne(id);

    if (!user) {
      throw new NotFoundException();
    }

    Object.assign(user, attrs);

    return this.repo.save(user);
  }

  async remove(id: string) {
    const user = await this.findOne(id);

    if (!user) {
      throw new NotFoundException();
    }

    return this.repo.remove(user);
  }
}
