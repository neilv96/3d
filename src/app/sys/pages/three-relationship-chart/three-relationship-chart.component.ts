import { AfterViewInit, Component, Input, OnInit, ViewChild }                                                                                 from '@angular/core';
import { NgClass, NgStyle }                                                                                                                   from '@angular/common';
import { DataStorageService }                                                                                                                 from './utils/data-storage.service';
import { ControlSubIntf, ObligationBaseIntf, ObligationDbType }                                                                               from './utils/data.models';
import { gsap }                                                                                                                               from 'gsap';
import { NgxThreeModule, provideCSS2dRenderer, provideWebGLRenderer, ThCanvas, ThCSS2DObject, ThOrbitControls, ThPerspectiveCamera, ThScene } from 'ngx-three';
import * as THREE                                                                                                                             from 'three';
import { BufferAttribute }                                                                                                                    from 'three';


 interface ChordDataIntf {
	obligations: ObligationChordIntf[];
	controls: ControlChordIntf[];
}

 interface ObligationChordIntf {
	name: string;
	area: string,
	statementFullCoverage: boolean,
	values: {
		id: string,
		color: string,
		local: boolean,
	}[];
	type: 'ctrl' | 'obl';
}

 interface ControlChordIntf {
	name: string;
	areas: string[];
	values: {
		id: string,
		color: string
	}[];
	type: 'ctrl' | 'obl';
}

interface TooltipControlIntf extends ControlSubIntf {
	position: {
		x: number,
		y: number,
		z: number
	};
}

@Component({
	           selector   : 'app-three-relationship-chart',
	           standalone : true,
	           imports    : [ NgxThreeModule, NgStyle, NgClass ],
	           providers  : [
		           provideWebGLRenderer({antialias: true}),
		           provideCSS2dRenderer()
	           ],
	           templateUrl: './three-relationship-chart.component.html',
	           styleUrl   : './three-relationship-chart.component.scss'
           })
export class ThreeRelationshipChartComponent implements OnInit, AfterViewInit {

	@ViewChild('canvas') canvas!: ThCanvas;
	@ViewChild('scene') scene!: ThScene;
	@ViewChild('camera') camera!: ThPerspectiveCamera;
	@ViewChild('controls') controls!: ThOrbitControls;
	@ViewChild('tooltip') tooltip!: ThCSS2DObject;

	@Input() data!: ChordDataIntf;

	outerRadius = 20;
	geoemetry = new THREE.SphereGeometry(0.5, 32, 32);

	material = new THREE.MeshLambertMaterial({
		                                         color      : '#ffffff',
		                                         transparent: false,
		                                         opacity    : 0.8,
		                                         side       : THREE.DoubleSide
	                                         });

	mesh!: THREE.InstancedMesh<THREE.SphereGeometry, THREE.MeshLambertMaterial>;

	borderGeo = new THREE.SphereGeometry(0.6, 32, 32);
	focusedBorderGeo = new THREE.SphereGeometry(0.7, 32, 32);
	borderMaterial = new THREE.MeshBasicMaterial({
		                                             color: 'white',
		                                             side : THREE.BackSide
	                                             });
	borderMesh!: THREE.InstancedMesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;

	outerSeeds = 0;
	innerSeeds = 0;

	lineBufferGeo = new THREE.BufferGeometry();
	lineOptions = {
		lineWidth      : 0.1,
		transparent    : false,
		opacity        : 0.5,
		side           : THREE.DoubleSide,
		sizeAttenuation: true

	};
	// @ts-ignore

	lineMaterial = new THREE.LineBasicMaterial({
		                                           vertexColors   : true,
		                                           transparent    : true,
		                                           opacity        : 0.8,
		                                           alphaToCoverage: true,

		                                           linewidth: 4,
		                                           // @ts-ignore

		                                           onBeforeCompile: shader => {
			                                           shader.vertexShader = `
      ${shader.vertexShader}
    `.replace(`uniform float linewidth;`, `attribute float linewidth;`);
		                                           }
	                                           });

	lines?: THREE.LineSegments;

	focusedLineMaterial = new THREE.LineBasicMaterial({
		                                                  vertexColors: true,
		                                                  transparent : true,
		                                                  opacity     : 0.8,
		                                                  linewidth   : 4
	                                                  });
	focusedLineBufferGeo = new THREE.BufferGeometry();
	focusedLines?: THREE.LineSegments;
	focusedSphereGeometry = new THREE.SphereGeometry(0.6, 32, 32);

	vertices: any[] = [];

