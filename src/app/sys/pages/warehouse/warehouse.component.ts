import { Component, HostListener, inject, OnInit, ViewChild }                                                                           from '@angular/core';
import { CanvasTexture, Color, Mesh, PerspectiveCamera, Scene }                                                                                         from 'three';
import { GLTFLoaderService, NgxThreeModule, provideWebGLRenderer, RaycasterEmitEvent, ThCamera, ThCanvas, ThObject3D, ThScene, ThView, WEBGL_RENDERER } from 'ngx-three';
import * as THREE                                                                                                                                       from 'three';
import { GLTF }                                                                                                                         from 'three/examples/jsm/loaders/GLTFLoader';




export interface Item {
	name: string,
	dimensions: {
		width: number,
		height: number,
		depth: number
	}
	weight?: number;
}

@Component({
	           selector   : 'app-warehouse',
	           templateUrl: './warehouse.component.html',
	           styleUrls  : [ './warehouse.component.scss' ],
	           providers  : [ provideWebGLRenderer({antialias: true}) ],
	           standalone : true,
	           imports    : [ NgxThreeModule ]
           })
export class WarehouseComponent implements OnInit {

	@ViewChild('scene') scene!: ThScene;
	@ViewChild('canvas', {static: true}) canvas!: ThCanvas;
	@ViewChild('thView') thView!: ThView;
	@ViewChild('camera') camera!: ThCamera;
	@ViewChild('sheet') sheet!: ThObject3D;
	@ViewChild('pallet') pallet!: ThObject3D;

	protected webGlRenderer = inject(WEBGL_RENDERER);

	public canvasWidth = window.innerWidth;
	public canvasHeight = window.innerHeight;
	public views = [
		{
			left        : 0,
			bottom      : 0,
			width       : 0.5,
			height      : 1.0,
			background  : new THREE.Color(30, 70, 100),
			eye         : [ 0, 5, 10 ],
			up          : [ 0, 0, 0 ],
			fov         : 75,
			controls    : true,
			updateCamera: (camera: PerspectiveCamera, scene: Scene) => {
				this.updateSize();
				camera.position.x += this.mouseX * 0.05;
				camera.position.x = Math.max(Math.min(camera.position.x, 2000), -2000);
				camera.lookAt(scene.position);
				camera.updateProjectionMatrix();
			}
		},
		{
			left      : 0.5,
			bottom    : 0.5,
			width     : 0.5,
			height    : 0.5,
			background: new Color(50, 255, 100),
			eye       : [ 0, 10, 0 ],
			up        : [ 0, 0, 0 ],
			fov       : 45,
			controls  : false,

			updateCamera: (camera: PerspectiveCamera, _scene: Scene) => {
				this.updateSize();
				camera.position.x -= this.mouseX * 0.05;
				camera.position.x = Math.max(Math.min(camera.position.x, 2000), -2000);
				camera.lookAt(0, 0, 0);
				camera.updateProjectionMatrix();
			}
		}
	];

	items: Item[] = [
		// {
		// 	name      : 'Pallet',
		// 	dimensions: {
		// 		height: 0,
		// 		width : 0,
		// 		depth : 0
		// 	}
		// },
		// {
		// 	name      : 'Sheet',
		// 	dimensions: {
		// 		height: 0,
		// 		width : 0,
		// 		depth : 0
		// 	}
		// }
	];

	//gap between objects
	//stackable?
	//pre reqs before stackable?
	//

	addMode: {
		pallet: boolean,
		sheet: boolean
	} = {
		pallet: false,
		sheet : false
	};
	public mouseX = 0;
	public mouseY = 0;
	public worldMouseX = 0;
	public worldMouseY = 0;
	public worldMouseZ = 0;

	public shadowTexture?: CanvasTexture;

	constructor(
			private gltfLoaderSvc: GLTFLoaderService
	) {
		this.webGlRenderer.domElement.style.pointerEvents = 'none';
		this.webGlRenderer.domElement.style.zIndex = '0';
		this.webGlRenderer.localClippingEnabled = false;
	}

	ngOnInit(): void {
		if (!this.canvas || !this.canvas.rendererCanvas) {
			return;
		}
		this.shadowTexture = new CanvasTexture(this.canvas.rendererCanvas);
	}

	onSheetLoad() {
		let boundingBox = new THREE.Box3().setFromObject(this.sheet.objRef!);
		let size = new THREE.Vector3;
		boundingBox.getSize(size);
		this.items.push(
				{
					name      : 'Sheet',
					dimensions: {
						height: Number(size.y.toFixed(2)),
						width : Number(size.x.toFixed(2)),
						depth : Number(size.z.toFixed(2))
					}
				}
		)
		this.sheet.objRef!.traverse(x => {
			if ((x as Mesh).isMesh) {
				//@ts-ignore
				(<THREE.Mesh> x).material.opacity = 0.2;
				//@ts-ignore
				(<THREE.Mesh> x).material.transparent = true;
			}
		});
	}

