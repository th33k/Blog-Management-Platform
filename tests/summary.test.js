const { generateSummary } = require('../src/services/summary.service');

describe('Summary Service', () => {
  test('should generate summary from multiple sentences', () => {
    const content = 'This is the first sentence. This is the second sentence. This is the third sentence. This is the fourth sentence.';
    const summary = generateSummary(content);
    expect(summary).toBe('This is the first sentence. This is the second sentence. This is the third sentence.');
  });

  test('should handle content with fewer sentences than max', () => {
    const content = 'Only one sentence here.';
    const summary = generateSummary(content);
    expect(summary).toBe('Only one sentence here.');
  });

  test('should handle content without punctuation', () => {
    const content = 'This is content without any sentence ending punctuation marks so it should be truncated';
    const summary = generateSummary(content);
    expect(summary.length).toBeLessThanOrEqual(203); // 200 + '...'
  });

  test('should return empty string for empty content', () => {
    expect(generateSummary('')).toBe('');
    expect(generateSummary(null)).toBe('');
    expect(generateSummary(undefined)).toBe('');
  });

  test('should handle content with newlines', () => {
    const content = 'First sentence.\nSecond sentence.\nThird sentence.\nFourth sentence.';
    const summary = generateSummary(content);
    expect(summary).toBe('First sentence. Second sentence. Third sentence.');
  });

  test('should respect maxSentences parameter', () => {
    const content = 'One. Two. Three. Four. Five.';
    const summary = generateSummary(content, 2);
    expect(summary).toBe('One. Two.');
  });
});
