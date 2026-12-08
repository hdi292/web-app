window.NovaApp = (function () {
  function saveData(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadData(key, fallbackValue) {
    try {
      var raw = localStorage.getItem(key);
      if (raw === null) return fallbackValue;
      return JSON.parse(raw);
    } catch (e) {
      return fallbackValue;
    }
  }

  function removeData(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  return {
    saveData: saveData,
    loadData: loadData,
    removeData: removeData
  };
})();
                    
