export const sphereFragShader_2 = `

uniform float time;


varying vec3 vPos;
varying vec2 vUv;

uniform samplerCube uPerlin;
 

void main() {
	gl_FragColor = textureCube(uPerlin, vPos);
	// gl_FragColor = vec4(vPos,1.);
}

`;

//LOOKED COOL
// float fbm(vec4 p) {
// 	float sum = 0.;
// 	float amp = 1.;
// 	float scale = 1.0;
// 	for(int i=0;i<6;i++) {
// 		sum+=snoise(p*scale)*amp;
// 		p.w += 100.;
// 		amp *= 0.9;
// 		scale *=2.;
// 	}
// 	return sum;
// }
//
//
// void main() {
// 	vec4 p = vec4(vPos*3.0,time*0.1);
// 	float noisy = fbm(p);
// 	vec4 p1= vec4(vPos*2.,time*0.1);
// 	float spots = max(snoise(p1),0.);
// 	gl_FragColor = vec4(noisy);
// }
