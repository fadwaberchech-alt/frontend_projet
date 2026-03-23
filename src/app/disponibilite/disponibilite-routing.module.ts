import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddDisponibiliteComponent } from './add-disponibilite/add-disponibilite.component';
import { UpdateDisponibiliteComponent } from './update-disponibilite/update-disponibilite.component';
import { DelateDisponibiliteComponent } from './delate-disponibilite/delate-disponibilite.component';
import { ListDisponibiliteComponent } from './list-disponibilite/list-disponibilite.component';

const routes: Routes = [
  { path: 'add-disponibilite', component: AddDisponibiliteComponent },
  { path: 'update-disponibilite', component: UpdateDisponibiliteComponent },
  { path: 'delate-disponibilite', component: DelateDisponibiliteComponent },
  { path: '', component: ListDisponibiliteComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DisponibiliteRoutingModule { }
