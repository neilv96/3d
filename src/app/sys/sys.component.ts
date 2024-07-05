import { Component, OnInit } from '@angular/core';
import { RouterOutlet }      from '@angular/router';
import { SysModule }         from './sys.module';

@Component({
	           selector   : 'app-sys',
	           templateUrl: './sys.component.html',
	           styleUrls  : [ './sys.component.scss' ],
	           standalone : true,
	           imports: [
		           RouterOutlet,
		           SysModule
	           ]
           })
export class SysComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
