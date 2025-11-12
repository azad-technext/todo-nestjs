import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from 'src/generated/prisma/client';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const { user }: { user: User } = ctx.switchToHttp().getRequest();
    return user;
  },
);
