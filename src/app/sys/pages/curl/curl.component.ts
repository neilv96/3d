import { AfterViewInit, Component, inject, ViewChild }                                                      from '@angular/core';
import { NgxThreeModule, provideWebGLRenderer, RenderState, ThOrthographicCamera, ThScene, WEBGL_RENDERER } from 'ngx-three';
import * as THREE                                                                                           from 'three';
import { pointVertexShader }                                                                                from './shaders/pointVertexShader';
import { pointFragmentShader }                                                                              from './shaders/pointFragmentShader';
import { simulationVertexShader }                                                                           from './shaders/simulationVertexShader';
import { simulationFragmentShader }                                                                         from './shaders/simulationFragmentShader';




@Component({
	           selector   : 'app-curl',
	           templateUrl: './curl.component.html',
	           styleUrls  : [ './curl.component.scss' ],
	           providers  : [
		           provideWebGLRenderer({
			                                antialias: true,
			                                alpha    : false
		                                })
	           ],
	           standalone : true,
	           imports    : [ NgxThreeModule ]
           })
export class CurlComponent implements AfterViewInit {

	@ViewChild('scene') scene!: ThScene;
	@ViewChild('camera') camera!: ThOrthographicCamera;

	protected readonly Math = Math;
	protected webGlRenderer = inject(WEBGL_RENDERER);

	size: number = 512;
	positions = new Float32Array([ -1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0 ]);
	uvs = new Float32Array([ 0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0 ]);

	target = new THREE.WebGLRenderTarget(this.size, this.size, {
		minFilter: THREE.NearestFilter,
		magFilter: THREE.NearestFilter,
		format   : THREE.RGBAFormat,
		type     : THREE.FloatType
	});

	particles: Float32Array;

	renderUniforms = {
		'positions': {value: this.target.texture},
		'uTime'    : {value: 0},
		'uFocus'   : {value: 5.1},
		'uFov'     : {value: 50},
		'uBlur'    : {value: 30}
	};

	simUniforms = {
		positions  : {value: new THREE.DataTexture(this.createSphere(512 * 512, 128), 512, 512, THREE.RGBAFormat, THREE.FloatType)},
		'uCurlFreq': {value: 0.25},
		'uTime'    : {value: 0}
	};

	pointMaterial = new THREE.ShaderMaterial({
		                                         vertexShader  : pointVertexShader,
		                                         fragmentShader: pointFragmentShader,
		                                         uniforms      : this.renderUniforms,
		                                         transparent   : true,
		                                         blending      : THREE.NormalBlending,
		                                         depthWrite    : false
	                                         });

	simMaterial = new THREE.ShaderMaterial({
		                                       vertexShader  : simulationVertexShader,
		                                       fragmentShader: simulationFragmentShader,
		                                       uniforms      : this.simUniforms
	                                       });

	bufferGeo = new THREE.BufferGeometry();
	dotBufferGeo = new THREE.BufferGeometry();

	constructor() {
		let length = this.size * this.size;
		this.particles = new Float32Array(length * 3);
		for (let i = 0; i < length; i++) {
			let i3 = i * 3;
			this.particles[i3] = (i % this.size) / this.size;
			this.particles[i3 + 1] = i / this.size / this.size;
		}

		console.log(this.particles);

		this.bufferGeo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
		this.bufferGeo.setAttribute('uv', new THREE.BufferAttribute(this.uvs, 2));
		this.dotBufferGeo.setAttribute('position', new THREE.BufferAttribute(this.particles, 3));
	}

	ngAfterViewInit() {
	}

	createSphere(count: number, size: number) {
		let len = count * 3;
		let data = new Float32Array(size);
		let p = new THREE.Vector3();
		for (let i = 0; i < len; i += 3) {
			this.getPoint(p, size, data, i);
		}
		return data;
	}

	getPoint(v: THREE.Vector3, size: number, data: Float32Array, offset: number): ArrayLike<number> {
		v.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
		if (v.length() > 1) {
			return this.getPoint(v, size, data, offset);
		}
		return v.normalize().multiplyScalar(size).toArray(data, offset);
	}

	beforeRender(test: RenderState) {
		// this.webGlRenderer.setRenderTarget(this.target);
		// this.webGlRenderer.clear();
		// this.webGlRenderer.render(this.scene.objRef!, this.camera.objRef!);
		this.renderUniforms.positions.value = this.target.texture;
		this.renderUniforms.uTime.value = 0.5;
		this.renderUniforms.uFocus.value = THREE.MathUtils.lerp(this.renderUniforms.uFocus.value, 5.1, 0.1);
		this.renderUniforms.uFov.value = THREE.MathUtils.lerp(this.renderUniforms.uFov.value, 60, 0.1);
		this.renderUniforms.uBlur.value = THREE.MathUtils.lerp(this.renderUniforms.uBlur.value, (5.6 - 1.8) * 9, 0.1);

	}
}
