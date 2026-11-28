import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* =========================================================
   1. MENU MOBILE
========================================================= */
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================================
   2. DỮ LIỆU CHÚ GIẢI BÀO QUAN (NHÂN THỰC & NHÂN SƠ)
========================================================= */
const CELL_DATA = {
  // --- TẾ BÀO NHÂN THỰC ---
  eu_membrane: {
    symbol: '◉',
    title: 'Màng tế bào (Màng sinh chất)',
    text: 'Lớp màng kép phospholipid bao bọc toàn bộ tế bào nhân thực. Đúp chuột vào mô hình để tách đôi màng và quan sát các bào quan 3D bên trong.',
    fact: 'Bảo vệ tế bào và kiểm soát có chọn lọc sự trao đổi chất với môi trường.'
  },
  eu_nucleus: {
    symbol: '⚛',
    title: 'Nhân tế bào',
    text: 'Trung tâm điều khiển của tế bào nhân thực, được bao bọc bởi màng nhân kép có lỗ nhân. Bên trong chứa hạch nhân và chất nhiễm sắc 3D.',
    fact: 'Lưu giữ vật chất di truyền (ADN) và điều phối mọi hoạt động sống.'
  },
  eu_nucleolus: {
    symbol: '●',
    title: 'Hạch nhân (Nhân con)',
    text: 'Cấu trúc hình cầu đậm đặc nằm sâu bên trong nhân tế bào (nhìn rõ nhất khi tách đôi mô hình).',
    fact: 'Nơi tổng hợp rARN và lắp ráp các tiểu phần của ribosome.'
  },
  eu_chromatin: {
    symbol: '🧬',
    title: 'Chất nhiễm sắc (ADN trong nhân)',
    text: 'Các sợi ADN kết hợp với protein histone cuộn xoắn dạng 3D nằm trong dịch nhân, tạo thành nhiễm sắc thể khi phân bào.',
    fact: 'Mang bộ mã di truyền quy định đặc điểm của toàn bộ sinh vật.'
  },
  eu_mito: {
    symbol: '⚡',
    title: 'Ti thể',
    text: 'Bào quan có hai lớp màng; màng trong gấp nếp tạo thành các mào (cristae) dạng dải 3D nhằm tăng diện tích bề mặt.',
    fact: '“Nhà máy năng lượng” thực hiện hô hấp tế bào để tạo ra phần lớn ATP.'
  },
  eu_er: {
    symbol: '≋',
    title: 'Lưới nội chất',
    text: 'Hệ thống màng gấp nếp thành các túi và ống thông nhau bao quanh nhân; vùng có đính hạt ribosome là lưới nội chất hạt.',
    fact: 'Tổng hợp, gấp cuộn protein (lưới hạt) và tổng hợp lipid, giải độc (lưới trơn).'
  },
  eu_golgi: {
    symbol: '▤',
    title: 'Bộ máy Golgi',
    text: 'Gồm các túi màng dẹt xếp chồng lên nhau cùng nhiều túi tiết hình cầu nảy chồi ở hai đầu.',
    fact: 'Tiếp nhận, biến đổi, phân loại và đóng gói protein/lipid để vận chuyển.'
  },
  eu_centrosome: {
    symbol: '⊹',
    title: 'Trung thể',
    text: 'Gồm hai trung tử hình trụ 3D xếp vuông góc với nhau, nằm gần nhân ở tế bào động vật.',
    fact: 'Tổ chức hình thành thoi phân bào giúp chia đều nhiễm sắc thể khi phân chia.'
  },
  eu_lysosome: {
    symbol: '◌',
    title: 'Lysosome & Túi tiết',
    text: 'Các bào quan hình cầu có màng đơn chứa hệ enzyme thủy phân mạnh.',
    fact: 'Phân giải chất thải, bào quan già hỏng và tiêu hóa các thành phần ngoại lai.'
  },
  eu_ribosome: {
    symbol: '•',
    title: 'Ribosome (80S)',
    text: 'Các hạt nhỏ không có màng bao bọc, phân bố tự do trong tế bào chất hoặc bám trên lưới nội chất hạt.',
    fact: 'Trực tiếp dịch mã mARN để tổng hợp chuỗi polypeptide (protein).'
  },

  // --- TẾ BÀO NHÂN SƠ ---
  pro_wall: {
    symbol: '▦',
    title: 'Thành tế bào (Peptidoglycan)',
    text: 'Lớp vỏ cứng bao bên ngoài màng sinh chất của vi khuẩn. Đúp chuột để tách đôi theo trục dọc và soi vào bên trong.',
    fact: 'Quy định hình dạng ổn định và chống vỡ tế bào do áp suất thẩm thấu.'
  },
  pro_membrane: {
    symbol: '◉',
    title: 'Màng sinh chất',
    text: 'Nằm ngay sát bên trong thành tế bào, tạo ranh giới trực tiếp với tế bào chất.',
    fact: 'Trao đổi chất chọn lọc và đảm nhận luôn một số phản ứng tạo năng lượng.'
  },
  pro_nucleoid: {
    symbol: '➰',
    title: 'Vùng nhân (Nucleoid)',
    text: 'Phân tử ADN vòng trần siêu xoắn 3D tập trung ở giữa tế bào, hoàn toàn KHÔNG có màng nhân bao bọc.',
    fact: 'Chứa bộ gen chính điều khiển các hoạt động sống của tế bào nhân sơ.'
  },
  pro_plasmid: {
    symbol: '◯',
    title: 'Plasmid',
    text: 'Các vòng ADN 3D kích thước nhỏ, nằm độc lập ngoài vùng nhân và có thể tự nhân đôi.',
    fact: 'Thường mang gen đặc biệt như gen kháng kháng sinh; rất hay dùng trong công nghệ gen.'
  },
  pro_ribosome: {
    symbol: '•',
    title: 'Ribosome (70S)',
    text: 'Các hạt nhỏ nằm rải rác khắp tế bào chất, kích thước nhỏ hơn ribosome 80S của tế bào nhân thực.',
    fact: 'Tổng hợp toàn bộ protein cho tế bào vi khuẩn.'
  },
  pro_flagellum: {
    symbol: '〰',
    title: 'Roi (Flagellum)',
    text: 'Cấu trúc dạng sợi xoắn 3D vươn dài từ một cực của tế bào, xoay liên tục như chân vịt.',
    fact: 'Giúp vi khuẩn di chuyển linh hoạt trong môi trường lỏng.'
  },
  pro_pili: {
    symbol: '✳',
    title: 'Lông (Pili / Nhung mao)',
    text: 'Các sợi ngắn mọc tua tủa xung quanh mặt ngoài thành tế bào.',
    fact: 'Giúp vi khuẩn bám chặt vào bề mặt vật chủ hoặc trao đổi vật chất di truyền.'
  }
};

