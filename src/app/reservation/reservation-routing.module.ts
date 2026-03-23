import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ResourceComponent } from './resource/resource.component';
import { BookingComponent } from './booking/booking.component';
import { AddComponent } from './add/add.component';
import { UpdateComponent } from './update/update.component';
import { DelateComponent } from './delate/delate.component';
import { ListComponent } from './list/list.component';


const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'resources', component: ResourceComponent },
  { path: 'bookings', component: BookingComponent },
  {path:"update",component:UpdateComponent},
  {path:"delate",component:DelateComponent},
  {path:"add",component:AddComponent},
  {path:"",component:ListComponent},
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReservationRoutingModule { }
