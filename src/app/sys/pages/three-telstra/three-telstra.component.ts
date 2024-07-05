import { AfterViewInit, ChangeDetectionStrategy, Component, ViewChild }                                                   from '@angular/core';
import { NgxThreeGeneratedModule, NgxThreeModule, provideWebGLRenderer, ThCylinderGeometry, ThMesh, ThObject3D, ThScene } from 'ngx-three';
import { Sky }                                                                                                            from 'three/examples/jsm/objects/Sky.js';
import * as THREE                                                                                                         from 'three';
import { gsap }                                                                                                           from 'gsap';




@Component({
	           selector       : 'app-three-telstra',
	           standalone     : true,
	           imports        : [
		           NgxThreeGeneratedModule,
		           NgxThreeModule
	           ],
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [
		           provideWebGLRenderer({antialias: true})
	           ],
	           templateUrl    : './three-telstra.component.html',
	           styleUrl       : './three-telstra.component.scss'
           })
export class ThreeTelstraComponent implements AfterViewInit {

	@ViewChild('scene') scene!: ThScene;
	@ViewChild('telstra') telstra!: ThObject3D;
	@ViewChild('cylinder') cylinder!: ThMesh;
	@ViewChild('cylinderOcc') cylinderOcc!: ThMesh;
	@ViewChild('circle') circle!: ThMesh;

	@ViewChild('cylinderGeo') cylinderGeo!: ThCylinderGeometry;

	turbidity = 10;
	rayleigh = 3;
	mieCoefficient = 0.005;
	mieDirectionalG = 0.7;
	elevation = 2;
	azimuth = 180;

	sky = new Sky();

	sun: THREE.Vector3 = new THREE.Vector3();

	constructor() {
		this.sky.scale.setScalar(45000);
		const phi = THREE.MathUtils.degToRad(90 - this.elevation);
		const theta = THREE.MathUtils.degToRad(this.azimuth);
		this.sun.setFromSphericalCoords(1, phi, theta);
		// console.log(this.sky.material.uniforms);
		this.sky.material.uniforms['sunPosition'].value = this.sun;
		this.sky.material.uniforms['rayleigh'].value = 5;

		this.sky.rotation.y = Math.PI / 2;

	}

	ngAfterViewInit() {
		// this.scene!.objRef!.add(this.sky);

		// console.log(this.cylinderGeo);
		// @ts-ignore
		this.cylinderGeo.objRef!.openEnded = true;
		setTimeout(() => this.introAnimate(), 2000);
	}

	introAnimate() {
		const tl = gsap.timeline();
		tl.to(this.telstra.objRef!.position, {
			y: 2,
			z: 1
		})
				//   .to(this.circle.objRef!.rotation, {
				// 	 x: -Math.PI/3,
				// 	 y: Math.PI/5
				// })
      .to(this.cylinder.objRef!.position, {
	      z: -10,
	      y: -7,
	      x: -5
      }, 0.5)
      .to(this.cylinderOcc.objRef!.position, {
	      z: -10,
	      y: -7,
	      x: -5

      }, 0.5)

      .to(this.cylinder.objRef!.rotation, {
	      z: -Math.PI / 4,
	      y: -Math.PI / 4
      }, 0.5)
      .to(this.cylinderOcc.objRef!.rotation, {
	      z: -Math.PI / 4,
	      y: -Math.PI / 4
      }, 0.5);
	}

	protected readonly Math = Math;
	protected readonly THREE = THREE;

}