/* =========================================================
   3. HÀM HỖ TRỢ DỰNG SCENE, EASING & HIGHLIGHT
========================================================= */
function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function createInteractiveViewport(container, { cameraPos, minDistance, maxDistance }) {
  const scene = new THREE.Scene();

  const width = container.clientWidth || 600;
  const height = container.clientHeight || 450;

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  const defaultCameraPos = new THREE.Vector3(...cameraPos);
  camera.position.copy(defaultCameraPos);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  // Hệ thống ánh sáng studio làm nổi khối 3D
  const ambient = new THREE.AmbientLight(0xd9f7eb, 0.78);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
  keyLight.position.set(7, 9, 8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x52e0a8, 0.85);
  rimLight.position.set(-7, -4, -6);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0x66c9fa, 0.95, 25);
  fillLight.position.set(-5, 5, 6);
  scene.add(fillLight);

  // OrbitControls: kéo xoay + lăn chuột phóng to/thu nhỏ mượt mà
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableZoom = true;
  controls.zoomSpeed = 1.15;
  controls.enablePan = false;
  controls.minDistance = minDistance;
  controls.maxDistance = maxDistance;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 1.45;

  // Hỗ trợ bay camera mượt khi bấm "Đặt lại"
  let isResettingCamera = false;
  const originTarget = new THREE.Vector3(0, 0, 0);

  const cancelReset = () => {
    isResettingCamera = false;
  };
  renderer.domElement.addEventListener('pointerdown', cancelReset);
  renderer.domElement.addEventListener('wheel', cancelReset, { passive: true });

  function triggerCameraReset() {
    isResettingCamera = true;
  }

  function updateCameraReset() {
    if (!isResettingCamera) return;
    camera.position.lerp(defaultCameraPos, 0.1);
    controls.target.lerp(originTarget, 0.1);
    if (camera.position.distanceTo(defaultCameraPos) < 0.02) {
      camera.position.copy(defaultCameraPos);
      controls.target.copy(originTarget);
      isResettingCamera = false;
    }
  }

  // Tự động co giãn theo kích thước khung
  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);

  return { scene, camera, renderer, controls, triggerCameraReset, updateCameraReset };
}

// Gắn metadata & lưu độ phát sáng gốc cho hiệu ứng highlight
function tagPart(object3D, partKey) {
  object3D.userData.partKey = partKey;
  object3D.traverse((child) => {
    if (child.isMesh) {
      child.userData.partKey = partKey;
      if (child.material && typeof child.material.emissiveIntensity === 'number') {
        child.userData.baseEmissive = child.material.emissiveIntensity;
      }
    }
  });
  return object3D;
}

// Lấy vector tọa độ chuột chuẩn hóa [-1, 1] cho Raycaster
function getPointerNDC(event, domElement) {
  const rect = domElement.getBoundingClientRect();
  return new THREE.Vector2(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    -((event.clientY - rect.top) / rect.height) * 2 + 1
  );
}

