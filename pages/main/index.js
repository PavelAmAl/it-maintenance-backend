import { ProductCardComponent } from "../../components/product-card/index.js";

export class MainPage {
  constructor(parent) { this.parent = parent; }
  get pageRoot() { return document.getElementById('main-page'); }
  getHTML() { return `<div id="main-page" class="d-flex flex-wrap"></div>`; }
  getData() {
    return [
      { id: 1, src: "...jpg", title: "Акция", text: "…1" },
      { id: 2, src: "...jpg", title: "Акция", text: "…2" },
      { id: 3, src: "...jpg", title: "Акция", text: "…3" },
    ];
  }
  clickCard(e) {
    const id = e.target.dataset.id;
    // переход на страницу продукта
    import("../product/index.js").then(({ ProductPage }) => {
      new ProductPage(this.parent, id).render();
    });
  }
  render() {
    this.parent.innerHTML = '';
    this.parent.insertAdjacentHTML('beforeend', this.getHTML());
    this.getData().forEach(item => {
      const pc = new ProductCardComponent(this.pageRoot);
      pc.render(item, this.clickCard.bind(this));
    });
  }
}