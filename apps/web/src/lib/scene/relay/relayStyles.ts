import type { RelayMode, RelayScene } from '@/lib/scene/relay/relayDom';

export function primeRelay(scene: RelayScene, mode: RelayMode) {
  for (const layer of scene.layers) {
    const moves = mode === 'depth' && layer.z !== null;
    layer.node.style.transformOrigin = moves ? '0 0' : '';
    layer.node.style.willChange = moves ? 'transform, opacity' : 'opacity';
  }
}

export function resetRelay(scene: RelayScene) {
  for (const layer of scene.layers) {
    const { style } = layer.node;
    style.transform =
      style.opacity =
      style.visibility =
      style.willChange =
      style.transformOrigin =
        '';
  }
  for (const { node } of scene.groups) {
    node.style.opacity = node.style.visibility = '';
  }
  for (const { slot } of scene.places) {
    slot.style.transform = slot.style.height = slot.style.zIndex = '';
  }
}
