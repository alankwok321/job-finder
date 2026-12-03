const { buildJobUrl, fetchJumpHtml, parseJobHtml, sendJumpError } = require('../_jump');

module.exports = async function handler(req, res) {
  const id = (req.params && req.params.id) || req.query.id || String(req.url || '').match(/\/api\/job\/([^/?]+)/)?.[1];
  if (!id || !/^\d+$/.test(id)) return res.status(400).json({ error: 'Invalid job id' });

  const url = buildJobUrl(id);
  try {
    const html = await fetchJumpHtml(url, 'JUMP job detail');
    return res.status(200).json(parseJobHtml(html, id, url));
  } catch (err) {
    console.error('Job detail error:', err.message);
    return sendJumpError(res, err, url);
  }
};
