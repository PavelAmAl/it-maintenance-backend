export class ProductComponent {
  constructor(parent) {
    this.parent = parent;
  }

  getHTML(data) {
    return `
      <div class="card mx-auto" style="width: 400px;">
        <img src="${data.src}" class="card-img-top" alt="${data.title}">
        <div class="card-body">
          <h5 class="card-title">${data.title}</h5>
          <p class="card-text">${data.text}</p>
        </div>
      </div>`;
  }

  render(data) {
    this.parent.insertAdjacentHTML('beforeend', this.getHTML(data));
  }
}