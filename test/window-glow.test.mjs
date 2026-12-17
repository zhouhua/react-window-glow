import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { WindowGlow, palettes } from 'react-window-glow';

function render(props) {
  const html = renderToStaticMarkup(createElement(WindowGlow, props, 'Hello'));
  return JSDOM.fragment(html).firstElementChild;
}

test('renders defaults without a browser', () => {
  const frame = render({});
  assert.equal(frame.style.getPropertyValue('--rwg-power'), '0.7');
  assert.equal(frame.style.getPropertyValue('--rwg-line'), '3px');
  assert.equal(frame.querySelector('.rwg-content').textContent, 'Hello');
  assert.equal(frame.querySelectorAll('[aria-hidden=true]').length, 3);
});

test('passes div attributes and custom sizing through', () => {
  const frame = render({ id: 'card', className: 'demo', width: 2.5, glow: 0,
    radius: '10px', style: { maxWidth: 300 } });
  assert.equal(frame.id, 'card');
  assert.ok(frame.classList.contains('demo'));
  assert.equal(frame.style.maxWidth, '300px');
  assert.equal(frame.style.borderRadius, '10px');
  assert.equal(frame.style.getPropertyValue('--rwg-power'), '0');
  assert.equal(frame.style.getPropertyValue('--rwg-line'), '2.5px');
});

for (const [index, palette] of Object.keys(palettes).entries()) {
  test('selects ' + palette, () => {
    const layers = render({ palette }).querySelectorAll('.rwg-layer');
    assert.equal(layers[index].style.opacity, '1');
    assert.equal([...layers].filter(layer => layer.style.opacity !== '0').length, 1);
    const stops = palettes[palette].split(',');
    assert.equal(stops[0], stops.at(-1));
  });
}

test('leaves no gradient behind rounded corners when both width and glow are zero', () => {
  for (const palette of Object.keys(palettes)) {
    const layers = render({ palette, width: 0, glow: 0 }).querySelectorAll('.rwg-layer');
    assert.ok([...layers].every(layer => layer.style.opacity === '0'));
  }
});

test('supports halo-only, border-only and static modes', () => {
  for (const props of [{ width: 0 }, { glow: 0 }, { speed: 0 }]) {
    const layers = render({ ...props, palette: 'sunset' }).querySelectorAll('.rwg-layer');
    assert.equal([...layers].filter(layer => layer.style.opacity === '1').length, 1);
  }
});

test('pauses on mount, ramps speed without seeking and cancels pending work', t => {
  const { window } = new JSDOM('<div id="root"></div>');
  let next;
  const orbit = {
    animationName: 'rwg-orbit', currentTime: 2450, playbackRate: 1,
    updatePlaybackRate(rate) { this.playbackRate = rate; },
  };
  window.Element.prototype.getAnimations = () => [orbit];
  Object.assign(globalThis, {
    window, document: window.document, IS_REACT_ACT_ENVIRONMENT: true,
    requestAnimationFrame(fn) { next = fn; return 1; },
    cancelAnimationFrame() { next = undefined; },
  });
  t.after(() => {
    window.close();
    for (const name of ['window', 'document', 'IS_REACT_ACT_ENVIRONMENT',
      'requestAnimationFrame', 'cancelAnimationFrame']) delete globalThis[name];
  });
  const root = createRoot(document.querySelector('#root'));
  const change = speed => act(() => root.render(createElement(WindowGlow, { speed })));
  change(0);
  assert.equal(orbit.playbackRate, 0);
  change(3);
  next(performance.now() + 90);
  assert.ok(orbit.playbackRate > 0 && orbit.playbackRate < 3);
  next(performance.now() + 300);
  assert.equal(orbit.playbackRate, 3);
  assert.equal(orbit.currentTime, 2450);
  change(1);
  act(() => root.unmount());
  assert.equal(next, undefined);
});
