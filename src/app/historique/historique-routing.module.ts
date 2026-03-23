import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddHistoriqueComponent } from './add-historique/add-historique.component';
import { UpdateHistoriqueComponent } from './update-historique/update-historique.component';
import { ListHistoriqueComponent } from './list-historique/list-historique.component';
import { DelateHistoriqueComponent } from './delate-historique/delate-historique.component';

const routes: Routes = [
  { path: 'add-historique', component: AddHistoriqueComponent },
  { path: 'update-historique', component: UpdateHistoriqueComponent },
  { path: 'delate-historique', component: DelateHistoriqueComponent },
  { path: '', component: ListHistoriqueComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistoriqueRoutingModule { }
