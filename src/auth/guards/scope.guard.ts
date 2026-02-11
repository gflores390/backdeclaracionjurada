import {
    CanActivate,
    ExecutionContext,
    ForbiddenException,
    Injectable,
} from '@nestjs/common';

@Injectable()
export class ScopeGuard implements CanActivate {
    constructor(private readonly requiredScope: string) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        const ci = request.params.ci;

        if (!user || user.id !== ci) {
            throw new ForbiddenException('CI no coincide con el token');
        }
        return true;
    }
}
