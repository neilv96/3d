import { Component, ViewChild }                                                                                                                 from '@angular/core';
import { NgxThreeModule, provideCSS2dRenderer, provideCSS3dRenderer, provideWebGLRenderer, RenderState, ThCamera, ThObject3D, ThOrbitControls } from 'ngx-three';
import { AnimationAction, AnimationMixer, LoopOnce, LoopRepeat, Mesh }                                                                          from 'three';
import * as THREE                                                                                                                               from 'three';
import { gsap }                                                                                                                                 from 'gsap';
import { GUI }                                                                                                                                  from 'dat.gui';
import { animation }                                                                                                                            from '@angular/animations';
import { GLTF }                                                                                                                                 from 'three/examples/jsm/loaders/GLTFLoader';




@Component({
	           selector   : 'app-overview',
	           templateUrl: './overview.component.html',
	           styleUrls  : [ './overview.component.scss' ],
	           providers  : [ provideWebGLRenderer({antialias: true}), provideCSS2dRenderer(), provideCSS3dRenderer() ],
	           standalone : true,
	           imports    : [ NgxThreeModule ]
           })
export class OverviewComponent {

	@ViewChild('podium') podium!: ThObject3D;
	@ViewChild('tank') tank!: ThObject3D;
	@ViewChild('boat') boat!: ThObject3D;
	@ViewChild('bird') bird!: ThObject3D;
	@ViewChild('kym') kym!: ThObject3D;
	@ViewChild('bus') bus!: ThObject3D;
	@ViewChild('camera') camera!: ThCamera;
	@ViewChild('controls') controls!: ThOrbitControls;

	wireframeFlag: boolean = false;
	focused: boolean = false;
	visible: boolean[] = [ true, false, false, false, false ];

	lineMaterial = new THREE.LineBasicMaterial({
		                                           // for normal lines
		                                           color    : 0xffffff,
		                                           linewidth: 5
	                                           });

	animationMixer?: AnimationMixer;
	actions: Record<string, AnimationAction> = {};

	beforeBusRender(state: RenderState) {
		if (this.animationMixer) {
			this.animationMixer.update(state.delta);
		}
	}

	animateBus() {
		console.log(this.actions);
		this.actions['TILT'].play();
		this.actions['TYRE_SPIN'].play();

	}

	points = [
		[
			new THREE.Vector3(1, 0.5, 0),
			new THREE.Vector3(2, 0.5, 0),
			new THREE.Vector3(2, 4, 0),
			new THREE.Vector3(3, 4, 0)
		],
		[
			new THREE.Vector3(0, 1.8, -7),
			new THREE.Vector3(0, 1.8, -8),
			new THREE.Vector3(0, 3, -8),
			new THREE.Vector3(0, 3, -9)
		]
	];

	bGeo1 = new THREE.BufferGeometry().setFromPoints(this.points[0]);
	bGeo2 = new THREE.BufferGeometry().setFromPoints(this.points[1]);

	line1 = new THREE.Line(this.bGeo1, this.lineMaterial);
	line2 = new THREE.Line(this.bGeo2, this.lineMaterial);

	selectModels = {
		Model: 'Tank'
	};

	autoRotate = {
		AutoRotate: false
	};

	constructor() {
		this.initGUI();
	}

	animateTank = {
		add: () => {
			console.log(this.selectModels);
		}
	};

	scanModel = {
		Scan: false
	};

	wireFrame = {
		Wireframe: () => {
			this.wireframeFlag = !this.wireframeFlag;
			if (this.selectModels.Model === 'Tank') {
				this.tank.objRef?.traverse(x => {
					if ((x as Mesh).isMesh) {
						//@ts-ignore
						(<THREE.Mesh> x).material.wireframe = this.wireframeFlag;
					}
				});
			}
			if (this.selectModels.Model === 'Bus') {
				this.bus.objRef?.traverse(x => {
					if ((x as Mesh).isMesh) {
						//@ts-ignore
						(<THREE.Mesh> x).material.wireframe = this.wireframeFlag;
					}
				});
			}
			if (this.selectModels.Model === 'Boat') {
				this.boat.objRef?.traverse(x => {
					if ((x as Mesh).isMesh) {
						//@ts-ignore
						(<THREE.Mesh> x).material.wireframe = this.wireframeFlag;
					}
				});
			}
			if (this.selectModels.Model === 'Bird') {
				this.bird.objRef?.traverse(x => {
					if ((x as Mesh).isMesh) {
						//@ts-ignore
						(<THREE.Mesh> x).material.wireframe = this.wireframeFlag;
					}
				});
			}
		}
	};

