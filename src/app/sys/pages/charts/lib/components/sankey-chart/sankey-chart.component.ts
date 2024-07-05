import { Component }      from '@angular/core';
import { NgxThreeModule } from 'ngx-three';




@Component({
	           selector   : 'app-sankey-chart',
	           templateUrl: './sankey-chart.component.html',
	           styleUrls  : [ './sankey-chart.component.scss' ],
	           standalone : true,
	           imports    : [ NgxThreeModule ]
           })
export class SankeyChartComponent {

}
