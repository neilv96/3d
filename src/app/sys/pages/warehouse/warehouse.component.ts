import { NgClass }                                                       from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule }                   from '@angular/forms';
import { MatDialog }                                                     from '@angular/material/dialog';
import { MatInput }                                                      from '@angular/material/input';
import { ChartDataset }                                                  from 'chart.js';
import * as THREE                                                        from 'three';
import { Mesh }                                                          from 'three';
import { OrbitControls }                                                 from 'three/examples/jsm/controls/OrbitControls';
import { TransformControls }                                             from 'three/examples/jsm/controls/TransformControls.js';
import { GLTFExporter }                                                  from 'three/examples/jsm/exporters/GLTFExporter';
import { GLTFLoader }                                                    from 'three/examples/jsm/loaders/GLTFLoader';
import { VRButton }                                                      from 'three/examples/jsm/webxr/VRButton';
import tinyColor                                                         from 'tinycolor2';
import { ChartComponent }                                from '../../lib/components/chart/chart.component';
import { GeneratorConfigIntf, OptimizerDialogComponent }             from './components/optimizer-dialog/optimizer-dialog.component';
import { CreateCustomObjectDialogComponent, CustomObjectConfigIntf } from './components/create-custom-object-dialog/create-custom-object-dialog.component';
import { WarehouseService }                                              from './services/warehouse.service';




export interface Item {
	name: string,
	dimensions: {
		width: number,
		height: number,
		depth: number
	}
	weight?: number;
}

interface SpaceIntf {
	totalArea: number,
	availableArea: number,
	occupiedArea: number,
	totalVolume: number,
	availableVolume: number,
	occupiedVolume: number
}

@Component({
	           selector   : 'app-warehouse',
	           templateUrl: './warehouse.component.html',
	           styleUrls  : [ './warehouse.component.scss' ],
	           imports    : [
		           NgClass,
		           MatInput,
		           ReactiveFormsModule,
		           ChartComponent
	           ],
	           standalone : true
	           // imports    : [ NgxThreeModule ]
           })
export class WarehouseComponent implements AfterViewInit {

	@ViewChild('container') container!: ElementRef;

	public canvasWidth = window.innerWidth;
	public canvasHeight = window.innerHeight;

	//gap between objects
	//stackable?
	//pre reqs before stackable?
	//

	moveForward = false;
	moveBackward = false;
	moveLeft = false;
	moveRight = false;

	scene: THREE.Scene = new THREE.Scene();
	camera: THREE.PerspectiveCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
	renderer!: THREE.WebGLRenderer;
	controls!: OrbitControls;
	transformControls!: TransformControls;

	newPallet: THREE.Object3D = new THREE.Object3D();
	pallet!: THREE.Object3D;
	planeMesh!: THREE.Mesh;
	containerMesh!: THREE.Mesh;
	containerBox!: THREE.Box3;
	restrictionMesh!: THREE.Mesh;
	mouseVector: THREE.Vector3 = new THREE.Vector3(0, 0, 0);
	mousePointer: THREE.Vector2 = new THREE.Vector2(1, 1);
	raycaster = new THREE.Raycaster();
	objectGroup: THREE.Group = new THREE.Group();
	restrictions: THREE.Box3[] = [];
	pallets: THREE.Object3D[] = [];

	palletSize!: THREE.Vector3;

	editing: boolean = false;
	adding: boolean = false;
	restricting: boolean = false;
	transformMode: 'translate' | 'rotate' | 'scale' = 'translate';
	content: any[] = [
		{type: 'Pallets'}
	];

	spaceData: SpaceIntf = {
		totalArea      : 0,
		availableArea  : 0,
		occupiedArea   : 0,
		totalVolume    : 0,
		availableVolume: 0,
		occupiedVolume : 0
	};

	customObjects: THREE.Mesh[] = [];

