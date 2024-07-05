import { AfterViewInit, Component, ElementRef, inject, ViewChild }                                   from '@angular/core';
import { provideWebGLRenderer, ThCamera, ThObject3D, ThOrthographicCamera, ThScene, WEBGL_RENDERER } from 'ngx-three';
import * as THREE                                                                                    from 'three';
import { vertexShader }                                                                              from './shaders/vertex';
import { fragmentShader }                                                                            from './shaders/fragment';
import { GLTFLoader }                                                                                from 'three/examples/jsm/loaders/GLTFLoader';
import { Renderer }                                                                                  from 'three';
import { OrbitControls }                                                                             from 'three/examples/jsm/controls/OrbitControls';
import { GUI }                                                                                       from 'dat.gui';
import { gsap }                                                                                      from 'gsap';




@Component({
	           selector   : 'app-instanced-cubes',
	           templateUrl: './instanced-cubes.component.html',
	           standalone : true,
	           styleUrls  : [ './instanced-cubes.component.scss' ]
           })
export class InstancedCubesComponent implements AfterViewInit {

	@ViewChild('canvasContainer') canvasContainer!: ElementRef;

	frustumSize: number = window.innerHeight;
	width: number = window.innerWidth;
	height: number = window.innerHeight;
	aspect: number = this.width / this.height;

