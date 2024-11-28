import { AfterViewInit, ChangeDetectionStrategy, Component, inject, ViewChild }                                                                          from '@angular/core';
import { NgxThreeModule, provideWebGLRenderer, RenderState, ThCamera, ThDirectionalLight, ThMesh, ThObject3D, ThOrbitControls, ThScene, WEBGL_RENDERER } from 'ngx-three';
import { AnimationAction, AnimationMixer, LoopOnce, Mesh }                                                                                               from 'three';
import * as THREE                                                                                                                                        from 'three';
import { gsap }                                                                                                                                          from 'gsap';
import { ScrollTrigger }                                                                                                                                 from 'gsap/ScrollTrigger';
import { GLTF }                                                                                                                                          from 'three/examples/jsm/loaders/GLTFLoader';
import { boxVert }                                                                                                                                       from '../sandbox-three/shaders/box_vert';
import { boxFrag }                                                                                                                                       from '../sandbox-three/shaders/box_frag';
import { GUI }                                                                                                                                           from 'dat.gui';
import { dissolve_frag }                                                                                                                                 from '../sandbox-three/shaders/dissolve_frag';
import { dissolve_vert }                                                                                                                                 from '../sandbox-three/shaders/dissolve_vert';
import { r3f_dissolve_frag }                                                                                                                             from '../sandbox-three/shaders/r3f_dissolve_frag';
import { r3f_dissolve_vert }                                                                                                                             from '../sandbox-three/shaders/r3f_dissolve_vert';




@Component({
	           selector       : 'app-bus',
	           templateUrl    : './bus.component.html',
	           styleUrls      : [ './bus.component.scss' ],
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [ provideWebGLRenderer() ],
	           standalone     : true,
	           imports        : [ NgxThreeModule ]

           })
export class BusComponent implements AfterViewInit {

	protected readonly Math = Math;

	protected webGlRenderer = inject(WEBGL_RENDERER);

	// public webGLRendererOptions: ThRendererParameters = {
	// 	antialias: true,
	// 	alpha: true,
	// 	precision: 'highp',
	// 	powerPreference: 'high-performance'
	//
	// }

	@ViewChild('controls') controls!: ThOrbitControls;
	@ViewChild('light1') light!: ThDirectionalLight;
	@ViewChild('scene') scene!: ThScene;
	@ViewChild('camera2') camera!: ThCamera;
	@ViewChild('bus') bus!: ThObject3D;
	@ViewChild('door') door!: ThMesh;
	@ViewChild('door2') door2!: ThMesh;
	@ViewChild('exterior') exterior!: ThMesh;

	public animationMixer?: AnimationMixer;
	gui = new GUI();

	autoRotate: boolean = true;
	actions: Record<string, AnimationAction> = {};

	constructor() {
		this.initGUI();

		this.webGlRenderer.domElement.style.pointerEvents = 'none';
		// this.webGlRenderer.domElement.style.zIndex = '1';
		this.webGlRenderer.pixelRatio = window.devicePixelRatio;
		this.webGlRenderer.outputColorSpace = THREE.SRGBColorSpace;
	}

	ngOnDestroy() {
		this.gui.destroy();
	}

	ngAfterViewInit() {

	}

	getPos() {

	}

	continue() {
		this.autoRotate = false;
		this.focusDoor();
		this.animate();
	}

	focusDoor() {
		this.autoRotate = false;

		let component: BusComponent = this;

		// this.camera.objRef!.lookAt(this.door!.position!.x, this.door!.position!.y, this.door!.position!.z)
		console.log(this.door.position);
		console.log(this.exterior.position);

		// gsap.to(this.controls.objRef!.target, {
		// 	duration: 1,
		// 	x       : this.door.objRef!.position.x,
		// 	y       : this.door.objRef!.position.y,
		// 	z       : this.door.objRef!.position.z,
		// 	onUpdate: function() {
		// 		component.controls.objRef!.update();
		// 	}
		// })

		gsap.to(this.camera.objRef!.position, {
			duration: 1,
			x       : 5.1792,
			y       : this.door.objRef!.position.y,
			z       : 1.1156,
			onUpdate: function() {
				component.controls.objRef!.update();
			}
		});

		gsap.to(this.camera.objRef!.rotation, {
			duration: 1,
			x       : Math.PI / 4,
			y       : -(Math.PI / 4),
			z       : 0,
			onUpdate: function() {
				component.controls.objRef!.update();
			}
		});

	}

