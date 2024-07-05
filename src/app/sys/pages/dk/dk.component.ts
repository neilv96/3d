import { AfterViewInit, ChangeDetectionStrategy, Component, inject, OnInit, ViewChild }                                                                                                                                                          from '@angular/core';
import { AnimationAction, AnimationMixer, Color, LoopOnce, Mesh }                                                                                                                                                                                                from 'three';
import { NgxThreeModule, provideCSS3dRenderer, provideWebGLRenderer, RenderState, ThCSS2DObject, ThCSS3DObject, ThDirectionalLight, ThGroup, ThMesh, ThObject3D, ThOrbitControls, ThPerspectiveCamera, ThScene, ThSpotLight, ThSpotLightHelper, WEBGL_RENDERER } from 'ngx-three';
import * as THREE                                                                                                                                                                                                                                                from 'three';
import { gsap }                                                                                                                                                                                                                                  from 'gsap';
import { RGBShiftShader }                                                                                                                                                                                                                        from 'three/examples/jsm/shaders/RGBShiftShader';
import { LuminosityShader }                                                                                                                                                                                                                      from 'three/examples/jsm/shaders/LuminosityShader';
import { GLTF }                                                                                                                                                                                                                                  from 'three/examples/jsm/loaders/GLTFLoader';
import { ScrollTrigger }                                                                                                                                                                                                                         from 'gsap/ScrollTrigger';




interface FacePosition {
	positionIndex: number;
	face: string;
	rotation: number;
}

@Component({
	           selector       : 'app-dk',
	           templateUrl    : './dk.component.html',
	           styleUrls      : [ './dk.component.scss' ],
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [ provideWebGLRenderer(), provideCSS3dRenderer() ],
	           standalone     : true,
	           imports        : [ NgxThreeModule ]
           })
export class DkComponent implements OnInit, AfterViewInit {
	public readonly Math = Math;

	protected webGlRenderer = inject(WEBGL_RENDERER);

	@ViewChild('scene') scene!: ThScene;
	@ViewChild('light') light!: ThDirectionalLight;
	@ViewChild('box') box!: ThObject3D;
	@ViewChild('focusGroup') focusGroup!: ThGroup;
	@ViewChild('controls') controls!: ThOrbitControls;
	@ViewChild('camera2') camera!: ThPerspectiveCamera;
	@ViewChild('plane3d') plane3d!: ThObject3D;
	@ViewChild('chart') chart!: ThMesh;
	@ViewChild('text') evtText!: ThCSS2DObject;
	@ViewChild('pyramid') pyramid!: ThMesh;
	@ViewChild('hpms') hpms!: ThMesh;
	@ViewChild('gweo') gweo!: ThMesh;
	@ViewChild('sparo') sparo!: ThMesh;
	@ViewChild('spotlight') spotlight!: ThSpotLight;

	public componentPosition: [ x: number, y: number, z: number ] = [ 0, 0, 0 ];

	public animationMixer?: AnimationMixer;
	actions: Record<string, AnimationAction> = {};
	activeAction?: string;
	previousAction?: string;

	public shiftAmount = 0.0015;
	public autoRotate: boolean = false;
	public postProcess: boolean = false;
	public boxRotation: [ x: number, y: number, z: number ] = [ 0, 0, 0 ];
	public boxPosition: [ x: number, y: number, z: number ] = [ 0, 0, 0 ];

	public params = {
		threshold: 0,
		strength : 1,
		radius   : 0,
		exposure : 1
	};

	//PYRAMID CONTROLS
	public pyramidRotation: [ x: number, y: number, z: number ] = [ 0, 0, 0 ];

	//CAMERA CONTROLS
	public cameraRotation: [ x: number, y: number, z: number ] = [ 0, 0, 0 ];
	public cameraPosition: [ x: number, y: number, z: number ] = [ 2, 3, 2 ];

	//VIEW CONTROLS
	public views: string[] = [ 'EVT', 'EOMT', 'HPMS', 'SPARO' ];
	public selectedScreen: string = 'evt';
	public defenceKitSelected: boolean = false;
	public viewRotations: {
		name: string,
		degree: number
	}[] = [
		// {
		// 	name: 'evt',
		// 	degree: '0'
		// }
	];

	public viewText: {
		name: string;
		ui: string;
		dv: string;
		gs: string;
	}[] = [
		{
			name: 'EVT',
			ui  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			dv  : '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			gs  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
		},
		{
			name: 'SPARO',
			ui  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			dv  : '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			gs  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
		},
		{
			name: 'HPMS',
			ui  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			dv  : '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			gs  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
		},
		{
			name: 'EOMT',
			ui  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			dv  : '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
			gs  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
		}
	];

	public selectedText: {
		name: string;
		ui: string;
		dv: string;
		gs: string;
	} = {
		name: 'evt',
		ui  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
		dv  : '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
		gs  : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
	};

	public screenSelections: string[] = [
		'Defence Kit',
		'EVT',
		'HPMS',
		'EOMT',
		'SPARO',

	];

	public currentFace: FacePosition = {
		positionIndex: 1,
		face         : 'EVT',
		rotation     : 0
	};

