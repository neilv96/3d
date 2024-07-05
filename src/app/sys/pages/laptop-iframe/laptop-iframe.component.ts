import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, OnInit, ViewChild }                                                                                                                                      from '@angular/core';
import { DRACOLoaderService, NgxThreeModule, provideCSS3dRenderer, provideWebGLRenderer, RaycasterEmitEvent, ThCamera, ThCSS3DObject, ThDirectionalLight, ThGroup, ThLight, ThMesh, ThObject3D, ThOrbitControls, ThPlaneGeometry, ThScene, WEBGL_RENDERER } from 'ngx-three';
import * as THREE                                                                                                                                                                                                                                           from 'three';
import { Clock, Color, Plane, Vector3 }                                                                                                                                                                                                                     from 'three';
import { Reflector }                                                                                                                                                                                                                                        from 'three/examples/jsm/objects/Reflector';
import { interval }                                                                                                                                                                                                                                         from 'rxjs';
import { gsap }                                                                                                                                                                                                                                             from 'gsap';
import { NgClass }                                                                                                                                                                                                                                          from '@angular/common';
import { UrlPipe }                                                                                                                                                                                                                                          from './url.pipe';




export interface Site {
	name: string;
}

@Component({
	           selector       : 'app-laptop-iframe',
	           templateUrl    : './laptop-iframe.component.html',
	           styleUrls      : [ './laptop-iframe.component.scss' ],
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [ provideWebGLRenderer(), provideCSS3dRenderer() ],
	           standalone     : true,
	           imports: [ NgxThreeModule, NgClass, UrlPipe ]
           })
export class LaptopIframeComponent implements AfterViewInit, OnInit {

	public readonly Math = Math;
	public sprite = false;

	public readonly glbPath = `/src/assets/3d/laptop.glb`;
	public readonly clock = new Clock(true);

	public readonly plane = new Plane(new Vector3(0, 1, 0), 3);

	public rotation: [ number, number, number ] = [ 0, 0, 0 ];
	public position: [ number, number, number ] = [ 0, 0, 0 ];
	public cameraPosition: [ number, number, number ] = [
		-8, 6.2, -9.871488754622261
	];
	public cameraRotation: [ number, number, number ] = [
		-2.6305219023694217, -0.7194454150672067, -2.787629546016796
	];
	public lightPosition: [ number, number, number ] = [ 0, 10, 11 ];
	public lightLookAt: [ number, number, number ] = [ 0, -3, 0 ];

	public readonly floorColor: THREE.Color = new THREE.Color('rgb(20,20,20)');

	public switching: boolean = false;

	public looking: boolean = false;
	public hovered: boolean = false;

	public objectVisible: boolean = false;

	public sites: Site[] = [
		{
			name: 'Estate Visualisation Tool'
		},
		{
			name: 'SPARO'
		},
		{
			name: 'BEPS'
		}
	];

	public swappedSrc: boolean = false;
	//
	// @ViewChild(ThCamera, {static: true}) thCamera!: ThCamera;
	// @ViewChild(ThOrbitControls, {static: true}) orbitControls!: ThOrbitControls;
	@ViewChild(ThObject3D, {static: false}) object!: ThObject3D;
	@ViewChild(ThObject3D, {static: false}) object2!: ThObject3D;
	@ViewChild('scene') scene!: ThScene;
	@ViewChild('floor') floor!: ThPlaneGeometry;
	@ViewChild('light') light!: ThDirectionalLight;
	@ViewChild('camera2') camera!: ThCamera;
	@ViewChild('controls') controls!: ThOrbitControls;
	@ViewChild('portalObject') portalObject!: ThCSS3DObject;
	@ViewChild('holder') holder!: ThGroup;
	@ViewChild('portalContainer') portalContainer!: ThMesh;
	@ViewChild('outsidePlaneGeo') outsidePlaneGeo!: ThPlaneGeometry;
	public insideBox!: THREE.Object3D;
	public outsideBox!: THREE.Object3D;

	public white: Color = new THREE.Color('rgb(255,255,255)');
	public red: Color = new THREE.Color('rgb(255,0,0)');

