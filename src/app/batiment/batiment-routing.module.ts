import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddBatimentComponent } from './add-batiment/add-batiment.component';
import { UpdateBatimentComponent } from './update-batiment/update-batiment.component';
import { DelateBatimentComponent } from './delate-batiment/delate-batiment.component';
import { ListBatimentComponent } from './list-batiment/list-batiment.component';

const routes: Routes = [
   {path: 'add-batiment', component: AddBatimentComponent },
    {path: 'update-batiment', component: UpdateBatimentComponent },
     {path: 'delate-batiment', component: DelateBatimentComponent },
      {path: '', component: ListBatimentComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BatimentRoutingModule { }
