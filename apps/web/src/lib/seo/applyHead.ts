import type { HeadTag, PageHead } from '@/lib/seo/pageHead';

function createTag({ element, attributes }: HeadTag): HTMLElement {
  const node = document.createElement(element);
  for (const [name, value] of Object.entries({ ...attributes, 'data-head': '' })) {
    node.setAttribute(name, value);
  }
  return node;
}

export function applyHead({ title, tags }: PageHead): void {
  document.title = title;
  for (const node of document.head.querySelectorAll('[data-head]')) node.remove();
  document.head.append(...tags.map(createTag));
}
