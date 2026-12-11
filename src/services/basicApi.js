export const API_URL = 'https://basic.tailfee0e5.ts.net';

export async function testServerConnection() {
  try {
    const response = await fetch(`${API_URL}/health`);
    const data = await response.json();

    console.log('HTTP Status:', response.status);
    console.log('Response:', data);

    if (response.ok && data.status === 'ok') {
      console.log('BASIC Server terhubung!');
      return { ok: true, message: `Terhubung (${data.service || 'BASIC API'})` };
    }

    console.log('Server merespons, tetapi ada masalah.');
    return { ok: false, message: `Server merespons dengan status ${response.status}` };
  } catch (error) {
    console.log('Koneksi gagal:', error.message);
    return { ok: false, message: `Koneksi gagal: ${error.message}` };
  }
}
