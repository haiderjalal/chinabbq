// Real-video AR: places a plate whose top surface plays the dish video, on a surface
// the phone detects (WebXR hit-test). Android Chrome (ARCore) only.
// Loaded from the browser only, because three.js needs `window`.
import * as THREE from 'three';

let activeSession = null;

// Ends the current AR session (wired to the on-screen Close button).
export function endVideoAr() {
  activeSession?.end().catch(() => {});
}

export async function isVideoArSupported() {
  if (typeof navigator === 'undefined' || !navigator.xr) return false;
  try {
    return await navigator.xr.isSessionSupported('immersive-ar');
  } catch {
    return false;
  }
}

// Must be called from a user gesture (a tap). Resolves when the AR session ends.
export async function startVideoAr({ video, overlay }) {
  const supported = await isVideoArSupported();
  if (!supported) throw new Error('unsupported');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.xr.enabled = true;
  renderer.domElement.style.position = 'fixed';
  renderer.domElement.style.inset = '0';
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 20);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x553322, 2.2));
  const key = new THREE.DirectionalLight(0xfff1e0, 1.4);
  key.position.set(0.6, 1.5, 0.8);
  scene.add(key);

  // Dish: ceramic plate with the real video on its top surface.
  const R = 0.12;
  const texture = new THREE.VideoTexture(video);
  texture.colorSpace = THREE.SRGBColorSpace;
  const dish = new THREE.Group();
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R * 0.94, 0.022, 72),
    new THREE.MeshStandardMaterial({ color: 0xd9c9a8, metalness: 0.6, roughness: 0.3 }),
  );
  rim.position.y = 0.011;
  const food = new THREE.Mesh(
    new THREE.CircleGeometry(R * 0.9, 72),
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.55 }),
  );
  food.rotation.x = -Math.PI / 2;
  food.position.y = 0.0225;
  dish.add(rim, food);
  dish.visible = false;
  scene.add(dish);

  // Reticle: shows where the dish will land.
  const reticle = new THREE.Mesh(
    new THREE.RingGeometry(0.1, 0.12, 48).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x7cffb2 }),
  );
  reticle.matrixAutoUpdate = false;
  reticle.visible = false;
  scene.add(reticle);

  let hitTestSource = null;
  let hitTestRequested = false;

  const controller = renderer.xr.getController(0);
  controller.addEventListener('select', () => {
    if (!reticle.visible) return;
    dish.position.setFromMatrixPosition(reticle.matrix);
    dish.visible = true;
    video.play().catch(() => {});
  });
  scene.add(controller);

  const session = await navigator.xr.requestSession('immersive-ar', {
    requiredFeatures: ['hit-test'],
    optionalFeatures: ['dom-overlay'],
    domOverlay: overlay ? { root: overlay } : undefined,
  });

  activeSession = session;
  renderer.xr.setReferenceSpaceType('local');
  await renderer.xr.setSession(session);
  video.muted = true;
  video.loop = true;
  video.play().catch(() => {});

  renderer.setAnimationLoop((_, frame) => {
    if (frame) {
      const refSpace = renderer.xr.getReferenceSpace();
      if (!hitTestRequested) {
        hitTestRequested = true;
        session.requestReferenceSpace('viewer').then((viewerSpace) =>
          session.requestHitTestSource({ space: viewerSpace }).then((source) => {
            hitTestSource = source;
          }),
        );
      }
      if (hitTestSource) {
        const hits = frame.getHitTestResults(hitTestSource);
        if (hits.length) {
          const pose = hits[0].getPose(refSpace);
          reticle.visible = true;
          reticle.matrix.fromArray(pose.transform.matrix);
          reticle.updateMatrixWorld(true);
        } else {
          reticle.visible = false;
        }
      }
    }
    renderer.render(scene, camera);
  });

  return new Promise((resolve) => {
    session.addEventListener('end', () => {
      activeSession = null;
      renderer.setAnimationLoop(null);
      texture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      resolve();
    });
  });
}
