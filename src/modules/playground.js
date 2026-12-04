export default class Playground {
  constructor(cols, rows) {
    this.sizeX = cols;
    this.sizeY = rows;
    this.arr = Array.from({ length: this.sizeY }, () => new Array(this.sizeX).fill(0));
  }

  showGrid = () => {
    const dropContainer = document.querySelector('.container-grid');
    dropContainer.replaceChildren();
    for (let j = 0; j < this.sizeY; j += 1) {
      const row = document.createElement('div');
      row.classList.add('drop-target-row');
      dropContainer.appendChild(row);
      for (let i = 0; i < this.sizeX; i += 1) {
        const cell = document.createElement('div');
        cell.classList.add('drop-target');
        cell.id = `cell ${i} ${j}`;
        row.appendChild(cell);
      }
    }
  };

  load = (data) => {
    if (data === null) {
      return;
    }
    if (!Array.isArray(data)) {
      throw new TypeError('Saved playground data must be a 2D array.');
    }

    for (let j = 0; j < Math.min(this.sizeY, data.length); j += 1) {
      if (!Array.isArray(data[j])) {
        throw new TypeError(`Saved playground row ${j} must be an array.`);
      }
      for (let i = 0; i < Math.min(this.sizeX, data[j].length); i += 1) {
        this.arr[j][i] = data[j][i];
      }
    }
  };

  resize = (size) => {
    if (!Number.isInteger(size) || size < 8 || size > 16) {
      throw new RangeError(`Playground size must be an integer from 8 to 16. Received: ${size}`);
    }

    const resized = Array.from({ length: size }, () => new Array(size).fill(0));
    for (let j = 0; j < Math.min(size, this.sizeY); j += 1) {
      for (let i = 0; i < Math.min(size, this.sizeX); i += 1) {
        resized[j][i] = this.arr[j][i];
      }
    }

    this.sizeX = size;
    this.sizeY = size;
    this.arr = resized;
  };

  set = (j, i, value) => {
    if (j >= 0 && j < this.sizeY && i >= 0 && i < this.sizeX) {
      this.arr[j][i] = value;
    }
  }

  getCount = (value) => {
    let count = 0;
    for (let j = 0; j < this.sizeY; j += 1) {
      for (let i = 0; i < this.sizeX; i += 1) {
        if (this.arr[j][i] === value) {
          count += 1;
        }
      }
    }
    return count;
  }
}
