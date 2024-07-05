import { Component }       from '@angular/core';
import { routes }          from '../../../sys-routing.module';
import { MatMenuModule }   from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink }      from '@angular/router';




@Component({
	           selector   : 'app-navigation-menu',
	           templateUrl: './navigation-menu.component.html',
	           styleUrls  : [ './navigation-menu.component.scss' ],
	           imports    : [
		           MatMenuModule,
		           MatButtonModule,
		           RouterLink
	           ],
	           standalone : true
           })
export class NavigationMenuComponent {

	protected readonly routes = routes;

	constructor() {
		console.log(routes);
	}
}