	objectFormGroup = new FormGroup({
		                                name  : new FormControl<string>('Custom_Object_1'),
		                                height: new FormControl<number>(1),
		                                width : new FormControl<number>(1),
		                                depth : new FormControl<number>(1)
	                                });

	newObject!: THREE.Object3D | THREE.Mesh;

	warehouseBox!: THREE.Box3;

	tempMaterial = new THREE.MeshStandardMaterial({
		                                              color      : 0x00ff00,
		                                              transparent: true,
		                                              opacity    : 0.5
	                                              });

	chartVolumeData: ChartDataset<any, any>[] = [];
	chartVolumeLabel: string[] = [ 'Volume' ];
	chartAreaData: ChartDataset<any, any>[] = [];
	chartAreaLabel: string[] = [ 'Area' ];

	address: string = 'Constitution Place, Level 9/1 Constitution Ave, Canberra ACT 2601';

	constructor(
			public dialog: MatDialog,
			public warehouseSvc: WarehouseService
	) {


		this.warehouseSvc.getCoordinates(this.address).subscribe(resp => {
			console.log('GOOGLE', resp)
		})
	}

	ngAfterViewInit() {
		this.init();
	}

	init() {
		this.createObjects();
		this.setupCamera();
		this.setupLights();

		// this.setupListeners(); -- use for 1st person controls
		this.startRendering();
	}

	setTransformControls(mode: 'translate' | 'rotate' | 'scale') {
		this.transformControls.mode = mode;
		this.transformMode = mode;
	}

	applyTransform() {
		this.transformControls.removeEventListener('dragging-changed', this.handleDraggingChange);
		this.transformControls.detach();
		this.restricting = false;
		let boundBox = new THREE.Box3().setFromObject(this.restrictionMesh);
		let size = boundBox.getSize(new THREE.Vector3());
		this.updateSpace(size);
		this.restrictions.push(boundBox);
	}

	creatingObject: boolean = false;

	createCustomObject(i: number) {

		this.newObject = this.customObjects[i].clone();
		//@ts-ignore
		this.newObject.material = this.tempMaterial;
		this.scene.add(this.newObject);
		this.adding = true;

	}

	createPallet() {
		this.newPallet.visible = true;
		this.newObject = this.newPallet;
		this.scene.add(this.newObject);
		this.adding = true;
	}

	createPathRestriction() {
		//center: THREE.Vector3, vLanes: number, hLanes: number, spaceBetweenHLanes: number, vLength: number, vWidth: number, hLength: number
		//TEMP INPUT VALUES
		let center = new THREE.Vector3(0, 0, 0);
		let vLanes: number = 1;
		let hLanes: number = 0;
		let spaceBetweenHLanes: number = 0;
		let dims = this.warehouseBox.getSize(new THREE.Vector3);
		let vLength: number = dims.z;
		let vWidth: number = 3;
		//////////

		let vLaneMeshes: THREE.Mesh[] = [];
		let vLaneBoxes: THREE.Box3[] = [];
		let totalWidth: number = 0;
		for (let i = 0; i < vLanes; i++) {
			let mesh = new THREE.Mesh(new THREE.BoxGeometry(vWidth, 1, vLength), new THREE.MeshBasicMaterial({
				                                                                                                 color      : 0xff0000,
				                                                                                                 transparent: true,
				                                                                                                 opacity    : 0.2
			                                                                                                 }));
			mesh.userData = {name: 'restriction'};
			let boundBox = new THREE.Box3().setFromObject(mesh);
			totalWidth += boundBox.getSize(new THREE.Vector3()).x;
			let geo = new THREE.EdgesGeometry(mesh.geometry);
			let mat = new THREE.LineBasicMaterial({color: 0xff0000});
			let wireframe = new THREE.LineSegments(geo, mat);
			mesh.add(wireframe);
			wireframe.raycast = () => {};
			wireframe.userData = {name: 'restriction'};
			vLaneMeshes.push(mesh);
			vLaneBoxes.push(boundBox);
		}

		let startPos = center.x - totalWidth / 2;

		for (let i = 0; i < vLaneMeshes.length; i++) {
			// assuming the mesh is a BoxGeometry. Replace with appropriate measure for other shapes.
			let meshWidth = vLaneBoxes[i].getSize(new THREE.Vector3()).x;

			startPos += meshWidth / 2; // because we want to position the center of the mesh
			vLaneMeshes[i].position.set(startPos, center.y, center.z);
			startPos += meshWidth / 2; // prepare for the next mesh
			this.objectGroup.add(vLaneMeshes[i]);
			this.restrictions.push(vLaneBoxes[i]);
		}

	}

