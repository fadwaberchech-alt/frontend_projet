import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReservationRoutingModule } from './reservation-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { BookingComponent } from './booking/booking.component';
import { ResourceComponent } from './resource/resource.component';
import { AddComponent } from './add/add.component';
import { UpdateComponent } from './update/update.component';
import { DelateComponent } from './delate/delate.component';
import { ListComponent } from './list/list.component';


@NgModule({
  declarations: [
    DashboardComponent,
    BookingComponent,
    ResourceComponent,
    AddComponent,
    UpdateComponent,
    DelateComponent,
    ListComponent
  ],
  imports: [
    CommonModule,
    ReservationRoutingModule
  ]
})
export class ReservationModule { }