/* =========================================================
   4. DỰNG MÔ HÌNH 3D TẾ BÀO NHÂN THỰC (CHIA ĐÔI + ANIMATION SỐNG)
========================================================= */
function buildEukaryoticCell() {
  const root = new THREE.Group();
  const radius = 2.75;

  // --- A. VỎ MÀNG TẾ BÀO CHIA LÀM 2 NỬA BẰNG NHAU (TRÁI & PHẢI) ---
  const leftHalf = new THREE.Group();
  const rightHalf = new THREE.Group();

  const membraneMat = new THREE.MeshPhysicalMaterial({
    color: 0x4be0a8,
    emissive: 0x0b3a29,
    emissiveIntensity: 0.35,
    roughness: 0.22,
    metalness: 0.05,
    transmission: 0.52,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x7ef2c5,
    emissive: 0x1a7050,
    emissiveIntensity: 0.42,
    roughness: 0.35,
    side: THREE.DoubleSide
  });

  const cytoFaceMat = new THREE.MeshBasicMaterial({
    color: 0x2ec28b,
    transparent: true,
    opacity: 0.1,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const leftShell = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 48, 32, -Math.PI / 2, Math.PI),
    membraneMat
  );
  const leftRim = new THREE.Mesh(new THREE.RingGeometry(radius - 0.12, radius, 48), rimMat);
  leftRim.rotation.y = Math.PI / 2;
  const leftCyto = new THREE.Mesh(new THREE.CircleGeometry(radius - 0.12, 48), cytoFaceMat);
  leftCyto.rotation.y = Math.PI / 2;
  leftHalf.add(leftShell, leftRim, leftCyto);
  tagPart(leftHalf, 'eu_membrane');

  const rightShell = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 48, 32, Math.PI / 2, Math.PI),
    membraneMat
  );
  const rightRim = new THREE.Mesh(new THREE.RingGeometry(radius - 0.12, radius, 48), rimMat);
  rightRim.rotation.y = -Math.PI / 2;
  const rightCyto = new THREE.Mesh(new THREE.CircleGeometry(radius - 0.12, 48), cytoFaceMat);
  rightCyto.rotation.y = -Math.PI / 2;
  rightHalf.add(rightShell, rightRim, rightCyto);
  tagPart(rightHalf, 'eu_membrane');

  root.add(leftHalf, rightHalf);

  // --- B. NỘI THẤT 3D BÊN TRONG ---
  const interior = new THREE.Group();
  root.add(interior);

  // Danh sách bào quan có chuyển động giãn nhẹ khi tách đôi & lơ lửng tự nhiên
  const animatedOrganelles = [];
  function registerOrganelle(obj, explodeScale = 0.16, floatAmp = 0.045, speed = 1.4, phase = 0) {
    animatedOrganelles.push({
      obj,
      basePos: obj.position.clone(),
      explodeScale,
      floatAmp,
      speed,
      phase
    });
  }

  // 1. NHÂN TẾ BÀO (Màng nhân tách nhẹ lộ Hạch nhân & Chất nhiễm sắc 3D)
  const nucleusGroup = new THREE.Group();
  nucleusGroup.position.set(0, 0.12, 0);
  const nucRadius = 1.02;

  const nucMat = new THREE.MeshPhysicalMaterial({
    color: 0x9b7bf7,
    emissive: 0x2b175c,
    emissiveIntensity: 0.4,
    roughness: 0.28,
    transparent: true,
    opacity: 0.68,
    side: THREE.DoubleSide
  });

  const nucLeft = new THREE.Group();
  const nucLeftMesh = new THREE.Mesh(
    new THREE.SphereGeometry(nucRadius, 36, 24, -Math.PI / 2, Math.PI),
    nucMat
  );
  const nucLeftRim = new THREE.Mesh(
    new THREE.RingGeometry(nucRadius - 0.07, nucRadius, 36),
    new THREE.MeshStandardMaterial({ color: 0xc9b6ff, emissive: 0x452b8a, emissiveIntensity: 0.35, side: THREE.DoubleSide })
  );
  nucLeftRim.rotation.y = Math.PI / 2;
  nucLeft.add(nucLeftMesh, nucLeftRim);

  const nucRight = new THREE.Group();
  const nucRightMesh = new THREE.Mesh(
    new THREE.SphereGeometry(nucRadius, 36, 24, Math.PI / 2, Math.PI),
    nucMat
  );
  const nucRightRim = new THREE.Mesh(
    new THREE.RingGeometry(nucRadius - 0.07, nucRadius, 36),
    new THREE.MeshStandardMaterial({ color: 0xc9b6ff, emissive: 0x452b8a, emissiveIntensity: 0.35, side: THREE.DoubleSide })
  );
  nucRightRim.rotation.y = -Math.PI / 2;
  nucRight.add(nucRightMesh, nucRightRim);

  // Lỗ màng nhân 3D
  const poreGeo = new THREE.TorusGeometry(0.06, 0.018, 8, 16);
  const poreMat = new THREE.MeshStandardMaterial({ color: 0xe3d8ff, emissive: 0x3b2478, emissiveIntensity: 0.3, roughness: 0.4 });
  for (let i = 0; i < 26; i++) {
    const theta = Math.acos(1 - 2 * ((i + 0.5) / 26));
    const phi = Math.PI * (1 + Math.sqrt(5)) * i;
    const px = nucRadius * Math.sin(theta) * Math.cos(phi);
    const py = nucRadius * Math.cos(theta);
    const pz = nucRadius * Math.sin(theta) * Math.sin(phi);
    const pore = new THREE.Mesh(poreGeo, poreMat);
    pore.position.set(px, py, pz);
    pore.lookAt(px * 2, py * 2, pz * 2);
    if (px < 0) nucLeft.add(pore);
    else nucRight.add(pore);
  }

  tagPart(nucLeft, 'eu_nucleus');
  tagPart(nucRight, 'eu_nucleus');
  nucleusGroup.add(nucLeft, nucRight);

  // Hạch nhân (Nucleolus) 3D đập nhịp nhẹ
  const nucleolus = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 28, 28),
    new THREE.MeshStandardMaterial({
      color: 0xff7bd5,
      emissive: 0x992478,
      emissiveIntensity: 0.72,
      roughness: 0.28
    })
  );
  tagPart(nucleolus, 'eu_nucleolus');
  nucleusGroup.add(nucleolus);

  // Sợi Chất nhiễm sắc / ADN 3D xoay chậm bên trong nhân
  const chromatinPts = [];
  for (let i = 0; i <= 90; i++) {
    const t = (i / 90) * Math.PI * 6;
    const r = 0.52 + 0.22 * Math.sin(t * 2.3);
    chromatinPts.push(
      new THREE.Vector3(
        r * Math.cos(t) * Math.sin(t * 0.45),
        r * Math.sin(t) * Math.cos(t * 0.35),
        r * Math.cos(t * 0.7)
      )
    );
  }
  const chromatin = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(chromatinPts), 140, 0.032, 8, false),
    new THREE.MeshStandardMaterial({
      color: 0x7ef7ff,
      emissive: 0x1d7b8c,
      emissiveIntensity: 0.58,
      roughness: 0.32
    })
  );
  tagPart(chromatin, 'eu_chromatin');
  nucleusGroup.add(chromatin);
  interior.add(nucleusGroup);

  // 2. TI THỂ 3D (Vỏ ngoài bán trong suốt + Mào Cristae 3D bên trong)
  function createMitochondrion(pos, rot, phase) {
    const mito = new THREE.Group();
    const outer = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.54, 12, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0xff8a5b,
        emissive: 0x5c220c,
        emissiveIntensity: 0.38,
        roughness: 0.28,
        transparent: true,
        opacity: 0.72
      })
    );

    const cristaePts = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const y = (u - 0.5) * 0.68;
      const x = Math.sin(u * Math.PI * 7) * 0.13;
      const z = Math.cos(u * Math.PI * 3.5) * 0.07;
      cristaePts.push(new THREE.Vector3(x, y, z));
    }
    const cristae = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cristaePts), 64, 0.032, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0xffe08a,
        emissive: 0xc97b18,
        emissiveIntensity: 0.68,
        roughness: 0.35
      })
    );

    mito.add(outer, cristae);
    mito.position.set(...pos);
    mito.rotation.set(...rot);
    tagPart(mito, 'eu_mito');
    registerOrganelle(mito, 0.2, 0.055, 1.5, phase);
    return mito;
  }

  interior.add(
    createMitochondrion([1.52, 0.85, 0.72], [0.4, 0.3, -0.7], 0.0),
    createMitochondrion([-1.58, -0.75, 0.78], [-0.5, 0.2, 0.8], 1.6),
    createMitochondrion([0.95, -1.52, -0.68], [0.8, 0.6, 0.4], 3.1),
    createMitochondrion([-0.9, 1.52, -0.75], [-0.3, 0.8, -0.6], 4.5)
  );

  // 3. LƯỚI NỘI CHẤT HẠT 3D
  const erGroup = new THREE.Group();
  const erMat = new THREE.MeshStandardMaterial({
    color: 0x4cc7f0,
    emissive: 0x0e445c,
    emissiveIntensity: 0.42,
    roughness: 0.35
  });
  const riboMat = new THREE.MeshStandardMaterial({
    color: 0xfff099,
    emissive: 0x705d14,
    emissiveIntensity: 0.45,
    roughness: 0.4
  });
  const riboGeo = new THREE.SphereGeometry(0.045, 10, 10);

  [1.26, 1.48, 1.7].forEach((r, idx) => {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.085, 14, 36, Math.PI * 0.92),
      erMat
    );
    arc.scale.set(1, 1, 1.9);
    arc.rotation.set(0.35 + idx * 0.16, -0.45, Math.PI * 0.58);
    arc.position.set(-0.08, 0.08, -0.1);
    erGroup.add(arc);

    for (let k = 0; k < 8; k++) {
      const ang = (k / 7) * Math.PI * 0.85 + 0.05;
      const dot = new THREE.Mesh(riboGeo, riboMat);
      dot.position.set(Math.cos(ang) * r, Math.sin(ang) * r, (k % 2 === 0 ? 1 : -1) * 0.1);
      arc.add(dot);
    }
  });
  tagPart(erGroup, 'eu_er');
  registerOrganelle(erGroup, 0.1, 0.03, 1.1, 0.8);
  interior.add(erGroup);

  // 4. BỘ MÁY GOLGI 3D
  const golgiGroup = new THREE.Group();
  const golgiMat = new THREE.MeshStandardMaterial({
    color: 0xf7b955,
    emissive: 0x633b08,
    emissiveIntensity: 0.42,
    roughness: 0.32
  });

  for (let i = 0; i < 5; i++) {
    const sac = new THREE.Mesh(
      new THREE.TorusGeometry(0.42 + i * 0.09, 0.052, 12, 24, Math.PI * 0.78),
      golgiMat
    );
    sac.scale.set(1, 1, 1.35);
    sac.position.set(0, (i - 2) * 0.11, 0);
    golgiGroup.add(sac);
  }
  [
    [0.72, 0.12, 0.1],
    [0.84, -0.08, -0.05],
    [-0.25, 0.45, 0.12],
    [0.62, -0.28, 0.16]
  ].forEach((p) => {
    const vesicle = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), golgiMat);
    vesicle.position.set(...p);
    golgiGroup.add(vesicle);
  });
  golgiGroup.position.set(1.22, -0.72, 1.15);
  golgiGroup.rotation.set(0.5, -0.75, 0.3);
  tagPart(golgiGroup, 'eu_golgi');
  registerOrganelle(golgiGroup, 0.22, 0.05, 1.3, 2.2);
  interior.add(golgiGroup);

  // 5. TRUNG THỂ 3D
  const centrosome = new THREE.Group();
  const centrioleMat = new THREE.MeshStandardMaterial({
    color: 0x7df57d,
    emissive: 0x1a5c1a,
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.38, 9), centrioleMat);
  const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.38, 9), centrioleMat);
  c2.rotation.z = Math.PI / 2;
  c2.position.set(0.14, -0.1, 0.12);
  centrosome.add(c1, c2);
  centrosome.position.set(0.78, 1.35, 0.72);
  centrosome.rotation.set(0.4, 0.3, -0.2);
  tagPart(centrosome, 'eu_centrosome');
  registerOrganelle(centrosome, 0.18, 0.045, 1.6, 1.1);
  interior.add(centrosome);

  // 6. LYSOSOME & TÚI TIẾT 3D
  const lysoMat = new THREE.MeshStandardMaterial({
    color: 0x5ce0d8,
    emissive: 0x11524e,
    emissiveIntensity: 0.45,
    roughness: 0.25
  });
  [
    [-1.25, 0.95, 1.15, 0.19, 0.4],
    [0.25, -1.68, 1.05, 0.16, 1.9],
    [-1.45, -0.15, -1.25, 0.21, 3.3],
    [1.68, -0.1, -0.95, 0.17, 4.9]
  ].forEach(([x, y, z, r, phase]) => {
    const lyso = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 20), lysoMat);
    lyso.position.set(x, y, z);
    tagPart(lyso, 'eu_lysosome');
    registerOrganelle(lyso, 0.22, 0.06, 1.8, phase);
    interior.add(lyso);
  });

  // 7. RIBOSOME TỰ DO 3D
  const freeRiboGroup = new THREE.Group();
  for (let i = 0; i < 28; i++) {
    const phi = Math.acos(1 - 2 * ((i + 0.5) / 28));
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const dist = 1.45 + (i % 4) * 0.24;
    const rDot = new THREE.Mesh(riboGeo, riboMat);
    rDot.position.set(
      dist * Math.sin(phi) * Math.cos(theta),
      dist * Math.cos(phi),
      dist * Math.sin(phi) * Math.sin(theta)
    );
    freeRiboGroup.add(rDot);
  }
  tagPart(freeRiboGroup, 'eu_ribosome');
  interior.add(freeRiboGroup);

  function update(splitProgress, elapsed, selectedKey) {
    const eased = easeInOutCubic(splitProgress);

    // Tách đôi đối xứng 2 nửa vỏ màng tế bào + xoay nhẹ góc mở trưng bày
    leftHalf.position.x = -eased * 2.25;
    rightHalf.position.x = eased * 2.25;
    leftHalf.rotation.y = -eased * 0.22;
    rightHalf.rotation.y = eased * 0.22;

    // Vỏ màng nhân hé mở lộ Hạch nhân & Chất nhiễm sắc 3D
    nucLeft.position.x = -eased * 0.48;
    nucRight.position.x = eased * 0.48;

    // Nhịp sống sinh học bên trong nhân
    const pulse = 1 + Math.sin(elapsed * 2.4) * 0.045;
    nucleolus.scale.setScalar(pulse);
    chromatin.rotation.y = elapsed * 0.35;
    chromatin.rotation.x = Math.sin(elapsed * 0.5) * 0.15;

    // Giãn nhẹ các bào quan khi tách đôi + lơ lửng tự nhiên trong tế bào chất
    animatedOrganelles.forEach((item) => {
      const k = 1 + eased * item.explodeScale;
      item.obj.position.set(
        item.basePos.x * k,
        item.basePos.y * k + Math.sin(elapsed * item.speed + item.phase) * item.floatAmp,
        item.basePos.z * k
      );
    });

    // Ribosome xoay cực chậm như dòng chuyển động bào tương
    freeRiboGroup.rotation.y = elapsed * 0.08;

    // Highlight nhấp nháy bào quan đang được chọn
    const glowBoost = 0.55 + Math.sin(elapsed * 5.0) * 0.25;
    root.traverse((child) => {
      if (child.isMesh && typeof child.userData.baseEmissive === 'number') {
        const isSelected = selectedKey && child.userData.partKey === selectedKey && selectedKey !== 'eu_membrane';
        child.material.emissiveIntensity = isSelected
          ? child.userData.baseEmissive + glowBoost
          : child.userData.baseEmissive;
      }
    });
  }

  return { root, update };
}

