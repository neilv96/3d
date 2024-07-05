import { AfterViewInit, Component, ViewChild } from '@angular/core';
import * as THREE                          from 'three';
import { NgxThreeModule, ThMesh, ThScene } from 'ngx-three';
import * as d3                             from "d3";
import { gsap }                                                                                                                                                                                                      from 'gsap';
import { Sky } from 'three/examples/jsm/objects/Sky';




@Component({
	           selector   : 'app-heat-map',
	           templateUrl: './heat-map.component.html',
	           styleUrls  : [ './heat-map.component.scss' ],
	           standalone     : true,
	           imports        : [ NgxThreeModule ]
           })
export class HeatMapComponent implements AfterViewInit {

	@ViewChild('scene') scene!: ThScene;
	@ViewChild('occ') occ!: ThMesh;

	data: number[][] = [];

	xLabels: string[] = [];
	yLabels: string[] = [];
	zLabels: string[] = [];

	elevation: number = 2;
	azimuth: number = 180;

	sky = new Sky();

	sun: THREE.Vector3 = new THREE.Vector3();



	constructor() {
		this.data = this.generateMockData(5);
		this.buildData();

		this.sky.scale.setScalar(45000);
		this.sky.name = 'sky';
		const phi = THREE.MathUtils.degToRad(90 - this.elevation);
		const theta = THREE.MathUtils.degToRad(this.azimuth);
		this.sun.setFromSphericalCoords(1, phi, theta);
		this.sky.material.uniforms['sunPosition'].value = this.sun;
		this.sky.material.uniforms['rayleigh'].value = 0.2;
		this.sky.material.uniforms['turbidity'].value = 0;
		// this.sky.material.uniforms['exposure'].value = 0.41;


		console.log(this.sky.material.uniforms);
		this.sky.rotation.y = Math.PI / 2;
	}

	ngAfterViewInit() {
		this.renderedData.forEach(x => {
			x.forEach(y => {
				this.scene.objRef!.add(y);
			})
		})
		this.scene!.objRef!.add(this.sky);

		setTimeout(() => this.occAnimate(), 2000)
	}

	renderedData:  THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[][] = [];

	buildData() {
		let groups:  THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[][] = [];
		this.data.forEach((item, index1) => {
			let group:  THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[] = [];
			item.forEach((node, index2) => {
				let color = this.interpolateColor(node);
				let mesh = new THREE.Mesh(new THREE.BoxGeometry(2, node, 2), new THREE.MeshPhysicalMaterial({color: color, transparent: true, opacity: 0.5}))
				mesh.scale.set(1,0,1);
				group.push(mesh);
			})
			groups.push(group)
		})
		groups = this.positionPoint(groups)
		this.renderedData = groups;

	}

	generateMockData(size: number): number[][] {
		return Array.from({length: size}, () =>
				Array.from({length: size}, () => Math.floor(Math.random() * 5) + 1)
		);
	}

	positionPoint(groups: THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[][]): THREE.Mesh<THREE.BoxGeometry, THREE.MeshPhysicalMaterial>[][] {
		let size = groups.length;
		const offset = Math.floor(size / 2);
		let newGroups = [...groups];
		newGroups.forEach((group, i) => {
			let newGroup = [...group];
			newGroup.forEach((cell, j )=> {
				let borderMesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, cell.geometry.parameters.height + 0.2, 2.2), new THREE.MeshPhysicalMaterial({color: cell.material.color, transparent: true, opacity: 1, side: THREE.BackSide}))
				borderMesh.scale.set(1,0,1);

				cell.position.set((j - offset) * 2.5, 0,(i - offset) * 2.5);
				borderMesh.position.set((j - offset) * 2.5, 0,(i - offset) * 2.5);
				newGroup.push(borderMesh);
			})
			newGroups.push(newGroup);
		})
		return newGroups;
	}

	interpolateColor(factor: number) {
		console.log('HI', factor)
		const colorScale = d3.scaleLinear<string>()
		                     .domain([0, 2.5, 5])
		                     .range(['#ef4444', '#f59e0b', '#22c55e']);

		console.log( colorScale(factor));
		return colorScale(factor);
	}


	occAnimate() {
		this.scene.objRef!.traverse(x => {
			if ((<THREE.Mesh> x).isMesh && x.name !== 'sky') {
				gsap.to((<THREE.Mesh>x).scale, {
					y: 1,
					duration: 1.5
				})
				gsap.to((<THREE.Mesh> x).position, {
					//@ts-ignore
					y: (<THREE.Mesh> x).geometry.parameters.height / 2,
					duration: 1.5
				})
			}
		})
	}

	protected readonly Math = Math;
}