	public faceRotations: FacePosition[] = [
		{
			positionIndex: 1,
			face         : 'EVT',
			rotation     : 0
		},
		{
			positionIndex: 2,
			face         : 'HPMS',
			rotation     : Math.PI / 2
		},
		{
			positionIndex: 3,
			face         : 'EOMT',
			rotation     : (Math.PI / 2) * 2
		},
		{
			positionIndex: 4,
			face         : 'SPARO',
			rotation     : (Math.PI / 2) * 3
		}
	];

	constructor() {
		this.webGlRenderer.domElement.style.pointerEvents = 'none';
		this.webGlRenderer.domElement.style.zIndex = '1';
		this.webGlRenderer.pixelRatio = 2;
	}

	handleScreenChange(input: string) {

		if (input !== 'Defence Kit') {
			this.selectedText = this.viewText.filter(x => x.name === input)[0];

			let rotation: number = 0;
			let newFace = this.faceRotations.find(x => x.face === input)!;

			if (this.currentFace.positionIndex - newFace.positionIndex === 2 || this.currentFace.positionIndex - newFace.positionIndex === -2) {
				rotation = Math.PI;
			} else if (this.currentFace.positionIndex - newFace.positionIndex === -1 || this.currentFace.positionIndex - newFace.positionIndex === 3) {
				rotation = -(Math.PI / 2);
			} else if (this.currentFace.positionIndex - newFace.positionIndex === 1 || this.currentFace.positionIndex - newFace.positionIndex === -3) {
				rotation = (Math.PI / 2);
			}
			let component = this;
			gsap.to(this.box.objRef!.rotation, {
				duration: 2,
				x       : 0,
				y       : rotation + this.box.objRef!.rotation.y,
				z       : 0,
				onUpdate: function() {
					component.currentFace = newFace;
				}
			});

		} else {
			this.defenceKitSelected = true;
			gsap.to(this.controls.objRef!.target, {
				duration: 2,
				x       : this.pyramid.objRef!.position.x,
				y       : this.pyramid.objRef!.position.y + 1,
				z       : this.pyramid.objRef!.position.z,
				onUpdate: function() {
				}
			});
			gsap.to(this.controls.objRef!.object.position, {
				duration: 2,
				x       : this.controls.objRef!.object.position.x,
				y       : this.controls.objRef!.object.position.y + 1,
				z       : this.controls.objRef!.object.position.z,
				onUpdate: function() {
				}
			});
		}
	}

	ngOnInit() {
		gsap.registerPlugin(ScrollTrigger);

		ScrollTrigger.create({
			                     scroller  : '.scrollContainer',
			                     trigger   : '#ui',
			                     start     : 'top top',
			                     endTrigger: '#dv',
			                     end       : 'bottom',
			                     onToggle  : (self) => this.handleScrollAnimate('ui'),
			                     onLeave   : (self) => this.resetScreenOpacity()
		                     });
		ScrollTrigger.create({
			                     scroller  : '.scrollContainer',
			                     trigger   : '#dv',
			                     start     : 'top top',
			                     endTrigger: '#gs',
			                     end       : 'bottom',
			                     onToggle  : (self) => this.handleScrollAnimate('dv'),
			                     onLeave   : (self) => this.resetScreenOpacity()
		                     });
		ScrollTrigger.create({
			                     scroller: '.scrollContainer',
			                     trigger : '#gs',
			                     start   : 'top top',
			                     end     : 'bottom',
			                     onToggle: (self) => this.handleScrollAnimate('gs'),
			                     onLeave : (self) => this.resetScreenOpacity()
		                     });

	}

	handleScrollAnimate(type: string) {
		if (type === 'ui') {
			this.animate('evt-toolbar-focus');
			this.adjustScreenOpacity(type);
		} else if (type === 'dv') {
			this.animate('evt-charts-focus');
			this.adjustScreenOpacity(type);
		} else if (type === 'gs') {
			this.animate('evt-geo-focus');
			this.adjustScreenOpacity(type);
		}
	}

	adjustScreenOpacity(type: string) {
		if (type === 'ui') {
			this.box.objRef!.traverse(x => {
				if ((<THREE.Mesh> x).isMesh) {
					if (x.name !== 'evt-toolbar') {
						// @ts-ignore
						x.material.opacity = 0.5;
					}
					if (x.name == 'evt-toolbar') {
						// @ts-ignore
						x.material.opacity = 1;
					}
				}
			});
		}
		if (type === 'dv') {
			this.box.objRef!.traverse(x => {
				if ((<THREE.Mesh> x).isMesh) {
					if (x.name !== 'evt-charts') {
						// @ts-ignore
						x.material.opacity = 0.5;
					}
					if (x.name == 'evt-charts') {
						// @ts-ignore
						x.material.opacity = 1;
					}
				}
			});
		}
		if (type === 'gs') {
			this.box.objRef!.traverse(x => {
				if ((<THREE.Mesh> x).isMesh) {
					if (x.name !== 'evt-geo') {
						// @ts-ignore
						x.material.opacity = 0.5;
					}
				}
			});
		}
	}

