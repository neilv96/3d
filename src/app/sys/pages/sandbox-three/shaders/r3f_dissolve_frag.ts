export const r3f_dissolve_frag = `
uniform vec3 uColor;
uniform float uTime;
uniform float uFreq;
uniform float uBorder;
uniform sampler2D uTexture;
uniform sampler2D uNoiseTexture;

varying vec3 vPos;
varying vec2 vUv;

void main()
{
    float limit = 1.0-abs(2.0*fract(uFreq*uTime) - 1.0);
    // r = 249.0/255.0;
    // g = 215.0/255.0;
    // b = 28.0/255.0;
		vec4 borderColor = vec4(vec3(249.0/255.0, 215.0/255.0, 28.0/255.0),1.0);
    // vec4 textureColor = texture2D(uTexture, vUv);
    vec4 textureColor = vec4(1.0,0.2,0.1,1.0);
    float level = texture2D(uNoiseTexture, vUv).x;
    if (level > limit - uBorder && level < limit) {
        gl_FragColor = vec4(1.0) * textureColor.a;
        }
		else {
        gl_FragColor = textureColor * step(limit, level);
    }

}`


// https://farazzshaikh.github.io/glNoise/index.html#installation
// gln_tFBMOpts opts = gln_tFBMOpts(1.0, 0.3, 2.0, 5.0, 1.0, 5, false, false);
// // float noise = gln_sfbm(vUv, opts); // THE ORIGINAL CODE FROM THE TUTORIAL
// float noise = gln_sfbm(vPos, opts); //  use the world position instead of the uv for a better effect working on all objects
// noise = gln_normalize(noise);
//
// float progress = uTime;
//
// float alpha = step(1.0 - progress, noise);
// float border = step((1.0 - progress) - uBorder, noise) - alpha;
//
// csm_DiffuseColor.a = alpha + border;
// csm_DiffuseColor.rgb = mix(csm_DiffuseColor.rgb, uColor, border);