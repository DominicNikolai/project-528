const group = document.querySelector('#sphere');

const fragment = new DocumentFragment();

const ns = 'http://www.w3.org/2000/svg';

const items = 60;

const svg = document.querySelector('svg');

Array(items)
  .fill(0)
  .forEach((_, i) => {
    const rect = document.createElementNS(ns, 'rect');

    const seed = items - i;
    const w = seed * 1.5 + 5;
    const h = seed * 1.5 + 5;
    const x = -w * 0.5;
    const y = -h * 0.5;

    rect.setAttribute('x', x);
    rect.setAttribute('y', y);
    rect.setAttribute('rx', 3);
    rect.setAttribute('width', w);
    rect.setAttribute('height', h);
    rect.setAttribute('transform-origin', `${x + w * 0.5} ${y + h * 0.5}`);
    rect.setAttribute('fill', `#1D1E22`);

    const begin = (i * -0.001 * items).toFixed(5);
    const dur = items * 0.125;

    let animate = document.createElementNS(ns, 'animate');
    animate.setAttribute('attributeName', 'stroke-width');
    animate.setAttribute('values', '0.1;1;0.1');
    animate.setAttribute('dur', `${dur}s`);
    animate.setAttribute('begin', `${begin}s`);
    animate.setAttribute('repeatCount', 'indefinite');
    animate.setAttribute('keyTimes', '0;0.5;1');
    animate.setAttribute('keySplines', '0.9 0 0.9 0; 0 0.9 0 0.9');
    animate.setAttribute('calcMode', 'spline');

    rect.appendChild(animate);

    animate = document.createElementNS(ns, 'animate');
    animate.setAttribute('attributeName', 'fill-opacity');
    animate.setAttribute('values', '0.5;1;0.5');
    animate.setAttribute('dur', `${dur}s`);
    animate.setAttribute('begin', `${begin}s`);
    animate.setAttribute('repeatCount', 'indefinite');
    animate.setAttribute('keyTimes', '0;0.5;1');
    animate.setAttribute('keySplines', '0.9 0 0.9 0; 0 0.9 0 0.9');
    animate.setAttribute('calcMode', 'spline');

    rect.appendChild(animate);

    let animateTransform = document.createElementNS(ns, 'animateTransform');
    animateTransform.setAttribute('attributeName', 'transform');
    animateTransform.setAttribute('type', 'translate');
    animateTransform.setAttribute('values', '0 0; 0 -5; 0 0');
    animateTransform.setAttribute('dur', `${dur}s`);
    animateTransform.setAttribute('begin', `${begin}s`);
    animateTransform.setAttribute('repeatCount', 'indefinite');
    animateTransform.setAttribute('keyTimes', '0;0.5;1');
    animateTransform.setAttribute('keySplines', '0.9 0 0.9 0; 0 0.9 0 0.9');
    animateTransform.setAttribute('calcMode', 'spline');

    rect.appendChild(animateTransform);

    animateTransform = document.createElementNS(ns, 'animateTransform');
    animateTransform.setAttribute('attributeName', 'transform');
    animateTransform.setAttribute('type', 'rotate');
    animateTransform.setAttribute('values', '0 0 0; 45 0 0; 0 0 0');
    animateTransform.setAttribute('dur', `${dur}s`);
    animateTransform.setAttribute('begin', `${begin}s`);
    animateTransform.setAttribute('repeatCount', 'indefinite');
    animateTransform.setAttribute('keyTimes', '0; 0.5; 1');
    animateTransform.setAttribute('keySplines', '0.9 0 0.9 0; 0 0.9 0 0.9');
    animateTransform.setAttribute('calcMode', 'spline');

    rect.appendChild(animateTransform);

    fragment.appendChild(rect);
  });

group.append(fragment);
