const { buildSearchUrl, fetchJumpHtml, parseSearchHtml, sendJumpError } = require('./_jump');

module.exports = async function handler(req, res) {
  const { q = '', page = 1, industryId = '' } = req.query;
  const url = buildSearchUrl({ q, page, industryId });
  try {
    const html = await fetchJumpHtml(url, 'JUMP search');
    return res.status(200).json({ ...parseSearchHtml(html, page), jumpUrl: url });
  } catch (err) {
    console.error('Search error:', err.message);
    return sendJumpError(res, err, url);
  }
};
