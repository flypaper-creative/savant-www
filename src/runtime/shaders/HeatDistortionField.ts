import * as THREE from 'three';

export function buildHeatDistortionField() {

  const material =
    new THREE.ShaderMaterial({

      transparent:true,

      depthWrite:false,

      uniforms:{

        time:{
          value:0
        }

      },

      vertexShader:`

        varying vec2 vUv;

        void main(){

          vUv=uv;

          vec3 p=position;

          gl_Position=
            projectionMatrix*
            modelViewMatrix*
            vec4(
              p,
              1.0
            );

        }

      `,

      fragmentShader:`

        uniform float time;

        varying vec2 vUv;

        void main(){

          float n=

            sin(
              vUv.x*60.0+
              time*2.0
            ) *

            sin(
              vUv.y*45.0+
              time*1.7
            );

          float a=
            0.03+
            abs(n)*0.05;

          gl_FragColor=
            vec4(
              1.0,
              0.7,
              0.3,
              a
            );

        }

      `
    });

  const mesh =
    new THREE.Mesh(

      new THREE.SphereGeometry(
        2500,
        128,
        128
      ),

      material

    );

  return {
    mesh,
    material
  };
}
