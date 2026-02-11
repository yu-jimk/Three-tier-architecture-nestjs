import { BadRequestException } from '@nestjs/common';
import { Todo } from '../entities/todo.entity';

export function validateBusinessRules(todo: Pick<Todo, 'title'>): void {
  const title = todo.title ?? '';

  // NGワードチェック
  const ngWords = ['admin', 'root', 'password', 'die', 'death'];
  if (ngWords.some((word) => title.includes(word))) {
    throw new BadRequestException(
      'タイトルに使用できない禁止ワードが含まれています',
    );
  }

  // スパム対策（数字のみのタイトルは不可）
  if (/^\d+$/.test(title)) {
    throw new BadRequestException(
      'タイトルを数字だけにすることはできません。具体的な内容を記述してください。',
    );
  }

  // 休日出勤の防止ルール（ドメイン特有のビジネスルール）
  const today = new Date();
  if (today.getDay() === 0) {
    throw new BadRequestException(
      '日曜日は休んでください。タスクの追加は月曜日にお願いします。',
    );
  }
}
