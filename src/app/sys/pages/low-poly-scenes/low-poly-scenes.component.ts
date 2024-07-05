import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import * as THREE                                          from 'three';
import { OrbitControls }                                   from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader }                                      from 'three/examples/jsm/loaders/GLTFLoader';




@Component({
	           selector   : 'app-low-poly-scenes',
	           templateUrl: './low-poly-scenes.component.html',
	           standalone : true,
	           styleUrls  : [ './low-poly-scenes.component.scss' ]
           })
export class LowPolyScenesComponent implements AfterViewInit {

	@ViewChild('container') container!: ElementRef;

	frustumSize: number = window.innerHeight;
	width: number = window.innerWidth;
	height: number = window.innerHeight;
	aspect: number = this.width / this.height;
	public scene: THREE.Scene = new THREE.Scene();
	public camera: THREE.OrthographicCamera = new THREE.OrthographicCamera(this.frustumSize * this.aspect / -2, this.frustumSize * this.aspect / 2, this.frustumSize / 2, this.frustumSize / -2, -1000, 10000);
	// public camera!: THREE.PerspectiveCamera;
	public renderer!: THREE.WebGLRenderer;
	public controls!: OrbitControls;

	ngAfterViewInit() {
		this.init();
	}

	init() {
		this.createObjects();
		this.setupCamera();
		this.setupLights();
		this.startRendering();
	}

	createObjects() {
		const loader = new GLTFLoader;

		loader.load('assets/3d/low_poly_army.glb', (gltf) => {

			gltf.scene.scale.set(150, 150, 150);
			gltf.scene.position.setY(25);

			this.scene.add(gltf.scene);

		}, (xhr) => {
			console.log((xhr.loaded / xhr.total * 100) + '% loaded');
		});

		loader.load('assets/3d/low_poly_city.glb', (gltf) => {

			// this.object = gltf.scene;

			gltf.scene.scale.set(150, 150, 150);

			gltf.scene.position.set(-500, 0, 0);

			this.scene.add(gltf.scene);

		});

		let positions: any[] = [  [ -500, -500 ], [ 0, -500 ], [-1000, -500], [0, -1000], [-500, -1000], [-1000, -1000], [-1000, 0] ];
		let group = new THREE.Group();
		for (let i = 0; i < positions.length; i++) {
			let mesh = new THREE.Mesh(new THREE.BoxGeometry(1.93, 1.93, 0.3), new THREE.MeshPhysicalMaterial({color: 'grey'}));
			mesh.position.set(positions[i][0], 25, positions[i][1]);
			mesh.rotation.set(Math.PI / 2, 0, 0);
			mesh.scale.set(150, 150, 150);

			group.add(mesh);
		}
		this.scene.add(group);

		//cube

		// let geo = new THREE.BoxGeometry(1,1,1);
		// let mat = new THREE.MeshLambertMaterial({color: '#6840fd', side: THREE.DoubleSide});
		// let mesh = new THREE.Mesh(geo, mat);
		// mesh.rotation.set(0, Math.PI/4, 0);
		// mesh.position.set(0.5,0,0)
	}

	setupCamera() {
		// this.camera = new THREE.PerspectiveCamera(25, this.aspect, 0.1, 100);
		this.camera.position.set(0.1, 0.1, 0.1);
		this.scene.add(this.camera);
	}

	setupLights() {
		let ambientLight = new THREE.AmbientLight(0xffffff, 2);
		let light = new THREE.SpotLight(0xffffff, 10);
		let focus = new THREE.Object3D();
		focus.position.set(0, 0, 0);
		light.position.set(0, 10, 0);
		light.target = focus;
		this.scene.add(ambientLight);
		this.scene.add(light);

	}

	startRendering() {
		this.scene.background = new THREE.Color(0x09090b);
		this.renderer = new THREE.WebGLRenderer({
			                                        alpha    : true,
			                                        canvas   : this.container.nativeElement,
			                                        antialias: true
		                                        });

		this.renderer.outputColorSpace = THREE.SRGBColorSpace;
		this.renderer.setPixelRatio(window.devicePixelRatio);
		this.renderer.setSize(this.container.nativeElement.clientWidth, this.container.nativeElement.clientHeight);

		// this.renderer.toneMappingExposure = 1;
		this.controls = new OrbitControls(this.camera, this.renderer.domElement);
		this.controls.update();

		let props: LowPolyScenesComponent = this;

		(function render() {
			requestAnimationFrame(render);
			props.controls.update();
			props.renderer.render(props.scene, props.camera);
		}());
	}
}
