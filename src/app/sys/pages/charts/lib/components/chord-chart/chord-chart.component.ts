import { AfterViewInit, Component, Input, OnChanges, OnInit, ViewChild } from '@angular/core';
import { ForceDataIntf }                                                 from '../../models/chard-models';
import * as THREE                                                        from 'three';
import { Vector3 }                                                       from 'three';
import { ThScene }                                                       from 'ngx-three';
import { group }                                                         from '@angular/animations';
import { Sky }                                                           from 'three/examples/jsm/objects/Sky';
import * as d3 from "d3";

export interface ChordDataIntf {
	id: number,
	name: string,
	links: number[]
}


@Component({
	           selector   : 'app-chord-chart',
	           templateUrl: './chord-chart.component.html',
	           styleUrls  : [ './chord-chart.component.scss' ]
           })
export class ChordChartComponent implements AfterViewInit, OnInit {

	@Input() chordData: ForceDataIntf = {
		links: [],
		nodes: []
	};

	@ViewChild('scene') scene!: ThScene;

	data: ChordDataIntf[][] = [
		[
			{ id: 0, name: 'name', links: [8] },
			{ id: 1, name: 'name', links: [8,9] },
			{ id: 2, name: 'name', links: [9,10,11] },
			{ id: 3, name: 'name', links: [9,10,11] },
			{ id: 4, name: 'name', links: [12,13] },
			{ id: 5, name: 'name', links: [8,9] },
			{ id: 6, name: 'name', links: [14] }
		],
		[
			{ id: 8, name: 'name', links: [] },
			{ id: 9, name: 'name', links: [] },
			{ id: 10, name: 'name', links: [] },
			{ id: 11, name: 'name', links: [] },
			{ id: 12, name: 'name', links: [] },
			{ id: 13, name: 'name', links: [] },
			{ id: 14, name: 'name', links: [] },
			{ id: 15, name: 'name', links: [] },
			{ id: 16, name: 'name', links: [] },
			{ id: 17, name: 'name', links: [] },
			{ id: 18, name: 'name', links: [] },
			{ id: 19, name: 'name', links: [] },
		]
	]

	linkData: any[] = [
		{ id: 0, links: [8] },
		{ id: 1, links: [8,9] },
		{ id: 2, links: [9,10,11] },
		{ id: 3, links: [9,10,11] },
		{ id: 4, links: [12,3] },
		{ id: 5, links: [8,9] },
		{ id: 6, links: [14] }
];

	layers:  THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>[][] = [];
	links: any[] = [];

	elevation: number = 2;
	azimuth: number = 180;

	sky = new Sky();

	sun: THREE.Vector3 = new THREE.Vector3();

	constructor() {
		this.sky.scale.setScalar(45000);
		const phi = THREE.MathUtils.degToRad(90 - this.elevation);
		const theta = THREE.MathUtils.degToRad(this.azimuth);
		this.sun.setFromSphericalCoords(1, phi, theta);

		this.sky.material.uniforms['sunPosition'].value = this.sun;
		this.sky.material.uniforms['rayleigh'].value = 5;

		this.sky.rotation.y = Math.PI / 2;
	}



	ngOnInit(): void {
		this.buildChart();
	}

	ngAfterViewInit(): void {
		this.scene.fog = new THREE.Fog(0xcccccc, 40, 100);
		this.scene!.objRef!.add(this.sky);

		this.layers.forEach(layer => {
			layer.forEach(x => {
				this.scene.objRef!.add(x);
			});
		});
		this.links.forEach(link => {
			this.scene.objRef!.add(link);
		})
	}

	buildChart() {
		// 2+ layers, where a layer consists of nodes, with links connecting to next level of nodes

		//CREATE FIRST LAYER

		this.data.forEach((group, index) => {
			let layer: any[] = [];
			let linkMeshes: any[] = [];
			group.forEach(node => {
				let lineColor = this.interpolateColor(node.links.length, index);
        let sphereGeo = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 0), new THREE.MeshPhysicalMaterial({color: lineColor}));
				sphereGeo.userData['id'] = node.id;
				sphereGeo.userData['name'] = node.name;
				sphereGeo.userData['links'] = node.links;
				sphereGeo.userData['lineColor'] = lineColor;
				layer.push(sphereGeo);

      });
			layer = this.positionPointsInCircle(layer, index);
			this.layers.push(layer);
		})

		this.layers[0].forEach(node => {
			if (node.userData['links'] && node.userData['links'].length > 0) {
				let nodeLinks: number[] = node.userData['links'];
				nodeLinks.forEach(nodeLink => {
					let connectedNode = this.layers[1].find(x => x.userData['id'] == nodeLink)
					if (connectedNode) {
						let curve = new THREE.LineCurve3(node.position, connectedNode.position )
						let v3Array = curve.getPoints(10);
						let geo = new THREE.BufferGeometry();
						geo.setFromPoints(v3Array);
						let line = new THREE.Line(geo, new THREE.LineBasicMaterial({color: node.userData['lineColor']}));
						// let points = new THREE.Points(geo, new THREE.PointsMaterial({color: 0xff0000, size: 0.25}));
						this.links.push(line)
					}

				})
			}
		})


		// this.links.forEach(linkNode => {
		//
		// })
		// this.chordData.nodes.forEach(node => {
		// 	let sphereGeo = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 32), new THREE.MeshBasicMaterial({color: node.color}));
		// 	sphereGeo.userData['id'] = node.id;
		// 	sphereGeo.userData['name'] = node.name;
		//
		// 	layer.push(sphereGeo);
		// });


		//CREATE SECOND LAYER

	}

	positionPointsInCircle(points: any[], layerPos: number): any[] {

		let newPoints = [ ...points ];
		let size = points.length;
		let radius = layerPos == 0 ? 5 : layerPos * 20;
		for (let i = 0; i < size; i++) {
			let outlineGeo = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 0), new THREE.MeshBasicMaterial({color: '#ffffff', side: THREE.BackSide}));

			let angle = 2 * Math.PI * i / size;
			let x = radius * Math.cos(angle);
			let y = radius * Math.sin(angle);
			newPoints[i].position.set(x, y, -layerPos * 30);
			outlineGeo.position.set(x,y,-layerPos * 30)
			newPoints.push(outlineGeo)
		}

		return newPoints;
	}

	getRandomColor() {
		return '#' + Math.floor(Math.random() * 16777215).toString(16);
	}

	interpolateColor(factor: number, layer: number): string {
		if (layer > 0) return '#FD349C';
		let f = factor == 0 ? 0.5 : factor
		return d3.interpolateRgb('#CCDBDC', '#7201ea')(f);
	}

}
