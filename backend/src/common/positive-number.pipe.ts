
import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

@Injectable()
export class PositiveNumberPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    const number = Number(value);

    if (isNaN(number) || number <= 0) {
      throw new BadRequestException('Value must be a positive number');
    }

    return number;
  }
}
