export default class DragItems {
  constructor() {
    this.items = [];
    this.nextId = 0;
  }

  getItemById = (id) => {
    const item = this.items.find((e) => e.id === id);
    return item;
  }

  show = (id, y, x) => {
    let teamContainer = '';
    const dragItem = document.createElement('div');
    dragItem.classList.add('drag');
    const item = this.getItemById(id);
    if (item.value === 1) {
      teamContainer = '.team1';
      dragItem.classList.add('colorTeam1');
    } else if (item.value === 2) {
      teamContainer = '.team2';
      dragItem.classList.add('colorTeam2');
    }

    dragItem.setAttribute('draggable', true);
    dragItem.id = id;
    if (x === -1 && y === -1) {
      const dragContainer = document.querySelector(teamContainer);
      dragContainer.appendChild(dragItem);
    } else {
      const dragContainer = document.getElementById(`cell ${x} ${y}`);
      dragContainer.appendChild(dragItem);
    }
  }

  hide = (value, y, x) => {
    let teamContainer = '';
    let item;
    if (value === 0) {
      item = this.items.find((e) => e.x === x && e.y === y);
    } else { // remove from incubator
      item = this.items.find((e) => e.x === x && e.y === y && e.value === value);
    }
    if (item) {
      if (item.value === 1) {
        teamContainer = '.team1';
      } else if (item.value === 2) {
        teamContainer = '.team2';
      }
      let dragContainer;
      if (x === -1 && y === -1) {
        dragContainer = document.querySelector(teamContainer);
      } else {
        dragContainer = document.getElementById(`cell ${x} ${y}`);
      }

      if (!dragContainer) {
        throw new Error(`Could not find container for drag item "${item.id}".`);
      }

      const dragItem = Array.from(dragContainer.children).find((element) => element.id === item.id);
      if (!dragItem) {
        throw new Error(`Could not find drag item "${item.id}" in its container.`);
      }

      dragContainer.removeChild(dragItem);
      this.items = this.items.filter((e) => e.id !== item.id);
    }
  }

  add = (y, x, value) => {
    const id = `drag-${this.nextId}`;
    this.nextId += 1;

    const item = {
      id,
      x,
      y,
      value,
    };
    this.items.push(item);

    return id;
  };
}
