/*
 * InteriYOUR Design prototype
 * © 2026 Mahsa Khakpour. All rights reserved.
 * No part of this code, design or content may be copied or used without written permission.
 */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) {
      const p = typeof patch === 'function' ? patch(this.state) : patch;
      const changed = Object.keys(p).some((k) => this.state[k] !== p[k]);
      if (!changed) return;
      Object.assign(this.state, p);
      if (this.__render) this.__render();
    }
    forceUpdate() { if (this.__render) this.__render(); }
  }
  const resolve = (expr, scope) => {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    let cur = scope;
    for (const k of expr.split('.')) { if (cur == null) return undefined; cur = cur[k]; }
    return cur;
  };
  const fill = (s, scope) => s.replace(/\{\{([^}]+)\}\}/g, (_, e) => { const v = resolve(e, scope); return (v === undefined || v === null || typeof v === 'function') ? '' : String(v); });
  const components = {};
  const parseComponent = (html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const code = doc.querySelector('script[data-dc-script]').textContent;
    const xdc = doc.querySelector('x-dc');
    const root = [...xdc.children].find((c) => c.tagName.toLowerCase() !== 'helmet');
    const C = new Function('DCLogic', code + '\n;return Component;')(DCLogic);
    return { C, template: root.outerHTML };
  };
  const EVENTS = { onclick: 'click', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave', onchange: 'change', oninput: 'input' };
  const proc = (node, scope) => {
    if (node.nodeType === 3) { if (node.nodeValue.includes('{{')) node.nodeValue = fill(node.nodeValue, scope); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'sc-for') {
      const list = resolve(node.getAttribute('list').replace(/[{}]/g, ''), scope) || [];
      const as = node.getAttribute('as');
      const frag = document.createDocumentFragment();
      list.forEach((item, i) => {
        const holder = document.createElement('div');
        holder.innerHTML = node.innerHTML;
        [...holder.childNodes].forEach((ch) => proc(ch, { ...scope, [as]: item, $index: i }));
        while (holder.firstChild) frag.appendChild(holder.firstChild);
      });
      node.replaceWith(frag); return;
    }
    if (tag === 'sc-if') {
      const v = resolve(node.getAttribute('value').replace(/[{}]/g, ''), scope);
      if (!v) { node.remove(); return; }
      [...node.childNodes].forEach((ch) => proc(ch, scope));
      node.replaceWith(...node.childNodes); return;
    }
    if (tag === 'dc-import') {
      const name = node.getAttribute('name');
      const props = {};
      for (const a of node.attributes) if (a.name !== 'name' && !a.name.startsWith('hint-')) props[a.name.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = fill(a.value, scope);
      const comp = components[name];
      const inst = new comp.C(props);
      const holder = document.createElement('div');
      holder.innerHTML = comp.template;
      const el = holder.firstElementChild;
      proc(el, inst.renderVals() || {});
      node.replaceWith(el); return;
    }
    for (const a of [...node.attributes]) {
      const lname = a.name.toLowerCase();
      if (EVENTS[lname]) {
        const fn = resolve(a.value.replace(/[{}]/g, ''), scope);
        node.removeAttribute(a.name);
        if (typeof fn === 'function') node.addEventListener(EVENTS[lname], fn);
        continue;
      }
      if (a.value.includes('{{')) {
        const m = a.value.match(/^\{\{([^}]+)\}\}$/);
        if (m) {
          const v = resolve(m[1], scope);
          if (lname === 'checked') { node.removeAttribute(a.name); node.checked = !!v; node.defaultChecked = !!v; continue; }
          if (v === false || v === undefined || v === null || typeof v === 'function') { node.removeAttribute(a.name); continue; }
        }
        node.setAttribute(a.name, fill(a.value, scope));
      }
    }
    if (node.hasAttribute('data-dc-src')) { node.setAttribute('src', node.getAttribute('data-dc-src')); node.removeAttribute('data-dc-src'); }
    [...node.childNodes].forEach((ch) => proc(ch, scope));
  };
  const fit = (el) => {
    const w = el.offsetWidth || 760, h = el.offsetHeight || 390;
    const s = Math.min(window.innerWidth / w, window.innerHeight / h);
    el.style.transformOrigin = '0 0';
    el.style.position = 'absolute';
    el.style.left = ((window.innerWidth - w * s) / 2) + 'px';
    el.style.top = ((window.innerHeight - h * s) / 2) + 'px';
    el.style.transform = 'scale(' + s + ')';
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-back]');
    if (!a) return;
    let sameSite = false;
    try { sameSite = document.referrer && new URL(document.referrer).origin === location.origin && document.referrer !== location.href; } catch (err) {}
    if (sameSite && history.length > 1) { e.preventDefault(); history.back(); }
  });
  window.addEventListener('DOMContentLoaded', async () => {
    const page = parseComponent(document.documentElement.outerHTML);
    const imports = [...new Set([...page.template.matchAll(/<dc-import[^>]*name="([^"]+)"/g)].map((m) => m[1]))];
    for (const n of imports) components[n] = parseComponent(await (await fetch(n + '.html')).text());
    const inst = new page.C({});
    const xdc = document.querySelector('x-dc');
    let current = [...xdc.children].find((c) => c.tagName.toLowerCase() !== 'helmet');
    document.body.style.margin = '0'; document.body.style.overflow = 'hidden'; document.body.style.background = '#FFFFFF';
    inst.__render = () => {
      const holder = document.createElement('div');
      holder.innerHTML = page.template;
      const el = holder.firstElementChild;
      proc(el, inst.renderVals() || {});
      current.replaceWith(el);
      current = el;
      fit(el);
    };
    inst.__render();
    document.body.style.visibility = 'visible';
    window.addEventListener('resize', () => fit(current));
  });
})();
