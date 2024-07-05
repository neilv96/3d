
//FUNCTIONS:
//
// 1 - Uses a controlled variable (uTime) to move meshes away form its original position in the direction of normal
// 2 - Same as above, except use trigonometric functions to "circle" around original position

export const boxVert = `

uniform float uTime;

varying vec3 vPos;
varying vec3 vNormal;
varying vec2 vUv;




mat3 rotateY(float angle) {
    float c = cos(angle);
    float s = sin(angle);

    return mat3(
        vec3(c, 0.0, s),
        vec3(0.0, 1.0, 0.0),
        vec3(-s, 0.0, c)
    );
}
void main() {
vUv = uv;
vPos = position;
vNormal = normal;


    // mat3 rotationMatrix = mat3(
    //     vec3(cos(uTime), sin(uTime), 0.0),
    //     vec3(sin(uTime), cos(uTime), 0.0),
    //     vec3(0.0, 0.0, 1.0)
    // );
	// vec3 nPos = position + (normal * uTime) * rotationMatrix;
	vec3 nPos = position + (normal * uTime);
	 float rotationAngle = radians(uTime * 50.0);  // Adjust the scale of x if needed
   mat3 rotationMatrix = rotateY(rotationAngle);
    vec3 rotatedPosition = (rotationMatrix * nPos ) ;
	// gl_Position = projectionMatrix * modelViewMatrix * vec4(rotatedPosition, 1.0);
  //  
	gl_Position = projectionMatrix * modelViewMatrix * vec4(nPos, 1.0);
}
`;