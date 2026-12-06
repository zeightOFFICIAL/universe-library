import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const canvas = document.querySelector("canvas");
const gl = canvas.getContext("webgl2", {antialias:true});
if (!gl) {
    document.querySelector("p").textContent = "3D needs WebGL 2. Open the Solar library above to explore the system.";
    document.querySelector("footer").hidden = true;
    throw new Error("WebGL 2 unavailable");
}
const renderer = new T.WebGLRenderer({canvas, context:gl});
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(40, 1, .02, 500);
const controls = new OrbitControls(camera, canvas);
controls.enablePan = false;

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader = new T.TextureLoader();
function map(file, color = false) {
    const texture = loader.load("/static/Images/Sol/" + file);
    if (color) texture.colorSpace = T.SRGBColorSpace;
    return texture;
}
function sphere(radius, material, parent = scene) {
    const mesh = new T.Mesh(new T.SphereGeometry(radius, 64, 40), material);
    parent.add(mesh);
    return mesh;
}

// A distant shell keeps stars steady when the camera changes focus.
const positions = [];
for (let i = 0; i < 14500; i++) {
    new T.Vector3().randomDirection().multiplyScalar(220).toArray(positions, i * 3);
}
const sky = new T.BufferGeometry();
sky.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
const stars = new T.Points(sky, new T.PointsMaterial({
    color:0xb2caff, size:1.25, sizeAttenuation:false, transparent:true, opacity:.65
}));
scene.add(stars);

// Sample granulation in sphere coordinates so the poles and seam stay continuous.
const sun = sphere(1.25, new T.ShaderMaterial({
    uniforms:{time:{value:0}},
    vertexShader:`
        varying vec3 pos;
        varying vec3 n;
        varying vec3 eye;
        void main(){
            pos = position;
            n = normalMatrix * normal;
            vec4 v = modelViewMatrix * vec4(position,1.);
            eye = -v.xyz;
            gl_Position = projectionMatrix * v;
        }`,
    fragmentShader:`
        varying vec3 pos;
        varying vec3 n;
        varying vec3 eye;
        uniform float time;
        float hash(vec3 p){
            p = fract(p*.1031);
            p += dot(p,p.yzx+33.33);
            return fract((p.x+p.y)*p.z);
        }
        float noise(vec3 p){
            vec3 i=floor(p), f=fract(p);
            f=f*f*(3.-2.*f);
            vec3 x=vec3(1,0,0), y=x.zxy, z=x.yzx;
            return mix(mix(mix(hash(i),hash(i+x),f.x),mix(hash(i+y),hash(i+x+y),f.x),f.y),
                       mix(mix(hash(i+z),hash(i+x+z),f.x),mix(hash(i+y+z),hash(i+1.),f.x),f.y),f.z);
        }
        void main(){
            float limb=max(dot(normalize(n),normalize(eye)),0.);
            float heat=.38*noise(pos*9.)+.42*noise(pos*38.+time*.15)+.2*noise(pos*110.);
            vec3 fire=mix(vec3(1.,.21,.015),vec3(1.,.98,.68),smoothstep(.22,.79,heat+.15*limb));
            gl_FragColor=vec4(fire,1.);
        }`
}));
const halo = document.createElement("canvas");
halo.width = halo.height = 256;
const ctx = halo.getContext("2d");
const gradient = ctx.createRadialGradient(128,128,0,128,128,128);
for (const [r,a] of [[0,1],[.28,.95],[.33,.38],[.48,.12],[.75,.025],[1,0]]) {
    gradient.addColorStop(r, "rgba(255,126,35," + a + ")");
}
ctx.fillStyle = gradient;
ctx.fillRect(0,0,256,256);
const glow = new T.Sprite(new T.SpriteMaterial({
    map:new T.CanvasTexture(halo), blending:T.AdditiveBlending, depthWrite:false
}));
glow.scale.setScalar(8.6);
sun.add(glow);
scene.add(new T.PointLight(0xfff5e7, 3.6, 0, 0), new T.AmbientLight(0xabcaff,.105));

