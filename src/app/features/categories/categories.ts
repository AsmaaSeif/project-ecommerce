import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoryService } from '../../core/service/category/category-service';
import { CategorySlider } from '../category-slider/category-slider';
@Component({
  selector: 'app-categories',
  imports: [CategorySlider],
templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class Categories implements OnInit {
  private Categories = inject(CategoryService);
  dataList:WritableSignal<any[]> = signal([]);

 ngOnInit(): void {
  this.getAllCategories();
 }


  getAllCategories(){
    this.Categories.getAllCategories().subscribe({
      next:(res)=>{
        console.log(res.data);
        this.dataList.set(res.data);
      },error:(err)=>{
        console.log(err)
      }
    })
  }
}
