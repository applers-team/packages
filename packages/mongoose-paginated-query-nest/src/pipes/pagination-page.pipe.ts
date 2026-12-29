import {
  ArgumentMetadata,
  Injectable,
  ParseIntPipe,
  PipeTransform,
} from '@nestjs/common';

const DefaultPage = 1;

@Injectable()
export class PaginationPagePipe implements PipeTransform<string> {
  private readonly defaultValue: number;

  constructor(defaultValue?: number) {
    this.defaultValue = defaultValue ?? DefaultPage;
  }

  async transform(
    value: string | undefined,
    metadata: ArgumentMetadata,
  ): Promise<number> {
    const parsedValue = !!value
      ? await new ParseIntPipe().transform(value, metadata)
      : this.defaultValue;

    return !parsedValue || parsedValue <= 0 ? this.defaultValue : parsedValue;
  }
}
