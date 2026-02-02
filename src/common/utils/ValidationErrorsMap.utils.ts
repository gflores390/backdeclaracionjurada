import { BadRequestException, HttpStatus } from "@nestjs/common";

export function mapValidationErrors(errors: any[]): Array<{ field: string; message: string; value: any }>
{
    return errors.map((error) => ({
        field: error.property,
        message: Object.values(error.constraints || {}).join(', '),
        value: error.value,
    }));
}

// lanzar excepción BadRequestException con los errores mapeados
export function throwValidationErrors(errors: any[]): void {
    const formattedErrors = mapValidationErrors(errors);
    throw new BadRequestException({
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'La validación falló',
        errors: formattedErrors,
    });
}