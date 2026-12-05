import { splitText } from 'animejs';

export function splitBrand(root) {
  return [...root.querySelectorAll('.brand-stack > span')].map((element) =>
    splitText(element, { words: false, chars: true, accessible: false }));
}
