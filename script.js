(function () {
  'use strict';

  var EXTS = ['png', 'jpg', 'jpeg', 'webp', 'gif'];

  function avatar(id, name) {
    var box = document.createElement('div');
    box.className = 'avatar';
    box.setAttribute('aria-hidden', 'true');

    var fb = document.createElement('span');
    fb.className = 'avatar-fallback';
    fb.textContent = (name || '?').charAt(0).toUpperCase() || '?';
    box.appendChild(fb);

    if (!id) return box;

    var img = document.createElement('img');
    img.alt = '';
    img.hidden = true;
    img.draggable = false;
    img.style.pointerEvents = 'none';
    img.style.userSelect = 'none';

    var i = 0;
    img.onload = function () { img.hidden = false; };
    img.onerror = function () {
      if (i < EXTS.length) img.src = 'Boosters/avatar/' + id + '.' + EXTS[i++];
    };
    img.src = 'Boosters/avatar/' + id + '.' + EXTS[i++];
    box.appendChild(img);
    return box;
  }

  function card(p) {
    var el = document.createElement('article');
    el.className = 'person';
    el.appendChild(avatar(p.id, p.nickname));

    var body = document.createElement('div');
    body.className = 'person-body';

    var name = document.createElement('h2');
    name.className = 'person-name';
    name.textContent = p.nickname;
    body.appendChild(name);

    if (p.description) {
      var d = document.createElement('p');
      d.className = 'person-desc';
      d.textContent = p.description;
      body.appendChild(d);
    }

    el.appendChild(body);
    return el;
  }

  function render() {
    var list = document.getElementById('list');
    var empty = document.getElementById('empty');
    var data = (window.BOOSTERS || []).filter(function (p) { return p && p.nickname; });

    list.replaceChildren();
    empty.hidden = data.length > 0;

    var frag = document.createDocumentFragment();
    data.forEach(function (p) { frag.appendChild(card(p)); });
    list.appendChild(frag);
  }

  render();
})();