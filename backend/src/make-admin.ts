// Usage: npm run make-admin someone@example.com
import { NestFactory } from '@nestjs/core';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AppModule } from './app.module';
import { User } from './auth/user.entity';

async function makeAdmin(email?: string) {
  if (!email) {
    throw new Error('Usage: npm run make-admin someone@example.com');
  }

  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error'],
  });
  try {
    const users = app.get<Repository<User>>(getRepositoryToken(User));
    const result = await users.update(
      { email: email.toLowerCase() },
      { role: 'admin' },
    );
    if (!result.affected) {
      throw new Error(`No account for ${email}. Sign up on the website first.`);
    }
    console.log(`${email} is now an admin.`);
  } finally {
    await app.close();
  }
}

makeAdmin(process.argv[2]).catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
