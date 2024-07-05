import { AfterViewInit, Component, ViewChild }                                                      from '@angular/core';
import * as THREE                                                                                                   from 'three';
import { NgxThreeModule, RaycasterEmitEvent, RenderState, ThCanvas, ThOrbitControls, ThPerspectiveCamera, ThScene } from 'ngx-three';
import { gsap }                                                                                                     from 'gsap';
import { BufferAttribute }                                                                          from 'three';




@Component({
	           selector   : 'app-force-directed-chart',
	           templateUrl: './force-directed-chart.component.html',
	           styleUrls  : [ './force-directed-chart.component.scss' ],
	           standalone     : true,
	           imports        : [ NgxThreeModule ]
           })
export class ForceDirectedChartComponent implements AfterViewInit {

	@ViewChild('canvas') canvas!: ThCanvas;

	@ViewChild('scene') scene!: ThScene;
	@ViewChild('camera') camera!: ThPerspectiveCamera;
	@ViewChild('controls') controls!: ThOrbitControls;

	outerSeeds: number = 50;
	innerSeeds: number = 20;

	geoemetry = new THREE.SphereGeometry(0.5, 8, 8);
	material = new THREE.MeshLambertMaterial({
		                                         color      : '#ffffff',
		                                         transparent: false,
		                                         opacity    : 0.8
	                                         });

	mesh = new THREE.InstancedMesh(this.geoemetry, this.material, this.outerSeeds + this.innerSeeds);

	time = new THREE.Clock();

	mouse = new THREE.Vector2(1, 1);
	selection = new THREE.Vector2(1, 1);
	raycaster = new THREE.Raycaster();

	focused: boolean = false;


	constructor() {
		this.buildChart();
	}

	lineMaterial = new THREE.LineBasicMaterial({vertexColors: true,  transparent: true, opacity: 0.8});
	lineBufferGeo = new THREE.BufferGeometry();

	lines?: THREE.LineSegments;

	focusedLineBufferGeo = new THREE.BufferGeometry();
	focusedLines?: THREE.LineSegments;

	vertices: any[] = [];
	startIds: any[][] = [];
	endIds: any[] = [];
	outerRadius = 10;

	ngAfterViewInit(): void {
		this.scene.fog = new THREE.Fog(0x000000, this.outerRadius, this.outerRadius * 5);
		this.scene.objRef!.add(this.mesh);
		this.time.start();
		this.scene.objRef!.add(this.lines!);

	}

