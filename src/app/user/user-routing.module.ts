import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddComponent } from './add/add.component';
import { UpdateComponent } from './update/update.component';
import { DelateComponent } from './delate/delate.component';
import { ListComponent } from './list/list.component';

const routes: Routes = [
  {path:"add-user",component:AddComponent},
{path:"update-user",component:UpdateComponent},
{path:"delate-user",component:DelateComponent},
{path:"",component:ListComponent}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
