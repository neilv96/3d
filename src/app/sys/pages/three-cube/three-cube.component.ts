import { AfterViewInit, ChangeDetectionStrategy, Component, HostListener, inject, OnInit, ViewChild }                                                                         from '@angular/core';
import { NgxThreeModule, provideCSS3dRenderer, provideWebGLRenderer, ThCanvas, ThGroup, ThMesh, ThOrbitControls, ThPerspectiveCamera, ThPointLight, ThScene, WEBGL_RENDERER } from 'ngx-three';
import * as THREE                                                                                                                                                             from 'three';
import { gsap }                                                                                                                                                               from 'gsap';
import { CubeTextureComponent }                                                                                                                                               from './components/cube-texture/cube-texture.component';
import { NgStyle }                                                                                                                                                            from '@angular/common';
import { CubeDissolveComponent }                                                                                                                                              from './components/cube-dissolve/cube-dissolve.component';
import { filter }                                                                                                                                                             from 'rxjs';
import { NavigationEnd, Router }                                                                                                                                              from '@angular/router';
import { OverviewContentSectComponent }                                                                                                                                       from '../../lib/components/overview-content-sect/overview-content-sect.component';




export type NotificationGroups = Record<string, NotificationIntf[]>;

export interface NotificationIntf {
	title: string;
	description: string;
	category: string;
	color: string;
}

interface ValueIntf {
	value: number;
}

@Component({
	           selector       : 'app-three-cube',
	           standalone     : true,
	           imports        : [ NgxThreeModule, CubeTextureComponent, NgStyle, CubeDissolveComponent, OverviewContentSectComponent ],
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [
		           provideWebGLRenderer({antialias: true}),
		           provideCSS3dRenderer()
	           ],
	           templateUrl    : './three-cube.component.html',
	           styleUrl       : './three-cube.component.scss'
           })
export class ThreeCubeComponent implements OnInit, AfterViewInit {

