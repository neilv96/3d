import { Component }                                   from '@angular/core';
import { ForceDataIntf, ForceLinkIntf, ForceNodeIntf } from './lib/models/chard-models';
import * as THREE                                      from 'three';
import { BarChartComponent }                           from './lib/components/bar-chart/bar-chart.component';
import { HeatMapComponent }                            from './lib/components/heat-map/heat-map.component';
import { ForceDirectedChartComponent }                 from './lib/components/force-directed-chart/force-directed-chart.component';




@Component({
	           selector   : 'app-charts',
	           templateUrl: './charts.component.html',
	           styleUrls  : [ './charts.component.scss' ],
	           imports: [
		           BarChartComponent,
		           HeatMapComponent,
		           ForceDirectedChartComponent
	           ],
	           standalone : true
           })
export class ChartsComponent {

	chordData: ForceDataIntf = {
		links: [],
		nodes: []
	};

	constructor() {
		this.generateMockConnectionData();
	}

	generateMockConnectionData() {
		for (let i = 1; i <= 10; i++) {
			const node: ForceNodeIntf = {
				id   : i,
				name : Math.random().toString(36).substring(7), // random alphanumeric string
				color: this.getRandomColor()
			};
			this.chordData.nodes.push(node);
		}

		// Creating links between nodes. Each node gets 1-3 random links
		for (let node of this.chordData.nodes) {
			const linkCount = Math.floor(Math.random() * 3) + 1; // random number between 1 and 3
			for (let i = 0; i < linkCount; i++) {
				const targetIndex = Math.floor(Math.random() * this.chordData.nodes.length);

				// Check to avoid linking a node with itself
				if (this.chordData.nodes[targetIndex].id !== node.id) {
					const link: ForceLinkIntf = {
						source: node.id,
						target: this.chordData.nodes[targetIndex].id,
						color : this.getRandomColor()
					};
					this.chordData.links.push(link);
				}
			}
		}
		console.log('RANDOM DATA', this.chordData);
	}

	getRandomColor() {
		return '#' + Math.floor(Math.random() * 16777215).toString(16);
	}
}
