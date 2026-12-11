(() => {
  const api = {
    async check(endpoint) {
      const response = await fetch(endpoint, { cache: 'no-store', credentials: 'same-origin' });
      if (!response.ok) return { active: false, name: '', status: response.status };
      const data = await response.json();
      const active = data?.activ === true;
      return { active, name: active && typeof data.nume === 'string' ? data.nume : '', status: response.status };
    }
  };
  Object.defineProperty(window, 'ManualClaudeAccess', { value: api, configurable: false });
})();
