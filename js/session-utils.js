export function currentView(hash) {
  const view = hash.replace(/^#/, '');
  return /^(?:town|settings|garden|writing|games|album|session|finished|district-[0-3]|day-(?:[1-9]|[12]\d|30)|game-(?:cash|ramen|train))$/.test(view) ? view : 'town';
}