/* =========================================================
   5. DỰNG MÔ HÌNH 3D TẾ BÀO NHÂN SƠ (CHIA ĐÔI + ROI XOAY 3D)
========================================================= */
function buildProkaryoticCell() {
  const root = new THREE.Group();
  const R = 1.28;
  const Rin = 1.14;
  const halfLen = 1.55;

  const leftHalf = new THREE.Group();
  const rightHalf = new THREE.Group();

  const wallMat = new THREE.MeshPhysicalMaterial({
    color: 0x4db8f0,
    emissive: 0x0b3552,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    transparent: true,
    opacity: 0.48,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const innerMemMat = new THREE.MeshPhysicalMaterial({
    color: 0x52e0a8,
    emissive: 0x0e4732,
    emissiveIntensity: 0.35,
    roughness: 0.32,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const wallCutRimMat = new THREE.MeshStandardMaterial({
    color: 0x8cd9ff,
    emissive: 0x165578,
    emissiveIntensity: 0.35,
    roughness: 0.35,
    side: THREE.DoubleSide
  });

  const memCutRimMat = new THREE.MeshStandardMaterial({
    color: 0x7ef2c5,
    emissive: 0x12573c,
    emissiveIntensity: 0.35,
    roughness: 0.35,
    side: THREE.DoubleSide
  });

  function createCapsuleHalf(side) {
    const halfGroup = new THREE.Group();

    const wallGroup = new THREE.Group();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(R, R, halfLen, 42, 1, true), wallMat);
    cyl.rotation.z = Math.PI / 2;
    cyl.position.x = (side * halfLen) / 2;

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(R, 42, 24, side < 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI),
      wallMat
    );
    cap.position.x = side * halfLen;

    const wallRim = new THREE.Mesh(new THREE.RingGeometry(Rin, R, 42), wallCutRimMat);
    wallRim.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    wallGroup.add(cyl, cap, wallRim);
    tagPart(wallGroup, 'pro_wall');

    const memGroup = new THREE.Group();
    const inCyl = new THREE.Mesh(new THREE.CylinderGeometry(Rin, Rin, halfLen, 36, 1, true), innerMemMat);
    inCyl.rotation.z = Math.PI / 2;
    inCyl.position.x = (side * halfLen) / 2;

    const inCap = new THREE.Mesh(
      new THREE.SphereGeometry(Rin, 36, 20, side < 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI),
      innerMemMat
    );
    inCap.position.x = side * halfLen;

    const memRim = new THREE.Mesh(new THREE.RingGeometry(Rin - 0.08, Rin, 36), memCutRimMat);
    memRim.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    memGroup.add(inCyl, inCap, memRim);
    tagPart(memGroup, 'pro_membrane');

    // Lông (Pili) 3D
    const piliGroup = new THREE.Group();
    const piliGeo = new THREE.CylinderGeometry(0.014, 0.024, 0.42, 6);
    const piliMat = new THREE.MeshStandardMaterial({
      color: 0x9be3ff,
      emissive: 0x1c5973,
      emissiveIntensity: 0.3,
      roughness: 0.4
    });

    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const xPos = side * (0.25 + ((i * 0.37) % (halfLen - 0.2)));
      const pilus = new THREE.Mesh(piliGeo, piliMat);
      const yPos = Math.cos(ang) * (R + 0.16);
      const zPos = Math.sin(ang) * (R + 0.16);
      pilus.position.set(xPos, yPos, zPos);
      pilus.lookAt(xPos, yPos * 2, zPos * 2);
      pilus.rotateX(Math.PI / 2);
      piliGroup.add(pilus);
    }
    tagPart(piliGroup, 'pro_pili');

    halfGroup.add(wallGroup, memGroup, piliGroup);
    return halfGroup;
  }

  leftHalf.add(createCapsuleHalf(-1));
  rightHalf.add(createCapsuleHalf(1));

  // Roi (Flagellum) 3D gắn trên trục xoay tạo hiệu ứng chân vịt sống động
  const flagellumPivot = new THREE.Group();
  flagellumPivot.position.set(-(halfLen + R), 0, 0);

  const flagPts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const amp = Math.min(1, u * 3.2) * 0.34;
    flagPts.push(
      new THREE.Vector3(
        -u * 2.55,
        Math.sin(u * Math.PI * 4) * amp,
        Math.cos(u * Math.PI * 4) * amp
      )
    );
  }
  const flagellum = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(flagPts), 72, 0.055, 10, false),
    new THREE.MeshStandardMaterial({
      color: 0x7ef2c5,
      emissive: 0x166346,
      emissiveIntensity: 0.48,
      roughness: 0.28
    })
  );
  flagellumPivot.add(flagellum);
  tagPart(flagellumPivot, 'pro_flagellum');
  leftHalf.add(flagellumPivot);

  root.add(leftHalf, rightHalf);

  // --- NỘI THẤT 3D BÊN TRONG TẾ BÀO NHÂN SƠ ---
  const interior = new THREE.Group();
  root.add(interior);

  // 1. VÙNG NHÂN (Nucleoid): Sợi ADN vòng siêu xoắn 3D
  const nucleoidPts = [];
  for (let i = 0; i < 120; i++) {
    const t = (i / 120) * Math.PI * 2;
    const x = Math.sin(t * 3) * 1.15 + Math.cos(t * 7) * 0.25;
    const y = Math.cos(t * 4) * 0.45 + Math.sin(t * 9) * 0.16;
    const z = Math.sin(t * 5) * 0.45 + Math.cos(t * 6) * 0.16;
    nucleoidPts.push(new THREE.Vector3(x, y, z));
  }
  const nucleoid = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(nucleoidPts, true), 220, 0.055, 10, true),
    new THREE.MeshStandardMaterial({
      color: 0xc29eff,
      emissive: 0x4f2499,
      emissiveIntensity: 0.65,
      roughness: 0.3
    })
  );
  tagPart(nucleoid, 'pro_nucleoid');
  interior.add(nucleoid);

  // 2. PLASMID: Các vòng ADN 3D tự xoay
  const plasmidMat = new THREE.MeshStandardMaterial({
    color: 0xffb36b,
    emissive: 0x803f0a,
    emissiveIntensity: 0.6,
    roughness: 0.3
  });
  const plasmids = [];
  [
    [1.35, 0.48, 0.32, [0.5, 0.4, 0.2]],
    [-1.42, -0.45, 0.38, [-0.6, 0.8, 0.1]],
    [0.2, -0.68, -0.52, [1.1, 0.2, 0.6]]
  ].forEach(([x, y, z, rot]) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.036, 12, 32), plasmidMat);
    ring.position.set(x, y, z);
    ring.rotation.set(...rot);
    tagPart(ring, 'pro_plasmid');
    plasmids.push(ring);
    interior.add(ring);
  });

  // 3. RIBOSOME 70S
  const ribo70Group = new THREE.Group();
  const rGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const rMat = new THREE.MeshStandardMaterial({
    color: 0xffe97d,
    emissive: 0x6b580c,
    emissiveIntensity: 0.45,
    roughness: 0.35
  });
  for (let i = 0; i < 42; i++) {
    const x = ((i * 0.618033) % 1) * 3.4 - 1.7;
    const ang = i * 2.39996;
    const rad = 0.55 + (i % 3) * 0.16;
    const dot = new THREE.Mesh(rGeo, rMat);
    dot.position.set(x, Math.cos(ang) * rad, Math.sin(ang) * rad);
    ribo70Group.add(dot);
  }
  tagPart(ribo70Group, 'pro_ribosome');
  interior.add(ribo70Group);

  function update(splitProgress, elapsed, selectedKey) {
    const eased = easeInOutCubic(splitProgress);

    // Tách đôi đối xứng 2 nửa vỏ vi khuẩn dọc trục ngang
    leftHalf.position.x = -eased * 2.05;
    rightHalf.position.x = eased * 2.05;

    // Roi xoay chân vịt liên tục
    flagellumPivot.rotation.x = elapsed * 4.5;

    // Vùng nhân dao động nhẹ & Plasmid tự xoay
    nucleoid.rotation.x = Math.sin(elapsed * 0.7) * 0.14;
    plasmids.forEach((p, idx) => {
      p.rotation.z = elapsed * (0.9 + idx * 0.25);
      p.rotation.y = elapsed * 0.55;
    });
    ribo70Group.rotation.x = elapsed * 0.15;

    // Highlight nhấp nháy phần đang chọn
    const glowBoost = 0.55 + Math.sin(elapsed * 5.0) * 0.25;
    root.traverse((child) => {
      if (child.isMesh && typeof child.userData.baseEmissive === 'number') {
        const isSelected =
          selectedKey &&
          child.userData.partKey === selectedKey &&
          selectedKey !== 'pro_wall' &&
          selectedKey !== 'pro_membrane';
        child.material.emissiveIntensity = isSelected
          ? child.userData.baseEmissive + glowBoost
          : child.userData.baseEmissive;
      }
    });
  }

  return { root, update };
}