	initGUI() {
		const gui = new GUI();
		const modelFolder = gui.addFolder('Model Options');
		const animationFolder = gui.addFolder('Effects');
		modelFolder.open();
		animationFolder.open();

		animationFolder.add(this.scanModel, 'Scan').listen().onChange(x => {
			if (x) {
				this.scanEffect();
			}
		});
		animationFolder.add(this.wireFrame, 'Wireframe');
		animationFolder.add(this.autoRotate, 'AutoRotate');

		modelFolder.add(this.selectModels, 'Model').options([ 'Tank', 'Boat', 'Bus', 'Bird', 'Kym' ]).listen().onChange(x => {
			this.handleModelChange();
		});
		// gui.add(this.animateTank, 'add');
		// gui.add(this.scanModel, 'scan');

	}

	handleModelChange() {
		let selectedModel = this.selectModels.Model;
		if (selectedModel == 'Tank') {
			this.visible = [ true, false, false, false, false ];
		}
		if (selectedModel == 'Boat') {
			this.visible = [ false, true, false, false, false ];
		}
		if (selectedModel == 'Bus') {
			this.visible = [ false, false, true, false, false ];
		}
		if (selectedModel == 'Bird') {
			this.visible = [ false, false, false, true, false ];
		}
		if (selectedModel == 'Kym') {
			this.visible = [ false, false, false, false, true ];
		}

	}

	onPodiumInit() {
		const greenColor = new THREE.Color(0x636363); // Red color, for example
		const selectedMaterial = new THREE.MeshStandardMaterial({
			                                                        color      : greenColor,
			                                                        opacity    : 0.8,
			                                                        transparent: true
		                                                        });

		this.podium.objRef!.traverse(x => {
			if ((x as Mesh).isMesh) {
				//@ts-ignore
				(<THREE.Mesh> x).material = selectedMaterial;

			}
		});
	}

	onTankInit() {
		this.tank.objRef!.traverse(x => {
			if ((x as Mesh).isMesh) {
				x.add(new THREE.LineSegments(new THREE.WireframeGeometry((<THREE.Mesh> x).geometry), this.scanMaterial));

				if (x.name === 'Object_294') {
					//@ts-ignore
					this.barrelMaterial = (<THREE.Mesh> x).material;
				}

			}
		});
	}

	onBoatInit() {
		this.boat.objRef!.traverse(x => {
			if ((x as Mesh).isMesh) {
				if (x.name === 'Object_294') {
					//@ts-ignore
					this.barrelMaterial = (<THREE.Mesh> x).material;
				}
			}
		});
	}

	onBusInit(gltf: GLTF) {
		this.animationMixer = new AnimationMixer(gltf.scene);

		//ADD DOOR ANIMATIONS
		for (const animation of gltf.animations) {
			console.log('BUS ANIMATIONS', animation.name);

			const action = this.animationMixer.clipAction(animation);

			if (animation.name === 'TILT' || animation.name === 'TYRE_SPIN') {
				action.clampWhenFinished = false;
				action.loop = LoopRepeat;
			} else {
				action.clampWhenFinished = true;
				action.loop = LoopOnce;
			}
			this.actions[animation.name] = action;
		}

		this.animateBus();
		this.bus.objRef!.traverse(x => {

			if ((x as Mesh).isMesh) {
				if (x.name == 'Door_Placeholder' || x.name == 'Front_Placeholder' || x.name == 'Back_Placeholder') {
					// @ts-ignore
					(<THREE.Mesh> x).material.opacity = 0;
					// @ts-ignore
					(<THREE.Mesh> x).material.transparent = true;
				} else {

					//@ts-ignore
					(<THREE.Mesh> x).material.opacity = 0.5;
					//@ts-ignore
					(<THREE.Mesh> x).material.transparent = true;
				}

			}
		});
	}

