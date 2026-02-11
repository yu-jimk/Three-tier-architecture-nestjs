import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      // DTOにない項目を削除して受け取る（余計なデータを弾く）
      whitelist: true,

      // 入力データをDTOクラスのインスタンスへ変換する
      transform: true,

      // DTOにない項目が含まれていたら、エラーを返す（厳格化）
      forbidNonWhitelisted: true,

      transformOptions: {
        // TSの型定義を見て、文字列から数値/真偽値へ自動変換する
        enableImplicitConversion: true,
      },
    }),
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  await app.listen(8000);
}
void bootstrap();
