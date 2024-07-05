export const boxFrag = `

uniform float uTime;

varying vec3 vPos;
varying vec3 vNormal;
varying vec2 vUv;



void main() {

	// float alpha =  smoothstep(0.0, 1.0, (vPos.y) + uTime);
	gl_FragColor = vec4(0.0,0.0,0.0,0.5);
}`