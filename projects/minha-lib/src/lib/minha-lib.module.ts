import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MinhaLibService } from './minha-lib.service';
import { MinhaLibComponent } from './minha-lib.component';



@NgModule({
  declarations: [MinhaLibComponent ],
  imports: [
    CommonModule
  ],
  providers:[MinhaLibService],
  exports:[MinhaLibComponent]
})
export class MinhaLibModule { }