	public portalPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0.0);

	public outsidePlanes = [
		{// Right
			rotateY  : Math.PI / 2,
			rotateX  : 0,
			translate: [ 0.5, 0, 0 ]
		},
		{// Left
			rotateY  : -Math.PI / 2,
			rotateX  : 0,
			translate: [ -0.5, 0, 0 ]
		},
		{// Top
			rotateY  : 0,
			rotateX  : -Math.PI / 2,
			translate: [ 0, 0.5, 0 ]
		},
		{// Bottom
			rotateY  : 0,
			rotateX  : Math.PI / 2,
			translate: [ 0, -0.5, 0 ]
		},
		{// Back
			rotateY  : 0,
			rotateX  : Math.PI,
			translate: [ 0, 0, -0.5 ]
		}
	];

	links: string[] = [
		'https://www.youtube.com/embed/EOO5iQX1JL0?si=4SyWhQE7A-LyYvqe',
		'https://www.wikipedia.org'
	];

	selectedLink: string = this.links[0];

	protected webGlRenderer = inject(WEBGL_RENDERER);

	constructor(
			public dracoLoader: DRACOLoaderService,
			public cdRef: ChangeDetectorRef
	) {
		// specify the draco decoder path used by the gltf loader instances
		dracoLoader.setDecoderPath('https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/libs/draco/gltf/');
		// in this case we need to disable cors (should not be necessary if you host the decoder yourself)
		dracoLoader.setCrossOrigin('no-cors');

		// this.createInsideBox();
		// this.createOutsideBox();
		// dracoLoader.setDecoderPath('https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/libs/draco/gltf/');
		// dracoLoader.setCrossOrigin('no-cors');
		this.webGlRenderer.domElement.style.pointerEvents = 'none';
		this.webGlRenderer.domElement.style.zIndex = '1';
		this.webGlRenderer.localClippingEnabled = true;

		this.calcPose();
	}

	ngOnInit(): void {

	}

	initPlaneGeo(plane: {
		rotateY: number,
		rotateX: number,
		translate: number[]
	}, ref: any) {
		return ref.clone().rotateY(plane.rotateY).rotateX(plane.rotateX).translate(plane.translate[0], plane.translate[1], plane.translate[2]);

	}

	ngAfterViewInit(): void {
		// this.modelSvc.load3d(this.laptopContainer, this.contentContainer);
		// this.modelSvc.startRendering(this.laptopContainer);
		// let groundMirror = new Reflector(this.floor.objRef, {
		// 	clipBias     : 0.003,
		// 	textureWidth : window.innerWidth * window.devicePixelRatio,
		// 	textureHeight: window.innerHeight * window.devicePixelRatio,
		// 	color        : 0xb5b5b5
		// });

		let helper = new THREE.DirectionalLightHelper(this.light.objRef!, 5);

		let axesHelper = new THREE.AxesHelper(5);
		// this.createInsideBox();
		// this.createOutsideBox()
		// this.scene.objRef!.add(groundMirror);
		// this.scene.objRef!.add(axesHelper);
		// this.scene.objRef!.add(helper);

	}

	createInsideBox() {
		const geo = new THREE.BoxGeometry(1, 1, 1);
		const mat = new THREE.MeshLambertMaterial({
			                                          color: 0xff0000
		                                          });
		const insideMat = new THREE.MeshLambertMaterial({
			                                                color: 0xffffff,
			                                                side : THREE.BackSide
		                                                });
		const box = new THREE.Mesh(geo, mat);
		box.scale.setScalar(1);
		box.rotation.x = Math.PI / 4;
		box.rotation.y = Math.PI / 4;
		const innerBox = new THREE.Mesh(geo, insideMat);
		const insideBox = new THREE.Object3D();
		insideBox.add(box);
		insideBox.add(innerBox);
		insideBox.name = 'outside box';

		this.insideBox = insideBox;

		// this.portalContainer.objRef!.add(insideBox);
		console.log('made inside');

		return insideBox;
	}

	createOutsideBox() {
		const outsidePlaneGeo = new THREE.PlaneGeometry(1, 1, 1, 1);
		const planeOptionArr = [
			{// Right
				rotateY  : Math.PI / 2,
				rotateX  : 0,
				translate: [ 0.5, 0, 0 ]
			},
			{// Left
				rotateY  : -Math.PI / 2,
				rotateX  : 0,
				translate: [ -0.5, 0, 0 ]
			},
			{// Top
				rotateY  : 0,
				rotateX  : -Math.PI / 2,
				translate: [ 0, 0.5, 0 ]
			},
			{// Bottom
				rotateY  : 0,
				rotateX  : Math.PI / 2,
				translate: [ 0, -0.5, 0 ]
			},
			{// Back
				rotateY  : 0,
				rotateX  : Math.PI,
				translate: [ 0, 0, -0.5 ]
			}
		];
		const outsideMat = new THREE.MeshBasicMaterial({
			                                               colorWrite: false
		                                               });
		const outsideBox = new THREE.Object3D();
		planeOptionArr.forEach((opt) => {
			const {
				      rotateY,
				      rotateX,
				      translate
			      } = opt;
			const geo = outsidePlaneGeo.clone().rotateY(rotateY).rotateX(rotateX).translate(translate[0], translate[1], translate[2]);
			const mesh = new THREE.Mesh(geo, outsideMat);
			mesh.renderOrder = -1;
			outsideBox.add(mesh);
		});
		outsideBox.name = 'outside box';

		this.outsideBox = outsideBox;
		// this.portalContainer.objRef!.add(outsideBox);
		console.log('made outside');

	}

	onBeforeRender(): void {
		// this.createInsideBox();
		// this.createOutsideBox();
		this.calcPose();
	}

	onClickEvent(e: RaycasterEmitEvent): void {
		console.log('CLICKED MESH', e);
	}

	handleSiteClick(name: string) {

		this.switching = true;

		console.log('start');
		this.delay(1000).then(x => {
			console.log('finish');
			this.selectedLink = this.links[1];
			this.switching = false;
			this.cdRef.markForCheck();
		});
	}

	async delay(ms: number) {
		await new Promise<void>(resolve => setTimeout(() => resolve(), ms));
	}

	screenClick() {
		console.log('CLICKED SCREEN!');
		this.objectVisible = true;
		this.lookAtPortal();
	}

	hoverLaptop() {
		if (this.looking) {
			this.hovered = true;
		}
	}

	unHoverLaptop() {
		if (this.looking) {
			this.hovered = false;
		}
	}

	lookAtLaptop(x: number = 20, y: number = 20, z: number = 10) {
		console.log('LOOKING AT LAPTOP');
		let component: LaptopIframeComponent = this;
		gsap.to(this.camera.objRef!.position, {
			duration: 2,
			x       : 0.03424515504457222,
			y       : 1.5747188199921522,
			z       : -7.82869747003549,
			onUpdate: function() {
				component.looking = true;
				component.controls.objRef!.update();
			}
		});
	}

	lookAtPortal() {
		console.log('PORTAL POSITION', this.portalObject.position);
		const portalPos = this.portalObject.position!;
		let component: LaptopIframeComponent = this;
		gsap.to(this.camera.objRef!.position, {
			duration: 2,
			x       : portalPos.x * 2,
			y       : portalPos.y * 2,
			z       : portalPos.z - 5,
			onUpdate: function() {
				component.looking = true;
				component.controls.objRef!.update();
			}
		});
	}

	public moveLight(axis: string, plus: boolean) {
		let [ x, y, z ] = this.lightPosition;
		if (axis === 'y') {
			if (plus) {
				this.lightPosition = [ x, y + 0.1, z ];
			} else {
				this.lightPosition = [ x, y - 0.1, z ];
			}
		} else if (axis === 'x') {
			if (plus) {
				this.lightPosition = [ x + 0.1, y, z ];
			} else {
				this.lightPosition = [ x - 0.1, y, z ];
			}
		} else if (axis === 'z') {
			if (plus) {
				this.lightPosition = [ x, y, z + 0.1 ];
			} else {
				this.lightPosition = [ x, y, z - 0.1 ];
			}
		}
		console.log(this.lightPosition);

		// this.rotation = [ this.rotation[0], this.rotation[1] + 0.02, this.rotation[2] ];
		// if (!this.swappedSrc) {
		// 	if ((Math.floor(Math.round(this.rotation[1])) / 2) % 2 !== 0) {
		// 		console.log('CHANGING IFRAME SRC');
		// 		this.swappedSrc = true;
		// 	}
		// } else {
		// 	// if ()
		// }

		console.log(this.cameraPosition);
	}

	public moveCamera(axis: string, plus: boolean) {
		let [ x, y, z ] = this.cameraPosition;
		if (axis === 'y') {
			if (plus) {
				this.cameraPosition = [ x, y + 0.02, z ];
			} else {
				this.cameraPosition = [ x, y - 0.02, z ];
			}
		} else if (axis === 'x') {
			if (plus) {
				this.cameraPosition = [ x + 0.02, y, z ];
			} else {
				this.cameraPosition = [ x - 0.02, y, z ];
			}
		} else if (axis === 'z') {
			if (plus) {
				this.cameraPosition = [ x, y, z + 0.02 ];
			} else {
				this.cameraPosition = [ x, y, z - 0.02 ];
			}
		}

		// this.rotation = [ this.rotation[0], this.rotation[1] + 0.02, this.rotation[2] ];
		// if (!this.swappedSrc) {
		// 	if ((Math.floor(Math.round(this.rotation[1])) / 2) % 2 !== 0) {
		// 		console.log('CHANGING IFRAME SRC');
		// 		this.swappedSrc = true;
		// 	}
		// } else {
		// 	// if ()
		// }

		console.log(this.cameraPosition);
	}

	onOrbitControlChange() {

	}

	onOrbitControlEnd() {

	}

	getPos() {
		console.log(this.camera);
	}

	protected calcPose() {
		const t = this.clock.getElapsedTime();
		// this.rotation = [
		// 	THREE.MathUtils.lerp(this.rotation[0], Math.cos(t / 2) / 20 + 0.25, 0.1),
		// 	THREE.MathUtils.lerp(this.rotation[1], Math.sin(t / 4) / 20, 0.1),
		// 	THREE.MathUtils.lerp(this.rotation[2], Math.sin(t / 8) / 20, 0.1)
		// ];

		// this.position = [0, THREE.MathUtils.lerp(this.position[1], (-2 + Math.sin(t / 2)) / 2, 0.1), 0];
	}

	protected readonly THREE = THREE;

}
