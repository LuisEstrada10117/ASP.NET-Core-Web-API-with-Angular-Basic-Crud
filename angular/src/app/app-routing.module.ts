import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ListOfCustomerComponent } from './components/customer/list-of-customer/list-of-customer.component';

const routes: Routes = [
  { path: '', component: ListOfCustomerComponent },
  { path: 'customers', component: ListOfCustomerComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
