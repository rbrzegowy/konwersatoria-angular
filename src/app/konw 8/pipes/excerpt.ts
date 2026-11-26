import { Pipe, PipeTransform } from '@angular/core';

const defaultLimit = 60;
const segmenter = new Intl.Segmenter('pl', { granularity: 'grapheme' });

@Pipe({ name: 'excerpt' })
export class ExcerptPipe implements PipeTransform {
  transform(value: string | null | undefined, maxLength = defaultLimit): string {
    const limit = Number.isFinite(maxLength) ? Math.max(0, Math.trunc(maxLength)) : defaultLimit;
    const text = value ?? '';

    if (limit === 0) {
      return '';
    }

    const characters = Array.from(segmenter.segment(text), ({ segment }) => segment);
    if (characters.length <= limit) {
      return text;
    }

    return `${characters
      .slice(0, limit - 1)
      .join('')
      .trimEnd()}…`;
  }
}

@Pipe({ name: 'appSkrot' })
export class SkrotPipe implements PipeTransform {
  transform(value: any): any {
    return value.slice(10);
  }
}
