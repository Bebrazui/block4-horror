import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();

// Подмена процедурного монстра на внешнюю GLB/GLTF-модель с анимациями (при наличии файла в public/models/).
// Пример: await loadMonsterGLB(entity, './models/monster.glb', { height: 2.25 });
export async function loadMonsterGLB(entity, url, options = {}) {
  const targetHeight = options.height ?? 2.25;
  const gltf = await loader.loadAsync(url);
  const model = gltf.scene;

  // Автоматическое масштабирование под высоту коридора (WALL_H = 3.35)
  const box = new THREE.Box3().setFromObject(model);
  const size = new THREE.Vector3();
  box.getSize(size);
  const scale = size.y > 0.01 ? targetHeight / size.y : 1;
  model.scale.setScalar(scale);

  // Выравниваем стопы ровно по полу (y = 0)
  const scaledBox = new THREE.Box3().setFromObject(model);
  model.position.y -= scaledBox.min.y;

  model.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  // Скрываем процедурный корпус и подключаем GLB к корневому узлу существа
  entity.bodyGroup.visible = false;
  entity.leftLeg.pivot.visible = false;
  entity.rightLeg.pivot.visible = false;
  entity.root.add(model);

  if (gltf.animations && gltf.animations.length > 0) {
    entity.externalMixer = new THREE.AnimationMixer(model);
    const clip = gltf.animations[0];
    entity.externalAction = entity.externalMixer.clipAction(clip);
    entity.externalAction.play();
  }

  return model;
}
