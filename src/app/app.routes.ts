import { Routes } from '@angular/router';
import { Mitarbeiteradd } from './mitarbeiteradd/mitarbeiteradd';
import { Mitarbeiterall } from './mitarbeiterall/mitarbeiterall';

export const routes: Routes = [
    { path: 'Mitarbeiteradd', component: Mitarbeiteradd },
    { path: 'Mitarbeiterall', component: Mitarbeiterall }
];
