export const sphereVertexShader = `

uniform float time;


varying vec2 vUv;
varying vec3 vPos;

void main()
{
		// vec3 newPos = vec3(vPos.xy,vPos.z + time);
    // gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(newPos, 1.0);
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
    
    vUv = uv;
    vPos = position;
}
`;
