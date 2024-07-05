import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import * as THREE                                          from 'three';
import { gsap }                                                                                                                              from 'gsap';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

@Component({
	           selector   : 'app-cube-scene',
	           templateUrl: './cube-scene.component.html',
	           standalone : true,
	           styleUrls  : [ './cube-scene.component.scss' ]
           })
export class CubeSceneComponent implements AfterViewInit {

	@ViewChild('container') container!: ElementRef;


	public scene: THREE.Scene = new THREE.Scene();
	public camera!: THREE.PerspectiveCamera;
	public renderer!: THREE.WebGLRenderer;
	public controls!: OrbitControls;

	public readonly aspect = window.innerWidth / window.innerHeight;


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
		//cube

		let geo = new THREE.BoxGeometry(1,1,1);
		let mat = new THREE.MeshLambertMaterial({color: '#6840fd', side: THREE.DoubleSide});
		let mesh = new THREE.Mesh(geo, mat);
		mesh.rotation.set(0, Math.PI/4, 0);
		mesh.position.set(0.5,0,0)
		this.scene.add(mesh);
	}

	setupCamera() {
		this.camera = new THREE.PerspectiveCamera(25, this.aspect, 0.1, 100);
		this.camera.position.set(0,2,-7);
		this.scene.add(this.camera);
	}

	setupLights() {
		let ambientLight = new THREE.AmbientLight(0xffffff, 1);
		let light = new THREE.SpotLight(0xffffff, 10);
		let focus = new THREE.Object3D();
		focus.position.set(0.5,0,0);
		light.position.set(-1,2,3);
		light.target = focus;
		this.scene.add(ambientLight);
		this.scene.add(light);

	}

	startRendering() {
		this.scene.background = new THREE.Color(0x030817);
		this.renderer = new THREE.WebGLRenderer({
			                                        alpha : true,
			                                        canvas: this.container.nativeElement,
			                                        antialias: true
		                                        });

		this.renderer.outputColorSpace = THREE.SRGBColorSpace;
		this.renderer.setPixelRatio(window.devicePixelRatio);
		this.renderer.setSize(this.container.nativeElement.clientWidth, this.container.nativeElement.clientHeight);

		// this.renderer.toneMappingExposure = 1;
		this.controls = new OrbitControls(this.camera, this.renderer.domElement);
		this.controls.update();

		let props: CubeSceneComponent = this;

		(function render() {
			requestAnimationFrame(render);
			props.controls.update();
			props.renderer.render(props.scene, props.camera);
		}());
	}

}