	mouse = new THREE.Vector2(1, 1);
	selection = new THREE.Vector2(1, 1);
	raycaster = new THREE.Raycaster();

	obligationInstanceData: ObligationDbType = {};
	controlInstanceData: Record<number, ControlSubIntf> = {};

	relationshipIndexes: Record<number, number[]> = {};
	tooltipData: ObligationBaseIntf = {} as ObligationBaseIntf;
	tooltipControlData: TooltipControlIntf[] = [];
	obligationSelected = false;

	time: {
		value: number
	} = {value: 0};

	lastCameraPosition: THREE.Vector3 = new THREE.Vector3(0, 0, 0);
	autoRotate = true;

	tooltipOpacity: {
		value: number
	} = {value: 0};
	tooltipPosition: THREE.Vector3 = new THREE.Vector3(0, 0, 0);

	constructor(
			public dataStorageSvc: DataStorageService
	) {
		this.dataStorageSvc.obligationDb.subscribe(payload => {
			if (payload) {
				const oSeeds = Object.keys(payload).length;
				let iSeeds = 0;
				Object.keys(payload).forEach(key => {
					if (payload.hasOwnProperty(key) && payload[key].controls) {
						iSeeds += payload[key].controls.length;
					}
				});
				this.outerSeeds = oSeeds;
				this.innerSeeds = iSeeds;
				this.mesh = new THREE.InstancedMesh(this.geoemetry, this.material, oSeeds + iSeeds);
				this.borderMesh = new THREE.InstancedMesh(this.borderGeo, this.borderMaterial, oSeeds + iSeeds);
				this.buildChart(payload);
			}
		});
	}

	ngOnInit() {

	}

	ngAfterViewInit(): void {
		this.scene.fog = new THREE.Fog(0xcbd5e1, this.outerRadius, this.outerRadius * 3);
		// this.time.start();

		setTimeout(() => {
			this.scene.objRef!.add(this.mesh);
			this.scene.objRef!.add(this.borderMesh);
			// this.scene.objRef!.add(this.meshLine!);
			this.scene.objRef!.add(this.lines!);

			this.introAnimate();
		}, 1000);
	}

	introAnimate() {
		gsap.to(this.mesh.scale, {
			x       : 1,
			y       : 1,
			z       : 1,
			ease    : 'back.out(3)',
			duration: 1
		});
		gsap.to(this.borderMesh.scale, {
			x       : 1,
			y       : 1,
			z       : 1,
			ease    : 'back.out(3)',
			duration: 1
		});
		gsap.to(this.lines!.scale, {
			x       : 1,
			y       : 1,
			z       : 1,
			ease    : 'back.out(3)',
			duration: 1
		});
		// gsap.to(this.meshLine!.scale, {
		// 	x: 1,
		// 	y: 1,
		// 	z: 1,
		// 	ease: "back.out(3)",
		// 	duration: 1
		// })
	}

