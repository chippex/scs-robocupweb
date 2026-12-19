export function resolveRoute(hash, pageIds) {
  if (hash === '#/progress?nationals') return { page: pageIds.includes('nationals') ? 'nationals' : 'wrong', redirect: '#/nationals' };
  const id = hash.replace(/^#\/?/, '').split('?')[0];
  if (id === 'testing' || id === 'journal') return { page: 'progress', redirect: '#/progress' };
  if (!id || id === 'home') return { page: 'home' };
  return { page: pageIds.includes(id) ? id : 'wrong' };
}
