import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DisponibiliteRoutingModule } from './disponibilite-routing.module';
import { AddDisponibiliteComponent } from './add-disponibilite/add-disponibilite.component';
import { UpdateDisponibiliteComponent } from './update-disponibilite/update-disponibilite.component';
import { DelateDisponibiliteComponent } from './delate-disponibilite/delate-disponibilite.component';
import { ListDisponibiliteComponent } from './list-disponibilite/list-disponibilite.component';


@NgModule({
  declarations: [
    AddDisponibiliteComponent,
    UpdateDisponibiliteComponent,
    DelateDisponibiliteComponent,
    ListDisponibiliteComponent
  ],
  imports: [
    CommonModule,
    DisponibiliteRoutingModule
  ]
})
export class DisponibiliteModule { }