	onPalletLoad() {
		let boundingBox = new THREE.Box3().setFromObject(this.pallet.objRef!);
		let size = new THREE.Vector3;
		boundingBox.getSize(size);
		this.items.push(
				{
					name      : 'Pallet',
					dimensions: {
						height: Number(size.y.toFixed(2)),
						width : Number(size.x.toFixed(2)),
						depth : Number(size.z.toFixed(2))
					}
				}
		)
		this.pallet.objRef!.traverse(x => {
			if ((x as Mesh).isMesh) {
				//@ts-ignore
				(<THREE.Mesh> x).material.opacity = 0.2;
				//@ts-ignore
				(<THREE.Mesh> x).material.transparent = true;
			}
		});
	}

	beforeSceneRender() {
	}

	selectedObject: string = '';
	async addSheet(event: MouseEvent, obj: 'pallet' | 'sheet') {
		event.stopPropagation();
		this.selectedObject = obj;
		if (obj === 'pallet') {
			this.addMode.pallet = true;
			this.addMode.sheet = false;

		}
		if (obj === 'sheet') {
			this.addMode.sheet = true;
			this.addMode.pallet = false;

		}

	}

	public updateSize() {
		if (!this.canvas || !this.canvas.rendererCanvas) {
			return;
		}

		this.canvasWidth = this.canvas.rendererCanvas.width;
		this.canvasHeight = this.canvas.rendererCanvas.height;
	}

	beforePalletRender() {
		let vector = new THREE.Vector3(this.mouseX, this.mouseY, 0);
		vector.unproject(this.camera.objRef!);

		if (this.addMode.sheet) {
			let dir = vector.sub(this.camera.objRef!.position).normalize();
			let distance = -this.camera.objRef!.position.z / dir.z;
			let pos = this.camera.objRef!.position.clone().add(dir.multiplyScalar(distance));
			this.sheet.objRef!.position.set(pos.x, 0, pos.y);
		}

		if (this.addMode.pallet) {
			let dir = vector.sub(this.camera.objRef!.position).normalize();
			let distance = -this.camera.objRef!.position.z / dir.z;
			let pos = this.camera.objRef!.position.clone().add(dir.multiplyScalar(distance));
			this.pallet.objRef!.position.set(pos.x, 0, pos.y);
		}

	}

	@HostListener('document:mousemove', [ '$event' ])
	public onMouseMove(e: MouseEvent) {
		this.mouseX = ((e.clientX + (0.25 * this.canvasWidth)) / window.innerWidth) * 2 - 1;
		this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;

		// if (!this.canvas || !this.canvas.rendererCanvas) {
		// 	return;
		// }
		// if (this.addMode.sheet || this.addMode.pallet) {
		// 	const rect = this.canvas.rendererCanvas.getBoundingClientRect();
		// 	// let x = ((e.clientX + (0.25 * this.canvasWidth) )/ window.innerWidth) * 2 - 1;
		// 	// let y = ((e.clientY) / window.innerHeight) * 2 + 1;
		// 	this.mouseX = ((e.clientX + (0.25 * this.canvasWidth)) / window.innerWidth) * 2 - 1;
		// 	this.mouseY = -((e.clientY) / window.innerHeight) * 2 + 1;
		//
		// 	let vector = new THREE.Vector3(this.mouseX, this.mouseY, 0.5);
		// 	vector.unproject(this.camera.objRef!);
		// 	var dir = vector.sub(this.camera.objRef!.position).normalize();
		// 	var distance = -this.camera.objRef!.position.z / dir.z;
		// 	var pos = this.camera.objRef!.position.clone().add(dir.multiplyScalar(distance));
		// 	this.worldMouseX = pos.x;
		// 	this.worldMouseY = pos.y;
		// 	this.worldMouseZ = pos.z;
		// 	if (this.addMode.sheet) this.sheet.objRef!.position.set(pos.x, pos.y, pos.z);
		// 	if (this.addMode.pallet) this.pallet.objRef!.position.set(pos.x, pos.y, pos.z);
		//
		// }
	}

	@HostListener('document:click', [ '$event' ])
	public onMouseClick(e: MouseEvent) {
		console.log('CLICKED', e);
		if (!this.canvas || !this.canvas.rendererCanvas) {
			return;
		}
		if (this.addMode.sheet || this.addMode.pallet) {
			if (this.addMode.sheet) {
				this.createSheet().then(result => {
					if (result) {
						result.scene.traverse(x => {
						});
						result.scene.scale.set(0.025, 0.025, 0.025);
						const {x,y,z} = this.sheet.objRef!.position;
						result.scene.position.set(x,y,z);
						this.scene.objRef!.add(result.scene);
						console.log('ADDED IT TO THE SHIZZZ');
						this.addMode.sheet = false;
					}
				});
			}

		}
	}

	async createSheet() {
		return await this.gltfLoaderSvc.load('assets/3d/warehouse/metal_sheet.glb');
	}
}
