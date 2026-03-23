import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BatimentRoutingModule } from './batiment-routing.module';
import { AddBatimentComponent } from './add-batiment/add-batiment.component';
import { UpdateBatimentComponent } from './update-batiment/update-batiment.component';
import { DelateBatimentComponent } from './delate-batiment/delate-batiment.component';
import { ListBatimentComponent } from './list-batiment/list-batiment.component';


@NgModule({
  declarations: [
    AddBatimentComponent,
    UpdateBatimentComponent,
    DelateBatimentComponent,
    ListBatimentComponent
  ],
  imports: [
    CommonModule,
    BatimentRoutingModule
  ]
})
export class BatimentModule { }
