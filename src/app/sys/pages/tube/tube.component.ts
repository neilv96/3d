import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import * as THREE                                          from 'three';
import { OrbitControls }                                   from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader }                                      from 'three/examples/jsm/loaders/GLTFLoader';
import { Mesh }                                            from 'three';
import { coords }                                          from './coords';




@Component({
	           selector   : 'app-tube',
	           templateUrl: './tube.component.html',
	           standalone : true,
	           styleUrls  : [ './tube.component.scss' ]
           })
export class TubeComponent implements AfterViewInit {

	@ViewChild('container') container!: ElementRef;

	frustumSize: number = window.innerHeight;
	width: number = window.innerWidth;
	height: number = window.innerHeight;
	aspect: number = this.width / this.height;
	public scene: THREE.Scene = new THREE.Scene();
	public camera: THREE.PerspectiveCamera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.01, 10);
	public renderer!: THREE.WebGLRenderer;
	public controls!: OrbitControls;

	public clock = new THREE.Clock();
	cameraLight: THREE.PointLight = new THREE.PointLight(0x880808, 1);

	tubeMesh?: THREE.Mesh<THREE.TubeGeometry, THREE.MeshPhysicalMaterial>;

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

		loader.load('assets/3d/tube.glb', (gltf) => {

			gltf.scene.scale.set(5, 5, 5);
			gltf.scene.traverse(x => {
				if ((x as Mesh).isMesh) {
					console.log(x);
					//@ts-ignore
					x.material.side = THREE.DoubleSide;
				}
			});
			// this.scene.add(gltf.scene);
		});

		this.createCurveFromPoints();
	}

	setupCamera() {
		this.camera.position.set(0,4,5)
		this.camera.lookAt(0,1.5,0)

		this.scene.add(this.camera);
	}



	setupLights() {
		let ambientLight = new THREE.AmbientLight(0xffffff, 1000);
		let light = new THREE.SpotLight(0xffffff, 10);
		light.position.set(0, 10, 0);
		this.scene.add(ambientLight);
		this.scene.add(light);
		this.scene.add(this.cameraLight);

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

		let props: TubeComponent = this;

		function updateCamera() {
			const time = props.clock.getElapsedTime();

			const step = 100;
			const t = (time % step) / step;
			const t2 = ((time + 0.5) % step) / step;
			console.log(t,t2);

			const pos = props.tubeMesh!.geometry.parameters.path.getPointAt(t);
			const pos2 = props.tubeMesh!.geometry.parameters.path.getPointAt(t2);


			// Create an intermediate vector, and position it `lookAheadFactor` of the way from pos to pos2
			props.camera.lookAt(pos2);
			props.camera.position.copy(pos);
			props.cameraLight.position.copy(pos);

		}
		render();

		function render() {
			requestAnimationFrame(render);
			updateCamera();

			// props.controls.update();
			props.renderer.render(props.scene, props.camera);

		}

	}

	createCurveFromPoints() {

		let points: THREE.Vector3[] = [];


		for (let i = 0; i < coords.length; i += 3) {
			const x = coords[i].x;
			const y = coords[i].y;
			const z =  coords[i].z;
			points.push(new THREE.Vector3(x, y, z));
		}

		// Create a CatmullRomCurve3 using the points array
		const curve = new THREE.CatmullRomCurve3(points);

		curve.closed = true;

		let curveGeo = new THREE.TubeGeometry(curve, 100, 0.1, 8, curve.closed)
		let curveMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.5, side: THREE.DoubleSide, visible: true });
		this.tubeMesh = new THREE.Mesh(curveGeo, curveMat);
		// this.tubeMesh.scale.set(5,5,5)

		this.scene.add(this.tubeMesh);
	}

}
