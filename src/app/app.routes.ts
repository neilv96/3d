import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SysComponent }         from './sys/sys.component';
import { RouterModule, Routes } from '@angular/router';


export const routes: Routes = [
	{
		pathMatch : 'full',
		path      : '',
		redirectTo: 'sys'
	},
	{
		path        : 'sys',
		title       : 'Sys',
		component   : SysComponent,
		loadChildren: () => import('./sys/sys.module').then(m => m.SysModule)
	}
];

