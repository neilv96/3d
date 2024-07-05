export const sphereVertexShader_2 = `

uniform float time;

varying vec2 vUv;
varying vec3 vPos;

void main()
{
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
    vUv = uv;
    vPos = position;
}
`;
