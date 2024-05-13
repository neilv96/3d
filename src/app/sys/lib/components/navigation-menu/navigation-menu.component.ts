import { Component } from '@angular/core';
import { routes }    from '../../../sys-routing.module';

@Component({
  selector: 'app-navigation-menu',
  templateUrl: './navigation-menu.component.html',
  styleUrls: ['./navigation-menu.component.scss']
})
export class NavigationMenuComponent {

	protected readonly routes = routes;
}
