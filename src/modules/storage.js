export default class Storage {
  constructor() {
    this.storageKey = 'biocells';
    this.sizeStorageKey = 'biocells-size';
    this.startedStorageKey = 'biocells-started';
  }

  save = (data) => {
    if (typeof data !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
  };

  load = () => {
    const json = localStorage.getItem(this.storageKey);
    if (json === null) {
      return null;
    }
    const data = JSON.parse(json);
    return data;
  };

  loadSize = () => {
    const storedSize = localStorage.getItem(this.sizeStorageKey);
    if (storedSize === null) {
      return null;
    }

    const size = Number(storedSize);
    if (!Number.isInteger(size) || size < 8 || size > 16) {
      throw new Error(`Invalid saved playground size: ${storedSize}`);
    }
    return size;
  };

  saveSize = (size) => {
    localStorage.setItem(this.sizeStorageKey, String(size));
  };

  isGameStarted = () => localStorage.getItem(this.startedStorageKey) === 'true';

  markGameStarted = () => {
    localStorage.setItem(this.startedStorageKey, 'true');
  };

  remove = () => {
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.startedStorageKey);
  };
}
