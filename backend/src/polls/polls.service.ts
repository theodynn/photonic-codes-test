import { Injectable } from '@nestjs/common';
import { CreatePollDto } from './dto/create-poll.dto';
import { UpdatePollDto } from './dto/update-poll.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Poll } from 'src/app/entities/poll.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PollsService {
  constructor(
    @InjectRepository(Poll) private readonly pollRepository: Repository<Poll>,
  ) {}

  async create(createPollDto: CreatePollDto) {
    const poll = this.pollRepository.create(createPollDto);
    return await this.pollRepository.save(poll);
  }

  async findAll() {
    return await this.pollRepository.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} poll`;
  }

  update(id: number, updatePollDto: UpdatePollDto) {
    return `This action updates a #${id} poll`;
  }

  remove(id: number) {
    return `This action removes a #${id} poll`;
  }
}
