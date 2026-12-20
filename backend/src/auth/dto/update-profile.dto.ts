import { PickType } from '@nestjs/swagger';
import { SignupDto } from './signup.dto';

export class UpdateProfileDto extends PickType(SignupDto, ['name']) {}