const earth = sphere(.82, new T.MeshPhongMaterial({
    map:map("earth_atmos_2048.jpg", true), normalMap:map("earth_normal_2048.jpg"),
    normalScale:new T.Vector2(.65,.65), specularMap:map("earth_specular_2048.jpg"),
    specular:0x627895, shininess:35
}));
earth.rotation.order = "ZXY";
earth.rotation.z = -.409;
const clouds = sphere(.83, new T.MeshLambertMaterial({
    map:map("earth_clouds_1024.png", true), transparent:true, depthWrite:false, opacity:.85
}), earth);
sphere(.845, new T.ShaderMaterial({
    transparent:true, depthWrite:false, blending:T.AdditiveBlending,
    vertexShader:`
        varying float rim;
        void main(){
            vec4 v=modelViewMatrix*vec4(position,1.);
            vec3 n=normalize(normalMatrix*normal);
            float daylight=dot(n,normalize(viewMatrix[3].xyz-modelViewMatrix[3].xyz));
            rim=pow(1.-max(0.,dot(n,normalize(-v.xyz))),3.)*smoothstep(-.45,.35,daylight);
            gl_Position=projectionMatrix*v;
        }`,
    fragmentShader:`varying float rim;
        void main(){gl_FragColor=vec4(.19,.58,1.,rim);}`
}),earth);
const moon = sphere(.25, new T.MeshPhongMaterial({
    map:map("moon_1024.jpg",true), bumpMap:map("relief.png"), bumpScale:.008, specular:0x070707
}));
const paths = new T.Group();
scene.add(paths);
function orbit(radius, tilt) {
    const points = Array.from({length:192}, (_,i) => {
        const a = i * Math.PI / 96;
        return new T.Vector3(radius*Math.cos(a),0,radius*Math.sin(a));
    });
    const line = new T.LineLoop(new T.BufferGeometry().setFromPoints(points),
        new T.LineBasicMaterial({color:0x95baff, transparent:true, opacity:.25}));
    line.rotation.x = tilt;
    paths.add(line);
    return line;
}

// Display radii, orbit spacing and angular speeds are compressed independently.
function planet(file, radius, tilt) {
    const body = sphere(radius, new T.MeshPhongMaterial({
        map:map(file + ".jpg",true), specular:0x080808
    }));
    body.rotation.order = "ZXY";
    body.rotation.z = T.MathUtils.degToRad(tilt);
    return body;
}
const saturn = planet("saturn",1.08,26.7);
for (const [inner,outer,color,opacity] of [
    [1.28,1.62,0xa99c87,.46], [1.63,1.95,0xe6d4b5,.88],
    [1.96,2.09,0xffe4bf,.8], [2.17,2.46,0xd6bfa2,.72], [2.48,2.52,0xffe9c6,.5]
]) {
    const ring = new T.Mesh(new T.RingGeometry(inner,outer,128),
        new T.MeshLambertMaterial({color,opacity,transparent:true,side:T.DoubleSide}));
    ring.rotation.x = Math.PI/2;
    saturn.add(ring);
}
const entries = [
    [null,"Overview","Solar system","Eight planets orbit the Sun. The main asteroid belt lies between Mars and Jupiter."],
    [sun,"Sun","G-type star","Light from the Sun takes about 8 minutes and 20 seconds to reach Earth."],
    [planet("mercury",.33,.03),"Mercury","Rocky planet","A year on Mercury lasts just 88 Earth days.",3,.6,.05,.005],
    [planet("venus_atmosphere",.59,177),"Venus","Rocky planet","Venus spins so slowly that one rotation takes longer than its year.",4.65,3.65,.021,.003],
    [earth,"Earth","Rocky planet","Earth’s 23.4° axial tilt gives us seasons as we orbit the Sun.",7.6,-.65,.012,.09],
    [moon,"Moon","Natural satellite","The Moon spins once per orbit, keeping the same side facing Earth."],
    [planet("mars",.46,25),"Mars","Rocky planet","Iron minerals in Martian dust oxidize, giving Mars its rusty colour.",10.3,2.7,.008,.088],
    [planet("jupiter",1.42,3),"Jupiter","Gas giant","The Great Red Spot is a vast storm in Jupiter’s atmosphere.",15.3,3.45,.004,.18],
    [saturn,"Saturn","Gas giant","Saturn’s rings consist mostly of ice particles, from tiny grains to large chunks.",20,.43,.0026,.17],
    [planet("uranus",.88,98),"Uranus","Ice giant","Uranus spins almost on its side. Each pole faces the Sun for about 21 Earth years.",24.5,2.4,.0018,.11],
    [planet("neptune",.85,28),"Neptune","Ice giant","Neptune takes about 165 Earth years to complete one orbit.",29,-1.05,.0012,.105]
];
const bodies = entries.slice(1).map(row => row[0]);
const planets = entries.filter(row => row[4]);
for (const row of planets) orbit(row[4],0);
const lunarOrbit = orbit(1.65,.09);

