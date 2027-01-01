// The air that clears like a curtain (engagement round, item CS-1 of ../../../engagement/BUILD-PLAN.md). The haze of the kit is one strength for the whole picture. This file teaches
// the haze a second strength and colour and an upright edge: to the left of the edge the new air counts, and to the right of it the old air. Nothing is drawn over the picture.
//   airEdge(x, look, density)   x is the edge's place as a share of the picture's width; colour and density are the new air behind it
//   airWhole()                  the haze is one strength for the whole picture again, as it always was
// It must be imported before the first picture is drawn. A scene that never calls airEdge() looks exactly as before.
import { renderer, THREE } from '../../level-kit/stage.js';
const edge = { value: new THREE.Vector4(0, 1, 0, 0) }, colour = { value: new THREE.Color() }, SOFT = 0.022, size = new THREE.Vector2();   // edge: place in dots, half the width of its soft part in dots, the new density, and 1 while there is an edge
const C = THREE.ShaderChunk, was = 'gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );';
if (C.fog_fragment.includes(was) && !C.fog_fragment.includes('airEdge')) {
  C.fog_pars_fragment += '\n#if defined( USE_FOG ) && defined( FOG_EXP2 )\n\tuniform vec4 airEdge;\n\tuniform vec3 airColour;\n#endif';
  C.fog_fragment = C.fog_fragment.replace(was, `vec3 airNow = fogColor;
	#ifdef FOG_EXP2
		if ( airEdge.w > 0.5 ) { float airK = 1.0 - smoothstep( airEdge.x - airEdge.y, airEdge.x + airEdge.y, gl_FragCoord.x ); fogFactor = mix( fogFactor, 1.0 - exp( - airEdge.z * airEdge.z * vFogDepth * vFogDepth ), airK ); airNow = mix( airNow, airColour, airK ); }
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, airNow, fogFactor );`);
  THREE.Material.prototype.onBeforeCompile = function (shader) { shader.uniforms.airEdge = edge; shader.uniforms.airColour = colour; };   // the same two numbers for every material of this page
}
export function airEdge(x, col, density) { renderer.getDrawingBufferSize(size); colour.value.copy(col); edge.value.set((x * (1 + 2 * SOFT) - SOFT) * size.x, SOFT * size.x, density, 1); }
export const airWhole = () => { edge.value.w = 0; };
