const axios = require('axios');

const GEMINI_API_URL = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
const GEMINI_API_KEY_AI = process.env.GEMINI_API_KEY_AI || '';
const GEMINI_API_KEY_DISEASE = process.env.GEMINI_API_KEY_DISEASE || '';
const GEOCODE_URL = process.env.GEOCODE_URL || 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = process.env.WEATHER_URL || 'https://api.open-meteo.com/v1/forecast';

exports.geminiProxy = async (req, res) => {
  try {
    // Determine which key to use. Frontend may send ?page=ai or ?page=disease
    const page = (req.query && req.query.page) ? String(req.query.page).toLowerCase() : (req.body && req.body.page ? String(req.body.page).toLowerCase() : 'ai');
    let keyToUse = '';
    if (page === 'disease') keyToUse = GEMINI_API_KEY_DISEASE;
    else keyToUse = GEMINI_API_KEY_AI;

    if (!keyToUse) return res.status(500).json({ error: 'Gemini API key for requested page is not configured on server.' });

    const url = `${GEMINI_API_URL}`;

    // Log incoming request shape (without sensitive env values)
    try {
      console.info('geminiProxy incoming request body keys:', Object.keys(req.body || {}).slice(0, 20));
    } catch (e) { /* ignore */ }

    // If the configured key looks like a Google API key (starts with 'AIzaSy'), prefer using the `?key=` query param
    const looksLikeApiKey = typeof keyToUse === 'string' && keyToUse.startsWith('AIzaSy');

    // Helper to send request to external service
    const sendRequest = async (targetUrl, useBearer) => {
      const headers = { 'Content-Type': 'application/json' };
      if (useBearer) headers['Authorization'] = `Bearer ${keyToUse}`;
      return axios.post(targetUrl, req.body, { headers });
    };

    // Try preferred auth first
    try {
      if (looksLikeApiKey) {
        // Use key in query string for API-key auth
        const urlWithKey = `${GEMINI_API_URL}?key=${encodeURIComponent(keyToUse)}`;
        const response = await sendRequest(urlWithKey, false);
        return res.status(response.status).json(response.data);
      } else {
        // Use Bearer token
        const response = await sendRequest(url, true);
        return res.status(response.status).json(response.data);
      }
    } catch (innerErr) {
      // On failure, try the alternate auth mode once and several fallback payloads/endpoints
      const status = innerErr.response?.status;
      console.warn('geminiProxy primary request failed', { status, message: innerErr.message });

      // Prepare a composed plain-text prompt from incoming body for simple fallback payloads
      const composePlainText = () => {
        try {
          const parts = [];
          if (req.body && req.body.systemInstruction && Array.isArray(req.body.systemInstruction.parts)) {
            for (const p of req.body.systemInstruction.parts) if (p && p.text) parts.push(p.text);
          }
          if (req.body && req.body.contents && Array.isArray(req.body.contents)) {
            for (const c of req.body.contents) {
              if (c.parts && Array.isArray(c.parts)) for (const p of c.parts) if (p && p.text) parts.push(p.text);
            }
          }
          // if no structured parts, try common fields
          if (parts.length === 0 && req.body && req.body.prompt) parts.push(typeof req.body.prompt === 'string' ? req.body.prompt : JSON.stringify(req.body.prompt).slice(0,1000));
          if (parts.length === 0 && req.body && req.body.input) parts.push(typeof req.body.input === 'string' ? req.body.input : JSON.stringify(req.body.input).slice(0,1000));
          return parts.join('\n\n');
        } catch (e) {
          return '';
        }
      };

      const plain = composePlainText();

      const altEndpoints = [
        GEMINI_API_URL.replace(':generateContent', ':generateText'),
        GEMINI_API_URL.replace(':generateContent', ':generate')
      ];

      const tried = [];

      // Try alternate auth mode first (if not already tried above)
      try {
        if (looksLikeApiKey) {
          const urlBearer = url; // original URL without ?key
          tried.push({ url: urlBearer, auth: 'Bearer' });
          const fallbackResp = await sendRequest(urlBearer, true);
          return res.status(fallbackResp.status).json(fallbackResp.data);
        } else {
          const urlWithKey = `${GEMINI_API_URL}?key=${encodeURIComponent(keyToUse)}`;
          tried.push({ url: urlWithKey, auth: 'key' });
          const fallbackResp = await sendRequest(urlWithKey, false);
          return res.status(fallbackResp.status).json(fallbackResp.data);
        }
      } catch (fallbackErr) {
        console.warn('geminiProxy alternate-auth failed', { status: fallbackErr.response?.status, message: fallbackErr.message });
        // continue to endpoint/payload fallbacks
      }

      // Try alternate endpoints with original structured body
      for (const altUrl of altEndpoints) {
        if (!altUrl || altUrl === GEMINI_API_URL) continue;
        try {
          tried.push({ url: altUrl, auth: 'same' });
          const resp = await sendRequest(altUrl + (looksLikeApiKey ? `?key=${encodeURIComponent(keyToUse)}` : ''), !looksLikeApiKey);
          return res.status(resp.status).json(resp.data);
        } catch (e2) {
          console.warn('geminiProxy alt-endpoint failed', { url: altUrl, status: e2.response?.status });
        }
      }

      // Try simple payload shapes: { input: 'text' }, { prompt: 'text' }, and Vertex-like { instances: [ 'text' ] }
      const simplePayloads = [
        { input: plain },
        { prompt: plain },
        { instances: [plain] }
      ];

      for (const p of simplePayloads) {
        try {
          const target = looksLikeApiKey ? `${GEMINI_API_URL}?key=${encodeURIComponent(keyToUse)}` : GEMINI_API_URL;
          tried.push({ url: target, auth: looksLikeApiKey ? 'key' : 'bearer', payloadShape: Object.keys(p) });
          const resp = await axios.post(target, p, { headers: { 'Content-Type': 'application/json', ...(looksLikeApiKey ? {} : { Authorization: `Bearer ${keyToUse}` }) } });
          return res.status(resp.status).json(resp.data);
        } catch (e3) {
          console.warn('geminiProxy simple-payload failed', { shape: Object.keys(p), status: e3.response?.status });
        }
      }

      console.error('geminiProxy all fallback attempts failed', { tried });
      // If we reach here, return the original error info
      const extStatus = innerErr.response?.status || 500;
      const extData = innerErr.response?.data || { error: innerErr.message };
      return res.status(extStatus).json(extData);
    }
  } catch (err) {
    console.error('geminiProxy final error:', err.response ? err.response.data : err.message);
    const status = err.response?.status || 500;
    const data = err.response?.data || { error: err.message };
    return res.status(status).json(data);
  }
};

