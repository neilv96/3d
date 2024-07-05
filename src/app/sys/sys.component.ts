import { Component, OnInit } from '@angular/core';
import { RouterOutlet }      from '@angular/router';
import { NavigationMenuComponent } from './lib/components/navigation-menu/navigation-menu.component';

@Component({
	           selector   : 'app-sys',
	           templateUrl: './sys.component.html',
	           styleUrls  : [ './sys.component.scss' ],
	           standalone : true,
	           imports: [
		           RouterOutlet,
		           NavigationMenuComponent
	           ]
           })
export class SysComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
