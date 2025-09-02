export class ButtonComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML({ id, text, className }) {
    return `<button id="${id}" class="${className}">${text}</button>`;
  }

  render({ id, text, className = 'btn btn-primary', onClick }) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML({ id, text, className }));
    document.getElementById(id).addEventListener('click', onClick);
  }
}