	beforeRender(state: RenderState) {
		this.bus.objRef!.traverse(x => {
			if ((<THREE.Mesh> x).isMesh) {
				//@ts-ignore
				(<THREE.Mesh> x).material.uniforms.uTime.value = this.newTime.time;
				//@ts-ignore
				(<THREE.Mesh> x).material.uniforms.uFreq.value = this.frequency.frequency;
				//@ts-ignore
				(<THREE.Mesh> x).material.uniforms.uBorder.value = this.border.border;
			}
		});
		//@ts-ignore
		// this.bus.objRef!.material.uniforms.uTime.value = this.newTime.time;
		if (this.animationMixer) {
			this.animationMixer.update(state.delta);
		}
	}

	animate() {
		console.log('OPENING DOOR');
		console.log(this.actions);
		this.actions['Doors'].reset();
		this.actions['Doors'].timeScale = 1;
		this.actions['Doors'].setDuration(4);
		this.actions['Doors'].play();
	}

	time: number = 2;
	newTime = {time: 2};
	frequency = {frequency: 0.1};
	border = {border: 2};

	objInit(gltf: GLTF) {
		this.animationMixer = new AnimationMixer(gltf.scene);
		gltf.scene.traverse((child) => {
			if ((child as Mesh).isMesh) {
				// child.castShadow = true;
				// child.receiveShadow = true;
				console.log(child.name);
			}
		});

		for (const animation of gltf.animations) {
			const action = this.animationMixer.clipAction(animation);
			this.actions[animation.name] = action;

			action.clampWhenFinished = true;
			action.loop = LoopOnce;
		}

		let texture = new THREE.TextureLoader().load('/assets/textures/noise.png');

		const greenColor = new THREE.Color(0x32cd32); // Red color, for example
		const whiteColor = new THREE.Color(0xffffff); // Red color, for example

		const selectedMaterial = new THREE.MeshStandardMaterial({color: greenColor});
		const placeholderMaterial = new THREE.MeshStandardMaterial({color: whiteColor});

		const shaderMaterial = new THREE.ShaderMaterial({

			                                                uniforms: {
				                                                uTime        : {
					                                                value: this.time
				                                                },
				                                                uFreq        : {
					                                                value: this.frequency
				                                                },
				                                                uBorder      : {
					                                                value: this.border
				                                                },
				                                                uNoiseTexture: {
					                                                value: texture
				                                                }
			                                                },
			                                                // fragmentShader: dissolve_frag,
			                                                //     vertexShader  : dissolve_vert
			                                                fragmentShader: r3f_dissolve_frag,
			                                                vertexShader  : r3f_dissolve_vert

		                                                });

		this.bus.objRef!.traverse(x => {
			console.log(x.name);
			if ((<THREE.Mesh> x).isMesh) {
				// if (x.name == 'Door1' || x.name == 'Door2') {
				// 	// @ts-ignore
				// 	(<THREE.Mesh> x).material.size = THREE.DoubleSide;
				// 	// @ts-ignore
				// 	(<THREE.Mesh> x).material = selectedMaterial;
				// } else {
				// @ts-ignore
				(<THREE.Mesh> x).material = shaderMaterial;
				// @ts-ignore
				(<THREE.Mesh> x).material.opacity = 0.2;
				// @ts-ignore
				(<THREE.Mesh> x).material.transparent = true;
				// }
				// (<THREE.Mesh> x).add(new THREE.Mesh((<THREE.Mesh> x).geometry, shaderMaterial));

			}
		});

	}



	initGUI() {
		const cubeFolder = this.gui.addFolder('Cube');
		cubeFolder.add(this.newTime, 'time', 0, 20);
		cubeFolder.add(this.border, 'border', 0, 20);
		cubeFolder.add(this.frequency, 'frequency', 0, 20);
		cubeFolder.open();
	}
}
