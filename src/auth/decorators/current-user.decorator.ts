import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export type CurrentUserPayload = { id: string; email: string; createdAt: Date };

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): CurrentUserPayload => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
