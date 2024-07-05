import { Component }       from '@angular/core';
import { routes }          from '../../../sys-routing.module';
import { MatMenuModule }   from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink }      from '@angular/router';
import {MatIconModule} from '@angular/material/icon';




@Component({
	           selector   : 'app-navigation-menu',
	           templateUrl: './navigation-menu.component.html',
	           styleUrls  : [ './navigation-menu.component.scss' ],
	           imports: [
		           MatMenuModule,
		           MatButtonModule,
		           RouterLink,
		           MatIconModule
	           ],
	           standalone : true
           })
export class NavigationMenuComponent {

	protected readonly routes = routes.filter(x => x.title && x.title !== 'Landing');

	constructor() {
	}
}
