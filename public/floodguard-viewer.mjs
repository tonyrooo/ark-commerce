import {
  ACESFilmicToneMapping, AnimationMixer, Box3, CanvasTexture, Color, DirectionalLight, HemisphereLight,
  LoopOnce, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Scene, Spherical, Vector3, WebGLRenderer
} from './vendor/three/three.module.min.mjs';
import { GLTFLoader } from './vendor/three/GLTFLoader.mjs';
import { OrbitControls } from './vendor/three/OrbitControls.mjs';

const modelUrl = '/models/floodguard-v2.glb';
const views = {
  hero:{direction:[-1.02,.415,1.65]},
  side:{direction:[.02,.18,1]},
  rear:{direction:[1.21,.46,.97]},
  top:{direction:[-.35,1.54,.72]},
  hardware:{direction:[-.92,.31,1.22]}
};

function contactShadow() {
  const canvas = document.createElement('canvas');
  canvas.width=128;
  canvas.height=128;
  const ctx=canvas.getContext('2d');
  const gradient=ctx.createRadialGradient(64,64,7,64,64,64);
  gradient.addColorStop(0,'rgba(22,35,49,0.4)');
  gradient.addColorStop(.54,'rgba(31,45,51,0.22)');
  gradient.addColorStop(1,'rgba(31,45,51,0)');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,128,128);
  const shadow=new Mesh(new PlaneGeometry(3.02,1.79),new MeshBasicMaterial({
    map:new CanvasTexture(canvas),transparent:true,depthWrite:false
  }));
  shadow.rotation.x=-Math.PI/2;
  return shadow;
}

function releaseModel(group) {
  const textures=new Set();
  const materials=new Set();
  group.traverse(node=>{
    node.geometry?.dispose();
    if (!node.material) return;
    for (const material of [node.material].flat()) {
      materials.add(material);
      for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
    }
  });
  for (const material of materials) material.dispose();
  for (const texture of textures) {
    texture.source?.data?.close?.();
    texture.dispose();
  }
}

function getAnimationBounds(model,clip,rest) {
  const mixer=new AnimationMixer(model);
  const action=mixer.clipAction(clip);
  const envelope=rest.clone();
  action.play();
  for (let step=1;step<24;step++) {
    mixer.setTime(clip.duration*step/24);
    envelope.union(new Box3().setFromObject(model));
  }
  action.stop();
  mixer.uncacheRoot(model);
  return envelope;
}