	buildChart(data: ObligationDbType) {
		const dummy = new THREE.Object3D();
		const innerDummy = new THREE.Object3D();
		let innerPhi,
		    innerTheta,
		    innerRadius: number;
		let outerPhi: number;
		let outerTheta: number;
		const vertColors: any[] = [];
		const lineWidths: any[] = [];

		let instanceCount = 0;
		let outerInstanceCount = 0;

		Object.keys(data).forEach((key, oblIndex) => {
			outerPhi = 2 * Math.PI * Math.random();
			outerTheta = Math.acos(2 * Math.random() - 1);
			dummy.position.x = this.outerRadius * Math.sin(outerTheta) * Math.cos(outerPhi);
			dummy.position.y = this.outerRadius * Math.sin(outerTheta) * Math.sin(outerPhi);
			dummy.position.z = this.outerRadius * Math.cos(outerTheta);
			this.obligationInstanceData[instanceCount] = data[key];
			dummy.updateMatrix();
			this.mesh.setMatrixAt(instanceCount, dummy.matrix);
			this.mesh.setColorAt(instanceCount, new THREE.Color(0x4b6ee8));
			instanceCount++;
			const x1 = dummy.position.x;
			const y1 = dummy.position.y;
			const z1 = dummy.position.z;

			const innerIndexes: number[] = [];
			const numberOfControls = data[key].controls.length;

			const ctrlPositions = getEvenCirclePositions(numberOfControls);

			function getEvenCirclePositions(length: number, radius = 0.2) {

				const theta = 2 * Math.PI / length;
				// Angle between each element
				const positions = [];
				for (let i = 0; i < length; i++) {
					const angle = i * theta;
					const x = radius * Math.cos(angle);
					const y = radius * Math.sin(angle);
					positions.push({
						               x,
						               y
					               });
				}
				return positions;
			}

			data[key].controls.forEach((control, ctrlIndex) => {

				function sphericalToCartesian({
					                              radius,
					                              theta,
					                              phi
				                              }: {
					radius: number,
					theta: number,
					phi: number
				}): {
					x: number,
					y: number,
					z: number
				} {
					return {
						x: radius * Math.sin(theta) * Math.cos(phi),
						y: radius * Math.sin(theta) * Math.sin(phi),
						z: radius * Math.cos(theta)
					};
				}

				const psi = (2 * Math.PI * ctrlIndex) / numberOfControls;
				innerRadius = (this.outerRadius / 2);

				innerTheta = outerTheta + ctrlPositions[ctrlIndex].x;
				innerPhi = outerPhi + ctrlPositions[ctrlIndex].y;
				// innerTheta = outerTheta;
				// innerPhi = outerPhi;
				const innerPoint = sphericalToCartesian({
					                                      radius: innerRadius,
					                                      theta : innerTheta,
					                                      phi   : innerPhi
				                                      });
				innerDummy.position.x = innerPoint.x;
				innerDummy.position.y = innerPoint.y;
				innerDummy.position.z = innerPoint.z;

				innerDummy.updateMatrix();
				this.mesh.setMatrixAt(instanceCount, innerDummy.matrix);
				this.controlInstanceData[instanceCount] = data[key].controls[ctrlIndex];

				const meshColor = new THREE.Color(control.linkageStrength == 3 ? 0x84cc16 : control.linkageStrength == 2 ? 0xf59e0b : control.linkageStrength == 1 ? 0xf43f5e : 0x6b7280);
				const meshColorHex = control.linkageStrength == 3 ? '84cc16' : control.linkageStrength == 2 ? 'f59e0b' : control.linkageStrength == 1 ? 'f43f5e' : '6b7280';

				this.mesh.setColorAt(instanceCount, meshColor);
				innerIndexes.push(instanceCount);
				instanceCount++;

				const x2 = innerDummy.position.x;
				const y2 = innerDummy.position.y;
				const z2 = innerDummy.position.z;
				this.vertices.push(x1, y1, z1, x2, y2, z2);
				const normalizedRgb = this.hexToRgb(meshColorHex);
				const blueRgb = this.hexToRgb('4b6ee8');
				vertColors.push(blueRgb!.r, blueRgb!.g, blueRgb!.b, normalizedRgb!.r, normalizedRgb!.g, normalizedRgb!.b);
				lineWidths.push(4);
			});
			this.relationshipIndexes[outerInstanceCount] = innerIndexes;
			outerInstanceCount = instanceCount;
		});

		const colors = new Float32Array(vertColors);

		this.lineBufferGeo.setAttribute('position', new THREE.Float32BufferAttribute(this.vertices, 3));
		this.lineBufferGeo.setAttribute('color', new BufferAttribute(colors, 3));
		this.lineBufferGeo.setAttribute('linewidth', new THREE.InstancedBufferAttribute(new Float32Array(lineWidths), 1));
		this.lines = new THREE.LineSegments(this.lineBufferGeo, this.lineMaterial);

		document.addEventListener('mousemove', (e) => this.onMouseMove(e));
		document.addEventListener('mousedown', (e) => this.onMouseDown(e));
		document.addEventListener('mouseup', (e) => this.onMouseUp(e));

		this.addBorders();

		this.lines.scale.set(0.1, 0.1, 0.1);
		this.mesh.scale.set(0.01, 0.01, 0.01);
		// this.scene.objRef!.add(this.mesh);
	}

	addBorders() {
		const dummy = new THREE.Object3D();
		const matrix = new THREE.Matrix4();

		for (let i = 0; i < this.innerSeeds + this.outerSeeds; i++) {
			this.mesh.getMatrixAt(i, matrix);
			matrix.decompose(dummy.position, new THREE.Quaternion, dummy.scale);
			this.borderMesh.setMatrixAt(i, matrix);
		}
		this.borderMesh.scale.set(0.01, 0.01, 0.01);

		// this.scene.objRef!.add(this.borderMesh);

	}

