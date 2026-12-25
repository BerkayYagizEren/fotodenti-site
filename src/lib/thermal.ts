import { lerp, smooth } from './scroll'

/** Faz 02'deki temsili 41°C kesme senaryosu: ısın, kes, soğu. */
export function thermal(p: number) {
  const cut = p >= 0.44 && p < 0.485
  const temp = p < 0.44 ? lerp(36.6, 41, smooth(0.32, 0.44, p)) : lerp(41, 38.2, smooth(0.445, 0.49, p))
  const power = 1 - smooth(0.438, 0.444, p) * (1 - smooth(0.485, 0.5, p))
  return { cut, temp, power }
}
