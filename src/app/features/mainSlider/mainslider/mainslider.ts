import { Component } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

;

@Component({
  selector: 'app-mainslider',
  imports: [CarouselModule],
  templateUrl: './mainslider.html',
  styleUrl: './mainslider.scss'
})
export class Mainslider {
 customOptions: OwlOptions = {
        loop: true,
        mouseDrag: false,
        touchDrag: false,
        pullDrag: false,
        dots: false,
        navSpeed: 700,
        navText: ['', ''],
        responsive: {
            0: {
                items: 1,
            },
            400: {
                items: 2,
            },
            740: {
                items: 3,
            },
            940: {
                items: 2,
            },
        },
        nav: true,
    };
}
