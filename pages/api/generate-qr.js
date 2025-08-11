import QRCode from 'qrcode';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url, size = 200 } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    // Generate QR code as data URL
    const qrCodeDataURL = await QRCode.toDataURL(url, {
      width: size,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });

    res.status(200).json({
      success: true,
      qrCode: qrCodeDataURL,
      url: url
    });
  } catch (error) {
    console.error('QR code generation error:', error);
    res.status(500).json({ 
      error: 'QR code generation failed', 
      details: error.message 
    });
  }
}
