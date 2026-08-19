const formatUptime = require('../src/formatUptime');

describe('formatUptime', () => {
  it('formats seconds into h/m/s', () => {
    expect(formatUptime(3725)).toBe('1h 2m 5s');
  });

  it('formats zero seconds', () => {
    expect(formatUptime(0)).toBe('0h 0m 0s');
  });
});
