/** Adressen als Zahl von 0 bis 2³²−1. `null` heisst: keine gültige Adresse. */
export function parseIp(text) {
  const parts = String(text ?? '')
    .trim()
    .split('.');
  // `010` läse mancher Computer als Oktalzahl; niemand meint das.
  if (parts.length !== 4 || !parts.every(part => /^(?:0|[1-9]\d{0,2})$/.test(part) && Number(part) <= 255)) return null;
  return parts.reduce((total, part) => total * 256 + Number(part), 0);
}

/** `255.255.255.0`, `/24` oder `24` → 24 */
export function parseMask(text) {
  const [, length] = /^\/?(\d{1,2})$/.exec(String(text ?? '').trim()) ?? [];
  if (length !== undefined) return Number(length) <= 32 ? Number(length) : null;
  const mask = parseIp(text);
  if (mask === null) return null;
  const bits = mask.toString(2).padStart(32, '0');
  return /^1*0*$/.test(bits) ? bits.replaceAll('0', '').length : null;
}

export const formatIp = ip => [24, 16, 8, 0].map(shift => Math.floor(ip / 2 ** shift) % 256).join('.');

export const networkOf = (ip, prefix) => ip - (ip % 2 ** (32 - prefix));

export const isInNetwork = (ip, network, prefix) => networkOf(ip, prefix) === networkOf(network, prefix);

/** Netz- und Broadcast-Adresse gehören keinem Gerät, ebenso wenig 0.x, 127.x (der eigene Computer) und alles ab 224.x. */
export function isHostAddress(ip, prefix) {
  const first = Math.floor(ip / 2 ** 24);
  if (prefix === 0 || first === 0 || first === 127 || first >= 224) return false;
  if (prefix >= 31) return true;
  const network = networkOf(ip, prefix);
  return ip !== network && ip !== network + 2 ** (32 - prefix) - 1;
}