	onMouseMove(e: MouseEvent): void {
		e.preventDefault();

		const rect = this.canvas.elementRef.nativeElement.getBoundingClientRect();

		this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
		this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

		this.raycaster.setFromCamera(this.mouse, this.camera.objRef!);
		const intersection = this.raycaster.intersectObject(this.mesh);

		if (intersection.length > 0 && !this.obligationSelected) {
			const instanceId = intersection[1].instanceId!;
			const matrix = new THREE.Matrix4();
			const dummy = new THREE.Object3D();
			this.mesh.getMatrixAt(instanceId, matrix);

			matrix.decompose(dummy.position, new THREE.Quaternion, dummy.scale);

			this.tooltipPosition.set(dummy.position.x, dummy.position.y, dummy.position.z);

			this.tooltipOpacity = {
				...this.tooltipOpacity,
				value: 1
			};

			this.tooltipData = this.obligationInstanceData[instanceId];
		} else {
			if (!this.obligationSelected) {
				this.tooltipOpacity = {
					...this.tooltipOpacity,
					value: 0
				};
				this.tooltipData = {} as ObligationBaseIntf;
			}

		}
	}

	onMouseDown(e: MouseEvent): void {
		e.preventDefault();
		this.selection = new THREE.Vector2(this.mouse.x, this.mouse.y);

	}

	color = new THREE.Color();

	onMouseUp(e: MouseEvent): void {
		e.preventDefault();
		e.stopImmediatePropagation();

		this.raycaster.setFromCamera(this.selection, this.camera.objRef!);
		const intersection = this.raycaster.intersectObject(this.mesh);

		if (intersection.length > 0) {
			const instanceId = intersection[1].instanceId!;
			const matrix = new THREE.Matrix4();
			const dummy = new THREE.Object3D();
			this.mesh.getMatrixAt(instanceId, matrix);

			matrix.decompose(dummy.position, new THREE.Quaternion, dummy.scale);

			this.tooltipPosition.set(dummy.position.x, dummy.position.y, dummy.position.z);

			this.tooltipOpacity = {
				...this.tooltipOpacity,
				value: 1
			};

			//add new meshes based off salection
			this.tooltipData = this.obligationInstanceData[instanceId];

			this.mesh.getColorAt(instanceId, this.color);

			if (!this.obligationSelected) {
				this.autoRotate = false;

				this.lastCameraPosition = new THREE.Vector3(this.camera.objRef!.position.x,
				                                            this.camera.objRef!.position.y,
				                                            this.camera.objRef!.position.z);
				this.addSelectedMeshes(instanceId);

				this.obligationSelected = true;

				this.mesh.material.transparent = true;
				this.mesh.material.opacity = 0.1;
				this.mesh.material.needsUpdate = true;
				this.lineMaterial.opacity = 0.0;

			} else if (this.obligationSelected) {
				this.autoRotate = true;

				this.removeSelectedMeshes();
				this.tooltipControlData = [];
				gsap.to(this.controls.objRef!.target, {
					x: 0,
					y: 0,
					z: 0
				});
				gsap.to(this.camera.objRef!.position, {
					x: this.lastCameraPosition.x,
					y: this.lastCameraPosition.y,
					z: this.lastCameraPosition.z
				});
				this.obligationSelected = false;
				this.mesh.material.transparent = true;
				this.mesh.material.opacity = 0.8;
				this.mesh.material.needsUpdate = true;
				this.lineMaterial.opacity = 0.8;
			}
			this.mesh.instanceColor!.needsUpdate = true;
		}
	}