	public scene: THREE.Scene = new THREE.Scene();
	public renderer: THREE.WebGLRenderer = new THREE.WebGLRenderer();
	public controls!: OrbitControls;
	public camera: THREE.OrthographicCamera = new THREE.OrthographicCamera(this.frustumSize * this.aspect / -2, this.frustumSize * this.aspect / 2, this.frustumSize / 2, this.frustumSize / -2, -1000, 1000);
	public fboCamera: THREE.OrthographicCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);

	aoTexture: THREE.Texture = new THREE.TextureLoader().load('assets/textures/ao.png');

	size = 50;
	instances = this.size ** 2;

	w = 60;
	instanceUV = new Float32Array(this.instances * 2);

	physicalMaterial = new THREE.MeshPhysicalMaterial({
		                                                  roughness: .65
	                                                  });

	uniforms = {
		uTime           : {value: 0},
		uFBO            : {value: null},
		aoMap           : {value: this.aoTexture},
		light_color     : {value: new THREE.Color('#ffe9e9')},
		ramp_color_one  : {value: new THREE.Color('#737373')},
		ramp_color_two  : {value: new THREE.Color('#525252')},
		ramp_color_three: {value: new THREE.Color('#404040')},
		ramp_color_four : {value: new THREE.Color('#262626')},
		raisePos        : {value: 0}
	};

	//GREY
	// '500': '#737373'
	// '600': '#525252'
	// '700': '#404040'
	// '800': '#262626'

	//STONE/
	// '#292524'
	// '#44403c'
	// '#57534e'
	// '#78716c'

	// '500': '#78716c'
	// '600': '#57534e'
	// '700': '#44403c'
	// '800': '#292524'

	gltfLoader = new GLTFLoader();
	mouse = new THREE.Vector2(1, 1);
	selection = new THREE.Vector2(1, 1);
	raycaster = new THREE.Raycaster();

	constructor() {
		this.renderer.setSize(this.width, this.height);
		this.addObjects();
		this.setupFBO();
		this.addLights();
		this.initGUI();

	}

	ngAfterViewInit() {
		this.startRendering();
	}

	fboMaterial = new THREE.ShaderMaterial({
		                                       uniforms      : {
			                                       uProgress: {value: 0},
			                                       uFBO     : {value: new THREE.TextureLoader().load('assets/textures/fbo.png')},
			                                       uState1  : {value: new THREE.TextureLoader().load('assets/textures/state1.png')},
			                                       uState2  : {value: new THREE.TextureLoader().load('assets/textures/map.png')}

		                                       },
		                                       vertexShader  : vertexShader,
		                                       fragmentShader: fragmentShader,
		                                       side          : THREE.DoubleSide
	                                       });
	fboGeo = new THREE.PlaneGeometry(2, 2);
	fboMesh = new THREE.Mesh(this.fboGeo, this.fboMaterial);
	fboScene = new THREE.Scene();

	fbo = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight);

	instancedMesh?: THREE.InstancedMesh;

	setupFBO() {
		this.fboScene.add(this.fboMesh);
	}

	addLights() {
		const light = new THREE.AmbientLight(0xFFFFFF, 1);

		let spotlight = new THREE.SpotLight(0xffe9e9);
		spotlight.position.set(-80, 300, -80);
		let target = new THREE.Object3D();
		target.position.set(0, -80, 200);
		spotlight.target = target;
		spotlight.intensity = 100;
		spotlight.angle = 1;
		spotlight.penumbra = 1.5;
		spotlight.decay = 0.7;
		spotlight.distance = 3000;

		this.scene.add(light);
		this.scene.add(spotlight);

	}

	addObjects() {

		this.aoTexture.flipY = false;
		this.physicalMaterial.map = this.aoTexture;
		this.physicalMaterial.aoMap = this.aoTexture;
		this.physicalMaterial.aoMapIntensity = 0.75;

		this.camera.position.set(2, 2, 2);

		// let debug = new THREE.Mesh(new THREE.PlaneGeometry(100,100), new THREE.MeshBasicMaterial({map: this.fbo.texture}) )
		//
		// debug.position.y = 100;
		// this.scene.add(debug);
		this.physicalMaterial.onBeforeCompile = (shader) => {
			shader.uniforms = Object.assign(shader.uniforms, this.uniforms);
			shader.vertexShader = shader.vertexShader.replace(
					'#include <common>',
					`
							uniform sampler2D uFBO;
							uniform float uTime;
							uniform vec3 light_color;
							uniform vec3 ramp_color_one;
							uniform vec3 ramp_color_two;
							uniform vec3 ramp_color_three;
							uniform vec3 ramp_color_four;
							uniform float raisePos;
							attribute vec2 instanceUV;
							varying float vHeight;
							varying float vHeightUV;
							
					`
			);

			shader.vertexShader = shader.vertexShader.replace(
					'#include <begin_vertex>',
					`
							#include <begin_vertex>
							vHeightUV = clamp(position.y*2.,0.,1.);
							vec4 transition = texture2D(uFBO, instanceUV);
							transformed *=(transition.g);
							transformed.y += transition.r*100.;

							
							
							
							vHeight = transformed.y;
							 
					`
			);

			shader.fragmentShader = shader.fragmentShader.replace(
					'#include <common>',
					`
							#include <common>
							uniform vec3 light_color;
							uniform float uTime;
							uniform vec3 ramp_color_one;
							uniform vec3 ramp_color_two;
							uniform vec3 ramp_color_three;
							uniform vec3 ramp_color_four;	
							varying float vHeight;
							varying float vHeightUV;
					`
			);

			shader.fragmentShader = shader.fragmentShader.replace(
					'#include <color_fragment>',
					`#include <color_fragment>

					vec3 highlight = mix(ramp_color_three, ramp_color_four, vHeightUV);
					diffuseColor.rgb = ramp_color_two;
					diffuseColor.rgb = mix(diffuseColor.rgb, ramp_color_three, vHeightUV);
					diffuseColor.rgb = mix(diffuseColor.rgb, highlight, clamp(vHeight/10. -3., 0., 1.));
					
`
			);

		};

		this.gltfLoader.load('assets/3d/bar.glb', (gltf) => {
			let model = gltf.scene.children[0];
			// @ts-ignore
			model.material = this.physicalMaterial;
			// @ts-ignore
			let geo = model.geometry;
			geo.scale(40, 40, 40);

			this.instancedMesh = new THREE.InstancedMesh(geo, this.physicalMaterial, this.instances);

			let dummy = new THREE.Object3D();
			for (let i = 0; i < this.size; i++) {
				for (let j = 0; j < this.size; j++) {

					this.instanceUV.set([ i / this.size, j / this.size ], (i * this.size + j) * 2);

					dummy.position.set(
							this.w * (i - this.size / 2),
							0,
							this.w * (j - this.size / 2)
					);
					dummy.updateMatrix();
					this.instancedMesh.setMatrixAt(i * this.size + j, dummy.matrix);
				}
			}
			geo.setAttribute('instanceUV', new THREE.InstancedBufferAttribute(this.instanceUV, 2));

			this.scene.add(this.instancedMesh);
		});


		let textureLoader = new THREE.TextureLoader();
		let lightMap = textureLoader.load('assets/textures/Bus_Stop_lightmap.jpg');
		let aoMap = textureLoader.load('assets/textures/Bus_Stop_Bake1_PBR_Ambient Occlusion.jpg');
		let alphaMap = textureLoader.load('assets/textures/Bus_Stop_PBR_Alpha.jpg');
		this.gltfLoader.load('assets/3d/low_poly_city.glb', (gltf) => {

			// this.object = gltf.scene;
			gltf.scene.traverse(x => {
				if (x.name === 'Bus_Stop_Baked') {
					console.log('HELLO FOUND IT', x)
					//@ts-ignore
					x.material.emissiveMap = null;
					//@ts-ignore
					x.material.map = null;
					//@ts-ignore
					x.material.aoMap = aoMap;
					//@ts-ignore
					x.material.color = new THREE.Color('#808080');
					console.log('herro')
				}
			})

			gltf.scene.scale.set(150, 150, 150);
			gltf.scene.position.setY(25);
			gltf.scene.rotation.set(0, -Math.PI, 0);

			this.scene.add(gltf.scene);
			console.log('HERRO', gltf.scene);

		});
	}

	gui = new GUI();

	initGUI() {

		this.gui.add(this.fboMaterial.uniforms['uProgress'], 'value', 0, 1);
		// @ts-ignore
		this.gui.add(this.uniforms['uTime'], 'value', 0, 1);
		this.gui.add(this.uniforms['raisePos'], 'value', 0, 8);

		let obj = {add: () => this.raiseCenter()};
		this.gui.add(obj, 'add');

		// gui.add(this.animateTank, 'add');
		// gui.add(this.scanModel, 'scan');

	}

	swapWorld() {

	}

	startRendering() {

		// this.circuitMaterial.uniforms.uTime.value =
		this.renderer = new THREE.WebGLRenderer({
			                                        alpha : true, //set background as none
			                                        canvas: this.canvasContainer.nativeElement
		                                        });

		this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		this.renderer.setSize(this.canvasContainer.nativeElement.clientWidth, this.canvasContainer.nativeElement.clientHeight);
		this.renderer.setClearColor('#171717', 1);
		//1c1917
		//set controls to allow user to drag and adjust camera position
		this.controls = new OrbitControls(this.camera, this.renderer.domElement);
		//flag which enables the auto rotate
		this.controls.enableDamping = true;

		this.controls.target.set(0, 0, 0);
		this.controls.update();
		document.addEventListener('mousemove', (e) => this.onMouseMove(e));
		document.addEventListener('mousedown', (e) => this.onMouseDown(e));
		document.addEventListener('mouseup', (e) => this.onMouseUp(e));

		//expose service props to allow render() function to access
		let component: InstancedCubesComponent = this;

		(function render() {
			requestAnimationFrame(render);

			component.renderer.setRenderTarget(component.fbo);
			component.renderer.render(component.fboScene, component.fboCamera);

			component.renderer.setRenderTarget(null);
			// @ts-ignore
			component.uniforms.uFBO.value = component.fbo.texture;
			component.renderer.render(component.scene, component.camera);

		}());

	}

	onMouseDown(e: MouseEvent) {
		e.preventDefault();
	}

	onMouseUp(e: MouseEvent) {
		e.preventDefault();

		this.raycaster.setFromCamera(this.selection, this.camera);
		let intersection = this.raycaster.intersectObject(this.instancedMesh!);

		if (intersection.length > 0) {
			console.log(intersection[0]);
		}
	}

	onMouseMove(e: MouseEvent) {
		e.preventDefault();
		let rect = this.canvasContainer.nativeElement.getBoundingClientRect();
		this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
		this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
	}

	raiseCenter() {
		let centerIndex = this.size / 2;

		const indexes: number[] = [ 1173, 1174, 1175, 1176, 1177, 1223, 1224, 1225, 1226, 1227, 1273, 1274, 1275, 1276, 1277, 1323, 1324, 1325, 1326, 1327, 1373, 1374, 1375, 1376, 1377 ];

		this.scene.traverse(x => {
			// @ts-ignore
			if (x.isInstancedMesh) {
				indexes.forEach(i => {
					let matrix = new THREE.Matrix4();
					let dummy = new THREE.Object3D();

					// @ts-ignore
					x.getMatrixAt(i, matrix);
					matrix.decompose(dummy.position, new THREE.Quaternion(), dummy.scale);

					let val = {val: 0};
					gsap.fromTo(val, {val: 0}, {
						val     : 1,
						onUpdate: () => {
						dummy.position.setY(-25 * val.val);
						dummy.updateMatrix();
						// @ts-ignore
						x.setMatrixAt(i, dummy.matrix);
							// @ts-ignore

							x.instanceMatrix.needsUpdate = true;

						}
					});
					// dummy.updateMatrix();
					// // @ts-ignore
					// x.setMatrixAt(i, dummy.matrix);
				});

				// @ts-ignore
				// @ts-ignore
			}
		});
	}

}
