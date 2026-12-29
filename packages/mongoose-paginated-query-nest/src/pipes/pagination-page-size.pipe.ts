import {
  ArgumentMetadata,
  Injectable,
  ParseIntPipe,
  PipeTransform,
} from '@nestjs/common';

const DefaultPageSize = 10;

@Injectable()
export class PaginationPageSizePipe implements PipeTransform<string> {
  private readonly defaultValue: number;

  constructor(defaultValue?: number) {
    this.defaultValue = defaultValue ?? DefaultPageSize;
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
