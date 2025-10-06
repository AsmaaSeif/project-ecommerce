import { Component } from '@angular/core';
import { Products } from '../products/products';
import { Categories } from '../categories/categories';
import { Mainslider } from "../mainSlider/mainslider/mainslider";
@Component({
  selector: 'app-home',
  imports: [Products, Categories, Mainslider],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}

