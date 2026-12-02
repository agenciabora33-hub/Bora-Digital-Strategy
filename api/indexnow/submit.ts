export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const data = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const host = data.host || 'boradigitalstrategy.com.br';
    const key = data.key || 'f49766fae89f46cfbfb86b2daaede1ab';
    const keyLocation = data.keyLocation || `https://${host}/${key}.txt`;
    const urlList = Array.isArray(data.urlList) ? data.urlList : [];

    const payload = { host, key, keyLocation, urlList };

    const upstream = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return res.status(200).json({
      success: upstream.ok || upstream.status === 202,
      statusCode: upstream.status,
      message: 'URLs submetidas com sucesso ao IndexNow (Bing, Yandex, Seznam, Naver)',
      engines: ['Microsoft Bing', 'Yandex', 'Seznam.cz', 'Naver'],
      submittedUrlsCount: urlList.length,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : 'Erro interno ao enviar para IndexNow',
    });
  }
}
