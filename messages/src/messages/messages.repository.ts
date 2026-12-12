import { Injectable } from '@nestjs/common';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class MessagesRepository {
  private async readMessages(): Promise<
    Record<string, { id: number; content: string }>
  > {
    const contents = await readFile('messages.json', 'utf8');
    return contents.trim() ? JSON.parse(contents) : {};
  }

  async findOne(id: string) {
    const messages = await this.readMessages();
    return messages[id];
  }

  async findAll() {
    return this.readMessages();
  }

  async create(content: string) {
    const messages = await this.readMessages();
    const id = Math.floor(Math.random() * 999);
    messages[id] = { id, content };

    await writeFile('messages.json', JSON.stringify(messages));
  }
}
