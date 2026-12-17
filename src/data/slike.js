import burger from '../assets/slike/burger.svg'
import jajca from '../assets/slike/jajca.svg'
import kruh from '../assets/slike/kruh.svg'
import piskoti from '../assets/slike/piskoti.svg'
import privzeta from '../assets/slike/privzeta.svg'
import sendvic from '../assets/slike/sendvic.svg'
import sladoled from '../assets/slike/sladoled.svg'
import { recepti } from './recepti'

// Slike, ki jih uporabnik lahko izbere. Pri receptu shranimo samo ključ,
// naložene fotografije pa kot niz "data:image/...".
export const galerija = [
  { kljuc: 'privzeta', url: privzeta, alt: 'Krožnik s priborom' },
  ...recepti.map((r) => ({ kljuc: String(r.id), url: r.slika, alt: r.alt })),
  { kljuc: 'kruh', url: kruh, alt: 'Kruh' },
  { kljuc: 'burger', url: burger, alt: 'Burger' },
  { kljuc: 'jajca', url: jajca, alt: 'Pečeno jajce' },
  { kljuc: 'sendvic', url: sendvic, alt: 'Sendvič' },
  { kljuc: 'piskoti', url: piskoti, alt: 'Piškot' },
  { kljuc: 'sladoled', url: sladoled, alt: 'Sladoled' },
]

export const jeNalozena = (kljuc) => kljuc.startsWith('data:')

export function poisciSliko(kljuc, naziv) {
  if (jeNalozena(kljuc)) return { url: kljuc, alt: naziv }
  return galerija.find((s) => s.kljuc === kljuc) ?? galerija[0]
}

// Fotografijo pomanjša, ker ima shramba brskalnika le okoli 5 MB prostora.
export async function pripraviFotografijo(datoteka, najvecjaSirina = 1000) {
  const slika = await createImageBitmap(datoteka)
  const razmerje = Math.min(1, najvecjaSirina / Math.max(slika.width, slika.height))
  const platno = document.createElement('canvas')
  platno.width = Math.max(1, Math.round(slika.width * razmerje))
  platno.height = Math.max(1, Math.round(slika.height * razmerje))
  const risba = platno.getContext('2d')
  risba.fillStyle = '#fff'
  risba.fillRect(0, 0, platno.width, platno.height)
  risba.drawImage(slika, 0, 0, platno.width, platno.height)
  slika.close()
  return platno.toDataURL('image/jpeg', 0.8)
}
