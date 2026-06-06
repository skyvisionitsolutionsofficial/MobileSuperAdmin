export function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');
}

const AVATAR_COLORS = [
  'bg-blue-500',   'bg-emerald-500', 'bg-violet-500',
  'bg-amber-500',  'bg-rose-500',    'bg-cyan-500',
  'bg-indigo-500', 'bg-teal-500',    'bg-orange-500',
  'bg-pink-500',
];

export function getAvatarColor(name) {
  if (!name) return AVATAR_COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
