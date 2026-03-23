import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { AddComponent } from './add/add.component';
import { UpdateComponent } from './update/update.component';
import { DelateComponent } from './delate/delate.component';
import { ListComponent } from './list/list.component';


@NgModule({
  declarations: [
    AddComponent,
    UpdateComponent,
    DelateComponent,
    ListComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule
  ]
})
export class UserModule { }
