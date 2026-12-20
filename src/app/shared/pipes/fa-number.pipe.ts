import { Pipe, PipeTransform } from '@angular/core';

/** Formats numbers using Persian digits (fa-IR) per project typography rules. */
@Pipe({
  name: 'faNumber',
  pure: true,
})
export class FaNumberPipe implements PipeTransform {
  private readonly formatter = new Intl.NumberFormat('fa-IR');

  transform(value: number | null | undefined, options?: Intl.NumberFormatOptions): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return '';
    }
    return options ? new Intl.NumberFormat('fa-IR', options).format(value) : this.formatter.format(value);
  }
}