	addSelectedMeshes(outerInstanceId: number) {
		const matrix = new THREE.Matrix4();
		const dummy = new THREE.Object3D();
		const lineVertices: any[] = [];
		const vertColors: any[] = [];

		//add outer sphere mesh
		this.mesh.getMatrixAt(outerInstanceId, matrix);
		matrix.decompose(dummy.position, new THREE.Quaternion, dummy.scale);
		const material = new THREE.MeshLambertMaterial({
			                                             transparent: false,
			                                             opacity    : 0.8,
			                                             color      : '#4b6ee8',
			                                             side       : THREE.DoubleSide
		                                             });
		const mesh = new THREE.Mesh(this.focusedSphereGeometry, material);
		const borderMesh = new THREE.Mesh(this.focusedBorderGeo, this.borderMaterial);
		mesh.position.set(dummy.position.x, dummy.position.y, dummy.position.z);
		borderMesh.position.set(dummy.position.x, dummy.position.y, dummy.position.z);

		mesh.userData['selected'] = true;
		borderMesh.userData['selected'] = true;

		this.scene.objRef!.add(mesh);
		this.scene.objRef!.add(borderMesh);

		const x1 = dummy.position.x;
		const y1 = dummy.position.y;
		const z1 = dummy.position.z;

		//add inner sphere meshes
		const innerIndexes = this.relationshipIndexes[outerInstanceId];
		if (innerIndexes && innerIndexes.length > 0) {

			let totalCoords = new THREE.Vector3(0, 0, 0);
			innerIndexes.forEach(innerIndex => {

				const innerDummy = new THREE.Object3D();

				this.mesh.getMatrixAt(innerIndex, matrix);
				matrix.decompose(innerDummy.position, new THREE.Quaternion, innerDummy.scale);

				const controlData = this.controlInstanceData[innerIndex];
				const meshColorHex = controlData.linkageStrength == 3 ? '#84cc16' : controlData.linkageStrength == 2 ? '#f59e0b' : controlData.linkageStrength == 1 ? '#f43f5e' : '#6b7280';

				const material = new THREE.MeshLambertMaterial({
					                                             transparent: false,
					                                             opacity    : 0.8,
					                                             color      : meshColorHex,
					                                             side       : THREE.DoubleSide
				                                             });
				const mesh = new THREE.Mesh(this.geoemetry, material);
				mesh.position.set(innerDummy.position.x, innerDummy.position.y, innerDummy.position.z);
				mesh.userData['selected'] = true;

				this.scene.objRef!.add(mesh);
				this.tooltipControlData.push({
					                             ...controlData,
					                             position: innerDummy.position
				                             });

				totalCoords.add(innerDummy.position);
				const x2 = innerDummy.position.x;
				const y2 = innerDummy.position.y;
				const z2 = innerDummy.position.z;
				lineVertices.push(x1, y1, z1, x2, y2, z2);
				const normalizedRgb = this.hexToRgb(meshColorHex);
				const blueRgb = this.hexToRgb('4b6ee8');
				vertColors.push(blueRgb!.r, blueRgb!.g, blueRgb!.b, normalizedRgb!.r, normalizedRgb!.g, normalizedRgb!.b);
				vertColors.push(1, 1, 1, 1, 1, 1);

			});

			totalCoords = totalCoords.divideScalar(innerIndexes.length);

			gsap.to(this.controls.objRef!.target, {
				x: totalCoords.x,
				y: totalCoords.y,
				z: totalCoords.z
			});
			gsap.to(this.camera.objRef!.position, {
				x: dummy.position.x > 0 ? dummy.position.x + 2.5 : dummy.position.x - 2.5,
				y: dummy.position.y > 0 ? dummy.position.y + 2.5 : dummy.position.y - 2.5,
				z: dummy.position.z > 0 ? dummy.position.z + 2.5 : dummy.position.z - 2.5
			});

			const colors = new Float32Array(vertColors);

			this.focusedLineBufferGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVertices, 3));
			this.focusedLineBufferGeo.setAttribute('color', new BufferAttribute(colors, 3));

			this.focusedLines = new THREE.LineSegments(this.focusedLineBufferGeo, this.focusedLineMaterial);
			this.focusedLines.userData['selected'] = true;
			this.scene.objRef!.add(this.focusedLines);
		}
	}

	removeSelectedMeshes() {
		if (this.scene.objRef) {
			this.scene.objRef!.children.slice().forEach(obj => {
				if (obj.userData['selected']) {
					this.scene.objRef!.remove(obj);
				}
			});
		}
	}

	beforeRender() {
		this.time.value += 0.005;
	}

	hexToRgb(hex: string) {
		const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
		return result ? {
			r: parseInt(result[1], 16) / 255,
			g: parseInt(result[2], 16) / 255,
			b: parseInt(result[3], 16) / 255
		} : null;
	}

	protected readonly THREE = THREE;

	protected readonly Math = Math;
}

//ORIGINAL RANDOMLY PLACED INNER OBJECTS (CONTROLS)
// innerDummy.position.x = innerRadius * Math.sin(outerTheta) * Math.cos(outerPhi) ;
// innerDummy.position.y = innerRadius * Math.sin(outerTheta) * Math.sin(outerPhi);
// innerDummy.position.z = innerRadius * Math.cos(outerTheta);
// innerRadius = (this.outerRadius / 2);
// innerPhi = 2 * Math.PI * Math.random();
// innerTheta = Math.acos(2 * Math.random() - 1);
// innerRadius = (this.outerRadius / 2) * Math.cbrt(Math.random());
// innerPhi = 2 * Math.PI * Math.random();
// innerTheta = Math.acos(2 * Math.random() - 1);
// innerDummy.position.x = innerRadius * Math.sin(innerTheta) * Math.cos(innerPhi);
// innerDummy.position.y = innerRadius * Math.sin(innerTheta) * Math.sin(innerPhi);
// innerDummy.position.z = innerRadius * Math.cos(innerTheta);
// this.instanceData[instanceCount] = control;
