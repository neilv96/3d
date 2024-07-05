import { Component }      from '@angular/core';
import { NgxThreeModule } from 'ngx-three';




@Component({
	           selector   : 'app-pie-chart',
	           templateUrl: './pie-chart.component.html',
	           styleUrls  : [ './pie-chart.component.scss' ],
	           standalone : true,
	           imports    : [ NgxThreeModule ]
           })
export class PieChartComponent {

}