	createRestriction() {
		this.restricting = true;
		this.transformControls = new TransformControls(this.camera, this.renderer.domElement);
		this.transformControls.mode = 'translate';

		this.restrictionMesh = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshBasicMaterial({
			                                                                                                  color      : 0xff0000,
			                                                                                                  transparent: true,
			                                                                                                  opacity    : 0.2
		                                                                                                  }));
		this.restrictionMesh.position.set(0, 1.3, 0);
		this.restrictionMesh.userData = {name: 'restriction'};

		this.transformControls.attach(this.restrictionMesh);
		let geo = new THREE.EdgesGeometry(this.restrictionMesh.geometry);
		let mat = new THREE.LineBasicMaterial({color: 0xff0000});
		let wireframe = new THREE.LineSegments(geo, mat);
		wireframe.raycast = () => {};
		wireframe.userData = {name: 'restriction'};
		this.restrictionMesh.add(wireframe);

		this.objectGroup.add(this.restrictionMesh);

		this.scene.add(this.transformControls);
		this.transformControls.addEventListener('dragging-changed', this.handleDraggingChange);
	}

	handleDraggingChange = (event: THREE.Event) => {
		this.controls.enabled = !event['value'];
	};

	calculateInitialSpace(area: THREE.Vector3) {

		let totalArea = +(area.x * area.z).toFixed(2);
		let totalVolume = +(area.x * area.y * area.z).toFixed(2);

		this.spaceData = {
			...this.spaceData,
			totalArea      : totalArea,
			availableArea  : totalArea,
			totalVolume    : totalVolume,
			availableVolume: totalVolume
		};

		this.updateCharts(this.spaceData);

	}

	updateSpace(area: THREE.Vector3, add: boolean = true, stacked?: boolean) {
		//calculate area

		let targetArea = +(area.x * area.z).toFixed(2);
		let targetVolume = +(area.x * area.y * area.z).toFixed(2);
		if (add) {

			let newAvailableAreaSpace = stacked ? this.spaceData.availableArea : +(this.spaceData.availableArea - targetArea).toFixed(2);
			let newOccupiedAreaSpace = stacked ? this.spaceData.occupiedArea : +(this.spaceData.occupiedArea + targetArea).toFixed(2);
			let newAvailableVolumeSpace = +(this.spaceData.availableVolume - targetVolume).toFixed(2);
			let newOccupiedVolumeSpace = +(this.spaceData.occupiedVolume + targetVolume).toFixed(2);
			this.spaceData = {
				...this.spaceData,
				availableArea  : newAvailableAreaSpace,
				occupiedArea   : newOccupiedAreaSpace,
				availableVolume: newAvailableVolumeSpace,
				occupiedVolume : newOccupiedVolumeSpace
			};
		}

		this.updateCharts(this.spaceData);

	}

	updateCharts(space: SpaceIntf) {
		const fill = (c: string): string => tinyColor(c).setAlpha(0.2).toRgbString();

		const hover = (c: string): string => tinyColor(c)
				.setAlpha(0.6)
				.toRgbString();

		this.chartAreaData = [
			{
				label                    : 'Occupied',
				data                     : [ space.occupiedArea ],
				backgroundColor          : '#f87171', //500
				hoverBackgroundColor     : hover('#ef4444'),
				borderColor              : '#ef4444',
				pointBackgroundColor     : fill('#ef4444'),
				pointBorderColor         : '#ef4444',
				hoverBorderColor         : '#ef4444',
				pointHoverBorderColor    : hover('#ef4444'),
				pointHoverBackgroundColor: hover('#ef4444'),
				borderWidth              : 1,
				pointRadius              : 0,
				pointHoverRadius         : 2,
				pointHitRadius           : 10,
				fill                     : true
			},
			{
				label                    : 'Available',
				data                     : [ space.availableArea ],
				backgroundColor          : '#bef264', //500
				hoverBackgroundColor     : hover('#84cc16'),
				borderColor              : '#84cc16',
				pointBackgroundColor     : fill('#84cc16'),
				pointBorderColor         : '#84cc16',
				hoverBorderColor         : '#84cc16',
				pointHoverBorderColor    : hover('#84cc16'),
				pointHoverBackgroundColor: hover('#84cc16'),
				borderWidth              : 1,
				pointRadius              : 0,
				pointHoverRadius         : 2,
				pointHitRadius           : 10,
				fill                     : true
			}
		];

		this.chartVolumeData = [
			{
				label                    : 'Occupied',
				data                     : [ space.occupiedVolume ],
				backgroundColor          : '#f87171', //500
				hoverBackgroundColor     : hover('#ef4444'),
				borderColor              : '#ef4444',
				pointBackgroundColor     : fill('#ef4444'),
				pointBorderColor         : '#ef4444',
				hoverBorderColor         : '#ef4444',
				pointHoverBorderColor    : hover('#ef4444'),
				pointHoverBackgroundColor: hover('#ef4444'),
				borderWidth              : 1,
				pointRadius              : 0,
				pointHoverRadius         : 2,
				pointHitRadius           : 10,
				fill                     : true
			},
			{
				label                    : 'Available',
				data                     : [ space.availableVolume ],
				backgroundColor          : '#bef264', //500
				hoverBackgroundColor     : hover('#84cc16'),
				borderColor              : '#84cc16',
				pointBackgroundColor     : fill('#84cc16'),
				pointBorderColor         : '#84cc16',
				hoverBorderColor         : '#84cc16',
				pointHoverBorderColor    : hover('#84cc16'),
				pointHoverBackgroundColor: hover('#84cc16'),
				borderWidth              : 1,
				pointRadius              : 0,
				pointHoverRadius         : 2,
				pointHitRadius           : 10,
				fill                     : true
			}
		];
	}

	createObjects() {
		const loader = new GLTFLoader;

		loader.load('assets/3d/warehouse/warehouse_new.glb', (gltf) => {

			gltf.scene.traverse(x => {
				if ((x as Mesh).isMesh) {

					//@ts-ignore
					x.material.side = THREE.DoubleSide;
				}
			});

			//calculate dimension of warehouse
			let boundBox = new THREE.Box3().setFromObject(gltf.scene);
			let size = boundBox.getSize(new THREE.Vector3());

			console.log('SIZE', size);
			let boxMesh = new THREE.Mesh(new THREE.BoxGeometry(size.x, 3, size.z), new THREE.MeshBasicMaterial({
				                                                                                                   side       : THREE.DoubleSide,
				                                                                                                   opacity    : 0,
				                                                                                                   transparent: true,
				                                                                                                   color      : new THREE.Color(0xff00ff)
			                                                                                                   }));
			boxMesh.position.set(0, 1.7, 0);
			this.containerMesh = boxMesh;
			this.containerBox = new THREE.Box3().setFromObject(boxMesh);
			this.scene.add(boxMesh);

			this.calculateInitialSpace(new THREE.Box3().setFromObject(boxMesh).getSize(new THREE.Vector3()));
			let targetScale: THREE.Vector3 = new THREE.Vector3(100, size.y, 150);
			let scale: THREE.Vector3 = new THREE.Vector3(targetScale.x / size.x, 1, targetScale.z / size.z);

			this.planeMesh = new THREE.Mesh(new THREE.PlaneGeometry(size.x, size.z), new THREE.MeshBasicMaterial({
				                                                                                                     side       : THREE.DoubleSide,
				                                                                                                     opacity    : 0,
				                                                                                                     transparent: true,
				                                                                                                     color      : new THREE.Color(0xff00ff)
			                                                                                                     }));
			this.planeMesh.position.set(0, 0, 0);
			this.planeMesh.rotation.set(Math.PI / 2, 0, 0);

			this.planeMesh.userData = {name: 'plane'};
			this.objectGroup.add(this.planeMesh);
			this.scene.add(this.objectGroup);

			gltf.scene.position.set(0, 3.64, 0);
			this.scene.add(gltf.scene);
			this.warehouseBox = new THREE.Box3().setFromObject(gltf.scene);

		});
		loader.load('assets/3d/warehouse/pallet.glb', (gltf) => {

			//@ts-ignore
			let otherTempMaterial = gltf.scene.children[0].material;
			let mesh = gltf.scene.children[0];
			mesh.position.set(0, 1, 0);
			mesh.scale.set(0.02, 0.02, 0.02);
			this.pallet = mesh;
			this.newPallet = mesh.clone();
			//@ts-ignore
			this.newPallet.material = this.tempMaterial;
			//@ts-ignore
			this.newPallet.material.needsUpdate = true;
			//@ts-ignore
			mesh.geometry.computeBoundingBox();
			let boundBox = new THREE.Box3().setFromObject(mesh);
			let height = boundBox.max.y - boundBox.min.y;
			this.pallet.userData['height'] = height;
			this.newPallet.userData['height'] = height;
			this.palletSize = boundBox.getSize(new THREE.Vector3());

		});
	}

	setupListeners() {
		const onKeyDown = (event: KeyboardEvent) => {
			switch (event.code) {

				case 'ArrowUp':
				case 'KeyW':
					this.moveForward = true;
					break;

				case 'ArrowLeft':
				case 'KeyA':
					this.moveLeft = true;
					break;

				case 'ArrowDown':
				case 'KeyS':
					this.moveBackward = true;
					break;

				case 'ArrowRight':
				case 'KeyD':
					this.moveRight = true;
					break;

			}

		};

		const onKeyUp = (event: KeyboardEvent) => {

			switch (event.code) {

				case 'ArrowUp':
				case 'KeyW':
					this.moveForward = false;
					break;

				case 'ArrowLeft':
				case 'KeyA':
					this.moveLeft = false;
					break;

				case 'ArrowDown':
				case 'KeyS':
					this.moveBackward = false;
					break;

				case 'ArrowRight':
				case 'KeyD':
					this.moveRight = false;
					break;
			}
		};
		document.addEventListener('keydown', onKeyDown);
		document.addEventListener('keyup', onKeyUp);

	}

	intersectsRestriction(box: THREE.Box3) {
		return this.restrictions.some(r => {
			return box.intersectsBox(r);
		});
	}

	getRestrictionIntersections(box: THREE.Box3) {
		let intersections: THREE.Box3[] = [];
		this.restrictions.forEach(r => {
			if (r.intersectsBox(box)) {
				intersections.push(box);
			}
		});
		return intersections;
	}

	containedWithin(box1: THREE.Box3, box2: THREE.Box3) {
		return box1.containsBox(box2);
	}

	openCustomObjectDialog() {
		let ref = this.dialog.open(CreateCustomObjectDialogComponent);
		ref.afterClosed().subscribe(result => {
			if (result) {
				console.log('RESULT', result)
				this.createCustomObjectType(result);
			}
		})
	}

	setupObjectWizard() {
		let ref = this.dialog.open(OptimizerDialogComponent, {
			data: {
				objects: this.customObjects
			}
		});
		ref.afterClosed().subscribe((result: GeneratorConfigIntf) => {

			if (result) {
				this.wiz(result);
			}
		});

	}

	wiz(config: GeneratorConfigIntf) {


		console.log('CONFIG', config);
		let toBeRemoved: THREE.Object3D<THREE.Event>[] = [];
		this.scene.traverse(x => {
			if (x.userData && x.userData['name'] && x.userData['name'] === 'pallet') {
				if (x.parent) {
					toBeRemoved.push(x);
				}
			}
		});

		//remove boxes from pallet counter and from scene
		toBeRemoved.forEach(x => {
			let index = this.pallets.findIndex(p => p.id === x.id);
			if (index != -1) {
				this.pallets.splice(index, 1);
			}
			if (x.parent) {
				x.parent.remove(x);
			}
		});

		let currentPosition: THREE.Vector3 = new THREE.Vector3(this.warehouseBox.min.x + this.palletSize.x, this.palletSize.y, this.warehouseBox.min.z + this.palletSize.z);
		let startingPosition: THREE.Vector3 = new THREE.Vector3(this.warehouseBox.min.x + this.palletSize.x, this.palletSize.y, this.warehouseBox.min.z + this.palletSize.z);
		let maxStackSize: number = 6;
		let currentStackSize: number = 0;
		let obj: THREE.Object3D;

		let unplacedObjectCount: number = 0;

		for (let i = 0; i < config.count; i++) {
			obj = this.pallet.clone();
			obj.userData = {name: 'pallet'};
			let objSize;
			if (currentStackSize != maxStackSize) {

				obj.position.copy(currentPosition);
				this.objectGroup.add(obj);
				this.pallets.push(obj);
				currentPosition.setY(currentPosition.y + this.palletSize.y);
				currentStackSize++;

				this.updateSpace(new THREE.Box3().setFromObject(obj).getSize(new THREE.Vector3()), true, i != 0);

			} else if (currentStackSize === maxStackSize) {
				//if stack size full, find the next viable spot to place next stack
				//consider restrictions and warehouse boundaries

				currentStackSize = 0;

				let tempPosition: THREE.Vector3 = currentPosition.clone();

				tempPosition.setX(currentPosition.x + this.palletSize.x + config.xPadding);
				tempPosition.setY(this.palletSize.y);

				let tempBoundBox = new THREE.Box3().setFromCenterAndSize(tempPosition, this.palletSize);

				let full: boolean = false;

				//loop until a legal position is found
				while (!this.containedWithin(this.warehouseBox, tempBoundBox) || this.intersectsRestriction(tempBoundBox)) {

					if (!this.containedWithin(this.warehouseBox, tempBoundBox)) {
						startingPosition.setZ(tempPosition.z + this.palletSize.z + config.zPadding);
						tempPosition = startingPosition.clone();
						tempBoundBox = new THREE.Box3().setFromCenterAndSize(tempPosition, this.palletSize);

					}
					if (this.intersectsRestriction(tempBoundBox)) {
						let boxes: THREE.Box3[] = this.getRestrictionIntersections(tempBoundBox);
						if (boxes.length > 0) {
							tempPosition.setX(boxes[0].max.x + 0.1);
							tempBoundBox = new THREE.Box3().setFromCenterAndSize(tempPosition, this.palletSize);
						}
					}

					//if warehouse is full
					if (tempBoundBox.max.z > this.warehouseBox.max.z) {
						full = true;
						unplacedObjectCount = config.count - i;
						i = config.count;
						break;
					}

				}

				if (!full) {
					currentPosition.copy(tempPosition);

					obj.position.copy(currentPosition);
					this.objectGroup.add(obj);
					this.pallets.push(obj);

					currentPosition.setY(currentPosition.y + this.palletSize.y);
					currentStackSize++;
					this.updateSpace(new THREE.Box3().setFromObject(obj).getSize(new THREE.Vector3()), true, false);

				}

			}
		}
	}

	@HostListener('document:mousemove', [ '$event' ])
	onMouseMove(e: MouseEvent) {

		if (this.editing && this.adding) {

			let newVector = new THREE.Vector2();
			this.mouseVector = new THREE.Vector3();
			this.mouseVector.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1, 0);
			newVector.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
			this.mousePointer = newVector;
			this.mouseVector.unproject(this.camera);
			this.mouseVector.sub(this.camera.position).normalize();
			let distance = -this.camera.position.z / this.mouseVector.z;
			// this.newPallet.position.copy(this.camera.position).add(this.mouseVector.multiplyScalar(distance));

			this.raycaster.setFromCamera(newVector, this.camera);
			let intersections = this.raycaster.intersectObject(this.objectGroup);
			if (intersections.length > 0) {

				this.newObject.visible = true;

				let intersectionPoint: THREE.Vector3 = new THREE.Vector3();
				if (intersections.length == 1) { //if only detecting floor/plane
					intersectionPoint.copy(intersections[0].point);
				} else if (intersections.length > 1) { //if detecting an object i.e potential stacking
					let restriction = intersections.find(x => x.object.userData['name'] == 'restriction');
					let pallet = intersections.find(x => x.object.userData['name'] == 'pallet');

					if (!restriction && pallet) {

						intersectionPoint.copy(pallet.object.position);
					} else if (restriction && !pallet) {
						intersectionPoint.copy(intersections[0].point);
					}
				}

				if (this.intersectsRestriction(new THREE.Box3().setFromObject(this.newObject))) {
					let plane = intersections.find(x => x.object.userData['name'] == 'plane');
					if (plane) {
						intersectionPoint.copy(plane.point);
					}
					//@ts-ignore
					this.newObject.material.color = new THREE.Color(0xff0000);
					this.newObject.position.copy(intersectionPoint);
					this.newObject.position.y += this.newObject.userData['height'];

				} else {
					//@ts-ignore
					this.newObject.material.color = new THREE.Color(0x00ff00);

					intersectionPoint.setY(intersectionPoint.y + (this.palletSize.y));
					this.newObject.position.copy(intersectionPoint);

				}

			} else {
				this.newObject.visible = false;
			}
		}

	}

	@HostListener('document:mouseup', [ '$event' ])
	onMouseUp() {
		if (this.editing && this.adding) {
			this.applyObject();
		}
	}

	applyObject() {
		let obj: THREE.Object3D;
		if (this.newObject.userData['customIndex'] !== undefined) {
			let i = this.newObject.userData['customIndex'];
			obj = this.customObjects[i].clone();
			//@ts-ignore
		} else {

			//@ts-ignore
			obj = this.pallet.clone();
			obj.userData = {name: 'pallet'};

		}
		obj.position.copy(this.newObject.position);
		this.objectGroup.add(obj);
		this.adding = false;
		this.newObject.visible = false;
		this.pallets.push(obj);
		let boundBox = new THREE.Box3().setFromObject(obj);
		let size = boundBox.getSize(new THREE.Vector3());

		let stacked: boolean = +(obj.position.y - (this.palletSize.y)).toFixed(2) !== 0;
		// let stacked: boolean = obj.position.y
		this.updateSpace(size, true, stacked);
	}

	setupLights() {
		let ambientLight = new THREE.AmbientLight(0xffffff, 10);
		let light = new THREE.PointLight(0xffffff, 20);
		let light2 = new THREE.PointLight(0xffffff, 20);
		let light3 = new THREE.PointLight(0xffffff, 20);

		light.position.set(0, 0, 0);
		light2.position.set(0, 0, 10);
		light3.position.set(0, 0, -10);

		this.scene.add(ambientLight);
		this.scene.add(light);
		this.scene.add(light2);
		this.scene.add(light3);

	}

	setupCamera() {
		this.camera.position.set(0, 2.5, 5);
		this.scene.add(this.camera);
	}

	startRendering() {
		// this.scene.background = new THREE.Color(0x09090b);
		this.renderer = new THREE.WebGLRenderer({
			                                        alpha    : true,
			                                        canvas   : this.container.nativeElement,
			                                        antialias: true
		                                        });

		this.renderer.outputColorSpace = THREE.SRGBColorSpace;
		this.renderer.setPixelRatio(window.devicePixelRatio);
		this.renderer.setSize(this.container.nativeElement.clientWidth, this.container.nativeElement.clientHeight);

		this.renderer.xr.enabled = true;
		document.body.appendChild(VRButton.createButton(this.renderer));
		// this.renderer.toneMappingExposure = 1;
		this.controls = new OrbitControls(this.camera, this.renderer.domElement);

		// this.controls.movementSpeed = 5;
		// this.controls.lookSpeed = 5;
		// this.controls = new OrbitControls(this.camera, this.renderer.domElement);
		// this.controls.target = new THREE.Vector3(0,1,1)
		// this.controls.enableDamping = true;
		// this.controls.update();

		let props: WarehouseComponent = this;

		props.renderer.setAnimationLoop(render);

		function render() {
			// requestAnimationFrame(render);
			// updateCamera();
			// props.controls.update();

			// props.controls.update(props.clock.getDelta());
			props.renderer.render(props.scene, props.camera);

		}

	}

	createCustomObjectType(config: CustomObjectConfigIntf) {


		let mesh = new THREE.Mesh(new THREE.BoxGeometry(config.width, config.height, config.depth), new THREE.MeshBasicMaterial({
			                                                                                                   color      : 0x0000ff,
			                                                                                                   transparent: true,
			                                                                                                   opacity    : 0.5
		                                                                                                   }));

		mesh.userData = {
			name       : config.name,
			customIndex: this.customObjects.length,
			height     : config.height
		};

		this.customObjects.push(mesh);

		this.creatingObject = false;

	}

	saveData() {

		const gltfExporter: GLTFExporter = new GLTFExporter();

		const options = {
			trs           : false,
			onlyVisible   : false,
			binary        : true,
			maxTextureSize: 4096
		};
		gltfExporter.parse(
				this.scene,
				function(result) {

					if (result instanceof ArrayBuffer) {

						saveArrayBuffer(result, 'scene' + new Date().toISOString() + '.glb');

					} else {

						const output = JSON.stringify(result, null, 2);
						saveString(output, 'scene.gltf');

					}

				},
				function(error) {

					console.log('An error happened during parsing', error);

				},
				options
		);

		function saveString(text: BlobPart, filename: string) {

			save(new Blob([ text ], {type: 'text/plain'}), filename);

		}

		function saveArrayBuffer(buffer: BlobPart, filename: string) {

			save(new Blob([ buffer ], {type: 'application/octet-stream'}), filename);

		}

		const link = document.createElement('a');
		link.style.display = 'none';
		document.body.appendChild(link);

		function save(blob: Blob | MediaSource, filename: string) {

			link.href = URL.createObjectURL(blob);
			link.download = filename;
			link.click();

		}

	}

	loadData(event: Event) {

		this.controls.dispose();
		const inputElement = event.target as HTMLInputElement;
		if (inputElement.files && inputElement.files.length > 0) {
			const reader = new FileReader();
			reader.readAsArrayBuffer(inputElement.files[0]);

			reader.onload = () => {
				const loader = new GLTFLoader;
				this.scene = new THREE.Scene();

				loader.parse(reader.result!, '', (gltf) => {
					this.scene.add(gltf.scene);
					this.setupLights();
					this.startRendering();
				});

			};
			//reader.onerror = error => reject(error);
		}

	}

}
