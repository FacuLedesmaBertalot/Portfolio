let pending = true;

function cameByNavigating(): boolean {
  return performance
    .getEntriesByType('navigation')
    .every((entry) => 'type' in entry && entry.type === 'navigate');
}

export function canDeferSections(): boolean {
  return pending && window.location.hash === '' && cameByNavigating();
}

export function endInitialLoad(): void {
  pending = false;
}
