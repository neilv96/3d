//FUNCTIONS:
// 1 - Transitions from opacity 0 to 1 either up or down by world Y Axis. Can use X or Z axis
// 2 - Add colour to the transitioned part (when not 0 or 1)

export const dissolve_frag = `

uniform float uTime;

varying vec3 vPos;
varying vec3 vNormal;
varying vec2 vUv;

varying vec4 worldPos;


float dissolveUpY() {
	return smoothstep(0.0, 1.0,  uTime - (worldPos.y + 5.0) );
}

float dissolveDownY() {
	return smoothstep(0.0, 1.0,(worldPos.y + 5.0) - uTime );
}




void main() {

	float threshold_1 = 0.3;
	float threshold_2 = 0.7;
	

  float r = 0.0;
    float g = 0.0;
      float b = 0.0;
  float alpha =  clamp((worldPos.y + 5.0) - uTime,0.0,1.0 );
  
  float step1 = step(threshold_1, alpha);
  float step2 = step(threshold_2, alpha);
  if (alpha >= 0.3 && alpha <= 0.7) {
    r = 249.0/255.0;
    g = 215.0/255.0;
    b = 28.0/255.0;
  };
  float finalAlpha = step1 * step2 + step1 * 0.5 * (1.0 - step2);
	gl_FragColor = vec4(r,g,b,finalAlpha);
}`