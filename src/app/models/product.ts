export class Product {
  id: string = '';
  name: string = '';
  data: ProductData = new ProductData();
}

export class ProductData {
  color: string = '';
  capacity: string = '';
}