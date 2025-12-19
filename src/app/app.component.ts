import { Component } from '@angular/core';
import { codingLanguages, fruits, posts, products } from './shared/consts/posts';
import { Icoding, Ifruits, Ipost, Iproducts } from './shared/models/posts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'cards';
  codingLanguagesArr: Array<Icoding> = codingLanguages;
  postsArr: Array<Ipost> = posts;
  fruitsArr: Array<Ifruits> = fruits;
  productsArr: Array<Iproducts> = products
}
