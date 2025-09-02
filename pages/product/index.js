import { BackButtonComponent } from "../../components/back-button/index.js";
import { MainPage } from "../main/index.js";
import { ProductComponent } from "../../components/product/index.js"; // ваш компонент продука

export class ProductPage {
  constructor(parent, id) {
    this.parent = parent;
    this.id = id;
  }
  get pageRoot() { return document.getElementById('product-page'); }
  getData() {
    return {
      id: this.id,
      src: "...jpg",
      title: `Продукт ${this.id}`,
      text: `Описание продукта ${this.id}`,
    };
  }
  clickBack() {
    const mp = new MainPage(this.parent);
    mp.render();
  }
  render() {
    this.parent.innerHTML = `<div id="product-page"></div>`;
    const back = new BackButtonComponent(this.pageRoot);
    back.render(this.clickBack.bind(this));
    const data = this.getData();
    const prod = new ProductComponent(this.pageRoot);
    prod.render(data);
  }
}