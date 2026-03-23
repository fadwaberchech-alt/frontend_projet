import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

const routes: Routes = [
  {path:"user",loadChildren:()=>import("./user/user.module").then(m=>m.UserModule)},
  {path:"disponibilite",loadChildren:()=>import("./disponibilite/disponibilite.module").then(m=>m.DisponibiliteModule)},
  {path:"reservation",loadChildren:()=>import("./reservation/reservation.module").then(m=>m.ReservationModule)},
 {path:"batiment",loadChildren:()=>import("./batiment/batiment.module").then(m=>m.BatimentModule)},
{path:"historique",loadChildren:()=>import("./historique/historique.module").then(m=>m.HistoriqueModule)},
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadChildren: () =>
      import('./auth/auth.module').then(m => m.AuthModule)
  },

  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./reservation/reservation.module').then(m => m.ReservationModule)
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
