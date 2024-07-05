import { AfterViewInit, ChangeDetectionStrategy, Component, inject, ViewChild }                        from '@angular/core';
import { NgxThreeModule, provideCSS3dRenderer, provideWebGLRenderer, ThMesh, ThScene, WEBGL_RENDERER } from 'ngx-three';
import * as THREE                                                                                      from 'three';
import { sphereFragShader }                                                                            from '../../../../assets/shaders/sphere_fragment_shader';
import { sphereVertexShader }                                                                          from '../../../../assets/shaders/sphere_vertex_shader';
import { sphereFragShader_2 }                                                                          from '../../../../assets/shaders/sphere_fragment_shader_2';
import { sphereVertexShader_2 }                                                                        from '../../../../assets/shaders/sphere_vertex_shader_2';
import { gsap }                                                                                        from 'gsap';
import { sphereAroundFrag }                                                                            from '../../../../assets/shaders/sphereAround_fragment_shader';
import { sphereAroundVertex }                                                                          from '../../../../assets/shaders/sphereAround_vertex_shader';




@Component({
	           selector       : 'app-three-menu',
	           standalone     : true,
	           imports        : [ NgxThreeModule ],
	           templateUrl    : './three-menu.component.html',
	           styleUrl       : './three-menu.component.scss',
	           changeDetection: ChangeDetectionStrategy.OnPush,
	           providers      : [ provideWebGLRenderer({antialias: true}), provideCSS3dRenderer() ]

           })
export class ThreeMenuComponent implements AfterViewInit {

	protected readonly THREE = THREE;

	protected readonly Math = Math;

	@ViewChild('scene') scene!: ThScene;

	@ViewChild('parentSphere') parentSphere!: ThMesh;
	@ViewChild('cube') cube!: ThMesh;

	geometry?: THREE.BoxGeometry = new THREE.BoxGeometry(2, 0.3, 0.1);
	edgesGeometry?: THREE.EdgesGeometry = new THREE.EdgesGeometry(this.geometry);
	material?: THREE.LineBasicMaterial = new THREE.LineBasicMaterial({
		                                                                 transparent: true,
		                                                                 opacity    : 0.8
	                                                                 });
	edges1: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);
	edges2: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);
	edges3: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);
	edges4: THREE.LineSegments = new THREE.LineSegments(this.edgesGeometry, this.material);

	texture = new THREE.TextureLoader().load('/assets/textures/single-pattern-plus.png');

	textureMaterial?: THREE.ShaderMaterial;
	textureBasicMaterial?: THREE.MeshBasicMaterial;

	protected webGlRenderer = inject(WEBGL_RENDERER);

	time: {
		value: number
	} = {value: 0};

	shaderPerlinMaterial = new THREE.ShaderMaterial({

		                                                uniforms      : {
			                                                time: this.time
		                                                },
		                                                fragmentShader: sphereFragShader,
		                                                vertexShader  : sphereVertexShader,
		                                                side          : THREE.DoubleSide,
		                                                wireframe: false

	                                                });

	shaderSunMaterial = new THREE.ShaderMaterial({

		                                             uniforms      : {
			                                             time   : this.time,
			                                             uPerlin: {value: null}

		                                             },
		                                             fragmentShader: sphereFragShader_2,
		                                             vertexShader  : sphereVertexShader_2,
		                                             side          : THREE.DoubleSide,
		                                             wireframe: false

	                                             });

	shaderAroundMaterial = new THREE.ShaderMaterial({

		                                                uniforms      : {
			                                                time   : this.time,
			                                                uPerlin: {value: null}

		                                                },
		                                                fragmentShader: sphereAroundFrag,
		                                                vertexShader  : sphereAroundVertex,
		                                                side          : THREE.BackSide,
		                                                wireframe     : false

	                                                });

	cubeRenderTarget = new THREE.WebGLCubeRenderTarget(256, {
		format         : THREE.RGBAFormat,
		generateMipmaps: true,
		minFilter      : THREE.LinearMipmapLinearFilter,
		colorSpace     : THREE.SRGBColorSpace

	});

	cubeCamera = new THREE.CubeCamera(0.1, 100, this.cubeRenderTarget);

	scene1 = new THREE.Scene();

	constructor() {

		// this.webGlRenderer.domElement.style.pointerEvents = 'none';
		this.webGlRenderer.domElement.style.zIndex = '0';

		this.texture.wrapS = THREE.RepeatWrapping;
		this.texture.wrapT = THREE.RepeatWrapping;
		this.texture.repeat.set(40, 40);
		this.textureBasicMaterial = new THREE.MeshBasicMaterial({
			                                                        map        : this.texture,
			                                                        transparent: true,
			                                                        opacity    : 1,
			                                                        side       : THREE.BackSide

		                                                        });
		// this.textureMaterial = new THREE.ShaderMaterial({
		// 	                                                uniforms      : {
		// 		                                                uTexture: {value: this.texture},
		// 		                                                repeat  : {value: [ 6, 6 ]}
		// 	                                                },
		// 	                                                transparent   : true,
		// 	                                                opacity       : 0.5,
		// 	                                                vertexShader  : sphereVertexShader,
		// 	                                                fragmentShader: sphereFragShader,
		// 	                                                side          : THREE.BackSide
		//                                                 });
	}

	ngAfterViewInit() {
		const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
		const edgesGeometry = new THREE.EdgesGeometry(geometry);
		const material = new THREE.LineBasicMaterial();

		const edges = new THREE.LineSegments(edgesGeometry, material);

	}

	onHover() {
		// console.log('HOVERING ');
	}

	beforeCubeRender() {
		gsap.to(this.parentSphere.objRef!.rotation, {
			y: this.parentSphere.objRef!.rotation.y + 0.001
			// x: this.parentSphere.objRef!.rotation.x + 0.001,
			// z: this.parentSphere.objRef!.rotation.z + 0.005

		});
	}

	beforeRender() {

		this.time.value += 0.005;
		// this.shaderSunMaterial.uniforms['uPerlin'].value = this.cubeRenderTarget.texture;
	}

}
