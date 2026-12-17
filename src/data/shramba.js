// Začasna "baza" v brskalniku (localStorage). Ob povezavi s pravo bazo
// se zamenjajo samo ta datoteka in klici v PodatkiProvider.jsx.
const KLJUC = 'okusi'

const prazno = { uporabniki: [], prijavljenId: null, recepti: [], izbrisani: [] }

export function beri() {
  try {
    return { ...prazno, ...JSON.parse(localStorage.getItem(KLJUC)) }
  } catch {
    return prazno
  }
}

export function zapisi(stanje) {
  localStorage.setItem(KLJUC, JSON.stringify(stanje))
}

// Gesla nikoli ne shranimo, shranimo le njegov zgoščeni zapis (PBKDF2) s soljo.
export async function zgostiGeslo(geslo, sol) {
  const kodirnik = new TextEncoder()
  const kljuc = await crypto.subtle.importKey('raw', kodirnik.encode(geslo), 'PBKDF2', false, ['deriveBits'])
  const biti = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: kodirnik.encode(sol), iterations: 200000 },
    kljuc,
    256,
  )
  return vHex(new Uint8Array(biti))
}

export const nakljucniNiz = () => vHex(crypto.getRandomValues(new Uint8Array(16)))

function vHex(bajti) {
  return Array.from(bajti, (b) => b.toString(16).padStart(2, '0')).join('')
}
