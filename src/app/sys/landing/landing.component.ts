import { Component }  from '@angular/core';
import { routes }     from '../sys-routing.module';
import { RouterLink } from '@angular/router';




@Component({
	           selector   : 'app-landing',
	           standalone : true,
	           imports    : [
		           RouterLink
	           ],
	           templateUrl: './landing.component.html',
	           styleUrl   : './landing.component.scss'
           })
export class LandingComponent {

	protected readonly routes = routes.filter(x => x.title && x.title !== 'Landing');

}
