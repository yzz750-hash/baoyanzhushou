const Router = {
  _routes: {},
  _current: null,

  route(path, handler) {
    this._routes[path] = handler;
  },

  navigate(path) {
    window.location.hash = path;
  },

  _resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const handler = this._routes[hash];
    if (handler) {
      this._current = hash;
      handler();
    } else if (this._routes['*']) {
      this._routes['*']();
    }
  },

  init() {
    window.addEventListener('hashchange', () => this._resolve());
    if (!window.location.hash) { window.location.hash = '#/'; }
    this._resolve();
  }
};