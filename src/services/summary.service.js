/**
 * Generates a short summary from blog content.
 * Uses extractive summarization — takes the first few sentences.
 */
function generateSummary(content, maxSentences = 3) {
  if (!content || typeof content !== 'string') {
    return '';
  }

  // Split content into sentences
  const sentences = content
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .match(/[^.!?]*[.!?]+/g);

  if (!sentences || sentences.length === 0) {
    // If no sentence-ending punctuation, take first 200 characters
    return content.trim().substring(0, 200) + (content.length > 200 ? '...' : '');
  }

  const summary = sentences
    .slice(0, maxSentences)
    .map((s) => s.trim())
    .join(' ');

  return summary;
}

module.exports = { generateSummary };
