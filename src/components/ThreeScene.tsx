import {
  useEffect,
  useRef
}
from 'react';

import {
  BigBangCompositionRoot
}
from '../runtime/composition/BigBangCompositionRoot';

function ThreeScene() {

  const canvasRef =
    useRef<
      HTMLCanvasElement
    >(null);

  useEffect(() => {

    if (
      !canvasRef.current
    ) {
      return;
    }

    const runtime =
      new BigBangCompositionRoot(
        canvasRef.current
      );

    runtime.initialize();

    return () => {

      const disposable =
        runtime as any;

      if (
        disposable.destroy
      ) {
        disposable.destroy();
      }
    };

  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width:'100%',
        height:'100%',
        display:'block'
      }}
    />
  );
}

export {
  ThreeScene
};

export default ThreeScene;
