import { AfterViewInit, ChangeDetectionStrategy, Component, inject, ViewChild }                                                       from '@angular/core';
import * as THREE                                                                                                                     from 'three';
import { NgxThreeModule, provideCSS3dRenderer, provideWebGLRenderer, TextureLoaderService, ThMesh, ThSphereGeometry, WEBGL_RENDERER } from 'ngx-three';
import { gsap }                                                                                                                       from 'gsap';




@Component({
	           selector       : 'app-ctrl',
	           templateUrl    : './ctrl.component.html',
	           styleUrls      : [ './ctrl.component.scss' ],
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [ provideWebGLRenderer({antialias: true}), provideCSS3dRenderer() ],
	           standalone     : true,
	           imports        : [ NgxThreeModule ]

           })
export class CtrlComponent implements AfterViewInit {

	protected readonly THREE = THREE;

	protected readonly Math = Math;

	@ViewChild('parentSphere') parentSphere!: ThMesh;

	geometry?: THREE.BoxGeometry = new THREE.BoxGeometry(2, 0.3, 0.1);
	edgesGeometry?: THREE.EdgesGeometry = new THREE.EdgesGeometry(this.geometry);
	material?: THREE.LineBasicMaterial = new THREE.LineBasicMaterial({
		                                                                 transparent: true,
		                                                                 opacity    : 0.8
	                                                                 });
	edges1: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);
	edges2: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);
	edges3: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);
	edges4: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);

	texture = new THREE.TextureLoader().load('/assets/textures/pattern.png');

	textureMaterial?: THREE.MeshBasicMaterial;

	protected webGlRenderer = inject(WEBGL_RENDERER);

	constructor() {

		// this.webGlRenderer.domElement.style.pointerEvents = 'none';
		this.webGlRenderer.domElement.style.zIndex = '0';

		// this.texture.wrapS = THREE.RepeatWrapping;
		// this.texture.wrapT = THREE.RepeatWrapping;
		// this.texture.repeat.set( 4, 4 );
		this.textureMaterial = new THREE.MeshBasicMaterial({
			                                                   map        : this.texture,
			                                                   transparent: true,
			                                                   opacity    : 0.5,
			                                                   side       : THREE.BackSide
		                                                   });
	}

	ngAfterViewInit() {
		const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
		const edgesGeometry = new THREE.EdgesGeometry(geometry);
		const material = new THREE.LineBasicMaterial();

		let edges = new THREE.LineSegments(edgesGeometry, material);

	}

	onHover() {
		console.log('HOVERING ');
	}

	beforeSphereRender() {
		// gsap.to(this.parentSphere.objRef!.rotation, {
		// 	y: this.parentSphere.objRef!.rotation.y + 0.005,
		// 	x: this.parentSphere.objRef!.rotation.x + 0.005,
		// 	z: this.parentSphere.objRef!.rotation.z + 0.005
		//
		// });
	}

}
