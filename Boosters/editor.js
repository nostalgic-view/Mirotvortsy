(function () {
  'use strict';

  // Начальное состояние — из загруженного people.js
  var people = (window.BOOSTERS || []).map(function (p) {
    return { id: p.id, nickname: p.nickname || '', description: p.description || '' };
  });

  var listEl = document.getElementById('list');
  var countEl = document.getElementById('count');
  var statusEl = document.getElementById('status');
  var form = document.getElementById('addForm');
  var idInput = document.getElementById('idInput');
  var nickInput = document.getElementById('nicknameInput');
  var descInput = document.getElementById('descInput');
  var downloadBtn = document.getElementById('downloadBtn');

  function nextId() {
    var id = 1;
    while (people.some(function (p) { return p.id === id; })) id++;
    return id;
  }

  function render() {
    listEl.replaceChildren();
    countEl.textContent = String(people.length);

    if (people.length === 0) {
      var li = document.createElement('li');
      li.className = 'editor-empty';
      li.textContent = 'Пока никого нет.';
      listEl.appendChild(li);
      return;
    }

    var sorted = people.slice().sort(function (a, b) { return a.id - b.id; });
    var frag = document.createDocumentFragment();

    sorted.forEach(function (p) {
      var li = document.createElement('li');

      var badge = document.createElement('span');
      badge.className = 'id-badge';
      badge.textContent = '#' + p.id;

      var info = document.createElement('div');
      info.className = 'editor-info';

      var strong = document.createElement('strong');
      strong.textContent = p.nickname;
      info.appendChild(strong);

      if (p.description) {
        var d = document.createElement('p');
        d.textContent = p.description;
        info.appendChild(d);
      }

      var code = document.createElement('code');
      code.textContent = 'avatar/' + p.id + '.png';
      info.appendChild(code);

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn btn-danger btn-small';
      del.textContent = 'Удалить';
      del.addEventListener('click', function () {
        people = people.filter(function (x) { return x.id !== p.id; });
        idInput.value = String(nextId());
        render();
        statusEl.textContent = 'Удалён #' + p.id + ' (не забудьте скачать файл).';
      });

      li.append(badge, info, del);
      frag.appendChild(li);
    });

    listEl.appendChild(frag);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var id = parseInt(idInput.value, 10);
    var nickname = nickInput.value.trim();

    if (!id || id < 1 || !nickname) return;
    if (people.some(function (p) { return p.id === id; })) {
      alert('ID ' + id + ' уже занят.');
      return;
    }

    people.push({
      id: id,
      nickname: nickname,
      description: descInput.value.trim()
    });

    form.reset();
    idInput.value = String(nextId());
    nickInput.focus();
    render();
    statusEl.textContent = 'Добавлен #' + id + ' (не забудьте скачать файл).';
  });

  function buildContent() {
    var sorted = people.slice().sort(function (a, b) { return a.id - b.id; });
    var lines = sorted.map(function (p) {
      return '  ' + JSON.stringify({
        id: p.id,
        nickname: p.nickname,
        description: p.description || ''
      });
    }).join(',\n');

    return (
      '// Реестр подписчиков.\n' +
      '// id совпадает с именем файла в Boosters/avatar/ (id: 1 → avatar/1.png).\n\n' +
      'window.BOOSTERS = [\n' +
      (lines || '') +
      '\n];\n'
    );
  }

  downloadBtn.addEventListener('click', function () {
    var blob = new Blob([buildContent()], { type: 'application/javascript;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'people.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    statusEl.textContent = '✓ Файл скачан. Замените им people.js в корне сайта.';
    statusEl.className = 'hint ok';
  });

  // Стартовые значения
  idInput.value = String(nextId());
  render();
})();