	notifications: NotificationGroups = {
		'Group 1': [
			{
				title      : 'Notification 1',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 2',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 3',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 4',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			}
		],
		'Group 2': [
			{
				title      : 'Notification 3',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 4',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 3',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 3',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			}
		],
		'Group 3': [
			{
				title      : 'Notification 5',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 5',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 5',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 6',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			}
		],
		'Group 4': [
			{
				title      : 'Notification 7',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 7',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 7',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			},
			{
				title      : 'Notification 8',
				description: 'Some Description',
				category   : 'cat_4',
				color      : '#ff00ff'
			}
		]
	};

	notificationMeshes: THREE.Mesh[] = [];
	placeholderMeshes: THREE.Mesh[] = [];
	placeholderGroup: THREE.Group = new THREE.Group();
	curvedMeshes: THREE.Mesh[] = [];

	selectedNotifications: NotificationIntf[] = [];

	protected readonly THREE = THREE;

	protected readonly Math = Math;

	readonly aspect = window.innerWidth / window.innerHeight;

	@ViewChild('canvas') canvas!: ThCanvas;
	@ViewChild('scene') scene!: ThScene;

	@ViewChild('cube') cube!: ThMesh;
	@ViewChild('cube1') cube1!: ThMesh;
	@ViewChild('cube2') cube2!: ThMesh;
	@ViewChild('cube3') cube3!: ThMesh;

	//Notification Group holding the notification card meshes
	@ViewChild('notificationsGroup') notificationsGroup!: ThGroup;

	@ViewChild('light') light!: ThPointLight;
	@ViewChild('camera2') camera!: ThPerspectiveCamera;
	@ViewChild('controls') controls!: ThOrbitControls;

	protected webGlRenderer = inject(WEBGL_RENDERER);
	raycaster = new THREE.Raycaster();
	mouse = new THREE.Vector2(1, 1);
	selection = new THREE.Vector2(1, 1);

	//flag used to track whether user is in overview page or not - used to control whether host listeners are active or not
	pageActive = true;

	//radius of circle used to map out position and rotation of notification meshes
	radius = 500;

	//flags to track what state user is in
	scrolling = false; //used for mouse wheel event
	selected = false; //used for mouse up event

	//array of ids of notifications used to map between meshes and notifications - primarily used in mouse wheel listener function
	notificationIds: number[] = [];

	//materials used for meshes
	planeMaterial = new THREE.MeshBasicMaterial({
		                                            color      : 'black',
		                                            transparent: true,
		                                            opacity    : 1,
		                                            side       : THREE.DoubleSide,
		                                            wireframe  : false
	                                            });
	placeholderMaterial = new THREE.MeshBasicMaterial({
		                                                  color      : 'black',
		                                                  opacity    : 0,
		                                                  transparent: true,
		                                                  side       : THREE.DoubleSide,
		                                                  visible    : true,
		                                                  wireframe  : false
	                                                  });
	groupPlaneMaterial = new THREE.MeshBasicMaterial({
		                                                 color      : '#94a3b8',
		                                                 transparent: true,
		                                                 opacity    : 0.2,
		                                                 side       : THREE.DoubleSide
	                                                 });


	//track which notification card is currently selected - currently can only be a single id or undefined - to
	selectedNotificationId: number | undefined = undefined;

	//amount in radians, how big the distance is when a user scrolls through the notification cards i.e. 1 scroll = rotationIncrement
	rotationIncrement = 0;

	//track which notification is currently being hovered over - triggers the 'slide out' animation if hoveredNotification matches id of mesh
	hoveredNotification: number | undefined = undefined;

	//track which group is currently being hovered over - NOT BEING USED as groups aren't implemented
	hoveredGroup: number | undefined = undefined;

	constructor(
			private router: Router
	) {
		this.webGlRenderer.domElement.style.zIndex = '10';
		this.webGlRenderer.outputColorSpace = THREE.SRGBColorSpace;
		this.webGlRenderer.shadowMap.enabled = true;
		this.webGlRenderer.pixelRatio = window.devicePixelRatio;
		this.createNotificationObjects();

		this.router.events.pipe(
				filter((event): event is NavigationEnd => event instanceof NavigationEnd)
		).subscribe((event: NavigationEnd) => {
			if (event.url !== '/overview') {
				this.pageActive = false;
			} else if (event.url == '/overview') {
				this.pageActive = true;
			}
		});
	}

	ngOnInit() {
		this.pageActive = this.router.url === '/overview';
	}

	ngAfterViewInit() {
		this.scene.objRef!.fog = new THREE.Fog(0x94a3b8, 4, 10000);
		this.placeholderMeshes.forEach(mesh => {
			this.placeholderGroup.add(mesh);
		});
		this.scene.objRef!.add(this.placeholderGroup);
	}

	createNotificationObjects() {
		const groups = Object.keys(this.notifications);
		const deg = Math.PI * 2 / groups.length;

		this.rotationIncrement = deg / 4;
		groups.forEach((group, groupIndex) => {
			const steps = this.notifications[group].length;

			const stepSize = deg / steps;
			const startAngle = deg * groupIndex;

			// let angleStep = Math.PI / 2 / this.notifications[group].length;
			// let quadrant = Math.PI / 2 * groupIndex;

			//create curved plane for group

			const planeTheta = (deg * groupIndex);
			const textTheta = ((2 * Math.PI) / groups.length) * groupIndex + Math.PI / groups.length;
			const curvedPlaneGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.1, 64, 10, true, planeTheta, (2 * Math.PI / 4) - 0.2);

			const curvedMesh = new THREE.Mesh(curvedPlaneGeometry, this.groupPlaneMaterial);
			curvedMesh.userData['groupName'] = group;
			curvedMesh.userData['theta'] = planeTheta;

			this.curvedMeshes.push(curvedMesh);

			const groupPos: any = {};

			groupPos.rotation = textTheta;
			groupPos.position = {
				x: Math.cos(textTheta),
				y: 0,
				z: Math.sin(textTheta)
			};
			groupPos.group = group;
			groupPos.notifications = [];
			const notifPositions: any[] = [];
			const childIds: number[] = [];

			this.notifications[group].forEach((notif, notifIndex) => {
				const thetaShift = Math.PI / 2;
				const theta = 2 * Math.PI - (startAngle + (stepSize * notifIndex)) + thetaShift;
				// let theta = startAngle + (notifIndex * stepSize);

				const notificationGeometry = new THREE.PlaneGeometry(350, 245);
				const notificationMesh = new THREE.Mesh(notificationGeometry, this.planeMaterial);

				const placeholderMesh = new THREE.Mesh(notificationGeometry, this.placeholderMaterial);

				placeholderMesh.position.set(
						(this.radius * 0.7) * Math.cos(theta),
						-115,
						(this.radius * 0.7) * Math.sin(theta)
				);
				placeholderMesh.rotation.set(0, -theta, 0);
				this.notificationIds.push(notificationMesh.id);
				notificationMesh.userData['theta'] = theta;
				notificationMesh.position.set(
						this.radius * Math.cos(theta),
						-100,
						this.radius * Math.sin(theta)
				);
				notificationMesh.rotation.set(0, -theta - Math.PI, 0);
				notificationMesh.userData['data'] = [ notif ];

				placeholderMesh.userData['data'] = [ notif ];
				placeholderMesh.userData['id'] = notificationMesh.id;
				placeholderMesh.userData['theta'] = theta;

				this.notificationMeshes.push(notificationMesh);
				this.placeholderMeshes.push(placeholderMesh);

				childIds.push(notificationMesh.id);
				notifPositions.push({
					                    position   : {
						                    x: this.radius * Math.cos(theta),
						                    y: -0.25,
						                    z: this.radius * Math.sin(theta)
					                    },
					                    theta      : theta,
					                    id         : notifIndex,
					                    title      : notif.title,
					                    description: notif.description
				                    });

			});

			groupPos.notifications.push(notifPositions);

			curvedMesh.userData['group'] = childIds;
		});
	}

	beforeRender() {
		if (!this.hoveredNotification && !this.hoveredGroup && !this.selected && !this.scrolling && this.pageActive) {
			gsap.to(this.notificationsGroup.objRef!.rotation, {
				y        : this.notificationsGroup.objRef!.rotation.y + 0.01,
				overwrite: 'auto'
			});
			gsap.to(this.placeholderGroup.rotation, {
				y: this.placeholderGroup.rotation.y + 0.01
			});
		}
	}

	beforeCubeRender() {
		gsap.to(this.cube.objRef!.rotation, {
			y: this.cube.objRef!.rotation.y + 0.01,
			x: this.cube.objRef!.rotation.x + 0.01
		});

		gsap.to(this.cube1.objRef!.rotation, {
			y: this.cube1.objRef!.rotation.y + 0.01,
			x: this.cube1.objRef!.rotation.x + 0.01
		});

		gsap.to(this.cube2.objRef!.rotation, {
			y: this.cube2.objRef!.rotation.y + 0.01,
			x: this.cube2.objRef!.rotation.x + 0.01
		});

		gsap.to(this.cube3.objRef!.rotation, {
			y: this.cube3.objRef!.rotation.y + 0.01,
			x: this.cube3.objRef!.rotation.x + 0.01
		});
	}

	scrollCounter = 1;

	@HostListener('window:wheel', [ '$event' ])
	onMouseScroll(e: WheelEvent) {
		if (this.pageActive) {
			// this.scrollCounter++;

			if (this.selected && this.selectedNotificationId && !this.scrolling) {
				this.scrolling = true;

				const max = this.notificationIds.length - 1;
				const index = this.notificationIds.indexOf(this.selectedNotificationId);
				const num = e.deltaY > 0 ? -this.scrollCounter : e.deltaY < 0 ? this.scrollCounter : 0;
				let newIndex = index + num;

				if (newIndex < 0) {
					const old = newIndex;
					newIndex = max + newIndex + 1;
				} else if (newIndex > max) {
					const old = newIndex;
					newIndex = newIndex - max;
				}
				const newId = this.notificationIds[newIndex];
				const oldId = this.selectedNotificationId;

				//SLIDE OUT notification card
				this.notificationsGroup.objRef!.traverse(x => {
					if (x.userData['id'] == newId) {
						//SLIDE OUT notification card
						gsap.to(x.position, {
							x        : Math.cos(x.userData['theta']) * (this.radius + 100),
							z        : Math.sin(x.userData['theta']) * (this.radius + 100),
							ease     : 'power1.out',
							overwrite: 'auto'

						});

						this.selectedNotifications = [ x.userData['data'] ];

					} else if (x.userData['id'] == oldId) {
						//SLIDE IN notification card
						gsap.to(x.position, {
							x        : Math.cos(x.userData['theta']) * (this.radius),
							z        : Math.sin(x.userData['theta']) * (this.radius),
							ease     : 'power1.out',
							overwrite: 'auto'
						});
					}
				});

				this.placeholderGroup.traverse(x => {
					if (x.userData['id'] == newId) {
						//SLIDE OUT notification card
						gsap.to(x.position, {
							x        : Math.cos(x.userData['theta']) * (this.radius),
							z        : Math.sin(x.userData['theta']) * (this.radius),
							ease     : 'power1.out',
							overwrite: 'auto'
						});

					} else if (x.userData['id'] == oldId) {
						//SLIDE IN notification card
						gsap.to(x.position, {
							x        : Math.cos(x.userData['theta']) * (this.radius * 0.7),
							z        : Math.sin(x.userData['theta']) * (this.radius * 0.7),
							ease     : 'power1.out',
							overwrite: 'auto'
						});
					}
				});
				this.selectedNotificationId = newId;
				//ROTATE notification cards
				gsap.to(this.notificationsGroup.objRef!.rotation, {
					y        : e.deltaY > 0 ? this.notificationsGroup.objRef!.rotation.y + (this.rotationIncrement * this.scrollCounter) : e.deltaY < 0 ? this.notificationsGroup.objRef!.rotation.y - (this.rotationIncrement * this.scrollCounter) : 0,
					ease      : 'power1.out',
					overwrite: 'auto',
					onComplete: () => {
						// this.scrollCounter = 0;
					}
				});
				//ROTATE placeholder cards
				gsap.to(this.placeholderGroup.rotation, {
					y        : e.deltaY > 0 ? this.placeholderGroup.rotation.y + (this.rotationIncrement * this.scrollCounter) : e.deltaY < 0 ? this.placeholderGroup.rotation.y - (this.rotationIncrement * this.scrollCounter) : 0,
					ease      : 'power1.out',
					overwrite: 'auto',
					onComplete: () => {
						this.scrolling = false;
						// this.scrollCounter = 0;
					}
				});
			}
		}
	}

	@HostListener('document:mousemove', [ '$event' ])
	onMouseMove(e: MouseEvent) {
		if (this.pageActive) {
			e.preventDefault();

			const rect = this.canvas.elementRef.nativeElement.getBoundingClientRect();
			this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

			this.raycaster.setFromCamera(this.mouse, this.camera.objRef!);

			const intersection = this.raycaster.intersectObject(this.placeholderGroup);

			if (intersection.length > 0 && intersection[0].object.userData['data']) {

				//IF NO NOTIFICATION IS HOVERED (INITIAL CONDITION), SET IT AS NEW HOVERED NOTIF AND ANIMATE
				if (!this.hoveredNotification) {
					this.hoveredNotification = intersection[0].object.userData['id'];

					this.notificationsGroup.objRef!.traverse(x => {
						if (x.userData['id'] == intersection[0].object.userData['id']) {
							gsap.to(x.position, {
								x: Math.cos(intersection[0].object.userData['theta']) * (this.radius + 100),
								z: Math.sin(intersection[0].object.userData['theta']) * (this.radius + 100)
							});
						}
					});

				}
				//IF THERE'S A HOVERED NOTIFICATION AND MOUSE IS POINTING TO IT, DO NOTHING
				else if (this.hoveredNotification && this.hoveredNotification == intersection[0].object.userData['id']) {
				}
				//IF THERE'S A HOVERED NOTIFICATION SET AND THERES A NEW ONE BEING POINTED TO, RESET OLD AND SET NEW
				else if (this.hoveredNotification && this.hoveredNotification !== intersection[0].object.userData['id'] && !this.selected) {
					const oldId = this.hoveredNotification;
					this.hoveredNotification = intersection[0].object.userData['id'];

					//RESET OLD
					this.notificationsGroup.objRef!.traverse(x => {
						if (x.userData['id'] == oldId) {
							gsap.to(x.position, {
								x: Math.cos(x.userData['theta']) * this.radius,
								z: Math.sin(x.userData['theta']) * this.radius
							});
						}
					});

					this.notificationsGroup.objRef!.traverse(x => {
						if (x.userData['id'] == intersection[0].object.userData['id']) {
							gsap.to(x.position, {
								x: Math.cos(intersection[0].object.userData['theta']) * (this.radius + 100),
								z: Math.sin(intersection[0].object.userData['theta']) * (this.radius + 100)
							});
						}
					});
				}
			}
			//IF NO INTERSECTION BUT THERE'S A HOVERED NOTIFICATION, RESET IT
			else if (intersection.length == 0 && (this.hoveredNotification || this.hoveredGroup) && !this.selected) {
				if (this.hoveredNotification) {
					this.notificationsGroup.objRef!.traverse(x => {
						if (x.userData['id'] == this.hoveredNotification) {
							gsap.to(x.position, {
								x: Math.cos(x.userData['theta']) * this.radius,
								z: Math.sin(x.userData['theta']) * this.radius
							});
						}
					});
					this.hoveredNotification = undefined;
				}
				// if (this.hoveredGroup) {
				// 	this.notificationGroup.traverse(x => {
				// 		if (x.id == this.hoveredGroup) {
				// 			gsap.to(x.scale, {
				// 				y: 1
				// 			});
				// 		}
				// 	});
				// 	this.hoveredGroup = undefined;
				// 	this.addGroupChildren([]);
				//
				// }
			}
			//GROUP HANDLERS
			// else if (intersection.length > 0 && intersection[0].object.userData['group']) {
			// 	if (!this.hoveredGroup) {
			// 		this.hoveredGroup = intersection[0].object.id;
			// 		gsap.to(intersection[0].object.scale, {
			// 			y: 2.5
			// 		});
			// 		this.addGroupChildren(intersection[0].object.userData['group']);
			// 	} else if (this.hoveredGroup && this.hoveredGroup !== intersection[0].object.id) {
			//
			// 		let oldId = this.hoveredGroup;
			// 		this.hoveredGroup = intersection[0].object.id;
			//
			// 		this.addGroupChildren(intersection[0].object.userData['group']);
			//
			// 		this.notificationGroup.traverse(x => {
			// 			if (x.id == oldId) {
			// 				gsap.to(x.scale, {
			// 					y: 1
			// 				});
			// 			}
			// 		});
			// 		gsap.to(intersection[0].object.scale, {
			// 			y: 2.5
			// 		});
			// 	}
			// }
		}
	}

	addGroupChildren(groupNotifications: number[]) {
		// this.notificationGroup.traverse(x => {
		// 	if (groupNotifications.includes(x.id)) {
		// 		//@ts-ignore
		// 		x.material = this.selectedPlaneMaterial;
		// 	} else {
		// 		if (x.userData['group']) {
		// 			//@ts-ignore
		// 			x.material = this.groupPlaneMaterial;
		// 		} else {
		// 			//@ts-ignore
		// 			x.material = this.planeMaterial;
		// 		}
		// 	}
		// });
	}

	@HostListener('document:mouseup', [ '$event' ])
	onMouseUp(e: MouseEvent) {
		if (this.pageActive) {

			e.preventDefault();
			this.raycaster.setFromCamera(this.mouse, this.camera.objRef!);
			const intersection = this.raycaster.intersectObject(this.placeholderGroup);

			if (intersection.length > 0) {
				if (!this.selected) {
					this.selected = true;
					// if (intersection[0].object.userData['group']) {
					// 	this.selectedNotifications = intersection[0].object.userData['group'];
					//
					// }
					if (intersection[0].object.userData['data']) {

						this.selectedNotifications = intersection[0].object.userData['data'];
					}

					const pointRotation = this.getPointRotation(intersection[0]);

					this.selectedNotificationId = intersection[0].object.userData['id'];

					const tl = gsap.timeline();

					if (!intersection[0].object.userData['group']) {
						this.notificationsGroup.objRef!.traverse(x => {
							if (x.userData['id'] == intersection[0].object.userData['id']) {
								gsap.to(intersection[0].object.position, {
									x: Math.cos(intersection[0].object.userData['theta']) * (this.radius),
									z: Math.sin(intersection[0].object.userData['theta']) * (this.radius)
								});
							}
						});
					}
					gsap.to(this.placeholderGroup.rotation, {
						y: Math.PI - pointRotation
					});
					gsap.to(this.notificationsGroup.objRef!.rotation, {
						y: Math.PI - pointRotation
					});

					tl.to(this.controls.objRef!.target, {
						x: -750,
						y: 0,
						z: 0
					});
					tl.to(this.camera.objRef!.position, {
						x: -750,
						y: 200,
						z: 1500
					});
				} else {

					this.selected = false;
					this.selectedNotifications = [];
					this.hoveredNotification = undefined;
					this.selectedNotificationId = undefined;

					gsap.to(intersection[0].object.position, {
						x: Math.cos(intersection[0].object.userData['theta']) * (this.radius * 0.7),
						z: Math.sin(intersection[0].object.userData['theta']) * (this.radius * 0.7)
					});
					this.notificationsGroup.objRef!.traverse(x => {
						if (x.userData['id'] == intersection[0].object.userData['id']) {
							gsap.to(x.position, {
								x: Math.cos(x.userData['theta']) * this.radius,
								z: Math.sin(x.userData['theta']) * this.radius
							});
						}
					});

					gsap.to(this.camera.objRef!.position, {
						x: 0,
						y: 800,
						z: 2500
					});
					gsap.to(this.controls.objRef!.target, {
						x: 0,
						y: 0,
						z: 0
					});

				}
			}
		}
	}

	getPointRotation(intersection: THREE.Intersection) {
		let pointRotation = 0;
		// if (intersection.object.userData['group']) {
		// 	this.notificationGroup.traverse(x => {
		// 		if (x.id == intersection.object.userData['group'][1]) {
		// 			pointRotation = x.rotation.y;
		// 		}
		// 	});
		// } else
		pointRotation = intersection.object.rotation.y;
		// let pointRotation = intersection[0].object.rotation.y;
		while (pointRotation < 0) { pointRotation += Math.PI * 2; }
		while (pointRotation >= Math.PI * 2) { pointRotation -= Math.PI * 2; }
		return pointRotation;
	}
}
