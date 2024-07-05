import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, QueryList, ViewChild, ViewChildren } from '@angular/core';
import * as THREE                                                                                                             from 'three';
import { DRACOLoaderService, NgxThreeModule, provideCSS3dRenderer, provideWebGLRenderer, ThMesh, ThObject3D, WEBGL_RENDERER } from 'ngx-three';
import { GLTF }                                                                                                               from 'three/examples/jsm/loaders/GLTFLoader';
import { gsap }                                                                                                                          from 'gsap';
import { UrlPipe } from '../laptop-iframe/url.pipe';




@Component({
	           selector       : 'app-iphone',
	           templateUrl    : './iphone.component.html',
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [ provideWebGLRenderer(), provideCSS3dRenderer() ],
	           standalone     : true,
	           imports: [ NgxThreeModule, UrlPipe ]

           })
export class IphoneComponent implements AfterViewInit {

	protected readonly THREE = THREE;
	protected webGlRenderer = inject(WEBGL_RENDERER);

	@ViewChild('iphone_1') iphone_0!: ThObject3D;
	@ViewChild('iphone_2') iphone_1!: ThObject3D;
	@ViewChild('iphone_3') iphone_2!: ThObject3D;
	@ViewChild('iphone_4') iphone_3!: ThObject3D;

	@ViewChild('placeholder') placeholder!: ThMesh;

	public hovered: boolean = false;

	public hoveredPosition: [x:number,y:number,z:number] = [0,0,0]
	public hoveredRotation: [x:number,y:number,z:number] = [0,Math.PI/4,0]


	public links: {
		link: string,
		hovered: boolean,
		position: [number,number,number],
		rotation: [number,number,number]
	}[] = [
		{
			link: 'https://www.wikipedia.org',
			hovered: false,
			position: [-1,-1,-2],
			rotation: [0, Math.PI/3, 0]
		},
		{
			link: 'https://www.wikipedia.org',
			hovered: false,
			position: [0,-1,-2],
			rotation: [0, Math.PI/3, 0]
		},
		{
			link: 'https://www.wikipedia.org',
			hovered: false,
			position: [1,-1,-2],
			rotation: [0, Math.PI/3, 0]
		},
		{
			link: 'https://www.wikipedia.org',
			hovered: false,
			position: [2,-1,-2],
			rotation: [0, Math.PI/3, 0]
		},
	];

	constructor(
			public dracoLoader: DRACOLoaderService,
	) {
		dracoLoader.setDecoderPath('https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/libs/draco/gltf/');
		// in this case we need to disable cors (should not be necessary if you host the decoder yourself)
		dracoLoader.setCrossOrigin('no-cors');
		this.webGlRenderer.domElement.style.pointerEvents = 'none';
		this.webGlRenderer.domElement.style.zIndex = '1';
		this.webGlRenderer.localClippingEnabled = true;
	}


	ngAfterViewInit() {

	}

	getMeshNames() {
		// this.iphone.objRef!.traverse(x => {
		// 	if ((<THREE.Mesh> x).isMesh) {
		// 		console.log(x.name);
		// 	}
		// });
	}

	clickPhone(obj: ThObject3D) {
		console.log('CLICKED PHONE')
		gsap.to(obj.objRef!.position, {
			duration: 0.5,
			x: 0,
			y: -1,
			z: 0
		})
	}

	hoverPhone(obj: ThObject3D) {
		gsap.to(obj.objRef!.position, {
			duration: 0.5,
			x: obj.objRef!.position.x - 0.25,
			y: -1,
			z: obj.objRef!.position.z + 0.25
		})
		// gsap.to(obj.objRef!.rotation, {
		// 	duration: 1,
		// 	x: 0,
		// 	y: Math.PI/4,
		// 	z: 0
		// })
	}

	leavePhone(obj: ThObject3D, index: number) {
		gsap.to(obj.objRef!.position, {
			duration: 0.5,
			x: this.links[index].position[0],
			y: -1,
			z: -2
		})
		// gsap.to(obj.objRef!.rotation, {
		// 	duration: 0.5,
		// 	x: 0,
		// 	y: Math.PI/3,
		// 	z: 0
		// })
	}

	getHoverPosition(num: number): [number,number,number] {
		return [num -2, 0, 0]
	}

	calcPhonePosition(factor: number): [number,number,number] {
		//4
		let size = this.links.length;
		return [
				size - factor,
				0,
				2
		]
	}

	protected readonly Math = Math;

}