	buildChart() {

		let dummy = new THREE.Object3D();
		let innerPhi,
		    innerTheta,
		    innerRadius: number;
		let outerPhi,
		    outerTheta: number;
		let vertColors: any[] = [];
		//outer sphere
		for (let i = 0; i < this.outerSeeds; i++) {
			outerPhi = 2 * Math.PI * Math.random();
			outerTheta = Math.acos(2 * Math.random() - 1);
			dummy.position.x = this.outerRadius * Math.sin(outerTheta) * Math.cos(outerPhi);
			dummy.position.y = this.outerRadius * Math.sin(outerTheta) * Math.sin(outerPhi);
			dummy.position.z = this.outerRadius * Math.cos(outerTheta);
			dummy.updateMatrix();
			this.mesh.setMatrixAt(i, dummy.matrix);
			this.mesh.setColorAt(i, new THREE.Color(0xffffff));

		}

		//inner sphere


		for (let i = this.outerSeeds; i < this.innerSeeds + this.outerSeeds; i++) {
			innerRadius = (this.outerRadius - 5) * Math.cbrt(Math.random());
			innerPhi = 2 * Math.PI * Math.random();
			innerTheta = Math.acos(2 * Math.random() - 1);
			dummy.position.x = innerRadius * Math.sin(innerTheta) * Math.cos(innerPhi);
			dummy.position.y = innerRadius * Math.sin(innerTheta) * Math.sin(innerPhi);
			dummy.position.z = innerRadius * Math.cos(innerTheta);
			dummy.updateMatrix();
			this.mesh.setMatrixAt(i, dummy.matrix);
			this.mesh.setColorAt(i, new THREE.Color(0x1e49e2));

			//create lines/ connections
			let x1 = dummy.position.x;
			let y1 = dummy.position.y;
			let z1 = dummy.position.z;

			let matrix = new THREE.Matrix4();
			let lineDummy = new THREE.Object3D();
			let num = Math.floor(Math.random() * 3);
			this.endIds.push(i);

			let tempStartIds: any[] = [];

			for (let j = 0; j < num; j++) {

				let outerIndex = Math.floor(Math.random() * this.outerSeeds);
				this.mesh.getMatrixAt(outerIndex, matrix);
				matrix.decompose(lineDummy.position, new THREE.Quaternion(), lineDummy.scale);

				let x2 = lineDummy.position.x;
				let y2 = lineDummy.position.y;
				let z2 = lineDummy.position.z;
				this.vertices.push(x1, y1, z1, x2, y2, z2);
				vertColors.push(0.12,0.29,0.89,1.0,1.0,1.0)
				tempStartIds.push(outerIndex);

			}
			this.startIds.push(tempStartIds);
		}

		let colors = new Float32Array(vertColors)

		this.lineBufferGeo.setAttribute('position', new THREE.Float32BufferAttribute(this.vertices, 3));
		this.lineBufferGeo.setAttribute('color', new BufferAttribute(colors,3));
		// this.lineBufferGeo.setAttribute('startIds', new THREE.Float32BufferAttribute(this.startIds, 1));
		// this.lineBufferGeo.setAttribute('endIds', new THREE.Float32BufferAttribute(this.endIds, 1));

		this.lines = new THREE.LineSegments(this.lineBufferGeo, this.lineMaterial);

		document.addEventListener('mousemove', (e) => this.onMouseMove(e));
		document.addEventListener('mousedown', (e) => this.onMouseDown(e));
		document.addEventListener('mouseup', (e) => this.onMouseUp(e));

	}

	onMouseMove(e: MouseEvent): void {
		e.preventDefault();

		let rect = this.canvas.elementRef.nativeElement.getBoundingClientRect();

		this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
		this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
	}

	onMouseDown(e: MouseEvent): void {
		e.preventDefault();
		this.selection = new THREE.Vector2(this.mouse.x, this.mouse.y);

	}

	onMouseUp(e: MouseEvent): void {

		e.preventDefault();

		this.raycaster.setFromCamera(this.selection, this.camera.objRef!);
		let intersection = this.raycaster.intersectObject(this.mesh);

		if (intersection.length > 0) {
			let instanceId = intersection[0].instanceId!;
			let matrix = new THREE.Matrix4();
			let dummy = new THREE.Object3D();
			this.mesh.getMatrixAt(instanceId, matrix);
			matrix.decompose(dummy.position, new THREE.Quaternion, dummy.scale);

			//add new meshes based off salection

			this.mesh.getColorAt(instanceId, this.color);

			if (!this.color.equals(new THREE.Color(0x00ff00)) && !this.focused) {
				this.addSelectedMeshes(instanceId);

				gsap.to(this.camera.objRef!.position, {
					x: dummy.position.x,
					y: dummy.position.y,
					z: dummy.position.z > 0 ? dummy.position.z + 2.5 : dummy.position.z - 2.5
				});
				this.mesh.setColorAt(instanceId, this.color.setHex(0x00ff00));
				this.focused = true;

				this.mesh.material.transparent = true;
				this.mesh.material.opacity = 0.2;
				this.mesh.material.needsUpdate = true;

				this.lineMaterial.opacity = 0.0;


			} else if (this.color.equals(new THREE.Color(0x00ff00)) && this.focused) {
				this.removeSelectedMeshes();
				this.mesh.setColorAt(instanceId, this.color.setHex(0xffffff));

				gsap.to(this.camera.objRef!.position, {
					x: 0,
					y: 2,
					z: this.outerRadius * 2
				});
				this.focused = false;
				this.mesh.material.transparent = true;
				this.mesh.material.opacity = 0.8;
				this.mesh.material.needsUpdate = true;

				this.lineMaterial.opacity = 0.8;

			}
			// this.mesh.set

			this.mesh.instanceColor!.needsUpdate = true;
		}
	}

