import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HistoriqueRoutingModule } from './historique-routing.module';
import { AddHistoriqueComponent } from './add-historique/add-historique.component';
import { UpdateHistoriqueComponent } from './update-historique/update-historique.component';
import { DelateHistoriqueComponent } from './delate-historique/delate-historique.component';
import { ListHistoriqueComponent } from './list-historique/list-historique.component';


@NgModule({
  declarations: [
    AddHistoriqueComponent,
    UpdateHistoriqueComponent,
    DelateHistoriqueComponent,
    ListHistoriqueComponent
  ],
  imports: [
    CommonModule,
    HistoriqueRoutingModule
  ]
})
export class HistoriqueModule { }