export function mountFloodguardViewer(panel,copy) {
  const stage=panel.querySelector('.model-stage');
  const status=stage.querySelector('[role=status]');
  const buttons=[...panel.querySelectorAll('[data-model-view]')];
  const animationButton=panel.querySelector('[data-model-animation]');
  const canvas=document.createElement('canvas');
  canvas.tabIndex=0;
  canvas.setAttribute('aria-label',copy.canvas);
  let renderer;
  try {
    renderer=new WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});
  } catch {
    status.textContent=copy.error;
    return () => {};
  }
  stage.prepend(canvas);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.toneMapping=ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.07;
  const scene=new Scene();
  scene.background=new Color('#e9eee8');
  scene.add(new HemisphereLight('#f4f8ff','#727c67',1.31));
  const light=(position,color,intensity)=>{
    const source=new DirectionalLight(color,intensity);
    source.position.set(...position);
    scene.add(source);
  };
  light([-3.4,5.7,4.8],'#fff1e1',2.16);
  light([4,2.2,2],'#dce8ff',.77);
  light([1.1,3.5,-4.5],'#e6f0ff',1.14);
  const shadow=contactShadow();
  scene.add(shadow);
  const camera=new PerspectiveCamera(34,1,.04,32);
  const controls=new OrbitControls(camera,canvas);
  controls.enablePan=false;
  controls.enableDamping=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.dampingFactor=.15;
  controls.minDistance=.7;
  controls.maxDistance=10.5;
  controls.minPolarAngle=.17;
  controls.maxPolarAngle=Math.PI*.52;
  let frame=0;
  let disposed=false;
  let model;
  let assembledBounds;
  let animatedBounds;
  let anchorBounds;
  let mixer;
  let action;
  let playing=false;
  let lastFrame;
  let currentView='hero';
  function requestFrame() {
    if (disposed || frame) return;
    frame=requestAnimationFrame(now=>{
      frame=0;
      if (playing) {
        const delta=lastFrame===undefined?0:Math.min((now-lastFrame)/1000,.1);
        lastFrame=now;
        mixer.update(delta);
        if (playing) requestFrame();
      }
      controls.update();
      renderer.render(scene,camera);
    });
  }
  controls.addEventListener('change',requestFrame);
  function fit(size,closeup) {
    const vertical=Math.tan(camera.fov*Math.PI/360);
    const horizontal=vertical*camera.aspect;
    const span=Math.hypot(size.x,size.z);
    return Math.max(size.y/(vertical*1.24),span/(horizontal*1.51),span*(closeup?1.45:1.60));
  }
  function selectPreset(name) {
    const preset=views[name];
    if (!preset || !assembledBounds) return;
    const closeup=name==='hardware' && !playing && anchorBounds;
    const bounds=closeup?anchorBounds:playing?animatedBounds:assembledBounds;
    const size=bounds.getSize(new Vector3());
    const target=bounds.getCenter(new Vector3());
    if (!closeup) target.y-=.04;
    const distance=fit(size,closeup)*(name==='top'?1.08:1);
    currentView=name;
    controls.target.copy(target);
    camera.position.copy(new Vector3(...preset.direction).normalize().multiplyScalar(distance).add(target));
    controls.update();
    buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.modelView===name)));
    requestFrame();
  }
  function setPlaying(active) {
    if (!action || playing===active) return;
    playing=active;
    lastFrame=undefined;
    if (active) action.reset().play();
    else action.stop();
    animationButton.textContent=active?copy.stop:copy.play;
    animationButton.setAttribute('aria-pressed',String(active));
    buttons.find(button=>button.dataset.modelView==='hardware').disabled=active || !anchorBounds;
    selectPreset('hero');
  }
  function resize() {
    const {clientWidth:width,clientHeight:height}=stage;
    if (!width||!height) return;
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    if (currentView && model) selectPreset(currentView);
    else requestFrame();
  }
  const select=event=>{
    const key=event.target.closest('[data-model-view]')?.dataset.modelView;
    if (key) selectPreset(key);
    if (event.target.closest('[data-model-animation]')) setPlaying(!playing);
  };
  panel.addEventListener('click',select);
  const activateOrbit=()=>{
    currentView=null;
    buttons.forEach(button=>button.setAttribute('aria-pressed','false'));
  };
  controls.addEventListener('start',activateOrbit);
  const arrows={ArrowLeft:[-.13,0],ArrowRight:[.13,0],ArrowUp:[0,-.10],ArrowDown:[0,.10]};
  function handleKey(event) {
    if (!model) return;
    if (event.key==='Home') {
      event.preventDefault();
      selectPreset('hero');
      return;
    }
    const step=arrows[event.key];
    if (!step && !['+','-','='].includes(event.key)) return;
    event.preventDefault();
    activateOrbit();
    const polar=new Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    if (step) {
      polar.theta+=step[0];
      polar.phi=Math.max(controls.minPolarAngle,Math.min(controls.maxPolarAngle,polar.phi+step[1]));
    } else {
      polar.radius=Math.max(controls.minDistance,Math.min(controls.maxDistance,polar.radius*(event.key==='-'?1.12:.89)));
    }
    camera.position.setFromSpherical(polar).add(controls.target);
    controls.update();
    requestFrame();
  }
  canvas.addEventListener('keydown',handleKey);
  const observer=new ResizeObserver(resize);
  observer.observe(stage);
  new GLTFLoader().loadAsync(modelUrl).then(gltf=>{
    if (disposed) {
      releaseModel(gltf.scene);
      return;
    }
    model=gltf.scene;
    assembledBounds=new Box3().setFromObject(model);
    const anchor=model.getObjectByName('Anchor_Front_Left');
    if (anchor) {
      const bounds=new Box3().setFromObject(anchor);
      if (!bounds.isEmpty()) anchorBounds=bounds;
    }
    const clip=gltf.animations.find(entry=>/^Explode and Reassemble/.test(entry.name));
    if (clip) {
      animatedBounds=getAnimationBounds(model,clip,assembledBounds);
      mixer=new AnimationMixer(model);
      action=mixer.clipAction(clip).setLoop(LoopOnce,1);
      action.clampWhenFinished=true;
      mixer.addEventListener('finished',()=>setPlaying(false));
      animationButton.disabled=false;
      animationButton.hidden=false;
    }
    shadow.position.y=assembledBounds.min.y-.008;
    scene.add(model);
    buttons.forEach(button=>button.disabled=button.dataset.modelView==='hardware' && !anchorBounds);
    status.hidden=true;
    stage.dataset.state='ready';
    resize();
  }).catch(()=>{
    if (disposed) return;
    status.textContent=copy.error;
    stage.dataset.state='error';
  });
  resize();
  return ()=>{
    disposed=true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    panel.removeEventListener('click',select);
    canvas.removeEventListener('keydown',handleKey);
    controls.dispose();
    mixer?.stopAllAction();
    if (model) {
      mixer?.uncacheRoot(model);
      releaseModel(model);
    }
    releaseModel(shadow);
    renderer.dispose();
  };
}
