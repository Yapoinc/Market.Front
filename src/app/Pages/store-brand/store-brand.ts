import { Component, inject, OnDestroy, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Subject } from 'rxjs';
import { StoreBrandSrv } from '../../Services/store-brand.srv';
import { StoreBrandModel } from '../../Model/StoreBrand.model';

@Component({
  selector: 'app-store-brand',
  imports: [ButtonModule],
  templateUrl: './store-brand.html',
  styleUrl: './store-brand.sass',
})
export class StoreBrand implements OnDestroy {
  private _srv = inject(StoreBrandSrv);
  private _cancel$ = new Subject<void>();
  protected storeBrands = signal<StoreBrandModel[]>([]);
  constructor() {
   
  }

  public getTestList(): void {
    this._srv.getTestList().subscribe({
      next: (response) => {
          this.storeBrands.set(response);
        // if (response.success) {
        //    this.storeBrands.set(response.data); 
        //    console.log('Test store brands fetched successfully:', response.data);
         
        // }
      },

      error: (error) => {
         console.log('Error fetching test store brands:', error);
      }
    });
  }

  public getList(): void {
    this._srv.getList(1, 50, this._cancel$).subscribe({
      next: (response) => {
        if (response.success) {
          this.storeBrands.set(response.data);
        


        }
      },
      error: (error) => {
        // console.log('Error fetching store brands:', error);
      }
    });



  }
  cancel(): void {
    this._cancel$.next();
  }

  ngOnDestroy(): void {
    this._cancel$.next();
    this._cancel$.complete();
  }
}
