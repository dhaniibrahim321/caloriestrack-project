/**
 * Layer Infrastructure: Adapter HTTP untuk berkomunikasi dengan Backend NestJS (/makanan).
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const MAKANAN_ENDPOINT = `${API_BASE_URL}/makanan`

async function ekstrakPesanError(response, fallback) {
  try {
    const body = await response.json()
    if (Array.isArray(body?.message)) {
      return body.message.join(' • ')
    }
    if (typeof body?.message === 'string' && body.message.trim()) {
      return body.message
    }
  } catch {
    // Abaikan jika respons bukan JSON
  }
  return `${fallback} (HTTP ${response.status})`
}

/** GET /makanan — Mengambil seluruh daftar catatan makanan dari backend. */
export async function ambilSemuaMakanan() {
  const response = await fetch(MAKANAN_ENDPOINT)
  if (!response.ok) {
    throw new Error(await ekstrakPesanError(response, 'Gagal memuat data makanan'))
  }
  return response.json()
}

/** POST /makanan — Menambahkan catatan makanan baru ke backend. */
export async function tambahMakananApi(payload) {
  const response = await fetch(MAKANAN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(await ekstrakPesanError(response, 'Gagal menambah catatan makanan'))
  }
  return response.json()
}

/** PATCH /makanan/:id — Mengubah catatan makanan berdasarkan ID di backend. */
export async function ubahMakananApi(id, payload) {
  const response = await fetch(`${MAKANAN_ENDPOINT}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(await ekstrakPesanError(response, 'Gagal memperbarui catatan makanan'))
  }
  return response.json()
}

/** DELETE /makanan/:id — Menghapus catatan makanan berdasarkan ID di backend. */
export async function hapusMakananApi(id) {
  const response = await fetch(`${MAKANAN_ENDPOINT}/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(await ekstrakPesanError(response, 'Gagal menghapus catatan makanan'))
  }
  return response.json()
}