	resetScreenOpacity() {
		this.box.objRef!.traverse(x => {
			if ((<THREE.Mesh> x).isMesh) {
				// @ts-ignore
				x.material.opacity = 1;
			}
		});
	}

	introAnimate() {
		let component: DkComponent = this;
		gsap.to(this.controls.objRef!.object.position, {
			duration: 2,
			x       : 2,
			y       : 0.3,
			z       : 0.8,
			onUpdate: function() {
			}
		});
		// gsap.to(this.controls.objRef!.object.rotation, {
		// 	duration: 2,
		// 	x       : -4,
		// 	y       : 0,
		// 	z       : 0,
		// 	onUpdate: function() {
		// 	}
		// });

	}

	rotateBox(deg: number = 90) {
		const currentRotation = this.box.objRef!.rotation;
		gsap.to(this.box.objRef!.rotation, {
			duration: 2,
			x       : currentRotation.x,
			y       : currentRotation.y - (Math.PI / 2),
			z       : currentRotation.z,
			onUpdate: function() {
			}
		});
	}

	animate(name: string) {
		if (this.activeAction && this.activeAction !== name) {
			this.reverseAnimate(this.activeAction);
		}
		if (this.activeAction === name) {
			this.reverseAnimate(name);
			this.activeAction = undefined;
		} else {
			this.actions[name].reset();
			this.actions[name].timeScale = 1;
			this.actions[name].play();
			this.activeAction = name;
		}
	}

	reverseAnimate(name: string) {
		this.actions[name].timeScale = -1;
		this.actions[name].paused = false;
	}

	objInit(gltf: GLTF) {

		this.animationMixer = new AnimationMixer(gltf.scene);
		gltf.scene.traverse((child) => {
			if ((child as Mesh).isMesh) {
				child.castShadow = true;
				child.receiveShadow = true;
			}
		});

		for (const animation of gltf.animations) {
			const action = this.animationMixer.clipAction(animation);
			this.actions[animation.name] = action;

			action.clampWhenFinished = true;
			action.loop = LoopOnce;
		}

		console.log(this.actions);

	}

	beforeBoxRender(state: RenderState) {
		if (this.animationMixer) {
			this.animationMixer.update(state.delta);
		}
	}

	ngAfterViewInit() {
		let helper = new THREE.DirectionalLightHelper(this.light.objRef!, 1);
		let axesHelper = new THREE.AxesHelper(5);
		// this.scene.objRef!.add(axesHelper);
		this.scene.objRef!.add(helper);

		console.log('SPOTLIGHGT', this.spotlight);
		let spotlightHelper = new THREE.SpotLightHelper(this.spotlight.objRef!);

	}

	initPlane3d(ref: any) {
		// @ts-ignore
		ref.traverse(x => {
			x.frustumCulled = false;
		});

	}

	handleComponentPosition() {
		this.componentPosition =
				[
					this.componentPosition[0],
					this.componentPosition[1] + 1,
					this.componentPosition[2]
				];
	}

	beforeRender() {
		if (this.chart.material) {
			console.log(this.chart.material);
			// console.log(this.chart);
			// @ts-ignore
			// 	 this.chart.material.emissiveMap = this.chart.material.map;
			// 	// @ts-ignore
			// 	 this.chart.material.emissiveIntesity = 0.1;
			// 	 //@ts-ignore
			// 	this.chart.material.emissive = new THREE.Color('rgb(50,205,50)')
			// }
		}

	}

	rotate() {
		let newRotation: [ x: number, y: number, z: number ] =
				    [
					    this.boxRotation[0],
					    this.boxRotation[1] + 0.02,
					    this.boxRotation[2]
				    ];
		// this.boxRotation = [this.boxRotation[0] ,
		//                     this.boxRotation[1] + 0.01,
		//                     this.boxRotation[2]]

		let component: DkComponent = this;
		gsap.to(this.box.objRef!.position, {
			duration: 2,
			x       : newRotation[0],
			y       : newRotation[1],
			z       : newRotation[2],
			onUpdate: function() {
			}
		});
	}

	focus(header: string) {

		let component: DkComponent = this;

		gsap.to(this.controls!.objRef!.target, {
			duration: 1,
			x       : this.focusGroup.position!.x,
			y       : this.focusGroup.position!.y,
			z       : this.focusGroup.position!.z,
			onUpdate: function() {
				component.controls.objRef!.update();
			}
		});
		gsap.to(this.controls!.objRef!.object.position, {
			duration: 1,
			y       : this.focusGroup.position!.y,
			z       : this.focusGroup.position!.z,

			onUpdate: function() {
				component.controls.objRef!.update();
			}
		});
		// let worldPos = this.focusGroup.objRef!.getWorldDirection(this.focusGroup!.position!)
		// gsap.to(this.camera!.objRef!.rotation, {
		// 	duration: 1,
		// 	x       : worldPos.x,
		// 	y       :  worldPos.y,
		// 	z       :  worldPos.z,
		//
		//
		// 	onUpdate: function() {
		// 		console.log(component.camera.position)
		// 		component.camera.objRef!.updateMatrix();
		// 	}
		// });

	}

	protected readonly THREE = THREE;
}