// One seeded distribution, rotated as a group to keep the belt inexpensive.
const random = () => T.MathUtils.seededRandom();
T.MathUtils.seededRandom(218);
const rocks = [];
for (let i=0; i<4300; i++) {
    const a = random()*Math.PI*2;
    const r = 11.3 + (random()+random())*1.22;
    rocks.push(r*Math.cos(a),(random()-random())*.55,r*Math.sin(a));
}
const beltGeometry = new T.BufferGeometry();
beltGeometry.setAttribute("position",new T.Float32BufferAttribute(rocks,3));
const belt = new T.Points(beltGeometry,new T.PointsMaterial({
    color:0xe1cdb1,size:.065,transparent:true,opacity:.67,depthWrite:false
}));
scene.add(belt);

// Fictional inclined ellipses. The narrow ion tail points away from the Sun.
// Dust fans out and curves back along the path of travel.
function comet(phase, tilt, turn) {
    const group = new T.Group();
    group.rotation.set(tilt,turn,0,"YXZ");
    scene.add(group);
    sphere(.105,new T.MeshBasicMaterial({color:0xe2fcff}),group);
    const coma = glow.clone();
    coma.material = glow.material.clone();
    coma.material.color.set(0x61ceff);
    coma.scale.setScalar(.95);
    group.add(coma);
    for (const dust of [false,true]) {
        const coords = [], colors = [];
        for (let j=0; j<1500; j++) {
            const u = random()**2;
            const spread = (.045+u*(dust ? .47 : .12));
            const light = (1-u)**1.6;
            coords.push(u*(dust ? 4 : 6),spread*(random()-random()),
                spread*(random()-random()) + (dust ? 1.35*u*u : 0));
            colors.push(light*(dust ? 1 : .3),light*.82,light*(dust ? .56 : 1));
        }
        const geo = new T.BufferGeometry();
        geo.setAttribute("position",new T.Float32BufferAttribute(coords,3));
        geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));
        group.add(new T.Points(geo,new T.PointsMaterial({
            size:.095,vertexColors:true,transparent:true,opacity:.35,
            blending:T.AdditiveBlending,depthWrite:false
        })));
    }
    const plane = group.rotation.clone();
    return t => {
        const a = phase-t*.022;
        group.position.set(16*(Math.cos(a)-.52),0,13.67*Math.sin(a)).applyEuler(plane);
        // Keep the tail in the tilted orbital plane.
        const angle = Math.atan2(13.67*Math.sin(a),16*(Math.cos(a)-.52));
        group.rotation.set(tilt,turn,0,"YXZ");
        group.rotateY(-angle);
    };
}
const comets = [comet(1.95,-.48,-.2),comet(-1.83,.42,2.1)];
let time = 0, paused = reduced, index = 0, flight;
const center = new T.Vector3();
function simulate() {
    for (const [body,,,,radius,phase,speed,spin] of planets) {
        const angle = phase-time*speed;
        body.position.set(radius*Math.cos(angle),0,radius*Math.sin(angle));
        body.rotation.y = time*spin;
    }
    belt.rotation.y = time*.006;
    for (const update of comets) update(time);
    const b = .42 - time*.16;
    lunarOrbit.position.copy(earth.position);
    moon.position.set(1.65*Math.cos(b),0,1.65*Math.sin(b))
        .applyEuler(lunarOrbit.rotation).add(earth.position);
    moon.rotation.y = -b;
    earth.rotation.y = time*.09 + 1.45;
    clouds.rotation.y = time*.015;
    sun.rotation.y = time*.018;
    sun.material.uniforms.time.value = time;
    if (index) center.copy(entries[index][0].position);
    else center.set(0,0,0);
}
const nav = document.querySelector("nav");
const buttons = entries.map(([,name]) => {
    const button = document.createElement("button");
    button.textContent = name;
    nav.append(button);
    return button;
});
function focus(i, instant = reduced) {
    index = i;
    simulate();
    const [body,name,type,description] = entries[i];
    document.querySelector("h1").textContent = i ? name : "Sol";
    document.querySelector("small").textContent = type;
    document.querySelector("p").textContent = description;
    buttons.forEach((button,j) => button.setAttribute("aria-current",i === j));
    const radius = body?.geometry.parameters.radius;
    const distance = i ? (body === saturn ? 8.7 : radius*5.25)/Math.min(1,camera.aspect)
        : Math.max(69,91/camera.aspect);
    controls.maxDistance = Math.max(100,distance*1.2);
    const direction = new T.Vector3(.12,i ? .34 : .52,1);
    if (i >= 2) {
        direction.copy(center).normalize().negate().applyAxisAngle(new T.Vector3(0,1,0),-.85);
        direction.y = body === saturn ? .48 : .24;
    }
    controls.minDistance = i ? radius*1.35 : 3;
    flight = {start:performance.now(), from:camera.position.clone(), target:controls.target.clone(),
        offset:direction.setLength(distance), instant};
}
buttons.forEach((button,i) => button.onclick = () => focus(i));
controls.addEventListener("start", () => {
    if (flight) camera.position.sub(controls.target).add(center);
    flight = null;
    controls.target.copy(center);
});
function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));
    renderer.setSize(innerWidth,innerHeight,false);
    camera.aspect = innerWidth/innerHeight;
    camera.setViewOffset(innerWidth,innerHeight,0,innerHeight*.045,innerWidth,innerHeight);
    camera.updateProjectionMatrix();
    focus(index,true);
}
addEventListener("resize",resize);
resize();
const play = document.querySelector("#play");
function syncPlay() { play.textContent = paused ? "Play" : "Pause"; }
play.onclick = () => { paused = !paused; syncPlay(); };
syncPlay();
let showPaths = true;
document.querySelector("#paths").onclick = event => {
    showPaths = !showPaths;
    event.currentTarget.setAttribute("aria-pressed",showPaths);
};
const ray = new T.Raycaster();
let down;
canvas.onpointerdown = e => down = [e.clientX,e.clientY];
canvas.onpointerup = e => {
    if (!down || Math.hypot(e.clientX-down[0],e.clientY-down[1]) > 5) return;
    ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},camera);
    const hit = ray.intersectObjects(bodies,false)[0];
    if (hit) focus(bodies.indexOf(hit.object)+1);
};
addEventListener("keydown", e => { if (e.key === "Escape") focus(0); });
let last = performance.now();
renderer.setAnimationLoop(now => {
    if (!paused) time += Math.min(.1,(now-last)/1000);
    last = now;
    simulate();
    paths.visible = showPaths;
    if (flight) {
        const t = flight.instant ? 1 : T.MathUtils.clamp((now-flight.start)/1050,0,1);
        const k = t*t*(3-2*t);
        controls.target.lerpVectors(flight.target,center,k);
        camera.position.copy(center).add(flight.offset).lerp(flight.from,1-k);
        if (t === 1) flight = null;
    } else {
        camera.position.sub(controls.target).add(center);
        controls.target.copy(center);
    }
    controls.update();
    stars.position.copy(camera.position);
    renderer.render(scene,camera);
});


