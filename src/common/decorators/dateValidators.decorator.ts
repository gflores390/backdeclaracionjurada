import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

/**
 * Decorador que valida que una fecha no sea futura
 * @param validationOptions - Opciones de validación personalizadas
 */
export function IsNotFutureDate(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isNotFutureDate',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (!value) return false;
          
          const inputDate = new Date(value);
          const today = new Date();
          
          // Resetear las horas para comparar solo fechas
          today.setHours(23, 59, 59, 999);
          
          return inputDate <= today;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} no puede ser una fecha futura`;
        },
      },
    });
  };
}

/**
 * Decorador que valida que una fecha no sea pasada
 * @param validationOptions - Opciones de validación personalizadas
 */
export function IsNotPastDate(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isNotPastDate',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (!value) return false;
          
          const inputDate = new Date(value);
          const today = new Date();
          
          // Resetear las horas para comparar solo fechas
          today.setHours(0, 0, 0, 0);
          
          return inputDate >= today;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} no puede ser una fecha pasada`;
        },
      },
    });
  };
}

/**
 * Decorador que valida que una fecha corresponda a una persona mayor de 18 años
 * @param validationOptions - Opciones de validación personalizadas
 */
export function IsAtLeast18YearsOld(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isAtLeast18YearsOld',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (!value) return false;
          
          const birthDate = new Date(value);
          const today = new Date();
          
          // Calcular la edad
          let age = today.getFullYear() - birthDate.getFullYear();
          const monthDiff = today.getMonth() - birthDate.getMonth();
          
          // Ajustar si aún no ha cumplido años este año
          if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
          }
          
          return age >= 18;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} debe corresponder a una persona mayor de 18 años`;
        },
      },
    });
  };
}