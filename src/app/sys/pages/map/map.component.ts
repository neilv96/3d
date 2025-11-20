import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { GoogleMap }                                       from '@angular/google-maps';
import * as THREE                                          from 'three';
import { OrbitControls }                                   from 'three/examples/jsm/controls/OrbitControls';
import { ThreeJSOverlayView } from "@googlemaps/three";
import { GLTFLoader }                                      from 'three/examples/jsm/loaders/GLTFLoader';
import { Mesh }                                            from 'three';



@Component({
  selector: 'app-map',
  standalone: true,
	           imports: [
		           GoogleMap
	           ],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent implements AfterViewInit {

	@ViewChild('googleMap') googleMap!: ElementRef<GoogleMap>;



	public scene: THREE.Scene = new THREE.Scene();
	public camera: THREE.PerspectiveCamera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.01, 10);
	public controls!: OrbitControls;
	ambientLight: THREE.AmbientLight = new THREE.AmbientLight(0xffffff, 0.75);

	styles: Record<string, google.maps.MapTypeStyle[]> = {
		default: [],
		hide: [
			{
				featureType: "poi.business",
				stylers: [{ visibility: "off" }],
			},
			{
				featureType: "transit",
				elementType: "labels.icon",
				stylers: [{ visibility: "off" }],
			},
		],
	};

	options: google.maps.MapOptions = {
		center: {lat: -33.868009, lng: 151.211158},
		zoom: 20,
		mapId: '8965a74e8ab6bb30',
		tilt: 50,
		//@ts-ignore
		styles: this.styles['hide'],
		//@ts-ignore
	};



	constructor() {



	}



	ngAfterViewInit(): void {
		setTimeout(() => {
			this.init3d();
		}, 1000)
	}

	init3d() {


		this.scene.add(this.ambientLight);

		let mesh = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), new THREE.MeshBasicMaterial({color: 'red'}))
		// this.scene.add(mesh);

		let loader = new GLTFLoader();
		loader.load('assets/3d/human.glb', (gltf) => {
			gltf.scene.scale.set(0.5,0.5,0.5)
			gltf.scene.rotateX(Math.PI/2)

			let person1 = gltf.scene.clone();
			let person2 = gltf.scene.clone();
			let person3 = gltf.scene.clone();
			let person4 = gltf.scene.clone();

			person1.position.set(-5,15,0)
			person2.position.set(-4,15,0)
			person3.position.set(-6,15,0)
			person1.rotateY(Math.PI/2)
			person2.rotateY(Math.PI/2)
			person3.rotateY(Math.PI/2)
			person4.rotateY(-Math.PI)

			person4.traverse(x => {
				if ((x as Mesh).isMesh) {
					//@ts-ignore
					x.material = new THREE.MeshBasicMaterial({color: 'red'})
				}
			})


			person4.position.set(3,0,0)

			this.scene.add(person1);
			this.scene.add(person2);
			this.scene.add(person3);
			this.scene.add(person4);



		})




		//@ts-ignore
		new ThreeJSOverlayView({
			                       //@ts-ignore
			                       map: this.googleMap.googleMap,
			                       scene: this.scene,
			                       //@ts-ignore
			                       anchor: {...this.options.center, altitude: 0},

		                       });
	}

	toggleMarkers() {

	};



}
