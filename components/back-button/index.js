import { ButtonComponent } from "../button/index.js";

export class BackButtonComponent {
  constructor(parent) {
    this.parent = parent;
  }

  render(clickHandler) {
    const backBtn = new ButtonComponent(this.parent);
    backBtn.render({
      id: 'back-button',
      text: 'Назад',
      className: 'btn btn-secondary my-3',
      onClick: clickHandler
    });
  }
}