exports.geocodeProxy = async (req, res) => {
  try {
    // Validate required parameter
    if (!req.query || typeof req.query.name === 'undefined' || req.query.name === null) {
      return res.status(400).json({ error: true, message: "Missing required query parameter: name" });
    }

    const name = String(req.query.name).trim();
    if (name.length === 0) {
      return res.status(400).json({ error: true, message: "Query parameter 'name' must be a non-empty string" });
    }

    // Build a safe query string using only expected parameters
    const allowed = ['name', 'count', 'language', 'countrycodes'];
    const qs = new URLSearchParams();
    for (const k of allowed) {
      if (typeof req.query[k] !== 'undefined' && req.query[k] !== null) {
        qs.append(k, String(req.query[k]));
      }
    }

    const url = `${GEOCODE_URL}?${qs.toString()}`;
    const response = await axios.get(url);
    return res.status(response.status).json(response.data);
  } catch (err) {
    console.error('geocodeProxy error:', err.response ? err.response.data : err.message);
    const status = err.response?.status || 500;
    const data = err.response?.data || { error: err.message };
    return res.status(status).json(data);
  }
};

exports.weatherProxy = async (req, res) => {
  try {
    // Validate required parameters
    const lat = req.query.latitude || req.query.lat;
    const lon = req.query.longitude || req.query.lon;
    if (!lat || !lon) {
      return res.status(400).json({ error: true, message: "Missing required query parameters: latitude and longitude" });
    }

    const qs = new URLSearchParams(req.query).toString();
    const url = `${WEATHER_URL}?${qs}`;
    const response = await axios.get(url);
    return res.status(response.status).json(response.data);
  } catch (err) {
    console.error('weatherProxy error:', err.response ? err.response.data : err.message);
    const status = err.response?.status || 500;
    const data = err.response?.data || { error: err.message };
    return res.status(status).json(data);
  }
};
