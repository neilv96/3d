import { AfterViewInit, Component, ViewChild }                                       from '@angular/core';
import * as THREE                                                                    from 'three';
import * as d3                                                                                       from 'd3';
import { NgxThreeModule, provideCSS2dRenderer, provideCSS3dRenderer, provideWebGLRenderer, ThScene } from 'ngx-three';
import { TextGeometry }                                                                              from 'three/examples/jsm/geometries/TextGeometry.js';
import { Vector3 }                                                                   from 'three';
import { Sky }                                                                       from 'three/examples/jsm/objects/Sky';




@Component({
	           selector   : 'app-bar-chart',
	           templateUrl: './bar-chart.component.html',
	           styleUrls  : [ './bar-chart.component.scss' ],
	           providers  : [ provideWebGLRenderer({antialias: true}), provideCSS2dRenderer() ],
	           standalone     : true,
	           imports        : [ NgxThreeModule ]

           })
export class BarChartComponent implements AfterViewInit {

	@ViewChild('scene') scene!: ThScene;

	labels: string[] = [ 'January', 'February', 'March', 'April', 'May', 'June', 'July' ];

	data: number[] = [ 10, 20, 25, 12, 5, 15, 8 ];

	colors: string[] = [
		'rgba(255, 99, 132, 0.2)',
		'rgba(255, 159, 64, 0.2)',
		'rgba(255, 205, 86, 0.2)',
		'rgba(75, 192, 192, 0.2)',
		'rgba(54, 162, 235, 0.2)',
		'rgba(153, 102, 255, 0.2)',
		'rgba(201, 203, 207, 0.2)'
	];

	bars: THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[] = [];

	textData: {
		position: Vector3,
		text: string
	}[] = [];

	elevation: number = 0.4;
	azimuth: number = 180;
	sky = new Sky();
	sun: THREE.Vector3 = new THREE.Vector3();

	constructor() {
		this.sky.scale.setScalar(45000);
		const phi = THREE.MathUtils.degToRad(90 - this.elevation);
		const theta = THREE.MathUtils.degToRad(this.azimuth);
		this.sun.setFromSphericalCoords(1, phi, theta);
		this.sky.material.uniforms['sunPosition'].value = this.sun;
		this.sky.material.uniforms['rayleigh'].value = 4;
		this.sky.rotation.y = Math.PI / 2;

		this.buildChart();
	}

	ngAfterViewInit() {
		this.bars.forEach(bar => {
			this.scene.objRef!.add(bar);
		});
		this.scene!.objRef!.add(this.sky);

	}

	buildChart() {
		let tempBars: THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[] = [];
		this.labels.forEach((label, index) => {
			let mesh = new THREE.Mesh(new THREE.BoxGeometry(5, this.data[index], 5), new THREE.MeshPhysicalMaterial({
				                                                                                                        color      : this.colors[index],
				                                                                                                        transparent: true,
				                                                                                                        opacity    : 0.2
			                                                                                                        }));

			tempBars.push(mesh);
		});
		tempBars = this.positionBars(tempBars);
		this.buildText(tempBars);
		this.bars = tempBars;

	}

	buildText(bars: THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[]) {

		bars.forEach((bar, index) => {
			this.textData.push({
				                   position: new Vector3(bar.position.x, 0, bar.position.z),
				                   text    : this.labels[index]
			                   });
		});
	}

	positionBars(bars: THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[]): THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[] {
		let space = 10;
		let newBars: THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[] = [ ...bars ];
		newBars.forEach((bar, index) => {
			let tempMesh = new THREE.Mesh(new THREE.BoxGeometry(5.5, this.data[index] + 0.5, 5.5), new THREE.MeshPhysicalMaterial({
				                                                                                                                      color      : this.colors[index],
				                                                                                                                      transparent: true,
				                                                                                                                      side       : THREE.BackSide
			                                                                                                                      }));

			bar.position.set((index - (bars.length - 1) / 2) * space, bar.geometry.parameters.height / 2, 0);
			tempMesh.position.set((index - (bars.length - 1) / 2) * space, bar.geometry.parameters.height / 2, 0);
			newBars.push(tempMesh);
		});
		return newBars;
	}

	interpolateColor(factor: number, layer: number): string {
		if (layer > 0) {
			return '#fd349c';
		}
		let f = factor == 0 ? 0.5 : factor;
		return d3.interpolateRgb('#ccdbdc', '#7201ea')(f);
	}
}
