import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(dataList:any[],productTitle:string):any[] {
    return dataList.filter((product)=>{
      return product.title.includes(productTitle)
    });
  }

}
