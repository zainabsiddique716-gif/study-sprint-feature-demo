const formatUptime = require('../src/formatUptime');

describe('formatUptime', () => {
  it('formats seconds into h/m/s', () => {
    expect(formatUptime(3725)).toBe('1h 2m 5s');
  });

  it('formats zero seconds', () => {
    expect(formatUptime(0)).toBe('0h 0m 0s');
  });

  it('throws on negative input', () => {
    expect(() => formatUptime(-5)).toThrow(TypeError);
  });

  it('throws on non-numeric input', () => {
    expect(() => formatUptime('abc')).toThrow(TypeError);
  });

  it('throws on NaN/Infinity', () => {
    expect(() => formatUptime(NaN)).toThrow(TypeError);
    expect(() => formatUptime(Infinity)).toThrow(TypeError);
  });
});
