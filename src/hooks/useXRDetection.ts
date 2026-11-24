import { useEffect, useState } from 'react';

export interface XRCompatibilityState {
  webglSupported: boolean;
  webglVersion: 'WebGL 2' | 'WebGL 1' | 'No disponible';
  webxrSupported: boolean;
  webxrChecked: boolean;
  isSoftwareRenderer: boolean;
}

export function useXRDetection(): XRCompatibilityState {
  const [state, setState] = useState<XRCompatibilityState>(() => {
    if (typeof document === 'undefined') {
      return {
        webglSupported: true,
        webglVersion: 'WebGL 2',
        webxrSupported: false,
        webxrChecked: false,
        isSoftwareRenderer: false,
      };
    }

    const probe = document.createElement('canvas');
    const gl2 = probe.getContext('webgl2');
    const gl1 = gl2 ? null : probe.getContext('webgl');
    const gl = gl2 || gl1;

    let isSoftware = false;
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const rendererStr = String(gl.getParameter(param) ?? '');
      isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }

    return {
      webglSupported: Boolean(gl),
      webglVersion: gl2 ? 'WebGL 2' : gl1 ? 'WebGL 1' : 'No disponible',
      webxrSupported: false,
      webxrChecked: false,
      isSoftwareRenderer: isSoftware,
    };
  });

  useEffect(() => {
    let active = true;
    const navXr = (
      navigator as Navigator & { xr?: { isSessionSupported: (mode: string) => Promise<boolean> } }
    ).xr;

    if (navXr && typeof navXr.isSessionSupported === 'function') {
      navXr
        .isSessionSupported('immersive-vr')
        .then((supported) => {
          if (active) {
            setState((prev) => ({ ...prev, webxrSupported: supported, webxrChecked: true }));
          }
        })
        .catch(() => {
          if (active) {
            setState((prev) => ({ ...prev, webxrSupported: false, webxrChecked: true }));
          }
        });
    } else {
      setState((prev) => ({ ...prev, webxrSupported: false, webxrChecked: true }));
    }

    return () => {
      active = false;
    };
  }, []);

  return state;
}