	onBirdInit() {
		// this.bird.objRef!.traverse(x => {
		// 	if ((x as Mesh).isMesh) {
		// 	}
		// })
	}

	beforePodiumRender() {
		gsap.to(this.podium.objRef!.rotation, {
			y: this.podium.objRef!.rotation.y + 0.01
		});
	}

	pointsHovered: boolean[] = [ false, false ];

	barrelMaterial: any;

	clickBarrel() {
		this.focused = !this.focused;
		if (this.focused) {
			gsap.to(this.controls.objRef!.target, {
				x: 0,
				y: 1.8,
				z: -6.5
			});
			gsap.to(this.camera.objRef!.position, {
				x: 4,
				y: 4,
				z: -8
			});
		} else {
			gsap.to(this.controls.objRef!.target, {
				x: 0,
				y: 0,
				z: 0
			});
			gsap.to(this.camera.objRef!.position, {
				x: 15,
				y: 4,
				z: 15
			});
		}

		const greenColor = new THREE.Color(0x32cd32); // Red color, for example
		const selectedMaterial = new THREE.MeshStandardMaterial({color: greenColor});

		this.tank.objRef!.traverse(x => {
			if ((x as Mesh).isMesh) {

				if (x.name === 'Object_294') {
					if (this.focused) {
						//@ts-ignore
						x.material = selectedMaterial;
					} else {
						//@ts-ignore
						x.material = this.barrelMaterial;
					}
				}
				if (this.focused) {
					//@ts-ignore
					(<THREE.Mesh> x).material.opacity = 0.5;
					//@ts-ignore
					(<THREE.Mesh> x).material.transparent = true;
				} else {
					//@ts-ignore
					(<THREE.Mesh> x).material.opacity = 1;
					//@ts-ignore
					(<THREE.Mesh> x).material.transparent = true;
				}

				// if ((<THREE.Mesh> x).name === 'Head') {
				// }
			}
		});
	}

	preWave = 0.2;
	postWave = 1.1;
	uniforms = {
		hWave: {value: -this.preWave}
	};

	scanMaterial = new THREE.LineBasicMaterial({
		                                           color      : 0xa3e635,
		                                           depthTest  : false,
		                                           transparent: true,
		                                           opacity    : 0,
		                                           //@ts-ignore
		                                           onBeforeCompile: shader => {
			                                           shader.uniforms.hWave = this.uniforms.hWave;
			                                           shader.vertexShader = `
      varying float vPos;
      ${shader.vertexShader}
    `.replace(
					                                           `#include <begin_vertex>`,
					                                           `#include <begin_vertex>
        vPos = (modelMatrix * vec4(transformed, 1.0)).y;
      `
			                                           );
			                                           //console.log(shader.vertexShader)
			                                           shader.fragmentShader = `
      #define ss(a,b,c) smoothstep(a,b,c)
      uniform float hWave;
      varying float vPos;
      ${shader.fragmentShader}
    `.replace(
					                                           `vec4 diffuseColor = vec4( diffuse, opacity );`,
					                                           `
      float f = ss(hWave - ${this.postWave}, hWave, vPos) - ss(hWave, hWave + ${this.preWave}, vPos);
      f = clamp(f, 0., 1.);
      f *= (1. - opacity);
      vec4 diffuseColor = vec4( diffuse, opacity + f );`
			                                           );
		                                           }
	                                           });

	scanEffect() {
		if (this.scanModel.Scan) {
			console.log('SCANNING');
			this.uniforms.hWave.value = -this.preWave;
			gsap.to(this.uniforms.hWave, {
				duration: 3,
				value   : 10 + this.postWave
			});
			setTimeout(() => this.scanEffect(), 5000);
		}
	}

	protected readonly Math = Math;
}
