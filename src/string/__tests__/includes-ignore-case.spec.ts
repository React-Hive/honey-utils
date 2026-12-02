import { includesIgnoreCase } from '~/string';

describe('[includesIgnoreCase]: whether a string contains another, whatever its case', () => {
  it('should find the query whatever the case of either', () => {
    expect(includesIgnoreCase('Bambu Lab', 'bambu')).toBe(true);
    expect(includesIgnoreCase('bambu lab', 'LAB')).toBe(true);
    expect(includesIgnoreCase('xTool', 'XTOOL')).toBe(true);
  });

  it('should find it anywhere in the string', () => {
    expect(includesIgnoreCase('Creality K1 Max', 'k1 m')).toBe(true);
  });

  it('should not find what the string does not contain', () => {
    expect(includesIgnoreCase('Bambu Lab', 'creality')).toBe(false);
    expect(includesIgnoreCase('Lab', 'Bambu Lab')).toBe(false);
  });

  it('should find an empty query in every string, as includes does', () => {
    expect(includesIgnoreCase('Bambu Lab', '')).toBe(true);
    expect(includesIgnoreCase('', '')).toBe(true);
  });

  it('should lower-case letters beyond ASCII', () => {
    expect(includesIgnoreCase('ÉLÉGANCE', 'élé')).toBe(true);
  });
});
