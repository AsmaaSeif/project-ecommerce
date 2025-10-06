import { Component, Inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ProductService } from '../../core/service/products/product-service';
import { Card } from '../../shared/component/card/card';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from './../../shared/pipe/search/search-pipe';
@Component({
  selector: 'app-products',
 imports: [Card, FormsModule , SearchPipe] ,
templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {
  inputText:string='';
  dataList:WritableSignal<any[]> = signal([])
  constructor(private _ProductService:ProductService){

  }
getData(){
  this._ProductService.getAllProducts().subscribe({
    next:(res:any)=>{
      console.log(res)
      this.dataList.set(res.data)
    },
    error:(err:any)=>{
      console.log(err)
    }
  })
}
ngOnInit(): void {
  this.getData();
}
}
