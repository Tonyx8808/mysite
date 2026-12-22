// 📁 FILE PATH: src/components/zenparticles/shaders.ts

export const vertexShader = /* glsl */`
  uniform float uTime;
  uniform float uTension;
  uniform float uExplosion;
  uniform float uScale;
  uniform float uWave;
  attribute vec3 targetPos;
  attribute float randomness;
  attribute float pScale;
  attribute float trailIdx;
  varying float vAlpha;
  varying float vTrailIdx;
  varying float vGlow;

  vec3 mod289v3(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289v4(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289v4(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0);
    const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy));
    vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);
    vec3 l=1.0-g;
    vec3 i1=min(g.xyz,l.zxy);
    vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;
    vec3 x2=x0-i2+C.yyy;
    vec3 x3=x0-D.yyy;
    i=mod289v3(i);
    vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857;
    vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z);
    vec4 x_=floor(j*ns.z);
    vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy;
    vec4 y=y_*ns.x+ns.yyyy;
    vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);
    vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0;
    vec4 s1=floor(b1)*2.0+1.0;
    vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
    vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);
    vec3 p1=vec3(a0.zw,h.y);
    vec3 p2=vec3(a1.xy,h.z);
    vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
    m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }

  void main(){
    float lag=trailIdx*0.12;
    float t=uTime-lag;
    float visTension=1.0-uTension;
    float nS=0.8+visTension*0.5;

    // Wave ripple radiale
    float waveDist=length(targetPos.xz);
    float waveRipple=uWave*sin(waveDist*4.0-uTime*6.0)*0.18;

    vec3 noise=vec3(
      snoise(vec3(targetPos.x*nS,targetPos.y*nS,t*0.3+randomness)),
      snoise(vec3(targetPos.y*nS,targetPos.z*nS,t*0.3+randomness+1.7)),
      snoise(vec3(targetPos.z*nS,targetPos.x*nS,t*0.3+randomness+3.4))
    )*(0.08+visTension*0.18);

    float breathe=1.0+sin(t*1.2+randomness*2.0)*0.04*visTension;
    float scaledBreath=breathe*(0.5+uScale*0.8);

    vec3 explodeDir=normalize(targetPos+vec3(randomness*0.1));
    vec3 pos=targetPos*scaledBreath+noise;
    pos+=normalize(vec3(targetPos.x,0.0,targetPos.z)+0.001)*waveRipple;
    pos+=explodeDir*uExplosion*2.5*(1.0+randomness);
    pos.y-=(1.0-visTension)*0.0003*trailIdx;

    vec4 mvp=projectionMatrix*modelViewMatrix*vec4(pos,1.0);
    gl_Position=mvp;
    float depth=1.0/max(0.1,-mvp.z*0.1+1.0);
    gl_PointSize=pScale*(3.0+visTension*4.0)*depth*(1.0-trailIdx*0.15);
    vAlpha=1.0-trailIdx*0.18;
    vTrailIdx=trailIdx;
    vGlow=uWave*(1.0-trailIdx*0.2);
  }
`;

export const fragmentShader = /* glsl */`
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vTrailIdx;
  varying float vGlow;
  void main(){
    vec2 uv=gl_PointCoord-0.5;
    float d=length(uv);
    if(d>0.5)discard;
    float glow=1.0-smoothstep(0.0,0.5,d);
    float core=1.0-smoothstep(0.0,0.18,d);
    vec3 col=mix(uColor,vec3(1.0,0.97,0.92),core*0.85);
    col+=uColor*glow*0.4;
    col+=vec3(0.3,0.5,1.0)*vGlow*glow*0.6;
    gl_FragColor=vec4(col,glow*vAlpha*(1.0-vTrailIdx*0.15));
  }
`;