/* =========================================================
   6. KHỞI TẠO MODULE 01: TẾ BÀO 3D (NHÂN THỰC & NHÂN SƠ)
========================================================= */
function initCellModule() {
  const wrap = document.getElementById('cellCanvasWrap');
  const loading = document.getElementById('cellLoading');
  if (!wrap) return;

  const { scene, camera, renderer, controls, triggerCameraReset, updateCameraReset } =
    createInteractiveViewport(wrap, {
      cameraPos: [0, 1.35, 8.3],
      minDistance: 2.8,
      maxDistance: 16
    });

  const eukaryote = buildEukaryoticCell();
  const prokaryote = buildProkaryoticCell();
  prokaryote.root.visible = false;

  scene.add(eukaryote.root, prokaryote.root);
  if (loading) loading.classList.add('hidden');

  let activeType = 'eukaryote';
  let selectedPartKey = 'eu_membrane';
  let isSplit = false;
  let splitProgress = 0;

  const infoCard = document.getElementById('cellInfoCard');
  const infoSymbol = document.getElementById('cellInfoSymbol');
  const infoTitle = document.getElementById('cellInfoTitle');
  const infoText = document.getElementById('cellInfoText');
  const infoFact = document.getElementById('cellInfoFact');
  const infoKicker = document.getElementById('cellInfoKicker');
  const legendEl = document.getElementById('cellLegend');

  function showCellInfo(partKey) {
    const data = CELL_DATA[partKey];
    if (!data) return;
    selectedPartKey = partKey;

    if (infoSymbol) infoSymbol.textContent = data.symbol;
    if (infoTitle) infoTitle.textContent = data.title;
    if (infoText) infoText.textContent = data.text;
    if (infoFact) infoFact.textContent = data.fact;

    // Hiệu ứng pop mượt cho bảng thông tin
    if (infoCard) {
      infoCard.classList.remove('flash-update');
      void infoCard.offsetWidth;
      infoCard.classList.add('flash-update');
    }
  }

  const tabEu = document.getElementById('tabEukaryote');
  const tabPro = document.getElementById('tabProkaryote');
  const splitBtn = document.getElementById('cellSplitBtn');
  const rotateBtn = document.getElementById('cellRotateBtn');
  const resetBtn = document.getElementById('cellResetBtn');

  function updateSplitButton() {
    if (!splitBtn) return;
    splitBtn.classList.toggle('active', isSplit);
    splitBtn.textContent = isSplit ? '✂ Ghép lại' : '✂ Tách đôi';
  }

  function setCellType(type) {
    activeType = type;
    eukaryote.root.visible = type === 'eukaryote';
    prokaryote.root.visible = type === 'prokaryote';

    if (tabEu && tabPro) {
      tabEu.classList.toggle('active', type === 'eukaryote');
      tabPro.classList.toggle('active', type === 'prokaryote');
      tabEu.setAttribute('aria-selected', String(type === 'eukaryote'));
      tabPro.setAttribute('aria-selected', String(type === 'prokaryote'));
    }

    if (infoKicker) {
      infoKicker.textContent = type === 'eukaryote' ? 'EUKARYOTIC CELL' : 'PROKARYOTIC CELL';
    }

    if (legendEl) {
      legendEl.innerHTML =
        type === 'eukaryote'
          ? `<span><i class="legend-dot dot-membrane"></i>Màng tế bào</span>
             <span><i class="legend-dot dot-nucleus"></i>Nhân &amp; ADN</span>
             <span><i class="legend-dot dot-mito"></i>Ti thể</span>
             <span><i class="legend-dot dot-er"></i>Lưới nội chất &amp; Golgi</span>`
          : `<span><i class="legend-dot dot-er"></i>Thành tế bào</span>
             <span><i class="legend-dot dot-membrane"></i>Màng &amp; Roi</span>
             <span><i class="legend-dot dot-nucleus"></i>Vùng nhân (ADN)</span>
             <span><i class="legend-dot dot-mito"></i>Plasmid &amp; Ribosome 70S</span>`;
    }

    showCellInfo(type === 'eukaryote' ? 'eu_membrane' : 'pro_wall');
  }

  tabEu?.addEventListener('click', () => setCellType('eukaryote'));
  tabPro?.addEventListener('click', () => setCellType('prokaryote'));

  splitBtn?.addEventListener('click', () => {
    isSplit = !isSplit;
    updateSplitButton();
  });

  rotateBtn?.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    rotateBtn.classList.toggle('active', controls.autoRotate);
    rotateBtn.textContent = controls.autoRotate ? '⟳ Tự xoay: Bật' : '⟳ Tự xoay: Tắt';
  });

  resetBtn?.addEventListener('click', () => {
    triggerCameraReset();
    isSplit = false;
    updateSplitButton();
    showCellInfo(activeType === 'eukaryote' ? 'eu_membrane' : 'pro_wall');
  });

  // Tương tác Click chọn bào quan & Đúp chuột tách đôi
  const raycaster = new THREE.Raycaster();
  let downX = 0;
  let downY = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    const activeRoot = activeType === 'eukaryote' ? eukaryote.root : prokaryote.root;
    raycaster.setFromCamera(getPointerNDC(e, renderer.domElement), camera);
    const hits = raycaster.intersectObjects(activeRoot.children, true);

    if (hits.length > 0) {
      const preferredHit =
        hits.find((h) => {
          const key = h.object.userData.partKey;
          return key && key !== 'eu_membrane' && key !== 'pro_wall' && key !== 'pro_membrane';
        }) || hits[0];

      if (preferredHit.object.userData.partKey) {
        showCellInfo(preferredHit.object.userData.partKey);
      }
    }
  });

  renderer.domElement.addEventListener('dblclick', (e) => {
    const activeRoot = activeType === 'eukaryote' ? eukaryote.root : prokaryote.root;
    raycaster.setFromCamera(getPointerNDC(e, renderer.domElement), camera);
    const hits = raycaster.intersectObjects(activeRoot.children, true);

    if (hits.length > 0) {
      isSplit = !isSplit;
      updateSplitButton();
    }
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // Tách/ghép tiến trình tuyến tính rồi đi qua easeInOutCubic cho cảm giác cơ học cực mượt
    const targetSplit = isSplit ? 1 : 0;
    const speed = 2.1;
    if (splitProgress < targetSplit) {
      splitProgress = Math.min(targetSplit, splitProgress + delta * speed);
    } else if (splitProgress > targetSplit) {
      splitProgress = Math.max(targetSplit, splitProgress - delta * speed);
    }

    eukaryote.update(splitProgress, elapsed, activeType === 'eukaryote' ? selectedPartKey : null);
    prokaryote.update(splitProgress, elapsed, activeType === 'prokaryote' ? selectedPartKey : null);

    // Trôi nhẹ trong không gian
    const bob = Math.sin(elapsed * 1.15) * 0.08;
    eukaryote.root.position.y = bob;
    prokaryote.root.position.y = bob;

    updateCameraReset();
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}

/* =========================================================
   7. DỰNG & KHỞI TẠO MODULE 02: ADN 3D FULL CHI TIẾT + ANIMATION
========================================================= */
function initDnaModule() {
  const wrap = document.getElementById('dnaCanvasWrap');
  const loading = document.getElementById('dnaLoading');
  if (!wrap) return;

  const { scene, camera, renderer, controls, triggerCameraReset, updateCameraReset } =
    createInteractiveViewport(wrap, {
      cameraPos: [0, 0.6, 9.8],
      minDistance: 3.5,
      maxDistance: 18
    });

  const dnaRoot = new THREE.Group();
  const strandGroupA = new THREE.Group();
  const strandGroupB = new THREE.Group();
  const bondGroup = new THREE.Group();
  dnaRoot.add(strandGroupA, strandGroupB, bondGroup);
  scene.add(dnaRoot);

  const pairCount = 18;
  const height = 7.8;
  const radius = 1.32;
  const turns = 2.0;

  const curvePtsA = [];
  const curvePtsB = [];
  const hBondDots = [];

  const BASE_CONFIG = {
    A: { color: 0x5be3ac, name: 'Adenine (A)' },
    T: { color: 0x6ab4ff, name: 'Thymine (T)' },
    G: { color: 0xffad66, name: 'Guanine (G)' },
    C: { color: 0xb99aff, name: 'Cytosine (C)' }
  };

  const sequence = [
    ['A', 'T'], ['G', 'C'], ['C', 'G'], ['T', 'A'], ['A', 'T'], ['G', 'C'],
    ['T', 'A'], ['C', 'G'], ['A', 'T'], ['G', 'C'], ['T', 'A'], ['A', 'T'],
    ['C', 'G'], ['G', 'C'], ['T', 'A'], ['A', 'T'], ['C', 'G'], ['G', 'C']
  ];

  const phosphateMatA = new THREE.MeshStandardMaterial({
    color: 0x55d6c6,
    emissive: 0x0f544c,
    emissiveIntensity: 0.45,
    roughness: 0.25
  });
  const phosphateMatB = new THREE.MeshStandardMaterial({
    color: 0xba91f7,
    emissive: 0x452278,
    emissiveIntensity: 0.45,
    roughness: 0.25
  });
  const sugarMat = new THREE.MeshStandardMaterial({
    color: 0xffe48f,
    emissive: 0x6b530e,
    emissiveIntensity: 0.35,
    roughness: 0.35
  });

  const phosphateGeo = new THREE.SphereGeometry(0.155, 16, 16);
  const sugarGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.12, 5);
  const hBondGeo = new THREE.SphereGeometry(0.044, 10, 10);
  const upVec = new THREE.Vector3(0, 1, 0);

  sequence.forEach(([b1, b2], i) => {
    const t = i / (pairCount - 1);
    const y = (t - 0.5) * height;
    const angle = t * Math.PI * 2 * turns;

    const pA = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    const pB = new THREE.Vector3(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius);
    const mid = new THREE.Vector3(0, y, 0);

    curvePtsA.push(pA);
    curvePtsB.push(pB);

    // 1. Nhóm Phosphate 3D
    const phosA = new THREE.Mesh(phosphateGeo, phosphateMatA);
    phosA.position.copy(pA);
    phosA.userData.dnaInfo = `Nhóm Phosphate (Mạch 1 - bậc #${i + 1}): Tạo khung xương đường - phosphate bền vững cho ADN.`;
    strandGroupA.add(phosA);

    const phosB = new THREE.Mesh(phosphateGeo, phosphateMatB);
    phosB.position.copy(pB);
    phosB.userData.dnaInfo = `Nhóm Phosphate (Mạch 2 - bậc #${i + 1}): Tạo khung xương đường - phosphate song song ngược chiều.`;
    strandGroupB.add(phosB);

    // 2. Đường Deoxyribose (ngũ giác 3D)
    const sugarPosA = pA.clone().lerp(mid, 0.2);
    const sugarA = new THREE.Mesh(sugarGeo, sugarMat);
    sugarA.position.copy(sugarPosA);
    sugarA.rotation.x = Math.PI / 2;
    sugarA.userData.dnaInfo = `Đường Deoxyribose (C5H10O4 - Mạch 1): Liên kết nhóm phosphate với bazơ nitơ ${BASE_CONFIG[b1].name}.`;
    strandGroupA.add(sugarA);

    const sugarPosB = pB.clone().lerp(mid, 0.2);
    const sugarB = new THREE.Mesh(sugarGeo, sugarMat);
    sugarB.position.copy(sugarPosB);
    sugarB.rotation.x = Math.PI / 2;
    sugarB.userData.dnaInfo = `Đường Deoxyribose (C5H10O4 - Mạch 2): Liên kết nhóm phosphate với bazơ nitơ ${BASE_CONFIG[b2].name}.`;
    strandGroupB.add(sugarB);

    // 3. Cặp Bazơ nitơ 3D
    const isAT = b1 === 'A' || b1 === 'T';
    const bondCount = isAT ? 2 : 3;
    const pairMessage = `Cặp bazơ #${i + 1}: ${BASE_CONFIG[b1].name} liên kết bổ sung với ${BASE_CONFIG[b2].name} bằng ${bondCount} liên kết Hydro.`;

    const dirAtoMid = new THREE.Vector3().subVectors(mid, sugarPosA);
    const lenA = dirAtoMid.length() * 0.84;
    const rungA = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.072, Math.max(lenA - 0.14, 0.1), 8, 16),
      new THREE.MeshStandardMaterial({
        color: BASE_CONFIG[b1].color,
        emissive: BASE_CONFIG[b1].color,
        emissiveIntensity: 0.25,
        roughness: 0.3
      })
    );
    rungA.position.copy(sugarPosA).addScaledVector(dirAtoMid.clone().normalize(), lenA * 0.5);
    rungA.quaternion.setFromUnitVectors(upVec, dirAtoMid.clone().normalize());
    rungA.userData.dnaInfo = pairMessage;
    strandGroupA.add(rungA);

    const dirBtoMid = new THREE.Vector3().subVectors(mid, sugarPosB);
    const lenB = dirBtoMid.length() * 0.84;
    const rungB = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.072, Math.max(lenB - 0.14, 0.1), 8, 16),
      new THREE.MeshStandardMaterial({
        color: BASE_CONFIG[b2].color,
        emissive: BASE_CONFIG[b2].color,
        emissiveIntensity: 0.25,
        roughness: 0.3
      })
    );
    rungB.position.copy(sugarPosB).addScaledVector(dirBtoMid.clone().normalize(), lenB * 0.5);
    rungB.quaternion.setFromUnitVectors(upVec, dirBtoMid.clone().normalize());
    rungB.userData.dnaInfo = pairMessage;
    strandGroupB.add(rungB);

    // 4. Liên kết Hydro 3D phát sáng nhấp nháy dọc trục
    const bondMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x8be2ff,
      emissiveIntensity: 0.85,
      roughness: 0.2
    });
    for (let h = 0; h < bondCount; h++) {
      const offset = (h - (bondCount - 1) / 2) * 0.11;
      const hDot = new THREE.Mesh(hBondGeo, bondMat);
      hDot.position.set(0, y + offset, 0);
      hDot.userData.dnaInfo = `${pairMessage} (Đang chọn vùng liên kết Hydro).`;
      hBondDots.push({ mesh: hDot, phase: i * 0.45 + h * 0.3 });
      bondGroup.add(hDot);
    }
  });

  // Dải khung xương đường - phosphate 3D
  const tubeA = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsA), 140, 0.085, 12, false),
    phosphateMatA
  );
  tubeA.userData.dnaInfo = 'Mạch đơn 1 (Khung đường – phosphate): Chạy xoắn đều theo chiều 5’ → 3’.';
  strandGroupA.add(tubeA);

  const tubeB = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePtsB), 140, 0.085, 12, false),
    phosphateMatB
  );
  tubeB.userData.dnaInfo = 'Mạch đơn 2 (Khung đường – phosphate): Chạy song song ngược chiều 3’ → 5’ với mạch 1.';
  strandGroupB.add(tubeB);

  if (loading) loading.classList.add('hidden');

  let isDnaSplit = false;
  let dnaSplitProgress = 0;

  const dnaSplitBtn = document.getElementById('dnaSplitBtn');
  const dnaRotateBtn = document.getElementById('dnaRotateBtn');
  const dnaResetBtn = document.getElementById('dnaResetBtn');
  const dnaClickMessage = document.getElementById('dnaClickMessage');

  function updateDnaSplitBtn() {
    if (!dnaSplitBtn) return;
    dnaSplitBtn.classList.toggle('active', isDnaSplit);
    dnaSplitBtn.textContent = isDnaSplit ? '✂ Ghép 2 mạch' : '✂ Tách 2 mạch';
  }

  dnaSplitBtn?.addEventListener('click', () => {
    isDnaSplit = !isDnaSplit;
    updateDnaSplitBtn();
  });

  dnaRotateBtn?.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    dnaRotateBtn.classList.toggle('active', controls.autoRotate);
    dnaRotateBtn.textContent = controls.autoRotate ? '⟳ Tự xoay: Bật' : '⟳ Tự xoay: Tắt';
  });

  dnaResetBtn?.addEventListener('click', () => {
    triggerCameraReset();
    isDnaSplit = false;
    updateDnaSplitBtn();
    if (dnaClickMessage) {
      dnaClickMessage.textContent =
        '✦ Nhấn vào các cặp bazơ nitơ, đường hoặc nhóm phosphate 3D để xem chú giải. Đúp chuột để tách đôi 2 mạch!';
    }
  });

  const raycaster = new THREE.Raycaster();
  let downX = 0;
  let downY = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    raycaster.setFromCamera(getPointerNDC(e, renderer.domElement), camera);
    const hits = raycaster.intersectObjects(dnaRoot.children, true);
    if (hits.length > 0 && hits[0].object.userData.dnaInfo && dnaClickMessage) {
      dnaClickMessage.textContent = `✦ ${hits[0].object.userData.dnaInfo}`;
    }
  });

  renderer.domElement.addEventListener('dblclick', (e) => {
    raycaster.setFromCamera(getPointerNDC(e, renderer.domElement), camera);
    const hits = raycaster.intersectObjects(dnaRoot.children, true);
    if (hits.length > 0) {
      isDnaSplit = !isDnaSplit;
      updateDnaSplitBtn();
      if (dnaClickMessage) {
        dnaClickMessage.textContent = isDnaSplit
          ? '✦ Đã tách đôi 2 mạch ADN (mô phỏng cắt đứt liên kết Hydro như quá trình nhân đôi ADN).'
          : '✦ Đã ghép 2 mạch ADN về cấu trúc xoắn kép ban đầu.';
      }
    }
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    const targetSplit = isDnaSplit ? 1 : 0;
    const speed = 2.0;
    if (dnaSplitProgress < targetSplit) {
      dnaSplitProgress = Math.min(targetSplit, dnaSplitProgress + delta * speed);
    } else if (dnaSplitProgress > targetSplit) {
      dnaSplitProgress = Math.max(targetSplit, dnaSplitProgress - delta * speed);
    }

    const eased = easeInOutCubic(dnaSplitProgress);

    // Tách đôi 2 mạch ADN đối xứng sang 2 bên + nghiêng nhẹ góc trưng bày
    strandGroupA.position.x = -eased * 1.55;
    strandGroupB.position.x = eased * 1.55;
    strandGroupA.rotation.y = -eased * 0.25;
    strandGroupB.rotation.y = eased * 0.25;

    // Thu nhỏ & ẩn dần các hạt liên kết Hydro khi 2 mạch tách nhau ra
    const bondScale = Math.max(0.001, 1 - eased * 1.25);
    bondGroup.scale.setScalar(bondScale);
    bondGroup.visible = eased < 0.82;

    // Hiệu ứng sóng năng lượng chạy dọc các liên kết Hydro
    if (bondGroup.visible) {
      hBondDots.forEach(({ mesh, phase }) => {
        mesh.material.emissiveIntensity = 0.65 + Math.sin(elapsed * 3.5 + phase) * 0.45;
      });
    }

    // Xoay nhẹ liên tục quanh trục dọc + trôi lơ lửng mượt
    dnaRoot.rotation.y += delta * (isDnaSplit ? 0.08 : 0.28);
    dnaRoot.position.y = Math.sin(elapsed * 1.2) * 0.1;

    updateCameraReset();
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}

/* =========================================================
   8. KHỞI CHẠY TOÀN BỘ (CÓ BẮT LỖI NẾU MẤT MẠNG / CDN)
========================================================= */
try {
  initCellModule();
  initDnaModule();
} catch (err) {
  console.error('Lỗi khởi tạo 3D BIOLOGY WORLD:', err);
  document.querySelectorAll('.canvas-loading').forEach((el) => {
    el.classList.remove('hidden');
    el.textContent = 'Không thể khởi tạo mô hình 3D (kiểm tra kết nối mạng hoặc WebGL).';
  });
}
