import {  AfterViewInit, Component, ViewChild }              from '@angular/core';
import { provideWebGLRenderer, ThMesh, ThObject3D, ThScene } from 'ngx-three';
import * as THREE                                            from 'three';
import { gsap }                                                                                                                                                                                                      from 'gsap';
import { Vector3 } from 'three';




@Component({
	           selector   : 'app-test-page',
	           templateUrl: './test-page.component.html',
	           styleUrls  : [ './test-page.component.scss' ],
	           providers  : [ provideWebGLRenderer({antialias: true}),  ThObject3D ]
           })
export class TestPageComponent implements AfterViewInit {

	@ViewChild('box') box!: ThMesh;



	aspect = window.innerWidth / window.innerHeight;


	lights: THREE.Light[] = [
			new THREE.AmbientLight('#ffffff', 2),
			new THREE.DirectionalLight('#ffffff', 3),
	]

	camera: THREE.PerspectiveCamera = new THREE.PerspectiveCamera(75, this.aspect, 0.1, 100);
	controlProps = {target: new Vector3(0,0,0)};

	ngAfterViewInit(): void {

		// let boxGeometry = new THREE.BoxGeometry(2,2,2);
		// let boxMaterial: THREE.MeshBasicMaterial = new THREE.MeshBasicMaterial({color: 'white'})
		//
		// let boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
		// boxMesh.position.set(4,4,4);
		// this.scene.objRef!.add(boxMesh);
	}


	doSomething() {

		// gsap.to(this.box.objRef!.position, {
		// 	x: 5,
		// 	y: 5
		// })
		// gsap.to(this.box.objRef!.rotation, {
		// 	x: -Math.PI,
		// })

	}

}

