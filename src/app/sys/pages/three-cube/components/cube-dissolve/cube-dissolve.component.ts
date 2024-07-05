import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { NgxThreeGeneratedModule, NgxThreeModule, ThMesh }    from 'ngx-three';
import { boxFrag }                                            from '../../shaders/box_frag';
import { boxVert }                                            from '../../shaders/box_vert';
import * as THREE                                             from 'three';
import { Vector4 }                                            from 'three';
import { gsap }                                               from 'gsap';




@Component({
	           selector   : 'app-cube-dissolve',
	           standalone : true,
	           imports    : [
		           NgxThreeGeneratedModule,
		           NgxThreeModule
	           ],
	           templateUrl: './cube-dissolve.component.html',
	           styleUrls   : ['./cube-dissolve.component.scss']
           })
export class CubeDissolveComponent implements OnInit, AfterViewInit {

	@ViewChild('dissolveCube') dissolveCube!: ThMesh;

	@Input() args: [ number, number, number ] = [ 0, 0, 0 ];
	@Input() position: [ number, number, number ] = [ 0, 0, 0 ];
	@Input() rotate: boolean = false;
	@Input() duration: number = 3;
	@Input() delay: number = 100;
	@Input() boxColor: string = '#f1f5f9';

	texture = new THREE.TextureLoader().load('/assets/textures/Value_noise_2D.png');

	/**
	 * Represents the dissolve time.
	 *
	 * @property {number} value - The value of the dissolve time.
	 */
	dissolveTime = {value: 0};
	/**
	 * Represents the dissolve frequency.
	 *
	 * @type {Object}
	 * @property {number} value - The value of the dissolve frequency.
	 */
	dissolveFreq = {value: 0.1};
	/**
	 * dissolveBorder object represents the configuration for dissolving border.
	 * @typedef {Object} dissolveBorder
	 * @property {number} value - The value to specify the strength of border dissolving effect.
	 */
	dissolveBorder = {value: 0.1};
	/**
	 * Dissolve shader material.
	 *
	 * @typedef {THREE.ShaderMaterial} DissolveShader
	 * @property {THREE.Uniforms} uniforms - The uniforms used by the shader material.
	 * @property {Number} uniforms.uTime - The dissolve time uniform.
	 * @property {Number} uniforms.uFreq - The dissolve frequency uniform.
	 * @property {Number} uniforms.uBorder - The dissolve border uniform.
	 * @property {THREE.Texture} uniforms.uNoiseTexture - The dissolve noise texture uniform.
	 * @property {string} fragmentShader - The fragment shader code.
	 * @property {string} vertexShader - The vertex shader code.
	 * @property {THREE.Side} side - The sides of the material to render.
	 * @property {boolean} transparent - Whether the material is transparent or not.
	 */
	dissolveShader: THREE.ShaderMaterial = new THREE.ShaderMaterial({
		                                                                uniforms      : {
			                                                                uTime        : this.dissolveTime,
			                                                                uFreq        : this.dissolveFreq,
			                                                                uBorder      : this.dissolveBorder,
			                                                                uColor       : {value: null},
			                                                                uNoiseTexture: {
				                                                                value: this.texture
			                                                                }
		                                                                },
		                                                                fragmentShader: boxFrag,
		                                                                vertexShader  : boxVert,
		                                                                side          : THREE.DoubleSide,
		                                                                transparent   : true

	                                                                });

	constructor() {

		// this.rgba = this.hexToVec4(this.boxColor);

	}

	ngOnInit(): void {
		if (this.boxColor) {
			// console.log('THERE IS A BOX COLOR');
			this.dissolveShader.uniforms['uColor'].value = this.hexToVec4(this.boxColor);
		}
	}

	ngAfterViewInit() {
		// console.log(this.delay);
		setTimeout(() => {
			this.introAnimate();
		}, this.delay);
	}

	introAnimate() {
		gsap.to(this.dissolveTime, {
			value   : 5.0,
			duration: this.duration
		});
	}

	beforeCubeRender() {
		if (this.rotate) {
			gsap.to(this.dissolveCube.objRef!.rotation, {
				y: this.dissolveCube.objRef!.rotation.y + 0.01,
				x: this.dissolveCube.objRef!.rotation.x + 0.01
			});
		}
	}

	hexToVec4(hex: string): Vector4 {
		hex = hex.replace('#', '');
		let r = parseInt(hex.substring(0, 2), 16) / 255.0;
		let g = parseInt(hex.substring(2, 4), 16) / 255.0;
		let b = parseInt(hex.substring(4, 6), 16) / 255.0;
		let a = 1.0; // Alpha value

		// console.log(hex);
		return new THREE.Vector4(r, g, b, a);
	}
}
