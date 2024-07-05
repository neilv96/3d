import { AfterViewInit, ChangeDetectionStrategy, Component, inject, OnInit, ViewChild } from '@angular/core';
import * as THREE                                                                       from 'three';
import { Renderer, Scene, Texture, Vector3 }                                                                                                                                                         from 'three';
import { NgxThreeModule, provideCSS2dRenderer, provideCSS3dRenderer, provideWebGLRenderer, RenderState, TextureLoaderService, ThCamera, ThCanvas, ThMesh, ThOrbitControls, ThScene, WEBGL_RENDERER } from 'ngx-three';
import { gsap }                                                                                                                                                                                      from 'gsap';




@Component({
	           selector       : 'app-portal',
	           templateUrl    : './portal.component.html',
	           styleUrls      : [ './portal.component.scss' ],
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [ provideWebGLRenderer({antialias: true}), provideCSS3dRenderer() ],
	           standalone : true,
	           imports    : [ NgxThreeModule ]
           })
export class PortalComponent implements OnInit, AfterViewInit {

	protected readonly Math = Math;
	protected readonly THREE = THREE;

	protected webGlRenderer = inject(WEBGL_RENDERER);


	@ViewChild('canvas') canvas!: ThCanvas;
	@ViewChild('mainScene') mainScene!: ThScene;
	@ViewChild('secondaryScene') secondaryScene!: ThScene;
	@ViewChild('mainCamera') mainCamera!: ThCamera;
	@ViewChild('secondaryCamera') secondaryCamera!: ThCamera;
	@ViewChild('box2') box2!: ThMesh;
	@ViewChild('controls') controls!: ThOrbitControls;

	cameraLookAt: [ number, number, number ] = [ 0, 0, 0 ];
	imageResolution = { x: 5120, y: 2880 };
	imageVector = new THREE.Vector2(this.imageResolution.x, this.imageResolution.y)
	public vertexShader = `
 varying vec2 vUv;

    void main() {
        vUv = uv;

        gl_Position =   projectionMatrix * 
                        modelViewMatrix * 
                        vec4(position,1.0);
    }`;

	public fragmentShader = `uniform sampler2D target; uniform vec2 resolution; void main() {
  	gl_FragColor = texture2D( target, gl_FragCoord.xy / resolution.xy );
  }`

	public target = new THREE.WebGLRenderTarget( 1024, 512 );

	public cube = new THREE.CubeTextureLoader().load([
		                                                 'https://i.imgur.com/EnD4hQd.jpg', // px
		                                                 'https://i.imgur.com/tUboeCr.jpg', // nx
		                                                 'https://i.imgur.com/nVMAfLw.jpg', // py
		                                                 'https://i.imgur.com/k6UxiiZ.jpg', // ny
		                                                 'https://i.imgur.com/yEOMzQg.jpg', // pz
		                                                 'https://i.imgur.com/GhEpGuR.jpg'  // nz
	                                                 ]);

	public cardBackground = new THREE.TextureLoader().load('assets/environment/evt-img.png');

	texture: Texture;

	visible: boolean = false;
	inPreviewView: boolean = false;

	constructor(
			public textureSvc: TextureLoaderService
	) {
		this.texture = this.textureSvc.load('assets/environment/open_space.jpg');

	}

	ngOnInit() {

	}

	animation(time: any) {

	}
	onRender() {
		this.secondaryScene.background = this.cube;
		this.webGlRenderer.setRenderTarget(this.target)
		this.webGlRenderer.render( this.secondaryScene.objRef!, this.secondaryCamera.objRef! );
		this.webGlRenderer.setRenderTarget( null );
		this.webGlRenderer.render( this.mainScene.objRef!, this.mainCamera.objRef! );

	}

	ngAfterViewInit() {

	}

	// beforeRender() {
	//
	// 	if (this.visible) {
	// 		console.log(
	// 				'hi'
	// 		)
	// 		this.webGlRenderer.render(this.mainScene.objRef!, this.mainCamera.objRef!);
	// 	}
	// 	else {
	// 		console.log(
	// 				'there'
	// 		)
	// 		this.webGlRenderer.render(this.secondaryScene.objRef!, this.mainCamera.objRef!);
	// 	}
	// }

	changeSecondary() {
		this.visible = !this.visible;
	}

	zoom() {
		this.inPreviewView = true;
		let component = this;
		console.log(this.box2.objRef!.position);

		let target = new Vector3();
		let targetRotation = new Vector3();

		this.box2.objRef!.worldToLocal(target);
		this.box2.objRef!.getWorldDirection(targetRotation);

		console.log('LOCAL  POSITION: ', this.box2.objRef!.position);
		console.log('LOCAL  ROTATION: ', this.box2.objRef!.rotation);

		console.log('WORLD POSITION: ', target);
		console.log('WORLD  DIRECTION: ', targetRotation);

		// this.mainCamera.objRef!.lookAt(this.box2.objRef!.position);
		// this.cameraLookAt = [this.box2.objRef!.position.x,this.box2.objRef!.position.y,this.box2.objRef!.position.z]
		// this.controls.objRef!.update();

		this.cameraLookAt = [ this.box2.objRef!.position.x, this.box2.objRef!.position.y, this.box2.objRef!.position.z + 1.5 ];
		gsap.to(this.mainCamera.objRef!.position, {
			duration: 1,
			x       : this.box2.objRef!.position.x,
			y       : this.box2.objRef!.position.y,
			z       : this.box2.objRef!.position.z + 1.5,
			onUpdate: function() {
				component.controls.objRef!.update();
			}
		});
		// gsap.to(this.mainCamera.objRef!.rotation, {
		// 	duration: 1,
		// 	x       : 0,
		// 	y       : -Math.PI/2 -1,
		// 	z       : 0,
		// 	onUpdate: function() {
		// 		component.controls.objRef!.update();
		// 	}
		// });
	}

	getPos() {
		console.log('CAMERA POSITION:', this.mainCamera.position);
		console.log('CAMERA ROTATION:', this.mainCamera.rotation);

	}

}
