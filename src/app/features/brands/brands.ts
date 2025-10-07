import { Component, inject, OnInit, WritableSignal, signal } from '@angular/core';
import { BrandService } from '../../core/service/brands/brand-service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brands',
  templateUrl: './brands.html',
  styleUrls: ['./brands.scss'],
  standalone: true,        // لازم لو هتستخدم imports هنا
  imports: [CommonModule, RouterModule]
})
export class Brands implements OnInit {
  private brandService = inject(BrandService);

  brands: WritableSignal<any[]> = signal([]);
  isLoading = signal(true);

  ngOnInit(): void {
    this.loadBrands();
  }

  loadBrands(): void {
    this.brandService.getAllBrands().subscribe({
      next: (res) => {
        this.brands.set(res.data); // response.data هي اللي فيها الماركات
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading brands:', err);
        this.isLoading.set(false);
      }
    });
  }
}