	//END = INNER
	//START = OUTER
	addSelectedMeshes(outerInstanceId: number) {
		let matrix = new THREE.Matrix4();
		let dummy = new THREE.Object3D();

		let foundStartIndexes = this.startIds.filter(x => x.includes(outerInstanceId));
		if (foundStartIndexes && foundStartIndexes.length > 0) {
			foundStartIndexes.forEach(x => {
				let innerMatrix = new THREE.Matrix4();
				let innerDummy = new THREE.Object3D();
				let endIndex = this.endIds.indexOf(x);
				let posIndex = x.indexOf(outerInstanceId);

				this.mesh.getMatrixAt(endIndex, innerMatrix);
				innerMatrix.decompose(innerDummy.position, new THREE.Quaternion(), dummy.scale);
				let material = new THREE.MeshLambertMaterial({
					                                             transparent: false,
					                                             opacity    : 0.8,
					                                             color      : '#00ff00'
				                                             });
				let mesh = new THREE.Mesh(this.geoemetry, material);
				mesh.position.set(innerDummy.position.x, innerDummy.position.y, innerDummy.position.z);
				mesh.userData['selected'] = true;
				this.scene.objRef!.add(mesh);
			});

		}
		this.mesh.getMatrixAt(outerInstanceId, matrix);
		matrix.decompose(dummy.position, new THREE.Quaternion, dummy.scale);

		let material = new THREE.MeshLambertMaterial({
			                                             transparent: false,
			                                             opacity    : 0.8,
			                                             color      : '#00ff00'
		                                             });
		let mesh = new THREE.Mesh(this.geoemetry, material);
		mesh.position.set(dummy.position.x, dummy.position.y, dummy.position.z);
		mesh.userData['selected'] = true;
		this.scene.objRef!.add(mesh);
	}

	removeSelectedMeshes() {
		if (this.scene.objRef) {
			this.scene.objRef.traverse(x => {
				if (x.userData['selected']) {
					this.scene.objRef!.remove(x);
				}
			})
		}
	}

	color = new THREE.Color();

	beforeRender(state: RenderState) {
		let delta = this.time.getElapsedTime();
		let matrix = new THREE.Matrix4();
		let dummy = new THREE.Object3D();
		let outerDummy = new THREE.Object3D();

		let quart = new THREE.Quaternion();
		let angle: number;

		// for (let i = 0; i < this.outerSeeds; i++) {
		//
		// 	let centerOfRotation = new THREE.Vector3(0, 0, 0);
		// 	dummy.position.sub(centerOfRotation);
		// 	// Assuming the rotation center, replace with actual
		// 	dummy.position.sub(centerOfRotation);
		// 	this.mesh.getMatrixAt(i, matrix);
		// 	matrix.decompose(dummy.position, quart, dummy.scale);
		// 	dummy.rotation.setFromQuaternion(quart);
		//
		//
		// 	//logic for sphere position
		// 	angle = ((.001 * delta) % (2 * Math.PI));
		//
		// 	let rotationAxis = new THREE.Vector3(0,1,0);
		// 	let quart2 = new THREE.Quaternion().setFromAxisAngle(rotationAxis,angle);
		//
		// 	dummy.position.applyQuaternion(quart2);
		// 	dummy.position.normalize().multiplyScalar(this.outerRadius);
		// 	dummy.position.add(centerOfRotation);
		// 	this.mesh.setMatrixAt(i, dummy.matrix);
		//
		// 	// dummy.position.x = dummy.position.x * Math.cos(angle) - dummy.position.z * Math.sin(angle);
		// 	// dummy.position.z = dummy.position.z* Math.cos(angle) + dummy.position.x * Math.sin(angle);
		// 	console.log(dummy.position, 'LOOK')
		// 	dummy.updateMatrix();
		// 	// ensure the objects stay within the sphere
		// }

		this.mesh.instanceMatrix.needsUpdate = true;
	}

	protected readonly THREE = THREE;

}

//RAYCASTER LOGIC

