import { FaNumberPipe } from './fa-number-pipe';

describe('FaNumberPipe', () => {
  const pipe = new FaNumberPipe();

  it('formats numbers using Persian digits', () => {
    expect(pipe.transform(1234)).toBe('۱٬۲۳۴');
    expect(pipe.transform(0)).toBe('۰');
  });

  it('returns an empty string for null, undefined, or NaN', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
    expect(pipe.transform(Number.NaN)).toBe('');
  });
});
