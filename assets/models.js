/*!
 * Three.js r160 (including RoundedBoxGeometry and BufferGeometryUtils)
 * MIT License
 *
 * Copyright © 2010-2023 three.js authors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
// 逃离挠痒痒椅工厂 5.9 · 特殊巡逻
// 独立展柜。复用原游戏素材、几何、关节和数据，不创建对局。
(()=>{var E0=Object.defineProperty;var A0=(s,t)=>{for(var e in t)E0(s,e,{get:t[e],enumerable:!0})};var Go={};A0(Go,{ACESFilmicToneMapping:()=>cm,AddEquation:()=>Ii,AddOperation:()=>rm,AdditiveAnimationBlendMode:()=>Tf,AdditiveBlending:()=>$r,AgXToneMapping:()=>um,AlphaFormat:()=>mm,AlwaysCompare:()=>Fm,AlwaysDepth:()=>jp,AlwaysStencilFunc:()=>jh,AmbientLight:()=>sc,AnimationAction:()=>pc,AnimationClip:()=>Es,AnimationLoader:()=>Cu,AnimationMixer:()=>qu,AnimationObjectGroup:()=>Xu,AnimationUtils:()=>Jv,ArcCurve:()=>bl,ArrayCamera:()=>ll,ArrowHelper:()=>mf,AttachedBindMode:()=>Ah,Audio:()=>fc,AudioAnalyser:()=>Hu,AudioContext:()=>Bo,AudioListener:()=>Vu,AudioLoader:()=>Bu,AxesHelper:()=>gf,BackSide:()=>on,BasicDepthPacking:()=>Tm,BasicShadowMap:()=>L0,BatchedMesh:()=>yl,Bone:()=>vo,BooleanKeyframeTrack:()=>vi,Box2:()=>ef,Box3:()=>Ge,Box3Helper:()=>df,BoxGeometry:()=>xi,BoxHelper:()=>ff,BufferAttribute:()=>re,BufferGeometry:()=>Zt,BufferGeometryLoader:()=>hc,ByteType:()=>dm,Cache:()=>ci,Camera:()=>gr,CameraHelper:()=>uf,CanvasTexture:()=>wu,CapsuleGeometry:()=>Rl,CatmullRomCurve3:()=>Sl,CineonToneMapping:()=>lm,CircleGeometry:()=>Cl,ClampToEdgeWrapping:()=>je,Clock:()=>uc,Color:()=>Dt,ColorKeyframeTrack:()=>No,ColorManagement:()=>ce,CompressedArrayTexture:()=>bu,CompressedCubeTexture:()=>Su,CompressedTexture:()=>_r,CompressedTextureLoader:()=>Pu,ConeGeometry:()=>Pl,ConstantAlphaFactor:()=>Jp,ConstantColorFactor:()=>Yp,CubeCamera:()=>ol,CubeReflectionMapping:()=>gi,CubeRefractionMapping:()=>Oi,CubeTexture:()=>xs,CubeTextureLoader:()=>Lu,CubeUVReflectionMapping:()=>Mr,CubicBezierCurve:()=>bo,CubicBezierCurve3:()=>wl,CubicInterpolant:()=>Kl,CullFaceBack:()=>Mh,CullFaceFront:()=>Up,CullFaceFrontBack:()=>P0,CullFaceNone:()=>Ip,Curve:()=>Mn,CurvePath:()=>Tl,CustomBlending:()=>Np,CustomToneMapping:()=>hm,CylinderGeometry:()=>vr,Cylindrical:()=>tf,Data3DTexture:()=>ho,DataArrayTexture:()=>dr,DataTexture:()=>di,DataTextureLoader:()=>Iu,DataUtils:()=>Ng,DecrementStencilOp:()=>k0,DecrementWrapStencilOp:()=>G0,DefaultLoadingManager:()=>e0,DepthFormat:()=>Ni,DepthStencilFormat:()=>gs,DepthTexture:()=>go,DetachedBindMode:()=>fm,DirectionalLight:()=>ic,DirectionalLightHelper:()=>hf,DiscreteInterpolant:()=>jl,DisplayP3ColorSpace:()=>_c,DodecahedronGeometry:()=>Ll,DoubleSide:()=>An,DstAlphaFactor:()=>Gp,DstColorFactor:()=>Wp,DynamicCopyUsage:()=>ig,DynamicDrawUsage:()=>K0,DynamicReadUsage:()=>tg,EdgesGeometry:()=>Il,EllipseCurve:()=>yr,EqualCompare:()=>Im,EqualDepth:()=>tm,EqualStencilFunc:()=>q0,EquirectangularReflectionMapping:()=>jr,EquirectangularRefractionMapping:()=>Qr,Euler:()=>uo,EventDispatcher:()=>kn,ExtrudeGeometry:()=>Ul,FileLoader:()=>Vn,Float16BufferAttribute:()=>cu,Float32BufferAttribute:()=>zt,Float64BufferAttribute:()=>hu,FloatType:()=>zn,Fog:()=>fl,FogExp2:()=>ul,FramebufferTexture:()=>Mu,FrontSide:()=>mi,Frustum:()=>_i,GLBufferAttribute:()=>$u,GLSL1:()=>rg,GLSL3:()=>Qh,GreaterCompare:()=>Um,GreaterDepth:()=>nm,GreaterEqualCompare:()=>Nm,GreaterEqualDepth:()=>em,GreaterEqualStencilFunc:()=>$0,GreaterStencilFunc:()=>Z0,GridHelper:()=>lf,Group:()=>Ui,HalfFloatType:()=>hr,HemisphereLight:()=>tc,HemisphereLightHelper:()=>af,IcosahedronGeometry:()=>Dl,ImageBitmapLoader:()=>zu,ImageLoader:()=>As,ImageUtils:()=>co,IncrementStencilOp:()=>B0,IncrementWrapStencilOp:()=>V0,InstancedBufferAttribute:()=>yi,InstancedBufferGeometry:()=>cc,InstancedInterleavedBuffer:()=>Ju,InstancedMesh:()=>_l,Int16BufferAttribute:()=>au,Int32BufferAttribute:()=>lu,Int8BufferAttribute:()=>su,IntType:()=>vf,InterleavedBuffer:()=>ys,InterleavedBufferAttribute:()=>Vi,Interpolant:()=>bs,InterpolateDiscrete:()=>eo,InterpolateLinear:()=>no,InterpolateSmooth:()=>Qa,InvertStencilOp:()=>H0,KeepStencilOp:()=>ls,KeyframeTrack:()=>bn,LOD:()=>ml,LatheGeometry:()=>To,Layers:()=>pr,LessCompare:()=>Lm,LessDepth:()=>Qp,LessEqualCompare:()=>Cf,LessEqualDepth:()=>Kr,LessEqualStencilFunc:()=>Y0,LessStencilFunc:()=>X0,Light:()=>Zn,LightProbe:()=>ac,Line:()=>Yn,Line3:()=>nf,LineBasicMaterial:()=>He,LineCurve:()=>So,LineCurve3:()=>El,LineDashedMaterial:()=>$l,LineLoop:()=>vl,LineSegments:()=>Rn,LinearDisplayP3ColorSpace:()=>Vo,LinearEncoding:()=>Rf,LinearFilter:()=>Se,LinearInterpolant:()=>Do,LinearMipMapLinearFilter:()=>F0,LinearMipMapNearestFilter:()=>N0,LinearMipmapLinearFilter:()=>Bi,LinearMipmapNearestFilter:()=>yf,LinearSRGBColorSpace:()=>Xn,LinearToneMapping:()=>om,LinearTransfer:()=>so,Loader:()=>tn,LoaderUtils:()=>zo,LoadingManager:()=>Fo,LoopOnce:()=>Mm,LoopPingPong:()=>Sm,LoopRepeat:()=>bm,LuminanceAlphaFormat:()=>xm,LuminanceFormat:()=>gm,MOUSE:()=>R0,Material:()=>Be,MaterialLoader:()=>lc,MathUtils:()=>vg,Matrix3:()=>Qt,Matrix4:()=>Wt,MaxEquation:()=>Eh,Mesh:()=>we,MeshBasicMaterial:()=>qn,MeshDepthMaterial:()=>xo,MeshDistanceMaterial:()=>_o,MeshLambertMaterial:()=>Zl,MeshMatcapMaterial:()=>Jl,MeshNormalMaterial:()=>Yl,MeshPhongMaterial:()=>Xl,MeshPhysicalMaterial:()=>Wl,MeshStandardMaterial:()=>Uo,MeshToonMaterial:()=>ql,MinEquation:()=>wh,MirroredRepeatWrapping:()=>to,MixOperation:()=>sm,MultiplyBlending:()=>Sh,MultiplyOperation:()=>ko,NearestFilter:()=>be,NearestMipMapLinearFilter:()=>D0,NearestMipMapNearestFilter:()=>U0,NearestMipmapLinearFilter:()=>Wr,NearestMipmapNearestFilter:()=>nl,NeverCompare:()=>Pm,NeverDepth:()=>Kp,NeverStencilFunc:()=>W0,NoBlending:()=>hi,NoColorSpace:()=>_n,NoToneMapping:()=>ui,NormalAnimationBlendMode:()=>xc,NormalBlending:()=>ps,NotEqualCompare:()=>Dm,NotEqualDepth:()=>im,NotEqualStencilFunc:()=>J0,NumberKeyframeTrack:()=>Ss,Object3D:()=>ae,ObjectLoader:()=>Ou,ObjectSpaceNormalMap:()=>Cm,OctahedronGeometry:()=>Lo,OneFactor:()=>Bp,OneMinusConstantAlphaFactor:()=>$p,OneMinusConstantColorFactor:()=>Zp,OneMinusDstAlphaFactor:()=>Hp,OneMinusDstColorFactor:()=>Xp,OneMinusSrcAlphaFactor:()=>el,OneMinusSrcColorFactor:()=>Vp,OrthographicCamera:()=>xr,P3Primaries:()=>oo,PCFShadowMap:()=>_f,PCFSoftShadowMap:()=>Dp,PMREMGenerator:()=>mo,Path:()=>vs,PerspectiveCamera:()=>Pe,Plane:()=>Hn,PlaneGeometry:()=>_s,PlaneHelper:()=>pf,PointLight:()=>nc,PointLightHelper:()=>of,Points:()=>Ml,PointsMaterial:()=>Mo,PolarGridHelper:()=>cf,PolyhedronGeometry:()=>Gi,PositionalAudio:()=>Gu,PropertyBinding:()=>le,PropertyMixer:()=>dc,QuadraticBezierCurve:()=>wo,QuadraticBezierCurve3:()=>Eo,Quaternion:()=>Qe,QuaternionKeyframeTrack:()=>Hi,QuaternionLinearInterpolant:()=>Ql,RED_GREEN_RGTC2_Format:()=>$h,RED_RGTC1_Format:()=>vm,REVISION:()=>T0,RGBADepthPacking:()=>Rm,RGBAFormat:()=>cn,RGBAIntegerFormat:()=>Ef,RGBA_ASTC_10x10_Format:()=>Wh,RGBA_ASTC_10x5_Format:()=>Vh,RGBA_ASTC_10x6_Format:()=>Gh,RGBA_ASTC_10x8_Format:()=>Hh,RGBA_ASTC_12x10_Format:()=>Xh,RGBA_ASTC_12x12_Format:()=>qh,RGBA_ASTC_4x4_Format:()=>Uh,RGBA_ASTC_5x4_Format:()=>Dh,RGBA_ASTC_5x5_Format:()=>Nh,RGBA_ASTC_6x5_Format:()=>Fh,RGBA_ASTC_6x6_Format:()=>Oh,RGBA_ASTC_8x5_Format:()=>zh,RGBA_ASTC_8x6_Format:()=>Bh,RGBA_ASTC_8x8_Format:()=>kh,RGBA_BPTC_Format:()=>ja,RGBA_ETC2_EAC_Format:()=>Ih,RGBA_PVRTC_2BPPV1_Format:()=>Ph,RGBA_PVRTC_4BPPV1_Format:()=>Ch,RGBA_S3TC_DXT1_Format:()=>Ja,RGBA_S3TC_DXT3_Format:()=>$a,RGBA_S3TC_DXT5_Format:()=>Ka,RGB_BPTC_SIGNED_Format:()=>Yh,RGB_BPTC_UNSIGNED_Format:()=>Zh,RGB_ETC1_Format:()=>Af,RGB_ETC2_Format:()=>Lh,RGB_PVRTC_2BPPV1_Format:()=>Rh,RGB_PVRTC_4BPPV1_Format:()=>Th,RGB_S3TC_DXT1_Format:()=>Za,RGFormat:()=>ym,RGIntegerFormat:()=>wf,RawShaderMaterial:()=>Hl,Ray:()=>ki,Raycaster:()=>Ku,Rec709Primaries:()=>ro,RectAreaLight:()=>rc,RedFormat:()=>_m,RedIntegerFormat:()=>Sf,ReinhardToneMapping:()=>am,RenderTarget:()=>rl,RepeatWrapping:()=>zi,ReplaceStencilOp:()=>z0,ReverseSubtractEquation:()=>Op,RingGeometry:()=>Nl,SIGNED_RED_GREEN_RGTC2_Format:()=>Kh,SIGNED_RED_RGTC1_Format:()=>Jh,SRGBColorSpace:()=>Ce,SRGBTransfer:()=>fe,Scene:()=>dl,ShaderChunk:()=>$t,ShaderLib:()=>On,ShaderMaterial:()=>Tn,ShadowMaterial:()=>Gl,Shape:()=>pi,ShapeGeometry:()=>Fl,ShapePath:()=>xf,ShapeUtils:()=>Wn,ShortType:()=>pm,Skeleton:()=>xl,SkeletonHelper:()=>rf,SkinnedMesh:()=>gl,Source:()=>ai,Sphere:()=>ze,SphereGeometry:()=>Io,Spherical:()=>Qu,SphericalHarmonics3:()=>oc,SplineCurve:()=>Ao,SpotLight:()=>ec,SpotLightHelper:()=>sf,Sprite:()=>pl,SpriteMaterial:()=>yo,SrcAlphaFactor:()=>tl,SrcAlphaSaturateFactor:()=>qp,SrcColorFactor:()=>kp,StaticCopyUsage:()=>ng,StaticDrawUsage:()=>ao,StaticReadUsage:()=>Q0,StereoCamera:()=>ku,StreamCopyUsage:()=>sg,StreamDrawUsage:()=>j0,StreamReadUsage:()=>eg,StringKeyframeTrack:()=>Mi,SubtractEquation:()=>Fp,SubtractiveBlending:()=>bh,TOUCH:()=>C0,TangentSpaceNormalMap:()=>Wi,TetrahedronGeometry:()=>Ol,Texture:()=>Le,TextureLoader:()=>Uu,TorusGeometry:()=>zl,TorusKnotGeometry:()=>Bl,Triangle:()=>li,TriangleFanDrawMode:()=>Am,TriangleStripDrawMode:()=>Em,TrianglesDrawMode:()=>wm,TubeGeometry:()=>kl,TwoPassDoubleSide:()=>I0,UVMapping:()=>mc,Uint16BufferAttribute:()=>fo,Uint32BufferAttribute:()=>po,Uint8BufferAttribute:()=>ru,Uint8ClampedBufferAttribute:()=>ou,Uniform:()=>Yu,UniformsGroup:()=>Zu,UniformsLib:()=>Lt,UniformsUtils:()=>Vm,UnsignedByteType:()=>fi,UnsignedInt248Type:()=>Di,UnsignedIntType:()=>oi,UnsignedShort4444Type:()=>Mf,UnsignedShort5551Type:()=>bf,UnsignedShortType:()=>gc,VSMShadowMap:()=>Gn,Vector2:()=>vt,Vector3:()=>N,Vector4:()=>he,VectorKeyframeTrack:()=>ws,VideoTexture:()=>vu,WebGL1Renderer:()=>hl,WebGL3DRenderTarget:()=>nu,WebGLArrayRenderTarget:()=>eu,WebGLCoordinateSystem:()=>Bn,WebGLCubeRenderTarget:()=>al,WebGLMultipleRenderTargets:()=>iu,WebGLRenderTarget:()=>vn,WebGLRenderer:()=>cl,WebGLUtils:()=>Zm,WebGPUCoordinateSystem:()=>ur,WireframeGeometry:()=>Vl,WrapAroundEnding:()=>io,ZeroCurvatureEnding:()=>us,ZeroFactor:()=>zp,ZeroSlopeEnding:()=>fs,ZeroStencilOp:()=>O0,_SRGBAFormat:()=>il,createCanvasElement:()=>zm,sRGBEncoding:()=>Fi});var T0="160",R0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},C0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ip=0,Mh=1,Up=2,P0=3,L0=0,_f=1,Dp=2,Gn=3,mi=0,on=1,An=2,I0=2,hi=0,ps=1,$r=2,bh=3,Sh=4,Np=5,Ii=100,Fp=101,Op=102,wh=103,Eh=104,zp=200,Bp=201,kp=202,Vp=203,tl=204,el=205,Gp=206,Hp=207,Wp=208,Xp=209,qp=210,Yp=211,Zp=212,Jp=213,$p=214,Kp=0,jp=1,Qp=2,Kr=3,tm=4,em=5,nm=6,im=7,ko=0,sm=1,rm=2,ui=0,om=1,am=2,lm=3,cm=4,hm=5,um=6,Ah="attached",fm="detached",mc=300,gi=301,Oi=302,jr=303,Qr=304,Mr=306,zi=1e3,je=1001,to=1002,be=1003,nl=1004,U0=1004,Wr=1005,D0=1005,Se=1006,yf=1007,N0=1007,Bi=1008,F0=1008,fi=1009,dm=1010,pm=1011,gc=1012,vf=1013,oi=1014,zn=1015,hr=1016,Mf=1017,bf=1018,Di=1020,mm=1021,cn=1023,gm=1024,xm=1025,Ni=1026,gs=1027,_m=1028,Sf=1029,ym=1030,wf=1031,Ef=1033,Za=33776,Ja=33777,$a=33778,Ka=33779,Th=35840,Rh=35841,Ch=35842,Ph=35843,Af=36196,Lh=37492,Ih=37496,Uh=37808,Dh=37809,Nh=37810,Fh=37811,Oh=37812,zh=37813,Bh=37814,kh=37815,Vh=37816,Gh=37817,Hh=37818,Wh=37819,Xh=37820,qh=37821,ja=36492,Yh=36494,Zh=36495,vm=36283,Jh=36284,$h=36285,Kh=36286,Mm=2200,bm=2201,Sm=2202,eo=2300,no=2301,Qa=2302,us=2400,fs=2401,io=2402,xc=2500,Tf=2501,wm=0,Em=1,Am=2,Rf=3e3,Fi=3001,Tm=3200,Rm=3201,Wi=0,Cm=1,_n="",Ce="srgb",Xn="srgb-linear",_c="display-p3",Vo="display-p3-linear",so="linear",fe="srgb",ro="rec709",oo="p3",O0=0,ls=7680,z0=7681,B0=7682,k0=7683,V0=34055,G0=34056,H0=5386,W0=512,X0=513,q0=514,Y0=515,Z0=516,J0=517,$0=518,jh=519,Pm=512,Lm=513,Im=514,Cf=515,Um=516,Dm=517,Nm=518,Fm=519,ao=35044,K0=35048,j0=35040,Q0=35045,tg=35049,eg=35041,ng=35046,ig=35050,sg=35042,rg="100",Qh="300 es",il=1035,Bn=2e3,ur=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,ms=Math.PI/180,fr=180/Math.PI;function yn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ye(s,t,e){return Math.max(t,Math.min(e,s))}function Pf(s,t){return(s%t+t)%t}function og(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ag(s,t,e){return s!==t?(e-s)/(t-s):0}function Xr(s,t,e){return(1-e)*s+e*t}function lg(s,t,e,n){return Xr(s,t,1-Math.exp(-e*n))}function cg(s,t=1){return t-Math.abs(Pf(s,t*2)-t)}function hg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ug(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function fg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function dg(s,t){return s+Math.random()*(t-s)}function pg(s){return s*(.5-Math.random())}function mg(s){s!==void 0&&(id=s);let t=id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gg(s){return s*ms}function xg(s){return s*fr}function tu(s){return(s&s-1)===0&&s!==0}function _g(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yg(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Kt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var vg={DEG2RAD:ms,RAD2DEG:fr,generateUUID:yn,clamp:ye,euclideanModulo:Pf,mapLinear:og,inverseLerp:ag,lerp:Xr,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:fg,randFloat:dg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:tu,ceilPowerOfTwo:_g,floorPowerOfTwo:sl,setQuaternionFromProperEuler:yg,normalize:Kt,denormalize:hn},vt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=i[0],x=i[3],p=i[6],y=i[1],_=i[4],S=i[7],R=i[2],A=i[5],w=i[8];return r[0]=o*g+a*y+l*R,r[3]=o*x+a*_+l*A,r[6]=o*p+a*S+l*w,r[1]=c*g+h*y+u*R,r[4]=c*x+h*_+u*A,r[7]=c*p+h*S+u*w,r[2]=f*g+d*y+m*R,r[5]=f*x+d*_+m*A,r[8]=f*p+d*S+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=f*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new Qt;function Om(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function sr(s,t){return new Mg[s](t)}function lo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zm(){let s=lo("canvas");return s.style.display="block",s}var sd={};function qr(s){s in sd||(sd[s]=!0,console.warn(s))}var rd=new Qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),od=new Qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),na={[Xn]:{transfer:so,primaries:ro,toReference:s=>s,fromReference:s=>s},[Ce]:{transfer:fe,primaries:ro,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Vo]:{transfer:so,primaries:oo,toReference:s=>s.applyMatrix3(od),fromReference:s=>s.applyMatrix3(rd)},[_c]:{transfer:fe,primaries:oo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(od),fromReference:s=>s.applyMatrix3(rd).convertLinearToSRGB()}},bg=new Set([Xn,Vo]),ce={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!bg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=na[t].toReference,i=na[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return na[s].primaries},getTransfer:function(s){return s===_n?so:na[s].transfer}};function lr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function kc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Os,co=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Os===void 0&&(Os=lo("canvas")),Os.width=t.width,Os.height=t.height;let n=Os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=lr(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(lr(e[n]/255)*255):e[n]=lr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sg=0,ai=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=yn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Vc(i[o].image)):r.push(Vc(i[o]))}else r=Vc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wg=0,Le=class s extends kn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=je,i=je,r=Se,o=Bi,a=cn,l=fi,c=s.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=yn(),this.name="",this.source=new ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Fi?Ce:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case je:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case je:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ce?Fi:Rf}set encoding(t){qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Fi?Ce:_n}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=mc;Le.DEFAULT_ANISOTROPY=1;var he=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,S=(d+1)/2,R=(p+1)/2,A=(h+f)/4,w=(u+g)/4,F=(m+x)/4;return _>S&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=w/n):S>R?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=A/i,r=F/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=w/r,i=F/r),this.set(n,i,r,e),this}let y=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(qr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Fi?Ce:_n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ai(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=be,this.minFilter=be,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eu=class extends vn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new dr(null,t,e,n),this.texture.isRenderTargetTexture=!0}},ho=class extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=be,this.minFilter=be,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nu=class extends vn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ho(null,t,e,n),this.texture.isRenderTargetTexture=!0}},iu=class extends vn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLMultipleRenderTargets=!0;let r=this.texture;this.texture=[];for(let o=0;o<n;o++)this.texture[o]=r.clone(),this.texture[o].isRenderTargetTexture=!0}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=t,this.texture[i].image.height=e,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}copy(t){this.dispose(),this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.texture.length=0;for(let e=0,n=t.texture.length;e<n;e++)this.texture[e]=t.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}},Qe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=1-a,p=l*f+c*d+h*m+u*g,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),A=Math.atan2(R,p*y);x=Math.sin(x*A)/R,a=Math.sin(a*A)/R}let S=a*y;if(l=l*x+f*S,c=c*x+d*S,h=h*x+m*S,u=u*x+g*S,x===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new N,ad=new Qe,Ge=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),sa.subVectors(this.max,Ir),zs.subVectors(t.a,Ir),Bs.subVectors(t.b,Ir),ks.subVectors(t.c,Ir),Ei.subVectors(Bs,zs),Ai.subVectors(ks,Bs),ji.subVectors(zs,ks);let e=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-ji.z,ji.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,ji.z,0,-ji.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-ji.y,ji.x,0];return!Hc(e,zs,Bs,ks,sa)||(e=[1,0,0,0,1,0,0,0,1],!Hc(e,zs,Bs,ks,sa))?!1:(ra.crossVectors(Ei,Ai),e=[ra.x,ra.y,ra.z],Hc(e,zs,Bs,ks,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new N,new N,new N,new N,new N,new N,new N,new N],Dn=new N,ia=new Ge,zs=new N,Bs=new N,ks=new N,Ei=new N,Ai=new N,ji=new N,Ir=new N,sa=new N,ra=new N,Qi=new N;function Hc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Qi.fromArray(s,r);let a=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Eg=new Ge,Ur=new N,Wc=new N,ze=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Eg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Wc)),this.expandByPoint(Ur.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new N,Xc=new N,oa=new N,Ti=new N,qc=new N,aa=new N,Yc=new N,ki=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xc.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oa),a=Ti.dot(this.direction),l=-Ti.dot(oa),c=Ti.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xc).addScaledVector(oa,f),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,r){qc.subVectors(e,t),aa.subVectors(n,t),Yc.crossVectors(qc,aa);let o=this.direction.dot(Yc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let l=a*this.direction.dot(aa.crossVectors(Ti,aa));if(l<0)return null;let c=a*this.direction.dot(qc.cross(Ti));if(c<0||l+c>o)return null;let h=-a*Ti.dot(Yc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,m,g,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,g,x)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ag,t,Tg)}lookAt(t,e,n){let i=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ri.crossVectors(n,gn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ri.crossVectors(n,gn)),Ri.normalize(),la.crossVectors(gn,Ri),i[0]=Ri.x,i[4]=la.x,i[8]=gn.x,i[1]=Ri.y,i[5]=la.y,i[9]=gn.y,i[2]=Ri.z,i[6]=la.z,i[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],y=n[3],_=n[7],S=n[11],R=n[15],A=i[0],w=i[4],F=i[8],v=i[12],b=i[1],O=i[5],z=i[9],V=i[13],M=i[2],I=i[6],C=i[10],U=i[14],G=i[3],B=i[7],D=i[11],H=i[15];return r[0]=o*A+a*b+l*M+c*G,r[4]=o*w+a*O+l*I+c*B,r[8]=o*F+a*z+l*C+c*D,r[12]=o*v+a*V+l*U+c*H,r[1]=h*A+u*b+f*M+d*G,r[5]=h*w+u*O+f*I+d*B,r[9]=h*F+u*z+f*C+d*D,r[13]=h*v+u*V+f*U+d*H,r[2]=m*A+g*b+x*M+p*G,r[6]=m*w+g*O+x*I+p*B,r[10]=m*F+g*z+x*C+p*D,r[14]=m*v+g*V+x*U+p*H,r[3]=y*A+_*b+S*M+R*G,r[7]=y*w+_*O+S*I+R*B,r[11]=y*F+_*z+S*C+R*D,r[15]=y*v+_*V+S*U+R*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+g*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+x*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],y=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,_=m*f*c-h*x*c-m*l*d+o*x*d+h*l*p-o*f*p,S=h*g*c-m*u*c+m*a*d-o*g*d-h*a*p+o*u*p,R=m*u*l-h*g*l-m*a*f+o*g*f+h*a*x-o*u*x,A=e*y+n*_+i*S+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return t[0]=y*w,t[1]=(g*f*r-u*x*r-g*i*d+n*x*d+u*i*p-n*f*p)*w,t[2]=(a*x*r-g*l*r+g*i*c-n*x*c-a*i*p+n*l*p)*w,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*w,t[4]=_*w,t[5]=(h*x*r-m*f*r+m*i*d-e*x*d-h*i*p+e*f*p)*w,t[6]=(m*l*r-o*x*r-m*i*c+e*x*c+o*i*p-e*l*p)*w,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*w,t[8]=S*w,t[9]=(m*u*r-h*g*r-m*n*d+e*g*d+h*n*p-e*u*p)*w,t[10]=(o*g*r-m*a*r+m*n*c-e*g*c-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=R*w,t[13]=(h*g*i-m*u*i+m*n*f-e*g*f-h*n*x+e*u*x)*w,t[14]=(m*a*i-o*g*i-m*n*l+e*g*l+o*n*x-e*a*x)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,g=o*h,x=o*u,p=a*u,y=l*c,_=l*h,S=l*u,R=n.x,A=n.y,w=n.z;return i[0]=(1-(g+p))*R,i[1]=(d+S)*R,i[2]=(m-_)*R,i[3]=0,i[4]=(d-S)*A,i[5]=(1-(f+p))*A,i[6]=(x+y)*A,i[7]=0,i[8]=(m+_)*w,i[9]=(x-y)*w,i[10]=(1-(f+g))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Vs.set(i[0],i[1],i[2]).length(),o=Vs.set(i[4],i[5],i[6]).length(),a=Vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Nn.copy(this);let c=1/r,h=1/o,u=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Bn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,m;if(a===Bn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ur)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Bn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h,m,g;if(a===Bn)m=(o+r)*u,g=-2*u;else if(a===ur)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new N,Nn=new Wt,Ag=new N(0,0,0),Tg=new N(1,1,1),Ri=new N,la=new N,gn=new N,ld=new Wt,cd=new Qe,uo=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cd.setFromEuler(this),this.setFromQuaternion(cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};uo.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rg=0,hd=new N,Gs=new Qe,ei=new Wt,ca=new N,Dr=new N,Cg=new N,Pg=new Qe,ud=new N(1,0,0),fd=new N(0,1,0),dd=new N(0,0,1),Lg={type:"added"},Ig={type:"removed"},ae=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new uo,n=new Qe,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Qt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(ud,t)}rotateY(t){return this.rotateOnAxis(fd,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return hd.copy(t).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ud,t)}translateY(t){return this.translateOnAxis(fd,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Dr,ca,this.up):ei.lookAt(ca,Dr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(ei),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Lg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ig)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ae.DEFAULT_UP=new N(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new N,ni=new N,Zc=new N,ii=new N,Hs=new N,Ws=new N,pd=new N,Jc=new N,$c=new N,Kc=new N,ha=!1,li=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fn.subVectors(t,e),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Fn.subVectors(i,e),ni.subVectors(n,e),Zc.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ni),l=Fn.dot(Zc),c=ni.dot(ni),h=ni.dot(Zc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(t,e,n,i,r,o,a,l){return ha===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ha=!0),this.getInterpolation(t,e,n,i,r,o,a,l)}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static isFrontFacing(t,e,n,i){return Fn.subVectors(n,e),ni.subVectors(t,e),Fn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Fn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return ha===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ha=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Hs.subVectors(i,n),Ws.subVectors(r,n),Jc.subVectors(t,n);let l=Hs.dot(Jc),c=Ws.dot(Jc);if(l<=0&&c<=0)return e.copy(n);$c.subVectors(t,i);let h=Hs.dot($c),u=Ws.dot($c);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hs,o);Kc.subVectors(t,r);let d=Hs.dot(Kc),m=Ws.dot(Kc);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ws,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return pd.subVectors(r,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(pd,a);let p=1/(x+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ua={h:0,s:0,l:0};function jc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Pf(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jc(o,r,t+1/3),this.g=jc(o,r,t),this.b=jc(o,r,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Bm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}copyLinearToSRGB(t){return this.r=kc(t.r),this.g=kc(t.g),this.b=kc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ce.fromWorkingColorSpace($e.copy(this),t),Math.round(ye($e.r*255,0,255))*65536+Math.round(ye($e.g*255,0,255))*256+Math.round(ye($e.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,i=$e.g,r=$e.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ce){ce.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,i=$e.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(ua);let n=Xr(Ci.h,ua.h,e),i=Xr(Ci.s,ua.s,e),r=Xr(Ci.l,ua.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Dt;Dt.NAMES=Bm;var Ug=0,Be=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=ps,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qn=class extends Be{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ri=Dg();function Dg(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function ln(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ye(s,-65504,65504),ri.floatView[0]=s;let t=ri.uint32View[0],e=t>>23&511;return ri.baseTable[e]+((t&8388607)>>ri.shiftTable[e])}function Hr(s){let t=s>>10;return ri.uint32View[0]=ri.mantissaTable[ri.offsetTable[t]+(s&1023)]+ri.exponentTable[t],ri.floatView[0]}var Ng={toHalfFloat:ln,fromHalfFloat:Hr},Te=new N,fa=new vt,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ao,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Kt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ao&&(t.usage=this.usage),t}},su=class extends re{constructor(t,e,n){super(new Int8Array(t),e,n)}},ru=class extends re{constructor(t,e,n){super(new Uint8Array(t),e,n)}},ou=class extends re{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},au=class extends re{constructor(t,e,n){super(new Int16Array(t),e,n)}},fo=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}},lu=class extends re{constructor(t,e,n){super(new Int32Array(t),e,n)}},po=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}},cu=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Hr(this.array[t*this.itemSize]);return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize]=ln(e),this}getY(t){let e=Hr(this.array[t*this.itemSize+1]);return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+1]=ln(e),this}getZ(t){let e=Hr(this.array[t*this.itemSize+2]);return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+2]=ln(e),this}getW(t){let e=Hr(this.array[t*this.itemSize+3]);return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+3]=ln(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.array[t+0]=ln(e),this.array[t+1]=ln(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.array[t+0]=ln(e),this.array[t+1]=ln(n),this.array[t+2]=ln(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[t+0]=ln(e),this.array[t+1]=ln(n),this.array[t+2]=ln(i),this.array[t+3]=ln(r),this}},zt=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},hu=class extends re{constructor(t,e,n){super(new Float64Array(t),e,n)}},Fg=0,En=new Wt,Qc=new ae,Xs=new N,xn=new Ge,Nr=new Ge,Oe=new N,Zt=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Om(t)?po:fo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(xn.min,Nr.min),xn.expandByPoint(Oe),Oe.addVectors(xn.max,Nr.max),xn.expandByPoint(Oe)):(xn.expandByPoint(Nr.min),xn.expandByPoint(Nr.max))}xn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Oe.add(Xs)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new N,h[b]=new N;let u=new N,f=new N,d=new N,m=new vt,g=new vt,x=new vt,p=new N,y=new N;function _(b,O,z){u.fromArray(i,b*3),f.fromArray(i,O*3),d.fromArray(i,z*3),m.fromArray(o,b*2),g.fromArray(o,O*2),x.fromArray(o,z*2),f.sub(u),d.sub(u),g.sub(m),x.sub(m);let V=1/(g.x*x.y-x.x*g.y);isFinite(V)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(V),y.copy(d).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(V),c[b].add(p),c[O].add(p),c[z].add(p),h[b].add(y),h[O].add(y),h[z].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let b=0,O=S.length;b<O;++b){let z=S[b],V=z.start,M=z.count;for(let I=V,C=V+M;I<C;I+=3)_(n[I+0],n[I+1],n[I+2])}let R=new N,A=new N,w=new N,F=new N;function v(b){w.fromArray(r,b*3),F.copy(w);let O=c[b];R.copy(O),R.sub(w.multiplyScalar(w.dot(O))).normalize(),A.crossVectors(F,O);let V=A.dot(h[b])<0?-1:1;l[b*4]=R.x,l[b*4+1]=R.y,l[b*4+2]=R.z,l[b*4+3]=V}for(let b=0,O=S.length;b<O;++b){let z=S[b],V=z.start,M=z.count;for(let I=V,C=V+M;I<C;I+=3)v(n[I+0]),v(n[I+1]),v(n[I+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new re(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new Wt,ts=new ki,da=new ze,gd=new N,qs=new N,Ys=new N,Zs=new N,th=new N,pa=new N,ma=new vt,ga=new vt,xa=new vt,xd=new N,_d=new N,yd=new N,_a=new N,ya=new N,we=class extends ae{constructor(t=new Zt,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(th.fromBufferAttribute(u,t),o?pa.addScaledVector(th,h):pa.addScaledVector(th.sub(e),h))}e.add(pa)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(da.containsPoint(ts.origin)===!1&&(ts.intersectSphere(da,gd)===null||ts.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(r).invert(),ts.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],y=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,R=_;S<R;S+=3){let A=a.getX(S),w=a.getX(S+1),F=a.getX(S+2);i=va(this,p,t,n,c,h,u,A,w,F),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let y=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);i=va(this,o,t,n,c,h,u,y,_,S),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],y=Math.max(x.start,d.start),_=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,R=_;S<R;S+=3){let A=S,w=S+1,F=S+2;i=va(this,p,t,n,c,h,u,A,w,F),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let y=x,_=x+1,S=x+2;i=va(this,o,t,n,c,h,u,y,_,S),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Og(s,t,e,n,i,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===mi,a),l===null)return null;ya.copy(a),ya.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:s}}function va(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,qs),s.getVertexPosition(l,Ys),s.getVertexPosition(c,Zs);let h=Og(s,t,e,n,qs,Ys,Zs,_a);if(h){i&&(ma.fromBufferAttribute(i,a),ga.fromBufferAttribute(i,l),xa.fromBufferAttribute(i,c),h.uv=li.getInterpolation(_a,qs,Ys,Zs,ma,ga,xa,new vt)),r&&(ma.fromBufferAttribute(r,a),ga.fromBufferAttribute(r,l),xa.fromBufferAttribute(r,c),h.uv1=li.getInterpolation(_a,qs,Ys,Zs,ma,ga,xa,new vt),h.uv2=h.uv1),o&&(xd.fromBufferAttribute(o,a),_d.fromBufferAttribute(o,l),yd.fromBufferAttribute(o,c),h.normal=li.getInterpolation(_a,qs,Ys,Zs,xd,_d,yd,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};li.getNormal(qs,Ys,Zs,u.normal),h.face=u}return h}var xi=class s extends Zt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function m(g,x,p,y,_,S,R,A,w,F,v){let b=S/w,O=R/F,z=S/2,V=R/2,M=A/2,I=w+1,C=F+1,U=0,G=0,B=new N;for(let D=0;D<C;D++){let H=D*O-V;for(let et=0;et<I;et++){let W=et*b-z;B[g]=W*y,B[x]=H*_,B[p]=M,c.push(B.x,B.y,B.z),B[g]=0,B[x]=0,B[p]=A>0?1:-1,h.push(B.x,B.y,B.z),u.push(et/w),u.push(1-D/F),U+=1}}for(let D=0;D<F;D++)for(let H=0;H<w;H++){let et=f+H+I*D,W=f+H+I*(D+1),rt=f+(H+1)+I*(D+1),Q=f+(H+1)+I*D;l.push(et,W,Q),l.push(W,rt,Q),G+=6}a.addGroup(d,G,v),d+=G,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function mr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function rn(s){let t={};for(let e=0;e<s.length;e++){let n=mr(s[e]);for(let i in n)t[i]=n[i]}return t}function zg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function km(s){return s.getRenderTarget()===null?s.outputColorSpace:ce.workingColorSpace}var Vm={clone:mr,merge:rn},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Be{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},gr=class extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pe=class extends gr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ms*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,$s=1,ol=class extends ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pe(Js,$s,t,e);i.layers=this.layers,this.add(i);let r=new Pe(Js,$s,t,e);r.layers=this.layers,this.add(r);let o=new Pe(Js,$s,t,e);o.layers=this.layers,this.add(o);let a=new Pe(Js,$s,t,e);a.layers=this.layers,this.add(a);let l=new Pe(Js,$s,t,e);l.layers=this.layers,this.add(l);let c=new Pe(Js,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xs=class extends Le{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gi,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(qr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Fi?Ce:_n),this.texture=new xs(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Se}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new xi(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:hi});r.uniforms.tEquirect.value=e;let o=new we(i,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Se),new ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},eh=new N,Vg=new N,Gg=new Qt,Hn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=eh.subVectors(n,e).cross(Vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(eh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gg.getNormalMatrix(t),i=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new ze,Ma=new N,_i=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],g=i[10],x=i[11],p=i[12],y=i[13],_=i[14],S=i[15];if(n[0].setComponents(l-r,f-c,x-d,S-p).normalize(),n[1].setComponents(l+r,f+c,x+d,S+p).normalize(),n[2].setComponents(l+o,f+h,x+m,S+y).normalize(),n[3].setComponents(l-o,f-h,x-m,S-y).normalize(),n[4].setComponents(l-a,f-u,x-g,S-_).normalize(),e===Bn)n[5].setComponents(l+a,f+u,x+g,S+_).normalize();else if(e===ur)n[5].setComponents(a,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ma.x=i.normal.x>0?t.max.x:t.min.x,Ma.y=i.normal.y>0?t.max.y:t.min.y,Ma.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gm(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hg(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=u.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,u,f),c.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,m=h.updateRanges;if(s.bindBuffer(u,c),d.count===-1&&m.length===0&&s.bufferSubData(u,0,f),m.length!==0){for(let g=0,x=m.length;g<x;g++){let p=m[g];e?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var _s=class s extends Zt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let S=_*u-r;m.push(S,-y,0),g.push(0,0,1),x.push(_/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,S=y+c*(p+1),R=y+1+c*(p+1),A=y+1+c*p;d.push(_,S,A),d.push(S,R,A)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,t1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,i1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,s1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,d1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,p1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,m1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v1="gl_FragColor = linearToOutputTexel( gl_FragColor );",M1=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,b1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,O1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,H1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,K1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,rx=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_x=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Px=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ix=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$x=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Kx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,l_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,h_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,p_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,M_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:qg,alphamap_pars_fragment:Yg,alphatest_fragment:Zg,alphatest_pars_fragment:Jg,aomap_fragment:$g,aomap_pars_fragment:Kg,batching_pars_vertex:jg,batching_vertex:Qg,begin_vertex:t1,beginnormal_vertex:e1,bsdfs:n1,iridescence_fragment:i1,bumpmap_pars_fragment:s1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:o1,clipping_planes_pars_vertex:a1,clipping_planes_vertex:l1,color_fragment:c1,color_pars_fragment:h1,color_pars_vertex:u1,color_vertex:f1,common:d1,cube_uv_reflection_fragment:p1,defaultnormal_vertex:m1,displacementmap_pars_vertex:g1,displacementmap_vertex:x1,emissivemap_fragment:_1,emissivemap_pars_fragment:y1,colorspace_fragment:v1,colorspace_pars_fragment:M1,envmap_fragment:b1,envmap_common_pars_fragment:S1,envmap_pars_fragment:w1,envmap_pars_vertex:E1,envmap_physical_pars_fragment:O1,envmap_vertex:A1,fog_vertex:T1,fog_pars_vertex:R1,fog_fragment:C1,fog_pars_fragment:P1,gradientmap_pars_fragment:L1,lightmap_fragment:I1,lightmap_pars_fragment:U1,lights_lambert_fragment:D1,lights_lambert_pars_fragment:N1,lights_pars_begin:F1,lights_toon_fragment:z1,lights_toon_pars_fragment:B1,lights_phong_fragment:k1,lights_phong_pars_fragment:V1,lights_physical_fragment:G1,lights_physical_pars_fragment:H1,lights_fragment_begin:W1,lights_fragment_maps:X1,lights_fragment_end:q1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:Z1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:$1,map_fragment:K1,map_pars_fragment:j1,map_particle_fragment:Q1,map_particle_pars_fragment:tx,metalnessmap_fragment:ex,metalnessmap_pars_fragment:nx,morphcolor_vertex:ix,morphnormal_vertex:sx,morphtarget_pars_vertex:rx,morphtarget_vertex:ox,normal_fragment_begin:ax,normal_fragment_maps:lx,normal_pars_fragment:cx,normal_pars_vertex:hx,normal_vertex:ux,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:px,clearcoat_pars_fragment:mx,iridescence_pars_fragment:gx,opaque_fragment:xx,packing:_x,premultiplied_alpha_fragment:yx,project_vertex:vx,dithering_fragment:Mx,dithering_pars_fragment:bx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Ax,shadowmap_vertex:Tx,shadowmask_pars_fragment:Rx,skinbase_vertex:Cx,skinning_pars_vertex:Px,skinning_vertex:Lx,skinnormal_vertex:Ix,specularmap_fragment:Ux,specularmap_pars_fragment:Dx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Fx,transmission_fragment:Ox,transmission_pars_fragment:zx,uv_pars_fragment:Bx,uv_pars_vertex:kx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Hx,background_frag:Wx,backgroundCube_vert:Xx,backgroundCube_frag:qx,cube_vert:Yx,cube_frag:Zx,depth_vert:Jx,depth_frag:$x,distanceRGBA_vert:Kx,distanceRGBA_frag:jx,equirect_vert:Qx,equirect_frag:t_,linedashed_vert:e_,linedashed_frag:n_,meshbasic_vert:i_,meshbasic_frag:s_,meshlambert_vert:r_,meshlambert_frag:o_,meshmatcap_vert:a_,meshmatcap_frag:l_,meshnormal_vert:c_,meshnormal_frag:h_,meshphong_vert:u_,meshphong_frag:f_,meshphysical_vert:d_,meshphysical_frag:p_,meshtoon_vert:m_,meshtoon_frag:g_,points_vert:x_,points_frag:__,shadow_vert:y_,shadow_frag:v_,sprite_vert:M_,sprite_frag:b_},Lt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},On={basic:{uniforms:rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:rn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:rn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:rn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:rn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:rn([Lt.points,Lt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:rn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:rn([Lt.common,Lt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:rn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:rn([Lt.sprite,Lt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:rn([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:rn([Lt.lights,Lt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};On.physical={uniforms:rn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var ba={r:0,b:0,g:0};function S_(s,t,e,n,i,r,o){let a=new Dt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(x,p){let y=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?g(a,l):_&&_.isColor&&(g(_,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Mr)?(h===void 0&&(h=new we(new xi(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:mr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ce.getTransfer(_.colorSpace)!==fe,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new we(new _s(2,2),new Tn({name:"BackgroundMaterial",uniforms:mr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ce.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,p){x.getRGB(ba,km(s)),n.buffers.color.setClear(ba.r,ba.g,ba.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(x,p=1){a.set(x),l=p,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(a,l)},render:m}}function w_(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=x(null),c=l,h=!1;function u(M,I,C,U,G){let B=!1;if(o){let D=g(U,C,I);c!==D&&(c=D,d(c.object)),B=p(M,U,C,G),B&&y(M,U,C,G)}else{let D=I.wireframe===!0;(c.geometry!==U.id||c.program!==C.id||c.wireframe!==D)&&(c.geometry=U.id,c.program=C.id,c.wireframe=D,B=!0)}G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,F(M,I,C,U),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(M){return n.isWebGL2?s.bindVertexArray(M):r.bindVertexArrayOES(M)}function m(M){return n.isWebGL2?s.deleteVertexArray(M):r.deleteVertexArrayOES(M)}function g(M,I,C){let U=C.wireframe===!0,G=a[M.id];G===void 0&&(G={},a[M.id]=G);let B=G[I.id];B===void 0&&(B={},G[I.id]=B);let D=B[U];return D===void 0&&(D=x(f()),B[U]=D),D}function x(M){let I=[],C=[],U=[];for(let G=0;G<i;G++)I[G]=0,C[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,I,C,U){let G=c.attributes,B=I.attributes,D=0,H=C.getAttributes();for(let et in H)if(H[et].location>=0){let rt=G[et],Q=B[et];if(Q===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),rt===void 0||rt.attribute!==Q||Q&&rt.data!==Q.data)return!0;D++}return c.attributesNum!==D||c.index!==U}function y(M,I,C,U){let G={},B=I.attributes,D=0,H=C.getAttributes();for(let et in H)if(H[et].location>=0){let rt=B[et];rt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let Q={};Q.attribute=rt,rt&&rt.data&&(Q.data=rt.data),G[et]=Q,D++}c.attributes=G,c.attributesNum=D,c.index=U}function _(){let M=c.newAttributes;for(let I=0,C=M.length;I<C;I++)M[I]=0}function S(M){R(M,0)}function R(M,I){let C=c.newAttributes,U=c.enabledAttributes,G=c.attributeDivisors;C[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),G[M]!==I&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,I),G[M]=I)}function A(){let M=c.newAttributes,I=c.enabledAttributes;for(let C=0,U=I.length;C<U;C++)I[C]!==M[C]&&(s.disableVertexAttribArray(C),I[C]=0)}function w(M,I,C,U,G,B,D){D===!0?s.vertexAttribIPointer(M,I,C,G,B):s.vertexAttribPointer(M,I,C,U,G,B)}function F(M,I,C,U){if(n.isWebGL2===!1&&(M.isInstancedMesh||U.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let G=U.attributes,B=C.getAttributes(),D=I.defaultAttributeValues;for(let H in B){let et=B[H];if(et.location>=0){let W=G[H];if(W===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let rt=W.normalized,Q=W.itemSize,gt=e.get(W);if(gt===void 0)continue;let _t=gt.buffer,tt=gt.type,Et=gt.bytesPerElement,Rt=n.isWebGL2===!0&&(tt===s.INT||tt===s.UNSIGNED_INT||W.gpuType===vf);if(W.isInterleavedBufferAttribute){let St=W.data,k=St.stride,xt=W.offset;if(St.isInstancedInterleavedBuffer){for(let J=0;J<et.locationSize;J++)R(et.location+J,St.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let J=0;J<et.locationSize;J++)S(et.location+J);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let J=0;J<et.locationSize;J++)w(et.location+J,Q/et.locationSize,tt,rt,k*Et,(xt+Q/et.locationSize*J)*Et,Rt)}else{if(W.isInstancedBufferAttribute){for(let St=0;St<et.locationSize;St++)R(et.location+St,W.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let St=0;St<et.locationSize;St++)S(et.location+St);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let St=0;St<et.locationSize;St++)w(et.location+St,Q/et.locationSize,tt,rt,Q*Et,Q/et.locationSize*St*Et,Rt)}}else if(D!==void 0){let rt=D[H];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(et.location,rt);break;case 3:s.vertexAttrib3fv(et.location,rt);break;case 4:s.vertexAttrib4fv(et.location,rt);break;default:s.vertexAttrib1fv(et.location,rt)}}}}A()}function v(){z();for(let M in a){let I=a[M];for(let C in I){let U=I[C];for(let G in U)m(U[G].object),delete U[G];delete I[C]}delete a[M]}}function b(M){if(a[M.id]===void 0)return;let I=a[M.id];for(let C in I){let U=I[C];for(let G in U)m(U[G].object),delete U[G];delete I[C]}delete a[M.id]}function O(M){for(let I in a){let C=a[I];if(C[M.id]===void 0)continue;let U=C[M.id];for(let G in U)m(U[G].object),delete U[G];delete C[M.id]}}function z(){V(),h=!0,c!==l&&(c=l,d(c.object))}function V(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:z,resetDefaultState:V,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:S,disableUnusedAttributes:A}}function E_(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,m;if(i)d=s,m="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f;m++)this.render(h[m],u[m]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function A_(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,S=o||t.has("OES_texture_float"),R=_&&S,A=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:S,floatVertexTextures:R,maxSamples:A}}function T_(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Hn,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!x)r?h(null):c();else{let y=r?0:n,_=y*4,S=p.clippingState||null;l.value=S,S=h(m,f,_,d);for(let R=0;R!==_;++R)S[R]=e[R];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,S=d;_!==g;++_,S+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(x,S),x[S+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function R_(s){let t=new WeakMap;function e(o,a){return a===jr?o.mapping=gi:a===Qr&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jr||a===Qr)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new al(l.height/2);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xr=class extends gr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rr=4,vd=[.125,.215,.35,.446,.526,.582],hs=20,nh=new xr,Md=new Dt,ih=null,sh=0,rh=0,cs=(1+Math.sqrt(5))/2,Ks=1/cs,bd=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,cs,Ks),new N(0,cs,-Ks),new N(Ks,0,cs),new N(-Ks,0,cs),new N(cs,Ks,0),new N(-cs,Ks,0)],mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ih,sh,rh),t.scissorTest=!1,Sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Se,minFilter:Se,generateMipmaps:!1,type:hr,format:cn,colorSpace:Xn,depthBuffer:!1},i=Sd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C_(r)),this._blurMaterial=P_(r,t,e)}return i}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,nh)}_sceneToCubeUV(t,e,n,i){let a=new Pe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Md),h.toneMapping=ui,h.autoClear=!1;let d=new qn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new we(new xi,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Md),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Sa(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),g&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===gi||t.mapping===Oi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=bd[(i-1)%bd.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new we(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):hs;x>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${hs}`);let p=[],y=0;for(let w=0;w<hs;++w){let F=w/g,v=Math.exp(-F*F/2);p.push(v),w===0?y+=v:w<x&&(y+=2*v)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let S=this._sizeLods[i],R=3*S*(i>_-rr?i-_+rr:0),A=4*(this._cubeSize-S);Sa(e,R,A,3*S,2*S),l.setRenderTarget(e),l.render(u,nh)}};function C_(s){let t=[],e=[],n=[],i=s,r=s-rr+1+vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-rr?l=vd[o-s+rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,y=new Float32Array(g*m*d),_=new Float32Array(x*m*d),S=new Float32Array(p*m*d);for(let A=0;A<d;A++){let w=A%3*2/3-1,F=A>2?0:-1,v=[w,F,0,w+2/3,F,0,w+2/3,F+1,0,w,F,0,w+2/3,F+1,0,w,F+1,0];y.set(v,g*m*A),_.set(f,x*m*A);let b=[A,A,A,A,A,A];S.set(b,p*m*A)}let R=new Zt;R.setAttribute("position",new re(y,g)),R.setAttribute("uv",new re(_,x)),R.setAttribute("faceIndex",new re(S,p)),t.push(R),i>rr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sd(s,t,e){let n=new vn(s,t,e);return n.texture.mapping=Mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function P_(s,t,e){let n=new Float32Array(hs),i=new N(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function wd(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ed(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Lf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function L_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===jr||l===Qr,h=l===gi||l===Oi;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new mo(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new mo(s));let f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function U_(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let g=f.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let g=d[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let _=0,S=y.length;_<S;_+=3){let R=y[_+0],A=y[_+1],w=y[_+2];f.push(R,A,A,w,w,R)}}else if(m!==void 0){let y=m.array;g=m.version;for(let _=0,S=y.length/3-1;_<S;_+=3){let R=_+0,A=_+1,w=_+2;f.push(R,A,A,w,w,R)}}else return;let x=new(Om(f)?po:fo)(f,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function D_(s,t,e,n){let i=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,m){s.drawElements(r,m,a,d*l),e.update(m,r,1)}function u(d,m,g){if(g===0)return;let x,p;if(i)x=s,p="drawElementsInstanced";else if(x=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[p](r,m,a,d*l,g),e.update(m,r,g)}function f(d,m,g){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<g;p++)this.render(d[p]/l,m[p]);else{x.multiDrawElementsWEBGL(r,m,0,a,d,0,g);let p=0;for(let y=0;y<g;y++)p+=m[y];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function N_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function F_(s,t){return s[0]-t[0]}function O_(s,t){return Math.abs(t[1])-Math.abs(s[1])}function z_(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new he,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0,g=r.get(h);if(g===void 0||g.count!==m){let M=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",M)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],F=0;y===!0&&(F=1),_===!0&&(F=2),S===!0&&(F=3);let v=h.attributes.position.count*F,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let O=new Float32Array(v*b*4*m),z=new dr(O,v,b,m);z.type=zn,z.needsUpdate=!0;let V=F*4;for(let I=0;I<m;I++){let C=R[I],U=A[I],G=w[I],B=v*b*4*I;for(let D=0;D<C.count;D++){let H=D*V;y===!0&&(o.fromBufferAttribute(C,D),O[B+H+0]=o.x,O[B+H+1]=o.y,O[B+H+2]=o.z,O[B+H+3]=0),_===!0&&(o.fromBufferAttribute(U,D),O[B+H+4]=o.x,O[B+H+5]=o.y,O[B+H+6]=o.z,O[B+H+7]=0),S===!0&&(o.fromBufferAttribute(G,D),O[B+H+8]=o.x,O[B+H+9]=o.y,O[B+H+10]=o.z,O[B+H+11]=G.itemSize===4?o.w:1)}}g={count:m,texture:z,size:new vt(v,b)},r.set(h,g),h.addEventListener("dispose",M)}let x=0;for(let y=0;y<f.length;y++)x+=f[y];let p=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}else{let d=f===void 0?0:f.length,m=n[h.id];if(m===void 0||m.length!==d){m=[];for(let _=0;_<d;_++)m[_]=[_,0];n[h.id]=m}for(let _=0;_<d;_++){let S=m[_];S[0]=_,S[1]=f[_]}m.sort(O_);for(let _=0;_<8;_++)_<d&&m[_][1]?(a[_][0]=m[_][0],a[_][1]=m[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(F_);let g=h.morphAttributes.position,x=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let S=a[_],R=S[0],A=S[1];R!==Number.MAX_SAFE_INTEGER&&A?(g&&h.getAttribute("morphTarget"+_)!==g[R]&&h.setAttribute("morphTarget"+_,g[R]),x&&h.getAttribute("morphNormal"+_)!==x[R]&&h.setAttribute("morphNormal"+_,x[R]),i[_]=A,p+=A):(g&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),x&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function B_(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var go=class extends Le{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Ni,h!==Ni&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ni&&(n=oi),n===void 0&&h===gs&&(n=Di),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:be,this.minFilter=l!==void 0?l:be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hm=new Le,Wm=new go(1,1);Wm.compareFunction=Cf;var Xm=new dr,qm=new ho,Ym=new xs,Ad=[],Td=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Pd=new Float32Array(4);function br(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ad[i];if(r===void 0&&(r=new Float32Array(i),Ad[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function yc(s,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function k_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function V_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function G_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function H_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function W_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;Pd.set(n),s.uniformMatrix2fv(this.addr,!1,Pd),Ue(e,n)}}function X_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;Cd.set(n),s.uniformMatrix3fv(this.addr,!1,Cd),Ue(e,n)}}function q_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ie(e,n))return;Rd.set(n),s.uniformMatrix4fv(this.addr,!1,Rd),Ue(e,n)}}function Y_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Z_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function J_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function $_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function K_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function Q_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function ey(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Wm:Hm;e.setTexture2D(t||r,i)}function ny(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qm,i)}function iy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ym,i)}function sy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xm,i)}function ry(s){switch(s){case 5126:return k_;case 35664:return V_;case 35665:return G_;case 35666:return H_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function oy(s,t){s.uniform1fv(this.addr,t)}function ay(s,t){let e=br(t,this.size,2);s.uniform2fv(this.addr,e)}function ly(s,t){let e=br(t,this.size,3);s.uniform3fv(this.addr,e)}function cy(s,t){let e=br(t,this.size,4);s.uniform4fv(this.addr,e)}function hy(s,t){let e=br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function uy(s,t){let e=br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fy(s,t){let e=br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dy(s,t){s.uniform1iv(this.addr,t)}function py(s,t){s.uniform2iv(this.addr,t)}function my(s,t){s.uniform3iv(this.addr,t)}function gy(s,t){s.uniform4iv(this.addr,t)}function xy(s,t){s.uniform1uiv(this.addr,t)}function _y(s,t){s.uniform2uiv(this.addr,t)}function yy(s,t){s.uniform3uiv(this.addr,t)}function vy(s,t){s.uniform4uiv(this.addr,t)}function My(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Hm,r[o])}function by(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||qm,r[o])}function Sy(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Ym,r[o])}function wy(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Xm,r[o])}function Ey(s){switch(s){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ry(e.type)}},fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ey(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Ld(s,t){s.seq.push(t),s.map[t.id]=t}function Ay(s,t,e){let n=s.name,i=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),o=oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ld(e,c===void 0?new uu(a,s,t):new fu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new du(a),Ld(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ay(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Id(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ty=37297,Ry=0;function Cy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Py(s){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(s),n;switch(t===e?n="":t===oo&&e===ro?n="LinearDisplayP3ToLinearSRGB":t===ro&&e===oo&&(n="LinearSRGBToLinearDisplayP3"),s){case Xn:case Vo:return[n,"LinearTransferOETF"];case Ce:case _c:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ud(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Cy(s.getShaderSource(t),o)}else return i}function Ly(s,t){let e=Py(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Iy(s,t){let e;switch(t){case om:e="Linear";break;case am:e="Reinhard";break;case lm:e="OptimizedCineon";break;case cm:e="ACESFilmic";break;case um:e="AgX";break;case hm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Uy(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(or).join(`
`)}function Dy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(or).join(`
`)}function Ny(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function or(s){return s!==""}function Dd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(s){return s.replace(Oy,By)}var zy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function By(s,t){let e=$t[t];if(e===void 0){let n=zy.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pu(e)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(s){return s.replace(ky,Vy)}function Vy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Od(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Dp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gi:case Oi:t="ENVMAP_TYPE_CUBE";break;case Mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wy(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Oi&&(t="ENVMAP_MODE_REFRACTION"),t}function Xy(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ko:t="ENVMAP_BLENDING_MULTIPLY";break;case sm:t="ENVMAP_BLENDING_MIX";break;case rm:t="ENVMAP_BLENDING_ADD";break}return t}function qy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yy(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gy(e),c=Hy(e),h=Wy(e),u=Xy(e),f=qy(e),d=e.isWebGL2?"":Uy(e),m=Dy(e),g=Ny(r),x=i.createProgram(),p,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),y.length>0&&(y+=`
`)):(p=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),y=[d,Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?$t.tonemapping_pars_fragment:"",e.toneMapping!==ui?Iy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),o=pu(o),o=Dd(o,e),o=Nd(o,e),a=pu(a),a=Dd(a,e),a=Nd(a,e),o=Fd(o),a=Fd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let S=_+p+o,R=_+y+a,A=Id(i,i.VERTEX_SHADER,S),w=Id(i,i.FRAGMENT_SHADER,R);i.attachShader(x,A),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function F(z){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(x).trim(),M=i.getShaderInfoLog(A).trim(),I=i.getShaderInfoLog(w).trim(),C=!0,U=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(C=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,w);else{let G=Ud(i,A,"vertex"),B=Ud(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Program Info Log: `+V+`
`+G+`
`+B)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(M===""||I==="")&&(U=!1);U&&(z.diagnostics={runnable:C,programLog:V,vertexShader:{log:M,prefix:p},fragmentShader:{log:I,prefix:y}})}i.deleteShader(A),i.deleteShader(w),v=new cr(i,x),b=Fy(i,x)}let v;this.getUniforms=function(){return v===void 0&&F(this),v};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(x,Ty)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var Zy=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gu(t),e.set(t,n)),n}},gu=class{constructor(t){this.id=Zy++,this.code=t,this.usedTimes=0}};function Jy(s,t,e,n,i,r,o){let a=new pr,l=new mu,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function x(v,b,O,z,V){let M=z.fog,I=V.geometry,C=v.isMeshStandardMaterial?z.environment:null,U=(v.isMeshStandardMaterial?e:t).get(v.envMap||C),G=U&&U.mapping===Mr?U.image.height:null,B=m[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let D=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,H=D!==void 0?D.length:0,et=0;I.morphAttributes.position!==void 0&&(et=1),I.morphAttributes.normal!==void 0&&(et=2),I.morphAttributes.color!==void 0&&(et=3);let W,rt,Q,gt;if(B){let Ne=On[B];W=Ne.vertexShader,rt=Ne.fragmentShader}else W=v.vertexShader,rt=v.fragmentShader,l.update(v),Q=l.getVertexShaderID(v),gt=l.getFragmentShaderID(v);let _t=s.getRenderTarget(),tt=V.isInstancedMesh===!0,Et=V.isBatchedMesh===!0,Rt=!!v.map,St=!!v.matcap,k=!!U,xt=!!v.aoMap,J=!!v.lightMap,$=!!v.bumpMap,ot=!!v.normalMap,Ct=!!v.displacementMap,bt=!!v.emissiveMap,T=!!v.metalnessMap,E=!!v.roughnessMap,j=v.anisotropy>0,mt=v.clearcoat>0,X=v.iridescence>0,q=v.sheen>0,K=v.transmission>0,Z=j&&!!v.anisotropyMap,lt=mt&&!!v.clearcoatMap,at=mt&&!!v.clearcoatNormalMap,it=mt&&!!v.clearcoatRoughnessMap,P=X&&!!v.iridescenceMap,nt=X&&!!v.iridescenceThicknessMap,ft=q&&!!v.sheenColorMap,pt=q&&!!v.sheenRoughnessMap,Mt=!!v.specularMap,yt=!!v.specularColorMap,At=!!v.specularIntensityMap,It=K&&!!v.transmissionMap,Ot=K&&!!v.thicknessMap,Ut=!!v.gradientMap,ht=!!v.alphaMap,Y=v.alphaTest>0,wt=!!v.alphaHash,Tt=!!v.extensions,Bt=!!I.attributes.uv1,Nt=!!I.attributes.uv2,jt=!!I.attributes.uv3,se=ui;return v.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(se=s.toneMapping),{isWebGL2:h,shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:rt,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Et,instancing:tt,instancingColor:tt&&V.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Xn,map:Rt,matcap:St,envMap:k,envMapMode:k&&U.mapping,envMapCubeUVHeight:G,aoMap:xt,lightMap:J,bumpMap:$,normalMap:ot,displacementMap:f&&Ct,emissiveMap:bt,normalMapObjectSpace:ot&&v.normalMapType===Cm,normalMapTangentSpace:ot&&v.normalMapType===Wi,metalnessMap:T,roughnessMap:E,anisotropy:j,anisotropyMap:Z,clearcoat:mt,clearcoatMap:lt,clearcoatNormalMap:at,clearcoatRoughnessMap:it,iridescence:X,iridescenceMap:P,iridescenceThicknessMap:nt,sheen:q,sheenColorMap:ft,sheenRoughnessMap:pt,specularMap:Mt,specularColorMap:yt,specularIntensityMap:At,transmission:K,transmissionMap:It,thicknessMap:Ot,gradientMap:Ut,opaque:v.transparent===!1&&v.blending===ps,alphaMap:ht,alphaTest:Y,alphaHash:wt,combine:v.combine,mapUv:Rt&&g(v.map.channel),aoMapUv:xt&&g(v.aoMap.channel),lightMapUv:J&&g(v.lightMap.channel),bumpMapUv:$&&g(v.bumpMap.channel),normalMapUv:ot&&g(v.normalMap.channel),displacementMapUv:Ct&&g(v.displacementMap.channel),emissiveMapUv:bt&&g(v.emissiveMap.channel),metalnessMapUv:T&&g(v.metalnessMap.channel),roughnessMapUv:E&&g(v.roughnessMap.channel),anisotropyMapUv:Z&&g(v.anisotropyMap.channel),clearcoatMapUv:lt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:P&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&g(v.sheenRoughnessMap.channel),specularMapUv:Mt&&g(v.specularMap.channel),specularColorMapUv:yt&&g(v.specularColorMap.channel),specularIntensityMapUv:At&&g(v.specularIntensityMap.channel),transmissionMapUv:It&&g(v.transmissionMap.channel),thicknessMapUv:Ot&&g(v.thicknessMap.channel),alphaMapUv:ht&&g(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ot||j),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:Nt,vertexUv3s:jt,pointsUvs:V.isPoints===!0&&!!I.attributes.uv&&(Rt||ht),fog:!!M,useFog:v.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:V.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:et,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Rt&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Tt&&v.extensions.derivatives===!0,extensionFragDepth:Tt&&v.extensions.fragDepth===!0,extensionDrawBuffers:Tt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Tt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Tt&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)b.push(O),b.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(y(b,v),_(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function y(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function _(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function S(v){let b=m[v.type],O;if(b){let z=On[b];O=Vm.clone(z.uniforms)}else O=v.uniforms;return O}function R(v,b){let O;for(let z=0,V=c.length;z<V;z++){let M=c[z];if(M.cacheKey===b){O=M,++O.usedTimes;break}}return O===void 0&&(O=new Yy(s,b,v,r),c.push(O)),O}function A(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),v.destroy()}}function w(v){l.remove(v)}function F(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:S,acquireProgram:R,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:F}}function $y(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Ky(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function zd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,g,x){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ky),n.length>1&&n.sort(f||zd),i.length>1&&i.sort(f||zd)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function jy(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Bd,s.set(n,[o])):i>=r.length?(o=new Bd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Qy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function tv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ev=0;function nv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function iv(s,t){let e=new Qy,n=tv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new N);let r=new N,o=new Wt,a=new Wt;function l(h,u){let f=0,d=0,m=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let g=0,x=0,p=0,y=0,_=0,S=0,R=0,A=0,w=0,F=0,v=0;h.sort(nv);let b=u===!0?Math.PI:1;for(let z=0,V=h.length;z<V;z++){let M=h[z],I=M.color,C=M.intensity,U=M.distance,G=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)f+=I.r*C*b,d+=I.g*C*b,m+=I.b*C*b;else if(M.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(M.sh.coefficients[B],C);v++}else if(M.isDirectionalLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity*b),M.castShadow){let D=M.shadow,H=n.get(M);H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=M.shadow.matrix,S++}i.directional[g]=B,g++}else if(M.isSpotLight){let B=e.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(I).multiplyScalar(C*b),B.distance=U,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,i.spot[p]=B;let D=M.shadow;if(M.map&&(i.spotLightMap[w]=M.map,w++,D.updateMatrices(M),M.castShadow&&F++),i.spotLightMatrix[p]=D.matrix,M.castShadow){let H=n.get(M);H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,i.spotShadow[p]=H,i.spotShadowMap[p]=G,A++}p++}else if(M.isRectAreaLight){let B=e.get(M);B.color.copy(I).multiplyScalar(C),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),i.rectArea[y]=B,y++}else if(M.isPointLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity*b),B.distance=M.distance,B.decay=M.decay,M.castShadow){let D=M.shadow,H=n.get(M);H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,H.shadowCameraNear=D.camera.near,H.shadowCameraFar=D.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=M.shadow.matrix,R++}i.point[x]=B,x++}else if(M.isHemisphereLight){let B=e.get(M);B.skyColor.copy(M.color).multiplyScalar(C*b),B.groundColor.copy(M.groundColor).multiplyScalar(C*b),i.hemi[_]=B,_++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=m;let O=i.hash;(O.directionalLength!==g||O.pointLength!==x||O.spotLength!==p||O.rectAreaLength!==y||O.hemiLength!==_||O.numDirectionalShadows!==S||O.numPointShadows!==R||O.numSpotShadows!==A||O.numSpotMaps!==w||O.numLightProbes!==v)&&(i.directional.length=g,i.spot.length=p,i.rectArea.length=y,i.point.length=x,i.hemi.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=A+w-F,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=v,O.directionalLength=g,O.pointLength=x,O.spotLength=p,O.rectAreaLength=y,O.hemiLength=_,O.numDirectionalShadows=S,O.numPointShadows=R,O.numSpotShadows=A,O.numSpotMaps=w,O.numLightProbes=v,i.version=ev++)}function c(h,u){let f=0,d=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let S=h[y];if(S.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),f++}else if(S.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let R=i.rectArea[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),o.copy(S.matrixWorld),o.premultiply(p),a.extractRotation(o),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let R=i.hemi[x];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),x++}}}return{setup:l,setupView:c,state:i}}function kd(s,t){let e=new iv(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sv(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new kd(s,t),e.set(r,[l])):o>=a.length?(l=new kd(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var xo=class extends Be{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends Be{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function av(s,t,e){let n=new _i,i=new vt,r=new vt,o=new he,a=new xo({depthPacking:Rm}),l=new _o,c={},h=e.maxTextureSize,u={[mi]:on,[on]:mi,[An]:An},f=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:rv,fragmentShader:ov}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new we(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let p=this.type;this.render=function(A,w,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;let v=s.getRenderTarget(),b=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),z=s.state;z.setBlending(hi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=p!==Gn&&this.type===Gn,M=p===Gn&&this.type!==Gn;for(let I=0,C=A.length;I<C;I++){let U=A[I],G=U.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let B=G.getFrameExtents();if(i.multiply(B),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,G.mapSize.y=r.y)),G.map===null||V===!0||M===!0){let H=this.type!==Gn?{minFilter:be,magFilter:be}:{};G.map!==null&&G.map.dispose(),G.map=new vn(i.x,i.y,H),G.map.texture.name=U.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let D=G.getViewportCount();for(let H=0;H<D;H++){let et=G.getViewport(H);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),z.viewport(o),G.updateMatrices(U,H),n=G.getFrustum(),S(w,F,G.camera,U,this.type)}G.isPointLightShadow!==!0&&this.type===Gn&&y(G,F),G.needsUpdate=!1}p=this.type,x.needsUpdate=!1,s.setRenderTarget(v,b,O)};function y(A,w){let F=t.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(w,null,F,f,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(w,null,F,d,g,null)}function _(A,w,F,v){let b=null,O=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)b=O;else if(b=F.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=b.uuid,V=w.uuid,M=c[z];M===void 0&&(M={},c[z]=M);let I=M[V];I===void 0&&(I=b.clone(),M[V]=I,w.addEventListener("dispose",R)),b=I}if(b.visible=w.visible,b.wireframe=w.wireframe,v===Gn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let z=s.properties.get(b);z.light=F}return b}function S(A,w,F,v,b){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let V=t.update(A),M=A.material;if(Array.isArray(M)){let I=V.groups;for(let C=0,U=I.length;C<U;C++){let G=I[C],B=M[G.materialIndex];if(B&&B.visible){let D=_(A,B,v,b);A.onBeforeShadow(s,A,w,F,V,D,G),s.renderBufferDirect(F,null,V,D,A,G),A.onAfterShadow(s,A,w,F,V,D,G)}}}else if(M.visible){let I=_(A,M,v,b);A.onBeforeShadow(s,A,w,F,V,I,null),s.renderBufferDirect(F,null,V,I,A,null),A.onAfterShadow(s,A,w,F,V,I,null)}}let z=A.children;for(let V=0,M=z.length;V<M;V++)S(z[V],w,F,v,b)}function R(A){A.target.removeEventListener("dispose",R);for(let F in c){let v=c[F],b=A.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function lv(s,t,e){let n=e.isWebGL2;function i(){let Y=!1,wt=new he,Tt=null,Bt=new he(0,0,0,0);return{setMask:function(Nt){Tt!==Nt&&!Y&&(s.colorMask(Nt,Nt,Nt,Nt),Tt=Nt)},setLocked:function(Nt){Y=Nt},setClear:function(Nt,jt,se,Ae,Ne){Ne===!0&&(Nt*=Ae,jt*=Ae,se*=Ae),wt.set(Nt,jt,se,Ae),Bt.equals(wt)===!1&&(s.clearColor(Nt,jt,se,Ae),Bt.copy(wt))},reset:function(){Y=!1,Tt=null,Bt.set(-1,0,0,0)}}}function r(){let Y=!1,wt=null,Tt=null,Bt=null;return{setTest:function(Nt){Nt?Et(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(Nt){wt!==Nt&&!Y&&(s.depthMask(Nt),wt=Nt)},setFunc:function(Nt){if(Tt!==Nt){switch(Nt){case Kp:s.depthFunc(s.NEVER);break;case jp:s.depthFunc(s.ALWAYS);break;case Qp:s.depthFunc(s.LESS);break;case Kr:s.depthFunc(s.LEQUAL);break;case tm:s.depthFunc(s.EQUAL);break;case em:s.depthFunc(s.GEQUAL);break;case nm:s.depthFunc(s.GREATER);break;case im:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=Nt}},setLocked:function(Nt){Y=Nt},setClear:function(Nt){Bt!==Nt&&(s.clearDepth(Nt),Bt=Nt)},reset:function(){Y=!1,wt=null,Tt=null,Bt=null}}}function o(){let Y=!1,wt=null,Tt=null,Bt=null,Nt=null,jt=null,se=null,Ae=null,Ne=null;return{setTest:function(oe){Y||(oe?Et(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(oe){wt!==oe&&!Y&&(s.stencilMask(oe),wt=oe)},setFunc:function(oe,Ve,an){(Tt!==oe||Bt!==Ve||Nt!==an)&&(s.stencilFunc(oe,Ve,an),Tt=oe,Bt=Ve,Nt=an)},setOp:function(oe,Ve,an){(jt!==oe||se!==Ve||Ae!==an)&&(s.stencilOp(oe,Ve,an),jt=oe,se=Ve,Ae=an)},setLocked:function(oe){Y=oe},setClear:function(oe){Ne!==oe&&(s.clearStencil(oe),Ne=oe)},reset:function(){Y=!1,wt=null,Tt=null,Bt=null,Nt=null,jt=null,se=null,Ae=null,Ne=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},m=new WeakMap,g=[],x=null,p=!1,y=null,_=null,S=null,R=null,A=null,w=null,F=null,v=new Dt(0,0,0),b=0,O=!1,z=null,V=null,M=null,I=null,C=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,B=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=B>=1):D.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=B>=2);let H=null,et={},W=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),Q=new he().fromArray(W),gt=new he().fromArray(rt);function _t(Y,wt,Tt,Bt){let Nt=new Uint8Array(4),jt=s.createTexture();s.bindTexture(Y,jt),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let se=0;se<Tt;se++)n&&(Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY)?s.texImage3D(wt,0,s.RGBA,1,1,Bt,0,s.RGBA,s.UNSIGNED_BYTE,Nt):s.texImage2D(wt+se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Nt);return jt}let tt={};tt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(tt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Et(s.DEPTH_TEST),l.setFunc(Kr),bt(!1),T(Mh),Et(s.CULL_FACE),ot(hi);function Et(Y){f[Y]!==!0&&(s.enable(Y),f[Y]=!0)}function Rt(Y){f[Y]!==!1&&(s.disable(Y),f[Y]=!1)}function St(Y,wt){return d[Y]!==wt?(s.bindFramebuffer(Y,wt),d[Y]=wt,n&&(Y===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=wt),Y===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=wt)),!0):!1}function k(Y,wt){let Tt=g,Bt=!1;if(Y)if(Tt=m.get(wt),Tt===void 0&&(Tt=[],m.set(wt,Tt)),Y.isWebGLMultipleRenderTargets){let Nt=Y.texture;if(Tt.length!==Nt.length||Tt[0]!==s.COLOR_ATTACHMENT0){for(let jt=0,se=Nt.length;jt<se;jt++)Tt[jt]=s.COLOR_ATTACHMENT0+jt;Tt.length=Nt.length,Bt=!0}}else Tt[0]!==s.COLOR_ATTACHMENT0&&(Tt[0]=s.COLOR_ATTACHMENT0,Bt=!0);else Tt[0]!==s.BACK&&(Tt[0]=s.BACK,Bt=!0);Bt&&(e.isWebGL2?s.drawBuffers(Tt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Tt))}function xt(Y){return x!==Y?(s.useProgram(Y),x=Y,!0):!1}let J={[Ii]:s.FUNC_ADD,[Fp]:s.FUNC_SUBTRACT,[Op]:s.FUNC_REVERSE_SUBTRACT};if(n)J[wh]=s.MIN,J[Eh]=s.MAX;else{let Y=t.get("EXT_blend_minmax");Y!==null&&(J[wh]=Y.MIN_EXT,J[Eh]=Y.MAX_EXT)}let $={[zp]:s.ZERO,[Bp]:s.ONE,[kp]:s.SRC_COLOR,[tl]:s.SRC_ALPHA,[qp]:s.SRC_ALPHA_SATURATE,[Wp]:s.DST_COLOR,[Gp]:s.DST_ALPHA,[Vp]:s.ONE_MINUS_SRC_COLOR,[el]:s.ONE_MINUS_SRC_ALPHA,[Xp]:s.ONE_MINUS_DST_COLOR,[Hp]:s.ONE_MINUS_DST_ALPHA,[Yp]:s.CONSTANT_COLOR,[Zp]:s.ONE_MINUS_CONSTANT_COLOR,[Jp]:s.CONSTANT_ALPHA,[$p]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(Y,wt,Tt,Bt,Nt,jt,se,Ae,Ne,oe){if(Y===hi){p===!0&&(Rt(s.BLEND),p=!1);return}if(p===!1&&(Et(s.BLEND),p=!0),Y!==Np){if(Y!==y||oe!==O){if((_!==Ii||A!==Ii)&&(s.blendEquation(s.FUNC_ADD),_=Ii,A=Ii),oe)switch(Y){case ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.ONE,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}S=null,R=null,w=null,F=null,v.set(0,0,0),b=0,y=Y,O=oe}return}Nt=Nt||wt,jt=jt||Tt,se=se||Bt,(wt!==_||Nt!==A)&&(s.blendEquationSeparate(J[wt],J[Nt]),_=wt,A=Nt),(Tt!==S||Bt!==R||jt!==w||se!==F)&&(s.blendFuncSeparate($[Tt],$[Bt],$[jt],$[se]),S=Tt,R=Bt,w=jt,F=se),(Ae.equals(v)===!1||Ne!==b)&&(s.blendColor(Ae.r,Ae.g,Ae.b,Ne),v.copy(Ae),b=Ne),y=Y,O=!1}function Ct(Y,wt){Y.side===An?Rt(s.CULL_FACE):Et(s.CULL_FACE);let Tt=Y.side===on;wt&&(Tt=!Tt),bt(Tt),Y.blending===ps&&Y.transparent===!1?ot(hi):ot(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),l.setFunc(Y.depthFunc),l.setTest(Y.depthTest),l.setMask(Y.depthWrite),a.setMask(Y.colorWrite);let Bt=Y.stencilWrite;c.setTest(Bt),Bt&&(c.setMask(Y.stencilWriteMask),c.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),c.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),j(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Et(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(Y){z!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),z=Y)}function T(Y){Y!==Ip?(Et(s.CULL_FACE),Y!==V&&(Y===Mh?s.cullFace(s.BACK):Y===Up?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),V=Y}function E(Y){Y!==M&&(G&&s.lineWidth(Y),M=Y)}function j(Y,wt,Tt){Y?(Et(s.POLYGON_OFFSET_FILL),(I!==wt||C!==Tt)&&(s.polygonOffset(wt,Tt),I=wt,C=Tt)):Rt(s.POLYGON_OFFSET_FILL)}function mt(Y){Y?Et(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function X(Y){Y===void 0&&(Y=s.TEXTURE0+U-1),H!==Y&&(s.activeTexture(Y),H=Y)}function q(Y,wt,Tt){Tt===void 0&&(H===null?Tt=s.TEXTURE0+U-1:Tt=H);let Bt=et[Tt];Bt===void 0&&(Bt={type:void 0,texture:void 0},et[Tt]=Bt),(Bt.type!==Y||Bt.texture!==wt)&&(H!==Tt&&(s.activeTexture(Tt),H=Tt),s.bindTexture(Y,wt||tt[Y]),Bt.type=Y,Bt.texture=wt)}function K(){let Y=et[H];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function it(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function P(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ft(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(Y){Q.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function It(Y){gt.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),gt.copy(Y))}function Ot(Y,wt){let Tt=u.get(wt);Tt===void 0&&(Tt=new WeakMap,u.set(wt,Tt));let Bt=Tt.get(Y);Bt===void 0&&(Bt=s.getUniformBlockIndex(wt,Y.name),Tt.set(Y,Bt))}function Ut(Y,wt){let Bt=u.get(wt).get(Y);h.get(wt)!==Bt&&(s.uniformBlockBinding(wt,Bt,Y.__bindingPointIndex),h.set(wt,Bt))}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},H=null,et={},d={},m=new WeakMap,g=[],x=null,p=!1,y=null,_=null,S=null,R=null,A=null,w=null,F=null,v=new Dt(0,0,0),b=0,O=!1,z=null,V=null,M=null,I=null,C=null,Q.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Et,disable:Rt,bindFramebuffer:St,drawBuffers:k,useProgram:xt,setBlending:ot,setMaterial:Ct,setFlipSided:bt,setCullFace:T,setLineWidth:E,setPolygonOffset:j,setScissorTest:mt,activeTexture:X,bindTexture:q,unbindTexture:K,compressedTexImage2D:Z,compressedTexImage3D:lt,texImage2D:Mt,texImage3D:yt,updateUBOMapping:Ot,uniformBlockBinding:Ut,texStorage2D:ft,texStorage3D:pt,texSubImage2D:at,texSubImage3D:it,compressedTexSubImage2D:P,compressedTexSubImage3D:nt,scissor:At,viewport:It,reset:ht}}function cv(s,t,e,n,i,r,o){let a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return d?new OffscreenCanvas(T,E):lo("canvas")}function g(T,E,j,mt){let X=1;if((T.width>mt||T.height>mt)&&(X=mt/Math.max(T.width,T.height)),X<1||E===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let q=E?sl:Math.floor,K=q(X*T.width),Z=q(X*T.height);u===void 0&&(u=m(K,Z));let lt=j?m(K,Z):u;return lt.width=K,lt.height=Z,lt.getContext("2d").drawImage(T,0,0,K,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+K+"x"+Z+")."),lt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function x(T){return tu(T.width)&&tu(T.height)}function p(T){return a?!1:T.wrapS!==je||T.wrapT!==je||T.minFilter!==be&&T.minFilter!==Se}function y(T,E){return T.generateMipmaps&&E&&T.minFilter!==be&&T.minFilter!==Se}function _(T){s.generateMipmap(T)}function S(T,E,j,mt,X=!1){if(a===!1)return E;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=E;if(E===s.RED&&(j===s.FLOAT&&(q=s.R32F),j===s.HALF_FLOAT&&(q=s.R16F),j===s.UNSIGNED_BYTE&&(q=s.R8)),E===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(q=s.R8UI),j===s.UNSIGNED_SHORT&&(q=s.R16UI),j===s.UNSIGNED_INT&&(q=s.R32UI),j===s.BYTE&&(q=s.R8I),j===s.SHORT&&(q=s.R16I),j===s.INT&&(q=s.R32I)),E===s.RG&&(j===s.FLOAT&&(q=s.RG32F),j===s.HALF_FLOAT&&(q=s.RG16F),j===s.UNSIGNED_BYTE&&(q=s.RG8)),E===s.RGBA){let K=X?so:ce.getTransfer(mt);j===s.FLOAT&&(q=s.RGBA32F),j===s.HALF_FLOAT&&(q=s.RGBA16F),j===s.UNSIGNED_BYTE&&(q=K===fe?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function R(T,E,j){return y(T,j)===!0||T.isFramebufferTexture&&T.minFilter!==be&&T.minFilter!==Se?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function A(T){return T===be||T===nl||T===Wr?s.NEAREST:s.LINEAR}function w(T){let E=T.target;E.removeEventListener("dispose",w),v(E),E.isVideoTexture&&h.delete(E)}function F(T){let E=T.target;E.removeEventListener("dispose",F),O(E)}function v(T){let E=n.get(T);if(E.__webglInit===void 0)return;let j=T.source,mt=f.get(j);if(mt){let X=mt[E.__cacheKey];X.usedTimes--,X.usedTimes===0&&b(T),Object.keys(mt).length===0&&f.delete(j)}n.remove(T)}function b(T){let E=n.get(T);s.deleteTexture(E.__webglTexture);let j=T.source,mt=f.get(j);delete mt[E.__cacheKey],o.memory.textures--}function O(T){let E=T.texture,j=n.get(T),mt=n.get(E);if(mt.__webglTexture!==void 0&&(s.deleteTexture(mt.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(j.__webglFramebuffer[X]))for(let q=0;q<j.__webglFramebuffer[X].length;q++)s.deleteFramebuffer(j.__webglFramebuffer[X][q]);else s.deleteFramebuffer(j.__webglFramebuffer[X]);j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer[X])}else{if(Array.isArray(j.__webglFramebuffer))for(let X=0;X<j.__webglFramebuffer.length;X++)s.deleteFramebuffer(j.__webglFramebuffer[X]);else s.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&s.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let X=0;X<j.__webglColorRenderbuffer.length;X++)j.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(j.__webglColorRenderbuffer[X]);j.__webglDepthRenderbuffer&&s.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let X=0,q=E.length;X<q;X++){let K=n.get(E[X]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(E[X])}n.remove(E),n.remove(T)}let z=0;function V(){z=0}function M(){let T=z;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),z+=1,T}function I(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function C(T,E){let j=n.get(T);if(T.isVideoTexture&&Ct(T),T.isRenderTargetTexture===!1&&T.version>0&&j.__version!==T.version){let mt=T.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(j,T,E);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+E)}function U(T,E){let j=n.get(T);if(T.version>0&&j.__version!==T.version){Q(j,T,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+E)}function G(T,E){let j=n.get(T);if(T.version>0&&j.__version!==T.version){Q(j,T,E);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+E)}function B(T,E){let j=n.get(T);if(T.version>0&&j.__version!==T.version){gt(j,T,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+E)}let D={[zi]:s.REPEAT,[je]:s.CLAMP_TO_EDGE,[to]:s.MIRRORED_REPEAT},H={[be]:s.NEAREST,[nl]:s.NEAREST_MIPMAP_NEAREST,[Wr]:s.NEAREST_MIPMAP_LINEAR,[Se]:s.LINEAR,[yf]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},et={[Pm]:s.NEVER,[Fm]:s.ALWAYS,[Lm]:s.LESS,[Cf]:s.LEQUAL,[Im]:s.EQUAL,[Nm]:s.GEQUAL,[Um]:s.GREATER,[Dm]:s.NOTEQUAL};function W(T,E,j){if(j?(s.texParameteri(T,s.TEXTURE_WRAP_S,D[E.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,D[E.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,D[E.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,H[E.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,H[E.minFilter])):(s.texParameteri(T,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(T,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(E.wrapS!==je||E.wrapT!==je)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,s.TEXTURE_MAG_FILTER,A(E.magFilter)),s.texParameteri(T,s.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==be&&E.minFilter!==Se&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let mt=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===be||E.minFilter!==Wr&&E.minFilter!==Bi||E.type===zn&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===hr&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(s.texParameterf(T,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function rt(T,E){let j=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",w));let mt=E.source,X=f.get(mt);X===void 0&&(X={},f.set(mt,X));let q=I(E);if(q!==T.__cacheKey){X[q]===void 0&&(X[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),X[q].usedTimes++;let K=X[T.__cacheKey];K!==void 0&&(X[T.__cacheKey].usedTimes--,K.usedTimes===0&&b(E)),T.__cacheKey=q,T.__webglTexture=X[q].texture}return j}function Q(T,E,j){let mt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=s.TEXTURE_3D);let X=rt(T,E),q=E.source;e.bindTexture(mt,T.__webglTexture,s.TEXTURE0+j);let K=n.get(q);if(q.version!==K.__version||X===!0){e.activeTexture(s.TEXTURE0+j);let Z=ce.getPrimaries(ce.workingColorSpace),lt=E.colorSpace===_n?null:ce.getPrimaries(E.colorSpace),at=E.colorSpace===_n||Z===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let it=p(E)&&x(E.image)===!1,P=g(E.image,it,!1,i.maxTextureSize);P=bt(E,P);let nt=x(P)||a,ft=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),Mt=S(E.internalFormat,ft,pt,E.colorSpace,E.isVideoTexture);W(mt,E,nt);let yt,At=E.mipmaps,It=a&&E.isVideoTexture!==!0&&Mt!==Af,Ot=K.__version===void 0||X===!0,Ut=R(E,P,nt);if(E.isDepthTexture)Mt=s.DEPTH_COMPONENT,a?E.type===zn?Mt=s.DEPTH_COMPONENT32F:E.type===oi?Mt=s.DEPTH_COMPONENT24:E.type===Di?Mt=s.DEPTH24_STENCIL8:Mt=s.DEPTH_COMPONENT16:E.type===zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ni&&Mt===s.DEPTH_COMPONENT&&E.type!==gc&&E.type!==oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=oi,pt=r.convert(E.type)),E.format===gs&&Mt===s.DEPTH_COMPONENT&&(Mt=s.DEPTH_STENCIL,E.type!==Di&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Di,pt=r.convert(E.type))),Ot&&(It?e.texStorage2D(s.TEXTURE_2D,1,Mt,P.width,P.height):e.texImage2D(s.TEXTURE_2D,0,Mt,P.width,P.height,0,ft,pt,null));else if(E.isDataTexture)if(At.length>0&&nt){It&&Ot&&e.texStorage2D(s.TEXTURE_2D,Ut,Mt,At[0].width,At[0].height);for(let ht=0,Y=At.length;ht<Y;ht++)yt=At[ht],It?e.texSubImage2D(s.TEXTURE_2D,ht,0,0,yt.width,yt.height,ft,pt,yt.data):e.texImage2D(s.TEXTURE_2D,ht,Mt,yt.width,yt.height,0,ft,pt,yt.data);E.generateMipmaps=!1}else It?(Ot&&e.texStorage2D(s.TEXTURE_2D,Ut,Mt,P.width,P.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,P.width,P.height,ft,pt,P.data)):e.texImage2D(s.TEXTURE_2D,0,Mt,P.width,P.height,0,ft,pt,P.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){It&&Ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,Mt,At[0].width,At[0].height,P.depth);for(let ht=0,Y=At.length;ht<Y;ht++)yt=At[ht],E.format!==cn?ft!==null?It?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,yt.width,yt.height,P.depth,ft,yt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,Mt,yt.width,yt.height,P.depth,0,yt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,yt.width,yt.height,P.depth,ft,pt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,Mt,yt.width,yt.height,P.depth,0,ft,pt,yt.data)}else{It&&Ot&&e.texStorage2D(s.TEXTURE_2D,Ut,Mt,At[0].width,At[0].height);for(let ht=0,Y=At.length;ht<Y;ht++)yt=At[ht],E.format!==cn?ft!==null?It?e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,yt.width,yt.height,ft,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,Mt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?e.texSubImage2D(s.TEXTURE_2D,ht,0,0,yt.width,yt.height,ft,pt,yt.data):e.texImage2D(s.TEXTURE_2D,ht,Mt,yt.width,yt.height,0,ft,pt,yt.data)}else if(E.isDataArrayTexture)It?(Ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,Mt,P.width,P.height,P.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,ft,pt,P.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Mt,P.width,P.height,P.depth,0,ft,pt,P.data);else if(E.isData3DTexture)It?(Ot&&e.texStorage3D(s.TEXTURE_3D,Ut,Mt,P.width,P.height,P.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,ft,pt,P.data)):e.texImage3D(s.TEXTURE_3D,0,Mt,P.width,P.height,P.depth,0,ft,pt,P.data);else if(E.isFramebufferTexture){if(Ot)if(It)e.texStorage2D(s.TEXTURE_2D,Ut,Mt,P.width,P.height);else{let ht=P.width,Y=P.height;for(let wt=0;wt<Ut;wt++)e.texImage2D(s.TEXTURE_2D,wt,Mt,ht,Y,0,ft,pt,null),ht>>=1,Y>>=1}}else if(At.length>0&&nt){It&&Ot&&e.texStorage2D(s.TEXTURE_2D,Ut,Mt,At[0].width,At[0].height);for(let ht=0,Y=At.length;ht<Y;ht++)yt=At[ht],It?e.texSubImage2D(s.TEXTURE_2D,ht,0,0,ft,pt,yt):e.texImage2D(s.TEXTURE_2D,ht,Mt,ft,pt,yt);E.generateMipmaps=!1}else It?(Ot&&e.texStorage2D(s.TEXTURE_2D,Ut,Mt,P.width,P.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,pt,P)):e.texImage2D(s.TEXTURE_2D,0,Mt,ft,pt,P);y(E,nt)&&_(mt),K.__version=q.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function gt(T,E,j){if(E.image.length!==6)return;let mt=rt(T,E),X=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+j);let q=n.get(X);if(X.version!==q.__version||mt===!0){e.activeTexture(s.TEXTURE0+j);let K=ce.getPrimaries(ce.workingColorSpace),Z=E.colorSpace===_n?null:ce.getPrimaries(E.colorSpace),lt=E.colorSpace===_n||K===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let at=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,P=[];for(let ht=0;ht<6;ht++)!at&&!it?P[ht]=g(E.image[ht],!1,!0,i.maxCubemapSize):P[ht]=it?E.image[ht].image:E.image[ht],P[ht]=bt(E,P[ht]);let nt=P[0],ft=x(nt)||a,pt=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),yt=S(E.internalFormat,pt,Mt,E.colorSpace),At=a&&E.isVideoTexture!==!0,It=q.__version===void 0||mt===!0,Ot=R(E,nt,ft);W(s.TEXTURE_CUBE_MAP,E,ft);let Ut;if(at){At&&It&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,yt,nt.width,nt.height);for(let ht=0;ht<6;ht++){Ut=P[ht].mipmaps;for(let Y=0;Y<Ut.length;Y++){let wt=Ut[Y];E.format!==cn?pt!==null?At?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y,0,0,wt.width,wt.height,pt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y,yt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y,0,0,wt.width,wt.height,pt,Mt,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y,yt,wt.width,wt.height,0,pt,Mt,wt.data)}}}else{Ut=E.mipmaps,At&&It&&(Ut.length>0&&Ot++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,yt,P[0].width,P[0].height));for(let ht=0;ht<6;ht++)if(it){At?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,P[ht].width,P[ht].height,pt,Mt,P[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,yt,P[ht].width,P[ht].height,0,pt,Mt,P[ht].data);for(let Y=0;Y<Ut.length;Y++){let Tt=Ut[Y].image[ht].image;At?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y+1,0,0,Tt.width,Tt.height,pt,Mt,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y+1,yt,Tt.width,Tt.height,0,pt,Mt,Tt.data)}}else{At?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,pt,Mt,P[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,yt,pt,Mt,P[ht]);for(let Y=0;Y<Ut.length;Y++){let wt=Ut[Y];At?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y+1,0,0,pt,Mt,wt.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Y+1,yt,pt,Mt,wt.image[ht])}}}y(E,ft)&&_(s.TEXTURE_CUBE_MAP),q.__version=X.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function _t(T,E,j,mt,X,q){let K=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),lt=S(j.internalFormat,K,Z,j.colorSpace);if(!n.get(E).__hasExternalTextures){let it=Math.max(1,E.width>>q),P=Math.max(1,E.height>>q);X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?e.texImage3D(X,q,lt,it,P,E.depth,0,K,Z,null):e.texImage2D(X,q,lt,it,P,0,K,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ot(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,X,n.get(j).__webglTexture,0,$(E)):(X===s.TEXTURE_2D||X>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,X,n.get(j).__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(T,E,j){if(s.bindRenderbuffer(s.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let mt=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||ot(E)){let X=E.depthTexture;X&&X.isDepthTexture&&(X.type===zn?mt=s.DEPTH_COMPONENT32F:X.type===oi&&(mt=s.DEPTH_COMPONENT24));let q=$(E);ot(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,q,mt,E.width,E.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,q,mt,E.width,E.height)}else s.renderbufferStorage(s.RENDERBUFFER,mt,E.width,E.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let mt=$(E);j&&ot(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,s.DEPTH24_STENCIL8,E.width,E.height):ot(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,s.DEPTH24_STENCIL8,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,T)}else{let mt=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let X=0;X<mt.length;X++){let q=mt[X],K=r.convert(q.format,q.colorSpace),Z=r.convert(q.type),lt=S(q.internalFormat,K,Z,q.colorSpace),at=$(E);j&&ot(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,lt,E.width,E.height):ot(E)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,lt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,lt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),C(E.depthTexture,0);let mt=n.get(E.depthTexture).__webglTexture,X=$(E);if(E.depthTexture.format===Ni)ot(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0);else if(E.depthTexture.format===gs)ot(E)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Rt(T){let E=n.get(T),j=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Et(E.__webglFramebuffer,T)}else if(j){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]=s.createRenderbuffer(),tt(E.__webglDepthbuffer[mt],T,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=s.createRenderbuffer(),tt(E.__webglDepthbuffer,T,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(T,E,j){let mt=n.get(T);E!==void 0&&_t(mt.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Rt(T)}function k(T){let E=T.texture,j=n.get(T),mt=n.get(E);T.addEventListener("dispose",F),T.isWebGLMultipleRenderTargets!==!0&&(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=E.version,o.memory.textures++);let X=T.isWebGLCubeRenderTarget===!0,q=T.isWebGLMultipleRenderTargets===!0,K=x(T)||a;if(X){j.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(a&&E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Z]=[];for(let lt=0;lt<E.mipmaps.length;lt++)j.__webglFramebuffer[Z][lt]=s.createFramebuffer()}else j.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)j.__webglFramebuffer[Z]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(q)if(i.drawBuffers){let Z=T.texture;for(let lt=0,at=Z.length;lt<at;lt++){let it=n.get(Z[lt]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&ot(T)===!1){let Z=q?E:[E];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let lt=0;lt<Z.length;lt++){let at=Z[lt];j.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[lt]);let it=r.convert(at.format,at.colorSpace),P=r.convert(at.type),nt=S(at.internalFormat,it,P,at.colorSpace,T.isXRRenderTarget===!0),ft=$(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,nt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,j.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(j.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),W(s.TEXTURE_CUBE_MAP,E,K);for(let Z=0;Z<6;Z++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)_t(j.__webglFramebuffer[Z][lt],T,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt);else _t(j.__webglFramebuffer[Z],T,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(E,K)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(q){let Z=T.texture;for(let lt=0,at=Z.length;lt<at;lt++){let it=Z[lt],P=n.get(it);e.bindTexture(s.TEXTURE_2D,P.__webglTexture),W(s.TEXTURE_2D,it,K),_t(j.__webglFramebuffer,T,it,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),y(it,K)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Z=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Z,mt.__webglTexture),W(Z,E,K),a&&E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)_t(j.__webglFramebuffer[lt],T,E,s.COLOR_ATTACHMENT0,Z,lt);else _t(j.__webglFramebuffer,T,E,s.COLOR_ATTACHMENT0,Z,0);y(E,K)&&_(Z),e.unbindTexture()}T.depthBuffer&&Rt(T)}function xt(T){let E=x(T)||a,j=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let mt=0,X=j.length;mt<X;mt++){let q=j[mt];if(y(q,E)){let K=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Z=n.get(q).__webglTexture;e.bindTexture(K,Z),_(K),e.unbindTexture()}}}function J(T){if(a&&T.samples>0&&ot(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],j=T.width,mt=T.height,X=s.COLOR_BUFFER_BIT,q=[],K=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=n.get(T),lt=T.isWebGLMultipleRenderTargets===!0;if(lt)for(let at=0;at<E.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let at=0;at<E.length;at++){q.push(s.COLOR_ATTACHMENT0+at),T.depthBuffer&&q.push(K);let it=Z.__ignoreDepthValues!==void 0?Z.__ignoreDepthValues:!1;if(it===!1&&(T.depthBuffer&&(X|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&(X|=s.STENCIL_BUFFER_BIT)),lt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Z.__webglColorRenderbuffer[at]),it===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[K]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[K])),lt){let P=n.get(E[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,j,mt,0,0,j,mt,X,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,q)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let at=0;at<E.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let it=n.get(E[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,it,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}}function $(T){return Math.min(i.maxSamples,T.samples)}function ot(T){let E=n.get(T);return a&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ct(T){let E=o.render.frame;h.get(T)!==E&&(h.set(T,E),T.update())}function bt(T,E){let j=T.colorSpace,mt=T.format,X=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===il||j!==Xn&&j!==_n&&(ce.getTransfer(j)===fe?a===!1?t.has("EXT_sRGB")===!0&&mt===cn?(T.format=il,T.minFilter=Se,T.generateMipmaps=!1):E=co.sRGBToLinear(E):(mt!==cn||X!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}this.allocateTextureUnit=M,this.resetTextureUnits=V,this.setTexture2D=C,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=St,this.setupRenderTarget=k,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ot}function Zm(s,t,e){let n=e.isWebGL2;function i(r,o=_n){let a,l=ce.getTransfer(o);if(r===fi)return s.UNSIGNED_BYTE;if(r===Mf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===bf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dm)return s.BYTE;if(r===pm)return s.SHORT;if(r===gc)return s.UNSIGNED_SHORT;if(r===vf)return s.INT;if(r===oi)return s.UNSIGNED_INT;if(r===zn)return s.FLOAT;if(r===hr)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===mm)return s.ALPHA;if(r===cn)return s.RGBA;if(r===gm)return s.LUMINANCE;if(r===xm)return s.LUMINANCE_ALPHA;if(r===Ni)return s.DEPTH_COMPONENT;if(r===gs)return s.DEPTH_STENCIL;if(r===il)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===_m)return s.RED;if(r===Sf)return s.RED_INTEGER;if(r===ym)return s.RG;if(r===wf)return s.RG_INTEGER;if(r===Ef)return s.RGBA_INTEGER;if(r===Za||r===Ja||r===$a||r===Ka)if(l===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$a)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ka)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Th||r===Rh||r===Ch||r===Ph)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Th)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ch)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ph)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Af)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lh||r===Ih)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Lh)return l===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ih)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uh||r===Dh||r===Nh||r===Fh||r===Oh||r===zh||r===Bh||r===kh||r===Vh||r===Gh||r===Hh||r===Wh||r===Xh||r===qh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Uh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===kh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Gh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Xh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ja||r===Yh||r===Zh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ja)return l===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Yh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vm||r===Jh||r===$h||r===Kh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ja)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Jh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$h)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Di?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var ll=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ui=class extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},hv={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xu=class extends kn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=e.getContextAttributes(),x=null,p=null,y=[],_=[],S=new vt,R=null,A=new Pe;A.layers.enable(1),A.viewport=new he;let w=new Pe;w.layers.enable(2),w.viewport=new he;let F=[A,w],v=new ll;v.layers.enable(1),v.layers.enable(2);let b=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=y[W];return rt===void 0&&(rt=new Yr,y[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=y[W];return rt===void 0&&(rt=new Yr,y[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=y[W];return rt===void 0&&(rt=new Yr,y[W]=rt),rt.getHandSpace()};function z(W){let rt=_.indexOf(W.inputSource);if(rt===-1)return;let Q=y[rt];Q!==void 0&&(Q.update(W.inputSource,W.frame,c||o),Q.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",M);for(let W=0;W<y.length;W++){let rt=_[W];rt!==null&&(_[W]=null,y[W].disconnect(rt))}b=null,O=null,t.setRenderTarget(x),d=null,f=null,u=null,i=null,p=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",M),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(S),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new vn(d.framebufferWidth,d.framebufferHeight,{format:cn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,Q=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?gs:Ni,Q=g.stencil?Di:oi);let _t={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(_t),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new vn(f.textureWidth,f.textureHeight,{format:cn,type:fi,depthTexture:new go(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let tt=t.properties.get(p);tt.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function M(W){for(let rt=0;rt<W.removed.length;rt++){let Q=W.removed[rt],gt=_.indexOf(Q);gt>=0&&(_[gt]=null,y[gt].disconnect(Q))}for(let rt=0;rt<W.added.length;rt++){let Q=W.added[rt],gt=_.indexOf(Q);if(gt===-1){for(let tt=0;tt<y.length;tt++)if(tt>=_.length){_.push(Q),gt=tt;break}else if(_[tt]===null){_[tt]=Q,gt=tt;break}if(gt===-1)break}let _t=y[gt];_t&&_t.connect(Q)}}let I=new N,C=new N;function U(W,rt,Q){I.setFromMatrixPosition(rt.matrixWorld),C.setFromMatrixPosition(Q.matrixWorld);let gt=I.distanceTo(C),_t=rt.projectionMatrix.elements,tt=Q.projectionMatrix.elements,Et=_t[14]/(_t[10]-1),Rt=_t[14]/(_t[10]+1),St=(_t[9]+1)/_t[5],k=(_t[9]-1)/_t[5],xt=(_t[8]-1)/_t[0],J=(tt[8]+1)/tt[0],$=Et*xt,ot=Et*J,Ct=gt/(-xt+J),bt=Ct*-xt;rt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(bt),W.translateZ(Ct),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let T=Et+Ct,E=Rt+Ct,j=$-bt,mt=ot+(gt-bt),X=St*Rt/E*T,q=k*Rt/E*T;W.projectionMatrix.makePerspective(j,mt,X,q,T,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function G(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;v.near=w.near=A.near=W.near,v.far=w.far=A.far=W.far,(b!==v.near||O!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,O=v.far);let rt=W.parent,Q=v.cameras;G(v,rt);for(let gt=0;gt<Q.length;gt++)G(Q[gt],rt);Q.length===2?U(v,A,w):v.projectionMatrix.copy(A.projectionMatrix),B(W,v,rt)};function B(W,rt,Q){Q===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(Q.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=fr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)};let D=null;function H(W,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let gt=!1;Q.length!==v.cameras.length&&(v.cameras.length=0,gt=!0);for(let _t=0;_t<Q.length;_t++){let tt=Q[_t],Et=null;if(d!==null)Et=d.getViewport(tt);else{let St=u.getViewSubImage(f,tt);Et=St.viewport,_t===0&&(t.setRenderTargetTextures(p,St.colorTexture,f.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(p))}let Rt=F[_t];Rt===void 0&&(Rt=new Pe,Rt.layers.enable(_t),Rt.viewport=new he,F[_t]=Rt),Rt.matrix.fromArray(tt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(tt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Et.x,Et.y,Et.width,Et.height),_t===0&&(v.matrix.copy(Rt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),gt===!0&&v.cameras.push(Rt)}}for(let Q=0;Q<y.length;Q++){let gt=_[Q],_t=y[Q];gt!==null&&_t!==void 0&&_t.update(gt,rt,c||o)}D&&D(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let et=new Gm;et.setAnimationLoop(H),this.setAnimationLoop=function(W){D=W},this.dispose=function(){}}};function uv(s,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,km(s)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function i(x,p,y,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,S)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,y,_):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===on&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===on&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(x.envMap.value=y,x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap){x.lightMap.value=p.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;x.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,x.lightMapTransform)}p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=_*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),t.get(p).envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,y){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&x.clearcoatNormalScale.value.negate())),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fv(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let S=_.program;n.uniformBlockBinding(y,S)}function c(y,_){let S=i[y.id];S===void 0&&(m(y),S=h(y),i[y.id]=S,y.addEventListener("dispose",x));let R=_.program;n.updateUBOMapping(y,R);let A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let _=u();y.__bindingPointIndex=_;let S=s.createBuffer(),R=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,S),S}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=i[y.id],S=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,w=S.length;A<w;A++){let F=Array.isArray(S[A])?S[A]:[S[A]];for(let v=0,b=F.length;v<b;v++){let O=F[v];if(d(O,A,v,R)===!0){let z=O.__offset,V=Array.isArray(O.value)?O.value:[O.value],M=0;for(let I=0;I<V.length;I++){let C=V[I],U=g(C);typeof C=="number"||typeof C=="boolean"?(O.__data[0]=C,s.bufferSubData(s.UNIFORM_BUFFER,z+M,O.__data)):C.isMatrix3?(O.__data[0]=C.elements[0],O.__data[1]=C.elements[1],O.__data[2]=C.elements[2],O.__data[3]=0,O.__data[4]=C.elements[3],O.__data[5]=C.elements[4],O.__data[6]=C.elements[5],O.__data[7]=0,O.__data[8]=C.elements[6],O.__data[9]=C.elements[7],O.__data[10]=C.elements[8],O.__data[11]=0):(C.toArray(O.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,S,R){let A=y.value,w=_+"_"+S;if(R[w]===void 0)return typeof A=="number"||typeof A=="boolean"?R[w]=A:R[w]=A.clone(),!0;{let F=R[w];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return R[w]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function m(y){let _=y.uniforms,S=0,R=16;for(let w=0,F=_.length;w<F;w++){let v=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,O=v.length;b<O;b++){let z=v[b],V=Array.isArray(z.value)?z.value:[z.value];for(let M=0,I=V.length;M<I;M++){let C=V[M],U=g(C),G=S%R;G!==0&&R-G<U.boundary&&(S+=R-G),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=U.storage}}}let A=S%R;return A>0&&(S+=R-A),y.__size=S,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function x(y){let _=y.target;_.removeEventListener("dispose",x);let S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var cl=class{constructor(t={}){let{canvas:e=zm(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),m=new Int32Array(4),g=null,x=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this._useLegacyLights=!1,this.toneMapping=ui,this.toneMappingExposure=1;let _=this,S=!1,R=0,A=0,w=null,F=-1,v=null,b=new he,O=new he,z=null,V=new Dt(0),M=0,I=e.width,C=e.height,U=1,G=null,B=null,D=new he(0,0,I,C),H=new he(0,0,I,C),et=!1,W=new _i,rt=!1,Q=!1,gt=null,_t=new Wt,tt=new vt,Et=new N,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return w===null?U:1}let k=n;function xt(L,st){for(let ut=0;ut<L.length;ut++){let dt=L[ut],ct=e.getContext(dt,st);if(ct!==null)return ct}return null}try{let L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let st=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&st.shift(),k=xt(st,L),k===null)throw xt(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let J,$,ot,Ct,bt,T,E,j,mt,X,q,K,Z,lt,at,it,P,nt,ft,pt,Mt,yt,At,It;function Ot(){J=new I_(k),$=new A_(k,J,t),J.init($),yt=new Zm(k,J,$),ot=new lv(k,J,$),Ct=new N_(k),bt=new $y,T=new cv(k,J,ot,bt,$,yt,Ct),E=new R_(_),j=new L_(_),mt=new Hg(k,$),At=new w_(k,J,mt,$),X=new U_(k,mt,Ct,At),q=new B_(k,X,mt,Ct),ft=new z_(k,$,T),it=new T_(bt),K=new Jy(_,E,j,J,$,At,it),Z=new uv(_,bt),lt=new jy,at=new sv(J,$),nt=new S_(_,E,j,ot,q,f,l),P=new av(_,q,$),It=new fv(k,Ct,$,ot),pt=new E_(k,J,Ct,$),Mt=new D_(k,J,Ct,$),Ct.programs=K.programs,_.capabilities=$,_.extensions=J,_.properties=bt,_.renderLists=lt,_.shadowMap=P,_.state=ot,_.info=Ct}Ot();let Ut=new xu(_,k);this.xr=Ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=J.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=J.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(L){L!==void 0&&(U=L,this.setSize(I,C,!1))},this.getSize=function(L){return L.set(I,C)},this.setSize=function(L,st,ut=!0){if(Ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=L,C=st,e.width=Math.floor(L*U),e.height=Math.floor(st*U),ut===!0&&(e.style.width=L+"px",e.style.height=st+"px"),this.setViewport(0,0,L,st)},this.getDrawingBufferSize=function(L){return L.set(I*U,C*U).floor()},this.setDrawingBufferSize=function(L,st,ut){I=L,C=st,U=ut,e.width=Math.floor(L*ut),e.height=Math.floor(st*ut),this.setViewport(0,0,L,st)},this.getCurrentViewport=function(L){return L.copy(b)},this.getViewport=function(L){return L.copy(D)},this.setViewport=function(L,st,ut,dt){L.isVector4?D.set(L.x,L.y,L.z,L.w):D.set(L,st,ut,dt),ot.viewport(b.copy(D).multiplyScalar(U).floor())},this.getScissor=function(L){return L.copy(H)},this.setScissor=function(L,st,ut,dt){L.isVector4?H.set(L.x,L.y,L.z,L.w):H.set(L,st,ut,dt),ot.scissor(O.copy(H).multiplyScalar(U).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(L){ot.setScissorTest(et=L)},this.setOpaqueSort=function(L){G=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(L=!0,st=!0,ut=!0){let dt=0;if(L){let ct=!1;if(w!==null){let Ft=w.texture.format;ct=Ft===Ef||Ft===wf||Ft===Sf}if(ct){let Ft=w.texture.type,Vt=Ft===fi||Ft===oi||Ft===gc||Ft===Di||Ft===Mf||Ft===bf,Ht=nt.getClearColor(),Xt=nt.getClearAlpha(),te=Ht.r,Yt=Ht.g,Jt=Ht.b;Vt?(d[0]=te,d[1]=Yt,d[2]=Jt,d[3]=Xt,k.clearBufferuiv(k.COLOR,0,d)):(m[0]=te,m[1]=Yt,m[2]=Jt,m[3]=Xt,k.clearBufferiv(k.COLOR,0,m))}else dt|=k.COLOR_BUFFER_BIT}st&&(dt|=k.DEPTH_BUFFER_BIT),ut&&(dt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),lt.dispose(),at.dispose(),bt.dispose(),E.dispose(),j.dispose(),q.dispose(),At.dispose(),It.dispose(),K.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Ne),Ut.removeEventListener("sessionend",oe),gt&&(gt.dispose(),gt=null),Ve.stop()};function ht(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let L=Ct.autoReset,st=P.enabled,ut=P.autoUpdate,dt=P.needsUpdate,ct=P.type;Ot(),Ct.autoReset=L,P.enabled=st,P.autoUpdate=ut,P.needsUpdate=dt,P.type=ct}function wt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Tt(L){let st=L.target;st.removeEventListener("dispose",Tt),Bt(st)}function Bt(L){Nt(L),bt.remove(L)}function Nt(L){let st=bt.get(L).programs;st!==void 0&&(st.forEach(function(ut){K.releaseProgram(ut)}),L.isShaderMaterial&&K.releaseShaderCache(L))}this.renderBufferDirect=function(L,st,ut,dt,ct,Ft){st===null&&(st=Rt);let Vt=ct.isMesh&&ct.matrixWorld.determinant()<0,Ht=M0(L,st,ut,dt,ct);ot.setMaterial(dt,Vt);let Xt=ut.index,te=1;if(dt.wireframe===!0){if(Xt=X.getWireframeAttribute(ut),Xt===void 0)return;te=2}let Yt=ut.drawRange,Jt=ut.attributes.position,ve=Yt.start*te,mn=(Yt.start+Yt.count)*te;Ft!==null&&(ve=Math.max(ve,Ft.start*te),mn=Math.min(mn,(Ft.start+Ft.count)*te)),Xt!==null?(ve=Math.max(ve,0),mn=Math.min(mn,Xt.count)):Jt!=null&&(ve=Math.max(ve,0),mn=Math.min(mn,Jt.count));let Fe=mn-ve;if(Fe<0||Fe===1/0)return;At.setup(ct,dt,Ht,ut,Xt);let jn,me=pt;if(Xt!==null&&(jn=mt.get(Xt),me=Mt,me.setIndex(jn)),ct.isMesh)dt.wireframe===!0?(ot.setLineWidth(dt.wireframeLinewidth*St()),me.setMode(k.LINES)):me.setMode(k.TRIANGLES);else if(ct.isLine){let ee=dt.linewidth;ee===void 0&&(ee=1),ot.setLineWidth(ee*St()),ct.isLineSegments?me.setMode(k.LINES):ct.isLineLoop?me.setMode(k.LINE_LOOP):me.setMode(k.LINE_STRIP)}else ct.isPoints?me.setMode(k.POINTS):ct.isSprite&&me.setMode(k.TRIANGLES);if(ct.isBatchedMesh)me.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else if(ct.isInstancedMesh)me.renderInstances(ve,Fe,ct.count);else if(ut.isInstancedBufferGeometry){let ee=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Nc=Math.min(ut.instanceCount,ee);me.renderInstances(ve,Fe,Nc)}else me.render(ve,Fe)};function jt(L,st,ut){L.transparent===!0&&L.side===An&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,ea(L,st,ut),L.side=mi,L.needsUpdate=!0,ea(L,st,ut),L.side=An):ea(L,st,ut)}this.compile=function(L,st,ut=null){ut===null&&(ut=L),x=at.get(ut),x.init(),y.push(x),ut.traverseVisible(function(ct){ct.isLight&&ct.layers.test(st.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),L!==ut&&L.traverseVisible(function(ct){ct.isLight&&ct.layers.test(st.layers)&&(x.pushLight(ct),ct.castShadow&&x.pushShadow(ct))}),x.setupLights(_._useLegacyLights);let dt=new Set;return L.traverse(function(ct){let Ft=ct.material;if(Ft)if(Array.isArray(Ft))for(let Vt=0;Vt<Ft.length;Vt++){let Ht=Ft[Vt];jt(Ht,ut,ct),dt.add(Ht)}else jt(Ft,ut,ct),dt.add(Ft)}),y.pop(),x=null,dt},this.compileAsync=function(L,st,ut=null){let dt=this.compile(L,st,ut);return new Promise(ct=>{function Ft(){if(dt.forEach(function(Vt){bt.get(Vt).currentProgram.isReady()&&dt.delete(Vt)}),dt.size===0){ct(L);return}setTimeout(Ft,10)}J.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let se=null;function Ae(L){se&&se(L)}function Ne(){Ve.stop()}function oe(){Ve.start()}let Ve=new Gm;Ve.setAnimationLoop(Ae),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(L){se=L,Ut.setAnimationLoop(L),L===null?Ve.stop():Ve.start()},Ut.addEventListener("sessionstart",Ne),Ut.addEventListener("sessionend",oe),this.render=function(L,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(st),st=Ut.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,st,w),x=at.get(L,y.length),x.init(),y.push(x),_t.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),W.setFromProjectionMatrix(_t),Q=this.localClippingEnabled,rt=it.init(this.clippingPlanes,Q),g=lt.get(L,p.length),g.init(),p.push(g),an(L,st,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(G,B),this.info.render.frame++,rt===!0&&it.beginShadows();let ut=x.state.shadowsArray;if(P.render(ut,L,st),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(g,L),x.setupLights(_._useLegacyLights),st.isArrayCamera){let dt=st.cameras;for(let ct=0,Ft=dt.length;ct<Ft;ct++){let Vt=dt[ct];nn(g,L,Vt,Vt.viewport)}}else nn(g,L,st);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(_,L,st),At.resetDefaultState(),F=-1,v=null,y.pop(),y.length>0?x=y[y.length-1]:x=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function an(L,st,ut,dt){if(L.visible===!1)return;if(L.layers.test(st.layers)){if(L.isGroup)ut=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(st);else if(L.isLight)x.pushLight(L),L.castShadow&&x.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||W.intersectsSprite(L)){dt&&Et.setFromMatrixPosition(L.matrixWorld).applyMatrix4(_t);let Vt=q.update(L),Ht=L.material;Ht.visible&&g.push(L,Vt,Ht,ut,Et.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||W.intersectsObject(L))){let Vt=q.update(L),Ht=L.material;if(dt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Et.copy(L.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Et.copy(Vt.boundingSphere.center)),Et.applyMatrix4(L.matrixWorld).applyMatrix4(_t)),Array.isArray(Ht)){let Xt=Vt.groups;for(let te=0,Yt=Xt.length;te<Yt;te++){let Jt=Xt[te],ve=Ht[Jt.materialIndex];ve&&ve.visible&&g.push(L,Vt,ve,ut,Et.z,Jt)}}else Ht.visible&&g.push(L,Vt,Ht,ut,Et.z,null)}}let Ft=L.children;for(let Vt=0,Ht=Ft.length;Vt<Ht;Vt++)an(Ft[Vt],st,ut,dt)}function nn(L,st,ut,dt){let ct=L.opaque,Ft=L.transmissive,Vt=L.transparent;x.setupLightsView(ut),rt===!0&&it.setGlobalState(_.clippingPlanes,ut),Ft.length>0&&v0(ct,Ft,st,ut),dt&&ot.viewport(b.copy(dt)),ct.length>0&&ta(ct,st,ut),Ft.length>0&&ta(Ft,st,ut),Vt.length>0&&ta(Vt,st,ut),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function v0(L,st,ut,dt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;let Ft=$.isWebGL2;gt===null&&(gt=new vn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?hr:fi,minFilter:Bi,samples:Ft?4:0})),_.getDrawingBufferSize(tt),Ft?gt.setSize(tt.x,tt.y):gt.setSize(sl(tt.x),sl(tt.y));let Vt=_.getRenderTarget();_.setRenderTarget(gt),_.getClearColor(V),M=_.getClearAlpha(),M<1&&_.setClearColor(16777215,.5),_.clear();let Ht=_.toneMapping;_.toneMapping=ui,ta(L,ut,dt),T.updateMultisampleRenderTarget(gt),T.updateRenderTargetMipmap(gt);let Xt=!1;for(let te=0,Yt=st.length;te<Yt;te++){let Jt=st[te],ve=Jt.object,mn=Jt.geometry,Fe=Jt.material,jn=Jt.group;if(Fe.side===An&&ve.layers.test(dt.layers)){let me=Fe.side;Fe.side=on,Fe.needsUpdate=!0,jf(ve,ut,dt,mn,Fe,jn),Fe.side=me,Fe.needsUpdate=!0,Xt=!0}}Xt===!0&&(T.updateMultisampleRenderTarget(gt),T.updateRenderTargetMipmap(gt)),_.setRenderTarget(Vt),_.setClearColor(V,M),_.toneMapping=Ht}function ta(L,st,ut){let dt=st.isScene===!0?st.overrideMaterial:null;for(let ct=0,Ft=L.length;ct<Ft;ct++){let Vt=L[ct],Ht=Vt.object,Xt=Vt.geometry,te=dt===null?Vt.material:dt,Yt=Vt.group;Ht.layers.test(ut.layers)&&jf(Ht,st,ut,Xt,te,Yt)}}function jf(L,st,ut,dt,ct,Ft){L.onBeforeRender(_,st,ut,dt,ct,Ft),L.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ct.onBeforeRender(_,st,ut,dt,L,Ft),ct.transparent===!0&&ct.side===An&&ct.forceSinglePass===!1?(ct.side=on,ct.needsUpdate=!0,_.renderBufferDirect(ut,st,dt,ct,L,Ft),ct.side=mi,ct.needsUpdate=!0,_.renderBufferDirect(ut,st,dt,ct,L,Ft),ct.side=An):_.renderBufferDirect(ut,st,dt,ct,L,Ft),L.onAfterRender(_,st,ut,dt,ct,Ft)}function ea(L,st,ut){st.isScene!==!0&&(st=Rt);let dt=bt.get(L),ct=x.state.lights,Ft=x.state.shadowsArray,Vt=ct.state.version,Ht=K.getParameters(L,ct.state,Ft,st,ut),Xt=K.getProgramCacheKey(Ht),te=dt.programs;dt.environment=L.isMeshStandardMaterial?st.environment:null,dt.fog=st.fog,dt.envMap=(L.isMeshStandardMaterial?j:E).get(L.envMap||dt.environment),te===void 0&&(L.addEventListener("dispose",Tt),te=new Map,dt.programs=te);let Yt=te.get(Xt);if(Yt!==void 0){if(dt.currentProgram===Yt&&dt.lightsStateVersion===Vt)return td(L,Ht),Yt}else Ht.uniforms=K.getUniforms(L),L.onBuild(ut,Ht,_),L.onBeforeCompile(Ht,_),Yt=K.acquireProgram(Ht,Xt),te.set(Xt,Yt),dt.uniforms=Ht.uniforms;let Jt=dt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Jt.clippingPlanes=it.uniform),td(L,Ht),dt.needsLights=S0(L),dt.lightsStateVersion=Vt,dt.needsLights&&(Jt.ambientLightColor.value=ct.state.ambient,Jt.lightProbe.value=ct.state.probe,Jt.directionalLights.value=ct.state.directional,Jt.directionalLightShadows.value=ct.state.directionalShadow,Jt.spotLights.value=ct.state.spot,Jt.spotLightShadows.value=ct.state.spotShadow,Jt.rectAreaLights.value=ct.state.rectArea,Jt.ltc_1.value=ct.state.rectAreaLTC1,Jt.ltc_2.value=ct.state.rectAreaLTC2,Jt.pointLights.value=ct.state.point,Jt.pointLightShadows.value=ct.state.pointShadow,Jt.hemisphereLights.value=ct.state.hemi,Jt.directionalShadowMap.value=ct.state.directionalShadowMap,Jt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Jt.spotShadowMap.value=ct.state.spotShadowMap,Jt.spotLightMatrix.value=ct.state.spotLightMatrix,Jt.spotLightMap.value=ct.state.spotLightMap,Jt.pointShadowMap.value=ct.state.pointShadowMap,Jt.pointShadowMatrix.value=ct.state.pointShadowMatrix),dt.currentProgram=Yt,dt.uniformsList=null,Yt}function Qf(L){if(L.uniformsList===null){let st=L.currentProgram.getUniforms();L.uniformsList=cr.seqWithValue(st.seq,L.uniforms)}return L.uniformsList}function td(L,st){let ut=bt.get(L);ut.outputColorSpace=st.outputColorSpace,ut.batching=st.batching,ut.instancing=st.instancing,ut.instancingColor=st.instancingColor,ut.skinning=st.skinning,ut.morphTargets=st.morphTargets,ut.morphNormals=st.morphNormals,ut.morphColors=st.morphColors,ut.morphTargetsCount=st.morphTargetsCount,ut.numClippingPlanes=st.numClippingPlanes,ut.numIntersection=st.numClipIntersection,ut.vertexAlphas=st.vertexAlphas,ut.vertexTangents=st.vertexTangents,ut.toneMapping=st.toneMapping}function M0(L,st,ut,dt,ct){st.isScene!==!0&&(st=Rt),T.resetTextureUnits();let Ft=st.fog,Vt=dt.isMeshStandardMaterial?st.environment:null,Ht=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Xn,Xt=(dt.isMeshStandardMaterial?j:E).get(dt.envMap||Vt),te=dt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Yt=!!ut.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Jt=!!ut.morphAttributes.position,ve=!!ut.morphAttributes.normal,mn=!!ut.morphAttributes.color,Fe=ui;dt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let jn=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,me=jn!==void 0?jn.length:0,ee=bt.get(dt),Nc=x.state.lights;if(rt===!0&&(Q===!0||L!==v)){let wn=L===v&&dt.id===F;it.setState(dt,L,wn)}let xe=!1;dt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Nc.state.version||ee.outputColorSpace!==Ht||ct.isBatchedMesh&&ee.batching===!1||!ct.isBatchedMesh&&ee.batching===!0||ct.isInstancedMesh&&ee.instancing===!1||!ct.isInstancedMesh&&ee.instancing===!0||ct.isSkinnedMesh&&ee.skinning===!1||!ct.isSkinnedMesh&&ee.skinning===!0||ct.isInstancedMesh&&ee.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&ee.instancingColor===!1&&ct.instanceColor!==null||ee.envMap!==Xt||dt.fog===!0&&ee.fog!==Ft||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==it.numPlanes||ee.numIntersection!==it.numIntersection)||ee.vertexAlphas!==te||ee.vertexTangents!==Yt||ee.morphTargets!==Jt||ee.morphNormals!==ve||ee.morphColors!==mn||ee.toneMapping!==Fe||$.isWebGL2===!0&&ee.morphTargetsCount!==me)&&(xe=!0):(xe=!0,ee.__version=dt.version);let $i=ee.currentProgram;xe===!0&&($i=ea(dt,st,ct));let ed=!1,Lr=!1,Fc=!1,Ze=$i.getUniforms(),Ki=ee.uniforms;if(ot.useProgram($i.program)&&(ed=!0,Lr=!0,Fc=!0),dt.id!==F&&(F=dt.id,Lr=!0),ed||v!==L){Ze.setValue(k,"projectionMatrix",L.projectionMatrix),Ze.setValue(k,"viewMatrix",L.matrixWorldInverse);let wn=Ze.map.cameraPosition;wn!==void 0&&wn.setValue(k,Et.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&Ze.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Ze.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,Lr=!0,Fc=!0)}if(ct.isSkinnedMesh){Ze.setOptional(k,ct,"bindMatrix"),Ze.setOptional(k,ct,"bindMatrixInverse");let wn=ct.skeleton;wn&&($.floatVertexTextures?(wn.boneTexture===null&&wn.computeBoneTexture(),Ze.setValue(k,"boneTexture",wn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ct.isBatchedMesh&&(Ze.setOptional(k,ct,"batchingTexture"),Ze.setValue(k,"batchingTexture",ct._matricesTexture,T));let Oc=ut.morphAttributes;if((Oc.position!==void 0||Oc.normal!==void 0||Oc.color!==void 0&&$.isWebGL2===!0)&&ft.update(ct,ut,$i),(Lr||ee.receiveShadow!==ct.receiveShadow)&&(ee.receiveShadow=ct.receiveShadow,Ze.setValue(k,"receiveShadow",ct.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(Ki.envMap.value=Xt,Ki.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),Lr&&(Ze.setValue(k,"toneMappingExposure",_.toneMappingExposure),ee.needsLights&&b0(Ki,Fc),Ft&&dt.fog===!0&&Z.refreshFogUniforms(Ki,Ft),Z.refreshMaterialUniforms(Ki,dt,U,C,gt),cr.upload(k,Qf(ee),Ki,T)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(cr.upload(k,Qf(ee),Ki,T),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Ze.setValue(k,"center",ct.center),Ze.setValue(k,"modelViewMatrix",ct.modelViewMatrix),Ze.setValue(k,"normalMatrix",ct.normalMatrix),Ze.setValue(k,"modelMatrix",ct.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let wn=dt.uniformsGroups;for(let zc=0,w0=wn.length;zc<w0;zc++)if($.isWebGL2){let nd=wn[zc];It.update(nd,$i),It.bind(nd,$i)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return $i}function b0(L,st){L.ambientLightColor.needsUpdate=st,L.lightProbe.needsUpdate=st,L.directionalLights.needsUpdate=st,L.directionalLightShadows.needsUpdate=st,L.pointLights.needsUpdate=st,L.pointLightShadows.needsUpdate=st,L.spotLights.needsUpdate=st,L.spotLightShadows.needsUpdate=st,L.rectAreaLights.needsUpdate=st,L.hemisphereLights.needsUpdate=st}function S0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,st,ut){bt.get(L.texture).__webglTexture=st,bt.get(L.depthTexture).__webglTexture=ut;let dt=bt.get(L);dt.__hasExternalTextures=!0,dt.__hasExternalTextures&&(dt.__autoAllocateDepthBuffer=ut===void 0,dt.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,st){let ut=bt.get(L);ut.__webglFramebuffer=st,ut.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(L,st=0,ut=0){w=L,R=st,A=ut;let dt=!0,ct=null,Ft=!1,Vt=!1;if(L){let Xt=bt.get(L);Xt.__useDefaultFramebuffer!==void 0?(ot.bindFramebuffer(k.FRAMEBUFFER,null),dt=!1):Xt.__webglFramebuffer===void 0?T.setupRenderTarget(L):Xt.__hasExternalTextures&&T.rebindTextures(L,bt.get(L.texture).__webglTexture,bt.get(L.depthTexture).__webglTexture);let te=L.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Vt=!0);let Yt=bt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[st])?ct=Yt[st][ut]:ct=Yt[st],Ft=!0):$.isWebGL2&&L.samples>0&&T.useMultisampledRTT(L)===!1?ct=bt.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?ct=Yt[ut]:ct=Yt,b.copy(L.viewport),O.copy(L.scissor),z=L.scissorTest}else b.copy(D).multiplyScalar(U).floor(),O.copy(H).multiplyScalar(U).floor(),z=et;if(ot.bindFramebuffer(k.FRAMEBUFFER,ct)&&$.drawBuffers&&dt&&ot.drawBuffers(L,ct),ot.viewport(b),ot.scissor(O),ot.setScissorTest(z),Ft){let Xt=bt.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+st,Xt.__webglTexture,ut)}else if(Vt){let Xt=bt.get(L.texture),te=st||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.__webglTexture,ut||0,te)}F=-1},this.readRenderTargetPixels=function(L,st,ut,dt,ct,Ft,Vt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=bt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ht=Ht[Vt]),Ht){ot.bindFramebuffer(k.FRAMEBUFFER,Ht);try{let Xt=L.texture,te=Xt.format,Yt=Xt.type;if(te!==cn&&yt.convert(te)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Jt=Yt===hr&&(J.has("EXT_color_buffer_half_float")||$.isWebGL2&&J.has("EXT_color_buffer_float"));if(Yt!==fi&&yt.convert(Yt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Yt===zn&&($.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=L.width-dt&&ut>=0&&ut<=L.height-ct&&k.readPixels(st,ut,dt,ct,yt.convert(te),yt.convert(Yt),Ft)}finally{let Xt=w!==null?bt.get(w).__webglFramebuffer:null;ot.bindFramebuffer(k.FRAMEBUFFER,Xt)}}},this.copyFramebufferToTexture=function(L,st,ut=0){let dt=Math.pow(2,-ut),ct=Math.floor(st.image.width*dt),Ft=Math.floor(st.image.height*dt);T.setTexture2D(st,0),k.copyTexSubImage2D(k.TEXTURE_2D,ut,0,0,L.x,L.y,ct,Ft),ot.unbindTexture()},this.copyTextureToTexture=function(L,st,ut,dt=0){let ct=st.image.width,Ft=st.image.height,Vt=yt.convert(ut.format),Ht=yt.convert(ut.type);T.setTexture2D(ut,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ut.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ut.unpackAlignment),st.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,dt,L.x,L.y,ct,Ft,Vt,Ht,st.image.data):st.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,dt,L.x,L.y,st.mipmaps[0].width,st.mipmaps[0].height,Vt,st.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,dt,L.x,L.y,Vt,Ht,st.image),dt===0&&ut.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),ot.unbindTexture()},this.copyTextureToTexture3D=function(L,st,ut,dt,ct=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ft=L.max.x-L.min.x+1,Vt=L.max.y-L.min.y+1,Ht=L.max.z-L.min.z+1,Xt=yt.convert(dt.format),te=yt.convert(dt.type),Yt;if(dt.isData3DTexture)T.setTexture3D(dt,0),Yt=k.TEXTURE_3D;else if(dt.isDataArrayTexture||dt.isCompressedArrayTexture)T.setTexture2DArray(dt,0),Yt=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,dt.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,dt.unpackAlignment);let Jt=k.getParameter(k.UNPACK_ROW_LENGTH),ve=k.getParameter(k.UNPACK_IMAGE_HEIGHT),mn=k.getParameter(k.UNPACK_SKIP_PIXELS),Fe=k.getParameter(k.UNPACK_SKIP_ROWS),jn=k.getParameter(k.UNPACK_SKIP_IMAGES),me=ut.isCompressedTexture?ut.mipmaps[ct]:ut.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,me.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,L.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,L.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,L.min.z),ut.isDataTexture||ut.isData3DTexture?k.texSubImage3D(Yt,ct,st.x,st.y,st.z,Ft,Vt,Ht,Xt,te,me.data):ut.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Yt,ct,st.x,st.y,st.z,Ft,Vt,Ht,Xt,me.data)):k.texSubImage3D(Yt,ct,st.x,st.y,st.z,Ft,Vt,Ht,Xt,te,me),k.pixelStorei(k.UNPACK_ROW_LENGTH,Jt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve),k.pixelStorei(k.UNPACK_SKIP_PIXELS,mn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,jn),ct===0&&dt.generateMipmaps&&k.generateMipmap(Yt),ot.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?T.setTextureCube(L,0):L.isData3DTexture?T.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?T.setTexture2DArray(L,0):T.setTexture2D(L,0),ot.unbindTexture()},this.resetState=function(){R=0,A=0,w=null,ot.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===_c?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Vo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ce?Fi:Rf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Fi?Ce:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},hl=class extends cl{};hl.prototype.isWebGL1Renderer=!0;var ul=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},fl=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dl=class extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ys=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ao,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new N,Vi=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yo=class extends Be{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,Fr=new N,Qs=new N,tr=new N,er=new vt,Or=new vt,Jm=new Wt,wa=new N,zr=new N,Ea=new N,Vd=new vt,ah=new vt,Gd=new vt,pl=class extends ae{constructor(t=new yo){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Zt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ys(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Vi(n,3,0,!1)),js.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),Jm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-tr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Aa(wa.set(-.5,-.5,0),tr,o,Qs,i,r),Aa(zr.set(.5,-.5,0),tr,o,Qs,i,r),Aa(Ea.set(.5,.5,0),tr,o,Qs,i,r),Vd.set(0,0),ah.set(1,0),Gd.set(1,1);let a=t.ray.intersectTriangle(wa,zr,Ea,!1,Fr);if(a===null&&(Aa(zr.set(-.5,.5,0),tr,o,Qs,i,r),ah.set(0,1),a=t.ray.intersectTriangle(wa,Ea,zr,!1,Fr),a===null))return;let l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:li.getInterpolation(Fr,wa,zr,Ea,Vd,ah,Gd,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Aa(s,t,e,n,i,r){er.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Or.x=r*er.x-i*er.y,Or.y=i*er.x+r*er.y):Or.copy(er),s.copy(t),s.x+=Or.x,s.y+=Or.y,s.applyMatrix4(Jm)}var Ta=new N,Hd=new N,ml=class extends ae{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ta.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Ta);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ta.setFromMatrixPosition(t.matrixWorld),Hd.setFromMatrixPosition(this.matrixWorld);let n=Ta.distanceTo(Hd)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},Wd=new N,Xd=new he,qd=new he,dv=new N,Yd=new Wt,Ra=new N,lh=new ze,Zd=new Wt,ch=new ki,gl=class extends we{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ge),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ze),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(i),t.ray.intersectsSphere(lh)!==!1&&(Zd.copy(i).invert(),ch.copy(t.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ch)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Xd.fromBufferAttribute(i.attributes.skinIndex,t),qd.fromBufferAttribute(i.attributes.skinWeight,t),Wd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=qd.getComponent(r);if(o!==0){let a=Xd.getComponent(r);Yd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(dv.copy(Wd).applyMatrix4(Yd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},vo=class extends ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends Le{constructor(t=null,e=1,n=1,i,r,o,a,l,c=be,h=be,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new Wt,pv=new Wt,xl=class s{constructor(t=[],e=[]){this.uuid=yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:pv;Jd.multiplyMatrices(a,e[r]),Jd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new di(e,t,t,cn,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vo),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},yi=class extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Wt,$d=new Wt,Ca=[],Kd=new Ge,mv=new Wt,Br=new we,kr=new ze,_l=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Kd.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ze),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),kr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,nr),$d.multiplyMatrices(n,nr),Br.matrixWorld=$d,Br.raycast(t,Ca);for(let o=0,a=Ca.length;o<a;o++){let l=Ca[o];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};function gv(s,t){return s.z-t.z}function xv(s,t){return t.z-s.z}var _u=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=t.start,r.count=t.count,r.z=e}reset(){this.list.length=0,this.index=0}},ir="batchId",Pi=new Wt,jd=new Wt,_v=new Wt,Qd=new Wt,hh=new _i,Pa=new Ge,ns=new ze,Vr=new N,uh=new _u,Ke=new we,La=[];function yv(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}var yl=class extends we{get maxGeometryCount(){return this._maxGeometryCount}constructor(t,e,n=e*2,i){super(new Zt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxGeometryCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new di(e,t,t,cn,zn);this._matricesTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in t.attributes){let l=t.getAttribute(a),{array:c,itemSize:h,normalized:u}=l,f=new c.constructor(n*h),d=new l.constructor(f,h,u);d.setUsage(l.usage),e.setAttribute(a,d)}if(t.getIndex()!==null){let a=n>65536?new Uint32Array(r):new Uint16Array(r);e.setIndex(new re(a,1))}let o=i>65536?new Uint32Array(n):new Uint16Array(n);e.setAttribute(ir,new re(o,1)),this._geometryInitialized=!0}}_validateGeometry(t){if(t.getAttribute(ir))throw new Error(`BatchedMesh: Geometry cannot use attribute "${ir}"`);let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(n===ir)continue;if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ge);let t=this._geometryCount,e=this.boundingBox,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)n[i]!==!1&&(this.getMatrixAt(i,Pi),this.getBoundingBoxAt(i,Pa).applyMatrix4(Pi),e.union(Pa))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze);let t=this._geometryCount,e=this.boundingSphere,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)n[i]!==!1&&(this.getMatrixAt(i,Pi),this.getBoundingSphereAt(i,ns).applyMatrix4(Pi),e.union(ns))}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},r=null,o=this._reservedRanges,a=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(r=o[o.length-1]),e===-1?i.vertexCount=t.getAttribute("position").count:i.vertexCount=e,r===null?i.vertexStart=0:i.vertexStart=r.vertexStart+r.vertexCount;let c=t.getIndex(),h=c!==null;if(h&&(n===-1?i.indexCount=c.count:i.indexCount=n,r===null?i.indexStart=0:i.indexStart=r.indexStart+r.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u=this._visibility,f=this._active,d=this._matricesTexture,m=this._matricesTexture.image.data;u.push(!0),f.push(!0);let g=this._geometryCount;this._geometryCount++,_v.toArray(m,g*16),d.needsUpdate=!0,o.push(i),a.push({start:h?i.indexStart:i.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new Ge,sphereInitialized:!1,sphere:new ze});let x=this.geometry.getAttribute(ir);for(let p=0;p<i.vertexCount;p++)x.setX(i.vertexStart+p,g);return x.needsUpdate=!0,this.setGeometryAt(g,t),g}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._reservedRanges[t];if(i&&o.count>a.indexCount||e.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.vertexCount;for(let d in n.attributes){if(d===ir)continue;let m=e.getAttribute(d),g=n.getAttribute(d);yv(m,g,l);let x=m.itemSize;for(let p=m.count,y=c;p<y;p++){let _=l+p;for(let S=0;S<x;S++)g.setComponent(_,S,0)}g.needsUpdate=!0}if(i){let d=a.indexStart;for(let m=0;m<o.count;m++)r.setX(d+m,l+o.getX(m));for(let m=o.count,g=a.indexCount;m<g;m++)r.setX(d+m,l);r.needsUpdate=!0}let h=this._bounds[t];e.boundingBox!==null?(h.box.copy(e.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,e.boundingSphere!==null?(h.sphere.copy(e.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;let u=this._drawRanges[t],f=e.getAttribute("position");return u.count=i?o.count:f.count,this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._active;return t>=e.length||e[t]===!1?this:(e[t]=!1,this._visibilityChanged=!0,this)}getBoundingBoxAt(t,e){if(this._active[t]===!1)return this;let i=this._bounds[t],r=i.box,o=this.geometry;if(i.boxInitialized===!1){r.makeEmpty();let a=o.index,l=o.attributes.position,c=this._drawRanges[t];for(let h=c.start,u=c.start+c.count;h<u;h++){let f=h;a&&(f=a.getX(f)),r.expandByPoint(Vr.fromBufferAttribute(l,f))}i.boxInitialized=!0}return e.copy(r),e}getBoundingSphereAt(t,e){if(this._active[t]===!1)return this;let i=this._bounds[t],r=i.sphere,o=this.geometry;if(i.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(t,Pa),Pa.getCenter(r.center);let a=o.index,l=o.attributes.position,c=this._drawRanges[t],h=0;for(let u=c.start,f=c.start+c.count;u<f;u++){let d=u;a&&(d=a.getX(d)),Vr.fromBufferAttribute(l,d),h=Math.max(h,r.center.distanceToSquared(Vr))}r.radius=Math.sqrt(h),i.sphereInitialized=!0}return e.copy(r),e}setMatrixAt(t,e){let n=this._active,i=this._matricesTexture,r=this._matricesTexture.image.data,o=this._geometryCount;return t>=o||n[t]===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._active,i=this._matricesTexture.image.data,r=this._geometryCount;return t>=r||n[t]===!1?null:e.fromArray(i,t*16)}setVisibleAt(t,e){let n=this._visibility,i=this._active,r=this._geometryCount;return t>=r||i[t]===!1||n[t]===e?this:(n[t]=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._visibility,n=this._active,i=this._geometryCount;return t>=i||n[t]===!1?!1:e[t]}raycast(t,e){let n=this._visibility,i=this._active,r=this._drawRanges,o=this._geometryCount,a=this.matrixWorld,l=this.geometry;Ke.material=this.material,Ke.geometry.index=l.index,Ke.geometry.attributes=l.attributes,Ke.geometry.boundingBox===null&&(Ke.geometry.boundingBox=new Ge),Ke.geometry.boundingSphere===null&&(Ke.geometry.boundingSphere=new ze);for(let c=0;c<o;c++){if(!n[c]||!i[c])continue;let h=r[c];Ke.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(c,Ke.matrixWorld).premultiply(a),this.getBoundingBoxAt(c,Ke.geometry.boundingBox),this.getBoundingSphereAt(c,Ke.geometry.boundingSphere),Ke.raycast(t,La);for(let u=0,f=La.length;u<f;u++){let d=La[u];d.object=this,d.batchId=c,e.push(d)}La.length=0}Ke.material=null,Ke.geometry.index=null,Ke.geometry.attributes={},Ke.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map(e=>({...e})),this._reservedRanges=t._reservedRanges.map(e=>({...e})),this._visibility=t._visibility.slice(),this._active=t._active.slice(),this._bounds=t._bounds.map(e=>({boxInitialized:e.boxInitialized,box:e.box.clone(),sphereInitialized:e.sphereInitialized,sphere:e.sphere.clone()})),this._maxGeometryCount=t._maxGeometryCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._visibility,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._drawRanges,f=this.perObjectFrustumCulled;f&&(Qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),hh.setFromProjectionMatrix(Qd,t.isWebGPURenderer?ur:Bn));let d=0;if(this.sortObjects){jd.copy(this.matrixWorld).invert(),Vr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(jd);for(let x=0,p=l.length;x<p;x++)if(l[x]){this.getMatrixAt(x,Pi),this.getBoundingSphereAt(x,ns).applyMatrix4(Pi);let y=!1;if(f&&(y=!hh.intersectsSphere(ns)),!y){let _=Vr.distanceTo(ns.center);uh.push(u[x],_)}}let m=uh.list,g=this.customSort;g===null?m.sort(r.transparent?xv:gv):g.call(this,m,n);for(let x=0,p=m.length;x<p;x++){let y=m[x];c[d]=y.start*a,h[d]=y.count,d++}uh.reset()}else for(let m=0,g=l.length;m<g;m++)if(l[m]){let x=!1;if(f&&(this.getMatrixAt(m,Pi),this.getBoundingSphereAt(m,ns).applyMatrix4(Pi),x=!hh.intersectsSphere(ns)),!x){let p=u[m];c[d]=p.start*a,h[d]=p.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},He=class extends Be{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tp=new N,ep=new N,np=new Wt,fh=new ki,Ia=new ze,Yn=class extends ae{constructor(t=new Zt,e=new He){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)tp.fromBufferAttribute(e,i-1),ep.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=tp.distanceTo(ep);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;np.copy(i).invert(),fh.copy(t.ray).applyMatrix4(np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new N,h=new N,u=new N,f=new N,d=this.isLineSegments?2:1,m=n.index,x=n.attributes.position;if(m!==null){let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let _=p,S=y-1;_<S;_+=d){let R=m.getX(_),A=m.getX(_+1);if(c.fromBufferAttribute(x,R),h.fromBufferAttribute(x,A),fh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let F=t.ray.origin.distanceTo(f);F<t.near||F>t.far||e.push({distance:F,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(x.count,o.start+o.count);for(let _=p,S=y-1;_<S;_+=d){if(c.fromBufferAttribute(x,_),h.fromBufferAttribute(x,_+1),fh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(f);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},ip=new N,sp=new N,Rn=class extends Yn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ip.fromBufferAttribute(e,i),sp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ip.distanceTo(sp);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vl=class extends Yn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends Be{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rp=new Wt,yu=new ki,Ua=new ze,Da=new N,Ml=class extends ae{constructor(t=new Zt,e=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;rp.copy(i).invert(),yu.copy(t.ray).applyMatrix4(rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=c.getX(m);Da.fromBufferAttribute(u,x),op(Da,x,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,g=d;m<g;m++)Da.fromBufferAttribute(u,m),op(Da,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function op(s,t,e,n,i,r,o){let a=yu.distanceSqToPoint(s);if(a<e){let l=new N;yu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var vu=class extends Le{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:Se,this.magFilter=r!==void 0?r:Se,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},Mu=class extends Le{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=be,this.minFilter=be,this.generateMipmaps=!1,this.needsUpdate=!0}},_r=class extends Le{constructor(t,e,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},bu=class extends _r{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=je}},Su=class extends _r{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,gi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},wu=class extends Le{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new vt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,i=[],r=[],o=[],a=new N,l=new Wt;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ye(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},yr=class extends Mn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new vt,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bl=class extends yr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Na=new N,dh=new If,ph=new If,mh=new If,Sl=class extends Mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Na.subVectors(i[0],i[1]).add(i[0]),c=Na);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Na.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),dh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),ph.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),mh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ph.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(dh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ap(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function vv(s,t){let e=1-s;return e*e*t}function Mv(s,t){return 2*(1-s)*s*t}function bv(s,t){return s*s*t}function Zr(s,t,e,n){return vv(s,t)+Mv(s,e)+bv(s,n)}function Sv(s,t){let e=1-s;return e*e*e*t}function wv(s,t){let e=1-s;return 3*e*e*s*t}function Ev(s,t){return 3*(1-s)*s*s*t}function Av(s,t){return s*s*s*t}function Jr(s,t,e,n,i){return Sv(s,t)+wv(s,e)+Ev(s,n)+Av(s,i)}var bo=class extends Mn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,i.x,r.x,o.x,a.x),Jr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Mn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,i.x,r.x,o.x,a.x),Jr(t,i.y,r.y,o.y,a.y),Jr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},So=class extends Mn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends Mn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends Mn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,i.x,r.x,o.x),Zr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Mn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,i.x,r.x,o.x),Zr(t,i.y,r.y,o.y),Zr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ap(a,l.x,c.x,h.x,u.x),ap(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new vt().fromArray(i))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:Sl,CubicBezierCurve:bo,CubicBezierCurve3:wl,EllipseCurve:yr,LineCurve:So,LineCurve3:El,QuadraticBezierCurve:wo,QuadraticBezierCurve3:Eo,SplineCurve:Ao}),Tl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Al[i.type]().fromJSON(i))}return this}},vs=class extends Tl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new So(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new wo(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new bo(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new yr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},To=class s extends Zt{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ye(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new vt,d=new N,m=new N,g=new N,x=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let y=0;y<=e;y++){let _=n+y*h*i,S=Math.sin(_),R=Math.cos(_);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*S,u.y=t[A].y,u.z=t[A].x*R,o.push(u.x,u.y,u.z),f.x=y/e,f.y=A/(t.length-1),a.push(f.x,f.y);let w=l[3*A+0]*S,F=l[3*A+1],v=l[3*A+0]*R;c.push(w,F,v)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let S=_+y*t.length,R=S,A=S+t.length,w=S+t.length+1,F=S+1;r.push(R,A,F),r.push(w,F,A)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Rl=class s extends To{constructor(t=1,e=1,n=4,i=8){let r=new vs;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Cl=class s extends Zt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vr=class s extends Zt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],x=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function y(){let S=new N,R=new N,A=0,w=(e-t)/n;for(let F=0;F<=r;F++){let v=[],b=F/r,O=b*(e-t)+t;for(let z=0;z<=i;z++){let V=z/i,M=V*l+a,I=Math.sin(M),C=Math.cos(M);R.x=O*I,R.y=-b*n+x,R.z=O*C,u.push(R.x,R.y,R.z),S.set(I,w,C).normalize(),f.push(S.x,S.y,S.z),d.push(V,1-b),v.push(m++)}g.push(v)}for(let F=0;F<i;F++)for(let v=0;v<r;v++){let b=g[v][F],O=g[v+1][F],z=g[v+1][F+1],V=g[v][F+1];h.push(b,O,V),h.push(O,z,V),A+=6}c.addGroup(p,A,0),p+=A}function _(S){let R=m,A=new vt,w=new N,F=0,v=S===!0?t:e,b=S===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),m++;let O=m;for(let z=0;z<=i;z++){let M=z/i*l+a,I=Math.cos(M),C=Math.sin(M);w.x=v*C,w.y=x*b,w.z=v*I,u.push(w.x,w.y,w.z),f.push(0,b,0),A.x=I*.5+.5,A.y=C*.5*b+.5,d.push(A.x,A.y),m++}for(let z=0;z<i;z++){let V=R+z,M=O+z;S===!0?h.push(M,M+1,V):h.push(M+1,M,V),F+=3}c.addGroup(p,F,S===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pl=class s extends vr{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class s extends Zt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new N,S=new N,R=new N;for(let A=0;A<e.length;A+=3)d(e[A+0],_),d(e[A+1],S),d(e[A+2],R),l(_,S,R,y)}function l(y,_,S,R){let A=R+1,w=[];for(let F=0;F<=A;F++){w[F]=[];let v=y.clone().lerp(S,F/A),b=_.clone().lerp(S,F/A),O=A-F;for(let z=0;z<=O;z++)z===0&&F===A?w[F][z]=v:w[F][z]=v.clone().lerp(b,z/O)}for(let F=0;F<A;F++)for(let v=0;v<2*(A-F)-1;v++){let b=Math.floor(v/2);v%2===0?(f(w[F][b+1]),f(w[F+1][b]),f(w[F][b])):(f(w[F][b+1]),f(w[F+1][b+1]),f(w[F+1][b]))}}function c(y){let _=new N;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(y),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let y=new N;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let S=x(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(S,1-R)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],S=o[y+2],R=o[y+4],A=Math.max(_,S,R),w=Math.min(_,S,R);A>.9&&w<.1&&(_<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let S=y*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function m(){let y=new N,_=new N,S=new N,R=new N,A=new vt,w=new vt,F=new vt;for(let v=0,b=0;v<r.length;v+=9,b+=6){y.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),S.set(r[v+6],r[v+7],r[v+8]),A.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),F.set(o[b+4],o[b+5]),R.copy(y).add(_).add(S).divideScalar(3);let O=x(R);g(A,b+0,y,O),g(w,b+2,_,O),g(F,b+4,S,O)}}function g(y,_,S,R){R<0&&y.x===1&&(o[_]=y.x-1),S.x===0&&S.z===0&&(o[_]=R/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Ll=class s extends Gi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fa=new N,Oa=new N,gh=new N,za=new li,Il=class extends Zt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(ms*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:x,c:p}=za;if(g.fromBufferAttribute(a,c[0]),x.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),za.getNormal(gh),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,S=u[y],R=u[_],A=za[h[y]],w=za[h[_]],F=`${S}_${R}`,v=`${R}_${S}`;v in f&&f[v]?(gh.dot(f[v].normal)<=r&&(d.push(A.x,A.y,A.z),d.push(w.x,w.y,w.z)),f[v]=null):F in f||(f[F]={index0:c[y],index1:c[_],normal:gh.clone()})}}for(let m in f)if(f[m]){let{index0:g,index1:x}=f[m];Fa.fromBufferAttribute(a,g),Oa.fromBufferAttribute(a,x),d.push(Fa.x,Fa.y,Fa.z),d.push(Oa.x,Oa.y,Oa.z)}this.setAttribute("position",new zt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},pi=class extends vs{constructor(t){super(t),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new vs().fromJSON(i))}return this}},Tv={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=$m(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=Iv(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)u=s[m],f=s[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Ro(r,o,e,a,l,d,0),o}};function $m(s,t,e,n,i){let r,o;if(i===Hv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=lp(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=lp(r,s[r],s[r+1],o);return o&&vc(o,o.next)&&(Po(o),o=o.next),o}function Ms(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(vc(e,e.next)||ge(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ro(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Ov(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Cv(s,n,i,r):Rv(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Po(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Pv(Ms(s),t,e),Ro(s,t,e,n,i,r,2)):o===2&&Lv(s,t,e,n,i,r):Ro(Ms(s),t,e,n,i,r,1);break}}}function Rv(s){let t=s.prev,e=s,n=s.next;if(ge(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ar(i,a,r,l,o,c,m.x,m.y)&&ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cv(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ge(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,p=Eu(d,m,t,e,n),y=Eu(g,x,t,e,n),_=s.prevZ,S=s.nextZ;for(;_&&_.z>=p&&S&&S.z<=y;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==i&&_!==o&&ar(a,h,l,u,c,f,_.x,_.y)&&ge(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=d&&S.x<=g&&S.y>=m&&S.y<=x&&S!==i&&S!==o&&ar(a,h,l,u,c,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==i&&_!==o&&ar(a,h,l,u,c,f,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=g&&S.y>=m&&S.y<=x&&S!==i&&S!==o&&ar(a,h,l,u,c,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Pv(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!vc(i,r)&&Km(i,n,n.next,r)&&Co(i,r)&&Co(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Po(n),Po(n.next),n=s=r),n=n.next}while(n!==s);return Ms(n)}function Lv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kv(o,a)){let l=jm(o,a);o=Ms(o,o.next),l=Ms(l,l.next),Ro(o,t,e,n,i,r,0),Ro(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Iv(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=$m(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Bv(c));for(i.sort(Uv),r=0;r<i.length;r++)e=Dv(i[r],e);return e}function Uv(s,t){return s.x-t.x}function Dv(s,t){let e=Nv(s,t);if(!e)return t;let n=jm(e,s);return Ms(n,n.next),Ms(e,e.next)}function Nv(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&ar(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Co(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Fv(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Fv(s,t){return ge(s.prev,s,t.prev)<0&&ge(t.next,s,s.next)<0}function Ov(s,t,e,n){let i=s;do i.z===0&&(i.z=Eu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zv(i)}function zv(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Eu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Bv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ar(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function kv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Vv(s,t)&&(Co(s,t)&&Co(t,s)&&Gv(s,t)&&(ge(s.prev,s,t.prev)||ge(s,t.prev,t))||vc(s,t)&&ge(s.prev,s,s.next)>0&&ge(t.prev,t,t.next)>0)}function ge(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function vc(s,t){return s.x===t.x&&s.y===t.y}function Km(s,t,e,n){let i=ka(ge(s,t,e)),r=ka(ge(s,t,n)),o=ka(ge(e,n,s)),a=ka(ge(e,n,t));return!!(i!==r&&o!==a||i===0&&Ba(s,e,t)||r===0&&Ba(s,n,t)||o===0&&Ba(e,s,n)||a===0&&Ba(e,t,n))}function Ba(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ka(s){return s>0?1:s<0?-1:0}function Vv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Km(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Co(s,t){return ge(s.prev,s,s.next)<0?ge(s,t,s.next)>=0&&ge(s,s.prev,t)>=0:ge(s,t,s.prev)<0||ge(s,s.next,t)<0}function Gv(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function jm(s,t){let e=new Au(s.i,s.x,s.y),n=new Au(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lp(s,t,e,n){let i=new Au(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Po(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Au(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Wn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];cp(t),hp(n,t);let o=t.length;e.forEach(cp);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,hp(n,e[l]);let a=Tv.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function hp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ul=class s extends Zt{constructor(t=new pi([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new zt(i,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Wv,_,S=!1,R,A,w,F;p&&(_=p.getSpacedPoints(h),S=!0,f=!1,R=p.computeFrenetFrames(h,!1),A=new N,w=new N,F=new N),f||(x=0,d=0,m=0,g=0);let v=a.extractPoints(c),b=v.shape,O=v.holes;if(!Wn.isClockWise(b)){b=b.reverse();for(let k=0,xt=O.length;k<xt;k++){let J=O[k];Wn.isClockWise(J)&&(O[k]=J.reverse())}}let V=Wn.triangulateShape(b,O),M=b;for(let k=0,xt=O.length;k<xt;k++){let J=O[k];b=b.concat(J)}function I(k,xt,J){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(xt,J)}let C=b.length,U=V.length;function G(k,xt,J){let $,ot,Ct,bt=k.x-xt.x,T=k.y-xt.y,E=J.x-k.x,j=J.y-k.y,mt=bt*bt+T*T,X=bt*j-T*E;if(Math.abs(X)>Number.EPSILON){let q=Math.sqrt(mt),K=Math.sqrt(E*E+j*j),Z=xt.x-T/q,lt=xt.y+bt/q,at=J.x-j/K,it=J.y+E/K,P=((at-Z)*j-(it-lt)*E)/(bt*j-T*E);$=Z+bt*P-k.x,ot=lt+T*P-k.y;let nt=$*$+ot*ot;if(nt<=2)return new vt($,ot);Ct=Math.sqrt(nt/2)}else{let q=!1;bt>Number.EPSILON?E>Number.EPSILON&&(q=!0):bt<-Number.EPSILON?E<-Number.EPSILON&&(q=!0):Math.sign(T)===Math.sign(j)&&(q=!0),q?($=-T,ot=bt,Ct=Math.sqrt(mt)):($=bt,ot=T,Ct=Math.sqrt(mt/2))}return new vt($/Ct,ot/Ct)}let B=[];for(let k=0,xt=M.length,J=xt-1,$=k+1;k<xt;k++,J++,$++)J===xt&&(J=0),$===xt&&($=0),B[k]=G(M[k],M[J],M[$]);let D=[],H,et=B.concat();for(let k=0,xt=O.length;k<xt;k++){let J=O[k];H=[];for(let $=0,ot=J.length,Ct=ot-1,bt=$+1;$<ot;$++,Ct++,bt++)Ct===ot&&(Ct=0),bt===ot&&(bt=0),H[$]=G(J[$],J[Ct],J[bt]);D.push(H),et=et.concat(H)}for(let k=0;k<x;k++){let xt=k/x,J=d*Math.cos(xt*Math.PI/2),$=m*Math.sin(xt*Math.PI/2)+g;for(let ot=0,Ct=M.length;ot<Ct;ot++){let bt=I(M[ot],B[ot],$);_t(bt.x,bt.y,-J)}for(let ot=0,Ct=O.length;ot<Ct;ot++){let bt=O[ot];H=D[ot];for(let T=0,E=bt.length;T<E;T++){let j=I(bt[T],H[T],$);_t(j.x,j.y,-J)}}}let W=m+g;for(let k=0;k<C;k++){let xt=f?I(b[k],et[k],W):b[k];S?(w.copy(R.normals[0]).multiplyScalar(xt.x),A.copy(R.binormals[0]).multiplyScalar(xt.y),F.copy(_[0]).add(w).add(A),_t(F.x,F.y,F.z)):_t(xt.x,xt.y,0)}for(let k=1;k<=h;k++)for(let xt=0;xt<C;xt++){let J=f?I(b[xt],et[xt],W):b[xt];S?(w.copy(R.normals[k]).multiplyScalar(J.x),A.copy(R.binormals[k]).multiplyScalar(J.y),F.copy(_[k]).add(w).add(A),_t(F.x,F.y,F.z)):_t(J.x,J.y,u/h*k)}for(let k=x-1;k>=0;k--){let xt=k/x,J=d*Math.cos(xt*Math.PI/2),$=m*Math.sin(xt*Math.PI/2)+g;for(let ot=0,Ct=M.length;ot<Ct;ot++){let bt=I(M[ot],B[ot],$);_t(bt.x,bt.y,u+J)}for(let ot=0,Ct=O.length;ot<Ct;ot++){let bt=O[ot];H=D[ot];for(let T=0,E=bt.length;T<E;T++){let j=I(bt[T],H[T],$);S?_t(j.x,j.y+_[h-1].y,_[h-1].x+J):_t(j.x,j.y,u+J)}}}rt(),Q();function rt(){let k=i.length/3;if(f){let xt=0,J=C*xt;for(let $=0;$<U;$++){let ot=V[$];tt(ot[2]+J,ot[1]+J,ot[0]+J)}xt=h+x*2,J=C*xt;for(let $=0;$<U;$++){let ot=V[$];tt(ot[0]+J,ot[1]+J,ot[2]+J)}}else{for(let xt=0;xt<U;xt++){let J=V[xt];tt(J[2],J[1],J[0])}for(let xt=0;xt<U;xt++){let J=V[xt];tt(J[0]+C*h,J[1]+C*h,J[2]+C*h)}}n.addGroup(k,i.length/3-k,0)}function Q(){let k=i.length/3,xt=0;gt(M,xt),xt+=M.length;for(let J=0,$=O.length;J<$;J++){let ot=O[J];gt(ot,xt),xt+=ot.length}n.addGroup(k,i.length/3-k,1)}function gt(k,xt){let J=k.length;for(;--J>=0;){let $=J,ot=J-1;ot<0&&(ot=k.length-1);for(let Ct=0,bt=h+x*2;Ct<bt;Ct++){let T=C*Ct,E=C*(Ct+1),j=xt+$+T,mt=xt+ot+T,X=xt+ot+E,q=xt+$+E;Et(j,mt,X,q)}}}function _t(k,xt,J){l.push(k),l.push(xt),l.push(J)}function tt(k,xt,J){Rt(k),Rt(xt),Rt(J);let $=i.length/3,ot=y.generateTopUV(n,i,$-3,$-2,$-1);St(ot[0]),St(ot[1]),St(ot[2])}function Et(k,xt,J,$){Rt(k),Rt(xt),Rt($),Rt(xt),Rt(J),Rt($);let ot=i.length/3,Ct=y.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);St(Ct[0]),St(Ct[1]),St(Ct[3]),St(Ct[1]),St(Ct[2]),St(Ct[3])}function Rt(k){i.push(l[k*3+0]),i.push(l[k*3+1]),i.push(l[k*3+2])}function St(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Al[i.type]().fromJSON(i)),new s(n,t.options)}},Wv={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],g=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-u),new vt(f,1-m),new vt(g,1-p)]:[new vt(a,1-l),new vt(h,1-u),new vt(d,1-m),new vt(x,1-p)]}};function Xv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dl=class s extends Gi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Lo=class s extends Gi{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Nl=class s extends Zt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new N,m=new vt;for(let g=0;g<=i;g++){for(let x=0;x<=n;x++){let p=r+x/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let g=0;g<i;g++){let x=g*(n+1);for(let p=0;p<n;p++){let y=p+x,_=y,S=y+n+1,R=y+n+2,A=y+1;a.push(_,S,A),a.push(S,R,A)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Fl=class s extends Zt{constructor(t=new pi([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new zt(i,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Wn.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,p=m.length;x<p;x++){let y=m[x];Wn.isClockWise(y)===!0&&(m[x]=y.reverse())}let g=Wn.triangulateShape(d,m);for(let x=0,p=m.length;x<p;x++){let y=m[x];d=d.concat(y)}for(let x=0,p=d.length;x<p;x++){let y=d[x];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let x=0,p=g.length;x<p;x++){let y=g[x],_=y[0]+u,S=y[1]+u,R=y[2]+u;n.push(_,S,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qv(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function qv(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Io=class s extends Zt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let y=[],_=p/n,S=0;p===0&&o===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let A=R/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(A+S,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],S=h[p][y],R=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&d.push(_,S,A),(p!==n-1||l<Math.PI)&&d.push(S,R,A)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ol=class s extends Gi{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},zl=class s extends Zt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let g=m/i*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let g=(i+1)*d+m-1,x=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;o.push(g,x,y),o.push(x,p,y)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Bl=class s extends Zt{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new N,f=new N,d=new N,m=new N,g=new N,x=new N,p=new N;for(let _=0;_<=n;++_){let S=_/n*r*Math.PI*2;y(S,r,o,t,d),y(S+.01,r,o,t,m),x.subVectors(m,d),p.addVectors(m,d),g.crossVectors(x,p),p.crossVectors(g,x),g.normalize(),p.normalize();for(let R=0;R<=i;++R){let A=R/i*Math.PI*2,w=-e*Math.cos(A),F=e*Math.sin(A);u.x=d.x+(w*p.x+F*g.x),u.y=d.y+(w*p.y+F*g.y),u.z=d.z+(w*p.z+F*g.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(R/i)}}for(let _=1;_<=n;_++)for(let S=1;S<=i;S++){let R=(i+1)*(_-1)+(S-1),A=(i+1)*_+(S-1),w=(i+1)*_+S,F=(i+1)*(_-1)+S;a.push(R,A,F),a.push(A,w,F)}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2));function y(_,S,R,A,w){let F=Math.cos(_),v=Math.sin(_),b=R/S*_,O=Math.cos(b);w.x=A*(2+O)*.5*F,w.y=A*(2+O)*v*.5,w.z=A*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},kl=class s extends Zt{constructor(t=new Eo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new vt,h=new N,u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function g(){for(let _=0;_<e;_++)x(_);x(r===!1?e:0),y(),p()}function x(_){h=t.getPointAt(_/e,h);let S=o.normals[_],R=o.binormals[_];for(let A=0;A<=i;A++){let w=A/i*Math.PI*2,F=Math.sin(w),v=-Math.cos(w);l.x=v*S.x+F*R.x,l.y=v*S.y+F*R.y,l.z=v*S.z+F*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let S=1;S<=i;S++){let R=(i+1)*(_-1)+(S-1),A=(i+1)*_+(S-1),w=(i+1)*_+S,F=(i+1)*(_-1)+S;m.push(R,A,F),m.push(A,w,F)}}function y(){for(let _=0;_<=e;_++)for(let S=0;S<=i;S++)c.x=_/e,c.y=S/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Vl=class extends Zt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new N,r=new N;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let m=f,g=f+d;m<g;m+=3)for(let x=0;x<3;x++){let p=a.getX(m+x),y=a.getX(m+(x+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,y),up(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),up(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new zt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function up(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var fp=Object.freeze({__proto__:null,BoxGeometry:xi,CapsuleGeometry:Rl,CircleGeometry:Cl,ConeGeometry:Pl,CylinderGeometry:vr,DodecahedronGeometry:Ll,EdgesGeometry:Il,ExtrudeGeometry:Ul,IcosahedronGeometry:Dl,LatheGeometry:To,OctahedronGeometry:Lo,PlaneGeometry:_s,PolyhedronGeometry:Gi,RingGeometry:Nl,ShapeGeometry:Fl,SphereGeometry:Io,TetrahedronGeometry:Ol,TorusGeometry:zl,TorusKnotGeometry:Bl,TubeGeometry:kl,WireframeGeometry:Vl}),Gl=class extends Be{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Dt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Hl=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Uo=class extends Be{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wl=class extends Uo{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Xl=class extends Be{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ql=class extends Be{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Dt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yl=class extends Be{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Zl=class extends Be{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jl=class extends Be{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Dt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},$l=class extends He{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ds(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function t0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Tu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Uf(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function Yv(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let m=c.times[d]*i;if(!(m<e||m>=n)){u.push(c.times[d]);for(let g=0;g<h;++g)f.push(c.values[d*h+g])}}u.length!==0&&(c.times=ds(u,c.times.constructor),c.values=ds(f,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function Zv(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,g;if(r<=a.times[0]){let p=h,y=u-h;g=a.values.slice(p,y)}else if(r>=a.times[m]){let p=m*u+h,y=p+u-h;g=a.values.slice(p,y)}else{let p=a.createInterpolant(),y=h,_=u-h;p.evaluate(r),g=p.resultBuffer.slice(y,_)}l==="quaternion"&&new Qe().fromArray(g).normalize().conjugate().toArray(g);let x=c.times.length;for(let p=0;p<x;++p){let y=p*d+f;if(l==="quaternion")Qe.multiplyQuaternionsFlat(c.values,y,g,0,c.values,y);else{let _=d-f*2;for(let S=0;S<_;++S)c.values[y+S]-=g[S]}}}return s.blendMode=Tf,s}var Jv={convertArray:ds,isTypedArray:Qm,getKeyframeOrder:t0,sortedArray:Tu,flattenJSON:Uf,subclip:Yv,makeClipAdditive:Zv},bs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends bs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:us,endingEnd:us}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fs:r=t,a=2*e-n;break;case io:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fs:o=t,l=2*n-e;break;case io:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,y=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,_=(-1-d)*x+(1.5+d)*g+.5*m,S=d*x-d*g;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+y*o[c+R]+_*o[l+R]+S*o[u+R];return r}},Do=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},jl=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Qm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=no;var vi=class extends bn{};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=eo;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends bn{};No.prototype.ValueTypeName="color";var Ss=class extends bn{};Ss.prototype.ValueTypeName="number";var Ql=class extends bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hi=class extends bn{InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.DefaultInterpolation=no;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends bn{};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=eo;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends bn{};ws.prototype.ValueTypeName="vector";var Es=class{constructor(t,e=-1,n,i=xc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=yn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Kv(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=t0(l);l=Tu(l,1,h),c=Tu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ss(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,g){if(d.length!==0){let x=[],p=[];Uf(d,x,p,m),x.length!==0&&g.push(new u(f,x,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(let g in d){let x=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let _=f[m];x.push(_.time),p.push(_.morphTarget===g?1:0)}i.push(new Ss(".morphTargetInfluence["+g+"]",x,p))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(ws,d+".position",f,"pos",i),n(Hi,d+".quaternion",f,"rot",i),n(ws,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function $v(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ss;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return No;case"quaternion":return Hi;case"bool":case"boolean":return vi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=$v(s.type);if(s.times===void 0){let e=[],n=[];Uf(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var ci={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Fo=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},e0=new Fo,tn=class{constructor(t){this.manager=t!==void 0?t:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};tn.DEFAULT_MATERIAL_NAME="__DEFAULT";var si={},Ru=class extends Error{constructor(t,e){super(t),this.response=e}},Vn=class extends tn{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=ci.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(si[t]!==void 0){si[t].push({onLoad:e,onProgress:n,onError:i});return}si[t]=[],si[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=si[t],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,m=d!==0,g=0,x=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:S})=>{if(_)p.close();else{g+=S.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let A=0,w=h.length;A<w;A++){let F=h[A];F.onProgress&&F.onProgress(R)}p.enqueue(S),y()}})}}});return new Response(x)}else throw new Ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ci.add(t,c);let h=si[t];delete si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=si[t];if(h===void 0)throw this.manager.itemError(t),c;delete si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},Cu=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Vn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=Es.parse(t[n]);e.push(i)}return e}},Pu=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new _r,l=new Vn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Se),a.image=o,a.format=d.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let g=0;g<f.mipmapCount;g++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+g]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Se),a.format=f.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},As=class extends tn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ci.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=lo("img");function l(){h(),ci.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},Lu=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=new xs;r.colorSpace=Ce;let o=new As(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},Iu=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new di,a=new Vn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:je,o.wrapT=c.wrapT!==void 0?c.wrapT:je,o.magFilter=c.magFilter!==void 0?c.magFilter:Se,o.minFilter=c.minFilter!==void 0?c.minFilter:Se,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?o.colorSpace=c.colorSpace:c.encoding!==void 0&&(o.encoding=c.encoding),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Bi),c.mipmapCount===1&&(o.minFilter=Se),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},Uu=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=new Le,o=new As(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Zn=class extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},tc=class extends Zn{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xh=new Wt,dp=new N,pp=new N,Oo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dp.setFromMatrixPosition(t.matrixWorld),e.position.copy(dp),pp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pp),e.updateMatrixWorld(),xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Du=class extends Oo{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=fr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ec=class extends Zn{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Du}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},mp=new Wt,Gr=new N,_h=new N,Nu=class extends Oo{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),_h.copy(n.position),_h.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_h),n.updateMatrixWorld(),i.makeTranslation(-Gr.x,-Gr.y,-Gr.z),mp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mp)}},nc=class extends Zn{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fu=class extends Oo{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends Zn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},sc=class extends Zn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},rc=class extends Zn{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},oc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new N)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},ac=class extends Zn{constructor(t=new oc,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},lc=class s extends tn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new Vn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=s.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new Dt().setHex(o.value);break;case"v2":i.uniforms[r].value=new vt().fromArray(o.value);break;case"v3":i.uniforms[r].value=new N().fromArray(o.value);break;case"v4":i.uniforms[r].value=new he().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Qt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Wt().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new vt().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){let e={ShadowMaterial:Gl,SpriteMaterial:yo,RawShaderMaterial:Hl,ShaderMaterial:Tn,PointsMaterial:Mo,MeshPhysicalMaterial:Wl,MeshStandardMaterial:Uo,MeshPhongMaterial:Xl,MeshToonMaterial:ql,MeshNormalMaterial:Yl,MeshLambertMaterial:Zl,MeshDepthMaterial:xo,MeshDistanceMaterial:_o,MeshBasicMaterial:qn,MeshMatcapMaterial:Jl,LineDashedMaterial:$l,LineBasicMaterial:He,Material:Be};return new e[t]}},zo=class{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},cc=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},hc=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Vn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,m){if(e[m]!==void 0)return e[m];let x=d.interleavedBuffers[m],p=r(d,x.buffer),y=sr(x.type,p),_=new ys(y,x.stride);return _.uuid=x.uuid,e[m]=_,_}function r(d,m){if(n[m]!==void 0)return n[m];let x=d.arrayBuffers[m],p=new Uint32Array(x).buffer;return n[m]=p,p}let o=t.isInstancedBufferGeometry?new cc:new Zt,a=t.data.index;if(a!==void 0){let d=sr(a.type,a.array);o.setIndex(new re(d,1))}let l=t.data.attributes;for(let d in l){let m=l[d],g;if(m.isInterleavedBufferAttribute){let x=i(t.data,m.data);g=new Vi(x,m.itemSize,m.offset,m.normalized)}else{let x=sr(m.type,m.array),p=m.isInstancedBufferAttribute?yi:re;g=new p(x,m.itemSize,m.normalized)}m.name!==void 0&&(g.name=m.name),m.usage!==void 0&&g.setUsage(m.usage),o.setAttribute(d,g)}let c=t.data.morphAttributes;if(c)for(let d in c){let m=c[d],g=[];for(let x=0,p=m.length;x<p;x++){let y=m[x],_;if(y.isInterleavedBufferAttribute){let S=i(t.data,y.data);_=new Vi(S,y.itemSize,y.offset,y.normalized)}else{let S=sr(y.type,y.array);_=new re(S,y.itemSize,y.normalized)}y.name!==void 0&&(_.name=y.name),g.push(_)}o.morphAttributes[d]=g}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let g=u[d];o.addGroup(g.start,g.count,g.materialIndex)}let f=t.data.boundingSphere;if(f!==void 0){let d=new N;f.center!==void 0&&d.fromArray(f.center),o.boundingSphere=new ze(d,f.radius)}return t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},Ou=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?zo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new Vn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?zo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new Vn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),e!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new pi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new xl().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new hc;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in fp?a=fp[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new lc;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=Es.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:sr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Fo(e);r=new As(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,g=f.length;m<g;m++){let x=f[m],p=a(x);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new di(p.data,p.width,p.height)))}i[u.uuid]=new ai(d)}else{let d=a(u.url);i[u.uuid]=new ai(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:sr(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new As(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new di(m.data,m.width,m.height)))}n[l.uuid]=new ai(h)}else{let h=await r(l.url);n[l.uuid]=new ai(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new xs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new di:h=new Le,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,jv)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],gp),h.wrapT=n(a.wrap[1],gp)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.encoding!==void 0&&(h.encoding=a.encoding),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,xp)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,xp)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(t,e,n,i,r){let o;function a(f){return e[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,g=f.length;m<g;m++){let x=f[m];n[x]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",x),d.push(n[x])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":o=new dl,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new Dt(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new fl(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new ul(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity);break;case"PerspectiveCamera":o=new Pe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new xr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new sc(t.color,t.intensity);break;case"DirectionalLight":o=new ic(t.color,t.intensity);break;case"PointLight":o=new nc(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new rc(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new ec(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":o=new tc(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new ac().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),o=new gl(h,u),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),o=new we(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);let f=t.count,d=t.instanceMatrix,m=t.instanceColor;o=new _l(h,u,f),o.instanceMatrix=new yi(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new yi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),o=new yl(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._visibility=t.visibility,o._active=t.active,o._bounds=t.bounds.map(g=>{let x=new Ge;x.min.fromArray(g.boxMin),x.max.fromArray(g.boxMax);let p=new ze;return p.radius=g.sphereRadius,p.center.fromArray(g.sphereCenter),{boxInitialized:g.boxInitialized,box:x,sphereInitialized:g.sphereInitialized,sphere:p}}),o._maxGeometryCount=t.maxGeometryCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._geometryCount=t.geometryCount,o._matricesTexture=c(t.matricesTexture.uuid);break;case"LOD":o=new ml;break;case"Line":o=new Yn(a(t.geometry),l(t.material));break;case"LineLoop":o=new vl(a(t.geometry),l(t.material));break;case"LineSegments":o=new Rn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new Ml(a(t.geometry),l(t.material));break;case"Sprite":o=new pl(l(t.material));break;case"Group":o=new Ui;break;case"Bone":o=new vo;break;default:o=new ae}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let f=t.levels;for(let d=0;d<f.length;d++){let m=f[d],g=o.getObjectByProperty("uuid",m.object);g!==void 0&&o.addLevel(g,m.distance,m.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}},jv={UVMapping:mc,CubeReflectionMapping:gi,CubeRefractionMapping:Oi,EquirectangularReflectionMapping:jr,EquirectangularRefractionMapping:Qr,CubeUVReflectionMapping:Mr},gp={RepeatWrapping:zi,ClampToEdgeWrapping:je,MirroredRepeatWrapping:to},xp={NearestFilter:be,NearestMipmapNearestFilter:nl,NearestMipmapLinearFilter:Wr,LinearFilter:Se,LinearMipmapNearestFilter:yf,LinearMipmapLinearFilter:Bi},zu=class extends tn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ci.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),ci.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});ci.add(t,l),r.manager.itemStart(t)}},Va,Bo=class{static getContext(){return Va===void 0&&(Va=new(window.AudioContext||window.webkitAudioContext)),Va}static setContext(t){Va=t}},Bu=class extends tn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new Vn(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);Bo.getContext().decodeAudioData(c,function(u){e(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},_p=new Wt,yp=new Wt,is=new Wt,ku=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Pe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Pe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,is.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan(ms*e.fov*.5)/e.zoom,a,l;yp.elements[12]=-i,_p.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,is.elements[0]=2*e.near/(l-a),is.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(is),a=-o*e.aspect-r,l=o*e.aspect-r,is.elements[0]=2*e.near/(l-a),is.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(is)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(yp),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(_p)}},uc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=vp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function vp(){return(typeof performance>"u"?Date:performance).now()}var ss=new N,Mp=new Qe,Qv=new N,rs=new N,Vu=class extends ae{constructor(){super(),this.type="AudioListener",this.context=Bo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new uc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ss,Mp,Qv),rs.set(0,0,-1).applyQuaternion(Mp),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(ss.x,i),e.positionY.linearRampToValueAtTime(ss.y,i),e.positionZ.linearRampToValueAtTime(ss.z,i),e.forwardX.linearRampToValueAtTime(rs.x,i),e.forwardY.linearRampToValueAtTime(rs.y,i),e.forwardZ.linearRampToValueAtTime(rs.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(ss.x,ss.y,ss.z),e.setOrientation(rs.x,rs.y,rs.z,n.x,n.y,n.z)}},fc=class extends ae{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}},os=new N,bp=new Qe,tM=new N,as=new N,Gu=class extends fc{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(os,bp,tM),as.set(0,0,1).applyQuaternion(bp);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(os.x,n),e.positionY.linearRampToValueAtTime(os.y,n),e.positionZ.linearRampToValueAtTime(os.z,n),e.orientationX.linearRampToValueAtTime(as.x,n),e.orientationY.linearRampToValueAtTime(as.y,n),e.orientationZ.linearRampToValueAtTime(as.z,n)}else e.setPosition(os.x,os.y,os.z),e.setOrientation(as.x,as.y,as.z)}},Hu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},dc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Qe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;Qe.multiplyQuaternionsFlat(t,o,t,e,t,n),Qe.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Df="\\[\\]\\.:\\/",eM=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",nM="[^"+Df.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",Nf),sM=/(WCOD+)?/.source.replace("WCOD",nM),rM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),aM=new RegExp("^"+iM+sM+rM+oM+"$"),lM=["material","materials","bones","map"],Wu=class{constructor(t,e,n){let i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eM,"")}static parseTrackName(t){let e=aM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Wu;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=yn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=e[d];if(m===void 0){m=l++,e[d]=m,t.push(f);for(let g=0,x=o;g!==x;++g)r[g].push(new le(f,n[g],i[g]))}else if(m<c){a=t[m];let g=--c,x=t[g];e[x.uuid]=m,t[m]=x,e[d]=g,t[g]=f;for(let p=0,y=o;p!==y;++p){let _=r[p],S=_[g],R=_[m];_[m]=S,R===void 0&&(R=new le(f,n[p],i[p])),_[g]=R}}else t[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,m=i;d!==m;++d){let g=n[d],x=g[u],p=g[h];g[h]=x,g[u]=p}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],m=--o,g=t[m];e[d.uuid]=u,t[u]=d,e[g.uuid]=f,t[f]=g,t.pop();for(let x=0,p=i;x!==p;++x){let y=n[x],_=y[f],S=y[m];y[u]=_,y[f]=S,y.pop()}}else{let f=--o,d=t[f];f>0&&(e[d.uuid]=u),t[u]=d,t.pop();for(let m=0,g=i;m!==g;++m){let x=n[m];x[u]=x[f],x.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let m=l[f];u[f]=new le(m,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},pc=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:us,endingEnd:us};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=bm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Tf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case xc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===Sm;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===Mm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=fs,i.endingEnd=fs):(t?i.endingStart=this.zeroSlopeAtStart?fs:us:i.endingStart=io,e?i.endingEnd=this.zeroSlopeAtEnd?fs:us:i.endingEnd=io)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},cM=new Float32Array(1),qu=class extends kn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let g=e&&e._propertyBindings[u].binding.parsedPath;m=new dc(le.create(n,d,g),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Do(new Float32Array(2),new Float32Array(2),1,cM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?Es.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=xc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new pc(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?Es.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Yu=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},hM=0,Zu=class extends kn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:hM++}),this.name="",this.usage=ao,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Ju=class extends ys{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},$u=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Ku=class{constructor(t,e,n=0,i=1/0){this.ray=new ki(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ju(t,this,n,e),n.sort(Sp),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ju(t[i],this,n,e);return n.sort(Sp),n}};function Sp(s,t){return s.distance-t.distance}function ju(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)ju(i[r],t,e,!0)}}var Qu=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},tf=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},wp=new vt,ef=class{constructor(t=new vt(1/0,1/0),e=new vt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wp.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wp).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ep=new N,Ga=new N,nf=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ep.subVectors(t,this.start),Ga.subVectors(this.end,this.start);let n=Ga.dot(Ga),r=Ga.dot(Ep)/n;return e&&(r=ye(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ap=new N,sf=class extends ae{constructor(t,e){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Zt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new zt(i,3));let r=new He({fog:!1,toneMapped:!1});this.cone=new Rn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Ap.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Ap),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Li=new N,Ha=new Wt,yh=new Wt,rf=class extends Rn{constructor(t){let e=n0(t),n=new Zt,i=[],r=[],o=new Dt(0,0,1),a=new Dt(0,1,0);for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new zt(i,3)),n.setAttribute("color",new zt(r,3));let l=new He({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");yh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(Ha.multiplyMatrices(yh,a.matrixWorld),Li.setFromMatrixPosition(Ha),i.setXYZ(o,Li.x,Li.y,Li.z),Ha.multiplyMatrices(yh,a.parent.matrixWorld),Li.setFromMatrixPosition(Ha),i.setXYZ(o+1,Li.x,Li.y,Li.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}};function n0(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,n0(s.children[e]));return t}var of=class extends we{constructor(t,e,n){let i=new Io(e,4,2),r=new qn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},uM=new N,Tp=new Dt,Rp=new Dt,af=class extends ae{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Lo(e);i.rotateY(Math.PI*.5),this.material=new qn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new re(o,3)),this.add(new we(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Tp.copy(this.light.color),Rp.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Tp:Rp;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(uM.setFromMatrixPosition(this.light.matrixWorld).negate())}},lf=class extends Rn{constructor(t=10,e=10,n=4473924,i=8947848){n=new Dt(n),i=new Dt(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=e;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let g=f===r?n:i;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}let h=new Zt;h.setAttribute("position",new zt(l,3)),h.setAttribute("color",new zt(c,3));let u=new He({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},cf=class extends Rn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new Dt(r),o=new Dt(o);let a=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,m=Math.cos(f)*t;a.push(0,0,0),a.push(d,0,m);let g=u&1?r:o;l.push(g.r,g.g,g.b),l.push(g.r,g.g,g.b)}for(let u=0;u<n;u++){let f=u&1?r:o,d=t-t/n*u;for(let m=0;m<i;m++){let g=m/i*(Math.PI*2),x=Math.sin(g)*d,p=Math.cos(g)*d;a.push(x,0,p),l.push(f.r,f.g,f.b),g=(m+1)/i*(Math.PI*2),x=Math.sin(g)*d,p=Math.cos(g)*d,a.push(x,0,p),l.push(f.r,f.g,f.b)}}let c=new Zt;c.setAttribute("position",new zt(a,3)),c.setAttribute("color",new zt(l,3));let h=new He({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Cp=new N,Wa=new N,Pp=new N,hf=class extends ae{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Zt;i.setAttribute("position",new zt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new He({fog:!1,toneMapped:!1});this.lightPlane=new Yn(i,r),this.add(this.lightPlane),i=new Zt,i.setAttribute("position",new zt([0,0,0,0,0,1],3)),this.targetLine=new Yn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Cp.setFromMatrixPosition(this.light.matrixWorld),Wa.setFromMatrixPosition(this.light.target.matrixWorld),Pp.subVectors(Wa,Cp),this.lightPlane.lookAt(Wa),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Wa),this.targetLine.scale.z=Pp.length()}},Xa=new N,_e=new gr,uf=class extends Rn{constructor(t){let e=new Zt,n=new He({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,g){l(m),l(g)}function l(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}e.setAttribute("position",new zt(i,3)),e.setAttribute("color",new zt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new Dt(16755200),h=new Dt(16711680),u=new Dt(43775),f=new Dt(16777215),d=new Dt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){let t=this.geometry,e=this.pointMap,n=1,i=1;_e.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Me("c",e,t,_e,0,0,-1),Me("t",e,t,_e,0,0,1),Me("n1",e,t,_e,-n,-i,-1),Me("n2",e,t,_e,n,-i,-1),Me("n3",e,t,_e,-n,i,-1),Me("n4",e,t,_e,n,i,-1),Me("f1",e,t,_e,-n,-i,1),Me("f2",e,t,_e,n,-i,1),Me("f3",e,t,_e,-n,i,1),Me("f4",e,t,_e,n,i,1),Me("u1",e,t,_e,n*.7,i*1.1,-1),Me("u2",e,t,_e,-n*.7,i*1.1,-1),Me("u3",e,t,_e,0,i*2,-1),Me("cf1",e,t,_e,-n,0,1),Me("cf2",e,t,_e,n,0,1),Me("cf3",e,t,_e,0,-i,1),Me("cf4",e,t,_e,0,i,1),Me("cn1",e,t,_e,-n,0,-1),Me("cn2",e,t,_e,n,0,-1),Me("cn3",e,t,_e,0,-i,-1),Me("cn4",e,t,_e,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Me(s,t,e,n,i,r,o){Xa.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Xa.x,Xa.y,Xa.z)}}var qa=new Ge,ff=class extends Rn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Zt;r.setIndex(new re(n,1)),r.setAttribute("position",new re(i,3)),super(r,new He({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&qa.setFromObject(this.object),qa.isEmpty())return;let e=qa.min,n=qa.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},df=class extends Rn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Zt;r.setIndex(new re(n,1)),r.setAttribute("position",new zt(i,3)),super(r,new He({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},pf=class extends Yn{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Zt;o.setAttribute("position",new zt(r,3)),o.computeBoundingSphere(),super(o,new He({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Zt;l.setAttribute("position",new zt(a,3)),l.computeBoundingSphere(),this.add(new we(l,new qn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Lp=new N,Ya,vh,mf=class extends ae{constructor(t=new N(0,0,1),e=new N(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Ya===void 0&&(Ya=new Zt,Ya.setAttribute("position",new zt([0,0,0,0,1,0],3)),vh=new vr(0,.5,1,5,1),vh.translate(0,-.5,0)),this.position.copy(e),this.line=new Yn(Ya,new He({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new we(vh,new qn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Lp.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Lp,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},gf=class extends Rn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Zt;i.setAttribute("position",new zt(e,3)),i.setAttribute("color",new zt(n,3));let r=new He({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new Dt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},xf=class{constructor(){this.type="ShapePath",this.color=new Dt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new vs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let y=[];for(let _=0,S=p.length;_<S;_++){let R=p[_],A=new pi;A.curves=R.curves,y.push(A)}return y}function n(p,y){let _=y.length,S=!1;for(let R=_-1,A=0;A<_;R=A++){let w=y[R],F=y[A],v=F.x-w.x,b=F.y-w.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(w=y[A],v=-v,F=y[R],b=-b),p.y<w.y||p.y>F.y)continue;if(p.y===w.y){if(p.x===w.x)return!0}else{let O=b*(p.x-w.x)-v*(p.y-w.y);if(O===0)return!0;if(O<0)continue;S=!S}}else{if(p.y!==w.y)continue;if(F.x<=p.x&&p.x<=w.x||w.x<=p.x&&p.x<=F.x)return!0}}return S}let i=Wn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new pi,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],m=0,g;f[m]=void 0,d[m]=[];for(let p=0,y=r.length;p<y;p++)a=r[p],g=a.getPoints(),o=i(g),o=t?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new pi,p:g},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:g[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,y=0;for(let _=0,S=f.length;_<S;_++)u[_]=[];for(let _=0,S=f.length;_<S;_++){let R=d[_];for(let A=0;A<R.length;A++){let w=R[A],F=!0;for(let v=0;v<f.length;v++)n(w.p,f[v].p)&&(_!==v&&y++,F?(F=!1,u[v].push(w)):p=!0);F&&u[_].push(w)}}y>0&&p===!1&&(d=u)}let x;for(let p=0,y=f.length;p<y;p++){l=f[p].s,c.push(l),x=d[p];for(let _=0,S=x.length;_<S;_++)l.holes.push(x[_].h)}return c}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ho=new N;function Cn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ho.copy(t),Ho[n]=0,Ho.normalize();let c=.5*o/(o+a),h=1-Ho.angleTo(s)/l;return Math.sign(Ho[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Mc=class extends xi{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new N,g=.5/i;for(let x=0,p=0;x<h.length;x+=3,p+=2)switch(a.fromArray(h,x),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[x+0]=c.x*Math.sign(a.x)+l.x*r,h[x+1]=c.y*Math.sign(a.y)+l.y*r,h[x+2]=c.z*Math.sign(a.z)+l.z*r,u[x+0]=l.x,u[x+1]=l.y,u[x+2]=l.z,Math.floor(x/d)){case 0:m.set(1,0,0),f[p+0]=Cn(m,l,"z","y",r,n),f[p+1]=1-Cn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[p+0]=1-Cn(m,l,"z","y",r,n),f[p+1]=1-Cn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[p+0]=1-Cn(m,l,"x","z",r,t),f[p+1]=Cn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Cn(m,l,"x","z",r,t),f[p+1]=1-Cn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-Cn(m,l,"x","y",r,t),f[p+1]=1-Cn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[p+0]=Cn(m,l,"x","y",r,t),f[p+1]=1-Cn(m,l,"y","x",r,e);break}}};function Ff(s,t=!1){
  let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},
  o={},a=s[0].morphTargetsRelative,l=new Zt,c=0;
  for(let h=0;
  h<s.length;
  ++h){
    let u=s[h],f=0;
    if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),
    null;
    for(let d in u.attributes){
      if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),
      null;
      r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++
    }
    if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),
    null;
    if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),
    null;
    for(let d in u.morphAttributes){
      if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),
      null;
      o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])
    }
    if(t){
      let d;
      if(e)d=u.index.count;
      else if(u.attributes.position!==void 0)d=u.attributes.position.count;
      else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),
      null;
      l.addGroup(c,d,h),c+=d
    }
  }
  if(e){
    let h=0,u=[];
    for(let f=0;
    f<s.length;
    ++f){
      let d=s[f].index;
      for(let m=0;
      m<d.count;
      ++m)u.push(d.getX(m)+h);
      h+=s[f].attributes.position.count
    }
    l.setIndex(u)
  }
  for(let h in r){
    let u=i0(r[h]);
    if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),
    null;
    l.setAttribute(h,u)
  }
  for(let h in o){
    let u=o[h][0].length;
    if(u===0)break;
    l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];
    for(let f=0;
    f<u;
    ++f){
      let d=[];
      for(let g=0;
      g<o[h].length;
      ++g)d.push(o[h][g][f]);
      let m=i0(d);
      if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),
      null;
      l.morphAttributes[h].push(m)
    }
  }
  return l
}
function i0(s){
  let t,e,n,i=-1,r=0;
  for(let c=0;
  c<s.length;
  ++c){
    let h=s[c];
    if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),
    null;
    if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),
    null;
    if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),
    null;
    if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),
    null;
    if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),
    null;
    r+=h.array.length
  }
  let o=new t(r),a=0;
  for(let c=0;
  c<s.length;
  ++c)o.set(s[c].array,a),a+=s[c].array.length;
  let l=new re(o,e,n);
  return i!==void 0&&(l.gpuType=i),l
}

// 支持透明背景的软件渲染器。
var Bf=class{
  constructor(t){
    this.domElement=t,this.ctx=t.getContext("2d",{alpha:true}),this.autoClear=!0,this.menu=!0,this.shadowMap={},this.toneMappingExposure=1,
    this.vp=new Wt,this.frustum=new _i,this.spritePlane=new _s(1,1),this.v=new Float32Array(1e4),this.clip=new Int32Array(6),
    this.fog=new Float32Array(8192),this.textures=new WeakMap,this.gamma=new Uint8Array(8192),this.film=new Uint8Array(8192);
    for(let e=0;
    e<8192;
    e++){
      let n=e/2048;
      this.gamma[e]=Math.round(255*Math.min(1,n<.00313?12.92*n:1.055*n**(1/2.4)-.055)),this.film[e]=Math.round(255*Math.min(1,
      Math.sqrt(n*(n+.08)/(n*(.99*n+.38)+.06))))
    }
    this.setSize(t.width||720,t.height||400,!1)
  }
  setPixelRatio(t){
    this.pixelRatio=t
  }
  setSize(t,e,n=!0){
    this.width=t,this.height=e,n&&(this.domElement.style.width=t+"px",this.domElement.style.height=e+"px"),this.allocate()
  }
  allocate(){
    let t=this.width,e=this.height,n=Math.min(1,Math.sqrt((this.menu?855e3:this.pixelLimit||266e3)/(t*e)));
    this.w=this.domElement.width=Math.max(1,Math.round(t*n)),this.h=this.domElement.height=Math.max(1,Math.round(e*n)),
    this.frame=this.ctx.createImageData(this.w,this.h),this.pixels=new Uint32Array(this.frame.data.buffer),this.z=new Float32Array(this.w*this.h),
    this.wasMenu=this.menu
  }
  clearDepth(){
    this.z.fill(0)
  }
  clear(t=!0,e=!0){
    this.menu!==this.wasMenu&&this.allocate(),t&&this.pixels.fill(0),e&&this.clearDepth()
  }
  finish(){
    this.ctx.putImageData(this.frame,0,0)
  }
  texture(t){
    if(!t||!t.image)return null;
    let e=this.textures.get(t);
    if(e?.version===t.version)return e;
    let n=t.image,i=n.width,r=n.height;
    if(!i||!r)return null;
    try{
      let o=n.getContext("2d").getImageData(0,0,i,r).data;
      return e={data:new Uint32Array(o.buffer),w:i,h:r,rx:t.wrapS===zi,ry:t.wrapT===zi,version:t.version},this.textures.set(t,
      e),e
    }catch{
      return null
    }
  }
  render(t,e){
    if(this.autoClear&&this.clear(),t.background?.isColor){
      let f=t.background.getHex();
      this.pixels.fill(4278190080|(f&255)<<16|f&65280|f>>>16)
    }
    t.updateMatrixWorld(),e.parent||e.updateMatrixWorld();
    let n=e.matrixWorldInverse,i=e.projectionMatrix.elements;
    this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(e.projectionMatrix,n)),this.near=e.near,this.far=e.far,
    this.cx=this.w*.5*(1-i[8]),this.cy=this.h*.5*(1+i[9]),this.fx=this.w*.5*i[0],this.fy=-this.h*.5*i[5];
    let r=t.fog;
    if(this.hasFog=!!r,r){
      let f=r.color.getHex();
      if(this.fr=f>>>16,this.fg=f>>>8&255,this.fb=f&255,this.fogKey!==[r.density,r.near,r.far].join()){
        this.fogKey=[r.density,r.near,r.far].join();
        for(let d=0;
        d<8192;
        d++){
          let m=256/(d+.5),g=Math.max(0,Math.min(1,(m-r.near)/(r.far-r.near)));
          this.fog[d]=r.isFogExp2?1-Math.exp(-(m*m*r.density*r.density)):g*g*(3-2*g)
        }
      }
    }
    this.gearFilter=t.userData.gearFilter||1;
    let o=N,a=[],l=[],c=[],h=new o,u=new o(.1,.115,.16);
    if(t.userData.conePass){
      // Reflectance for paintBeam. No pixels escape outside the depth-based cone.
      u.set(.54,.54,.56);h.set(.24,.24,.24);
      const dir=new o(.31,.67,.68).normalize(),half=dir.clone();
      half.z++;l.push({l:new o(.54,.54,.55),v:dir,hv:half.normalize()})
    }
    t.traverseVisible(f=>{
      if(!f.layers.test(e.layers))return;
      if(f.isLight){
        if(!f.intensity)return;
        let x=f.color,p=f.intensity/Math.PI,y=new o(x.r*p,x.g*p,x.b*p);
        if(f.isAmbientLight)u.add(y);
        else if(f.isHemisphereLight){
          let _=f.groundColor,S=new o(_.r*p,_.g*p,_.b*p);
          u.add(S),h.add(y.sub(S))
        }else if(f.isDirectionalLight){
          let _=new o().setFromMatrixPosition(f.matrixWorld).sub(new o().setFromMatrixPosition(f.target.matrixWorld)).transformDirection(n),
          S=_.clone();
          S.z++,S.normalize(),l.push({l:y,v:_,hv:S})
        }else if(f.isPointLight||f.isSpotLight){
          let _=new o().setFromMatrixPosition(f.matrixWorld).applyMatrix4(n);
          c.push({l:y,v:_,r:f.distance?f.distance*f.distance:1e4})
        }
        return
      }
      if(!f.isMesh&&!f.isSprite||f.frustumCulled&&!(f.isSprite?this.frustum.intersectsSprite(f):this.frustum.intersectsObject(f))||!f.geometry?.attributes.position)return;
      let d=f.modelViewMatrix.multiplyMatrices(n,f.matrixWorld);
      if(f.isSprite){
        let x=new o().setFromMatrixScale(f.matrixWorld),p=new o().setFromMatrixPosition(d);
        f.material.sizeAttenuation===!1&&x.multiplyScalar(-p.z),d.makeRotationZ(f.material.rotation).scale(x);
        let y=new o(.5-f.center.x,.5-f.center.y,0).applyMatrix4(d);
        d.setPosition(p.add(y))
      }
      f.normalMatrix.getNormalMatrix(d);
      let m=f.material,g=Array.isArray(m)?f.geometry.groups:[null];
      for(let x of g){
        let p=x?m[x.materialIndex]:m;
        if(!p?.visible||p.opacity<.005||!p.color)continue;
        let y=f.geometry.boundingSphere,_=f.userData.staticStructure&&y?-(d.elements[2]*y.center.x+d.elements[6]*y.center.y+d.elements[10]*y.center.z+d.elements[14]):-d.elements[14];
        a.push({o:f,m:p,group:x,d:_})
      }
    }),a.sort((f,d)=>+f.m.transparent-+d.m.transparent||f.o.renderOrder-d.o.renderOrder||(f.m.transparent?d.d-f.d:f.d-d.d));
    for(let{o:f,m:d,group:m}of a){
      if(e.far>=80&&t.userData.factoryWorld&&this.blockedMesh(f,d))continue;
      this.draw(f,d,m,n.elements,u,h,l,c)
    }
    this.finish()
  }
  // The opaque pass is front to back. Skip a world mesh only if every pixel
  // of a conservative projection of its bounds already has a nearer depth.
  // The centre alone is insufficient when a prop peeks around a corner.
  blockedMesh(obj,mat){
    if(!mat.depthTest||mat.polygonOffset||obj.isSprite)return false;
    const geo=obj.geometry;
    if(geo.attributes.position.count<48||!geo.boundingSphere)return false;
    const m=obj.modelViewMatrix.elements,{center:p,radius}=geo.boundingSphere;
    const z=-(m[2]*p.x+m[6]*p.y+m[10]*p.z+m[14]);
    if(z<1.5)return false;
    const r=radius*Math.sqrt(Math.max(m[0]**2+m[4]**2+m[8]**2,m[1]**2+m[5]**2+m[9]**2,m[2]**2+m[6]**2+m[10]**2))+.001;
    const near=z-r;
    if(near<=this.near)return false;
    const x=m[0]*p.x+m[4]*p.y+m[8]*p.z+m[12],y=m[1]*p.x+m[5]*p.y+m[9]*p.z+m[13];
    const close=1/near,far=1/(z+r),w=this.w;
    const l=Math.max(0,Math.floor(this.cx+this.fx*(x-r)*(x<r?close:far))-1);
    const rt=Math.min(w,Math.ceil(this.cx+this.fx*(x+r)*(x>-r?close:far))+1);
    const top=Math.max(0,Math.floor(this.cy+this.fy*(y+r)*(y>-r?close:far))-1);
    const bot=Math.min(this.h,Math.ceil(this.cy+this.fy*(y-r)*(y<r?close:far))+1);
    if(rt<=l||bot<=top)return true;
    const depth=this.z,limit=close+.00002;
    if(depth[((top+bot)>>1)*w+((l+rt)>>1)]<=limit)return false;
    if((rt-l)*(bot-top)>75000)return false;
    for(let row=top*w;row<bot*w;row+=w){
      for(let i=row+l;i<row+rt;i++)if(depth[i]<=limit)return false
    }
    return true
  }
  draw(t,e,n,i,r,o,a,l){
    let c=t.isSprite?this.spritePlane:t.geometry,h=c.attributes,u=h.position.array,f=h.normal?.array,d=e.vertexColors&&h.color?.array,
    m=h.uv?.array,g=m&&e.map,x=this.texture(g);
    this.tex=x,this.blend=e.transparent?e.opacity:1,this.add=e.blending===$r,this.write=e.depthWrite,this.test=e.depthTest,
    this.alphaTest=e.alphaTest,this.side=e.side,this.side!==An&&t.matrixWorld.determinant()<0&&(this.side=1-this.side),
    this.useFog=this.hasFog&&e.fog,this.offset=e.polygonOffset?-e.polygonOffsetFactor*5e-5:0;
    let p;
    x&&(g.matrixAutoUpdate&&g.updateMatrix(),p=g.matrix.elements);
    let y=t.modelViewMatrix.elements,_=t.normalMatrix.elements,S=h.position.count*10;
    this.v.length<S+20&&(this.v=new Float32Array(S+1024));
    let R=this.v,A=e.color,w=e.emissive,F=w?w.r*e.emissiveIntensity:0,v=w?w.g*e.emissiveIntensity:0,b=w?w.b*e.emissiveIntensity:0,
    O=t.userData.staticStructure,z=f&&!e.isMeshBasicMaterial&&!e.isSpriteMaterial,V=O?c.userData.paint||(c.userData.paint=new Uint8Array(h.position.count*3)):null,
    M=!!c.userData.painted,I=z&&e.toneMapped?this.film:this.gamma,C=(z?2048*this.toneMappingExposure:2048)*this.gearFilter,U=(1-(e.roughness??.6))*.47+(e.metalness||0)*.3,
    G=d&&h.color.normalized?1/255:1,B=d?h.color.itemSize:0,D=this.fx,H=this.fy,et=this.cx,W=this.cy;
    for(let St=0,k=0,xt=0,J=0;
    k<S;
    St+=3,k+=10,xt+=2,J+=B){
      let $=u[St],ot=u[St+1],Ct=u[St+2],bt=y[0]*$+y[4]*ot+y[8]*Ct+y[12],T=y[1]*$+y[5]*ot+y[9]*Ct+y[13],E=y[2]*$+y[6]*ot+y[10]*Ct+y[14];
      if(R[k+8]=D*bt,R[k+9]=H*T,R[k+2]=-E,R[k]=et-D*bt/E,R[k+1]=W-H*T/E,x){
        let q=m[xt],K=m[xt+1],Z=p[1]*q+p[4]*K+p[7];
        R[k+6]=(p[0]*q+p[3]*K+p[6])*x.w,R[k+7]=(g.flipY?1-Z:Z)*x.h
      }
      if(M){
        R[k+3]=V[St],R[k+4]=V[St+1],R[k+5]=V[St+2];
        continue
      }
      let j=A.r,mt=A.g,X=A.b;
      if(d&&(j*=d[J]*G,mt*=d[J+1]*G,X*=d[J+2]*G),z){
        $=f[St],ot=f[St+1],Ct=f[St+2];
        let q=_[0]*$+_[3]*ot+_[6]*Ct,K=_[1]*$+_[4]*ot+_[7]*Ct,Z=_[2]*$+_[5]*ot+_[8]*Ct,lt=1/Math.sqrt(q*q+K*K+Z*Z+1e-12);
        q*=lt,K*=lt,Z*=lt;
        let at=.5+.5*(q*i[4]+K*i[5]+Z*i[6]),it=r.x+at*o.x,P=r.y+at*o.y,nt=r.z+at*o.z,ft=F,pt=v,Mt=b;
        for(let yt=0;
        yt<a.length;
        yt++){
          let{l:At,v:It,hv:Ot}=a[yt],Ut=Math.max(0,It.x*q+It.y*K+It.z*Z);
          it+=At.x*Ut,P+=At.y*Ut,nt+=At.z*Ut;
          let ht=Math.max(0,Ot.x*q+Ot.y*K+Ot.z*Z);
          ht*=ht,ht*=ht,ht*=ht,ht*=ht,ht*=ht,ht*=O?0:U,ft+=At.x*ht,pt+=At.y*ht,Mt+=At.z*ht
        }
        for(let yt=0;
        !O&&yt<l.length&&yt<6;
        yt++){
          let{l:At,v:It,r:Ot}=l[yt],Ut=It.x-bt,ht=It.y-T,Y=It.z-E,wt=Ut*Ut+ht*ht+Y*Y;
          if(wt>Ot)continue;
          let Tt=Math.max(0,q*Ut+K*ht+Z*Y)*(1-wt/Ot)/((.1+wt)*Math.sqrt(wt+.001));
          it+=At.x*Tt,P+=At.y*Tt,nt+=At.z*Tt
        }
        j=j*it+ft,mt=mt*P+pt,X=X*nt+Mt
      }
      R[k+3]=I[Math.min(8191,j*C|0)],R[k+4]=I[Math.min(8191,mt*C|0)],R[k+5]=I[Math.min(8191,X*C|0)],O&&(V[St]=R[k+3],
      V[St+1]=R[k+4],V[St+2]=R[k+5])
    }
    O&&(c.userData.painted=!0);
    let rt=c.index?.array,Q=n?n.start:0,gt=n?Q+n.count:rt?rt.length:h.position.count,_t=this.near,tt=this.far,Et=this.w,
    Rt=this.h;
    for(let St=Q;
    St<gt;
    St+=3){
      let k=(rt?rt[St]:St)*10,xt=(rt?rt[St+1]:St+1)*10,J=(rt?rt[St+2]:St+2)*10;
      if(!(R[k+2]>tt&&R[xt+2]>tt&&R[J+2]>tt))if(R[k+2]<_t||R[xt+2]<_t||R[J+2]<_t)(R[k+2]>=_t||R[xt+2]>=_t||R[J+2]>=_t)&&this.nearClip(k,
      xt,J,S);
      else{
        if(R[k]<0&&R[xt]<0&&R[J]<0||R[k]>=Et&&R[xt]>=Et&&R[J]>=Et||R[k+1]<0&&R[xt+1]<0&&R[J+1]<0||R[k+1]>=Rt&&R[xt+1]>=Rt&&R[J+1]>=Rt)continue;
        this.triangle(k,xt,J)
      }
    }
  }
  nearClip(t,e,n,i){
    let r=this.v,o=this.near,a=this.clip,l=0;
    for(let c=0;
    c<3;
    c++){
      let h=c===0?t:c===1?e:n,u=c===0?e:c===1?n:t,f=r[h+2],d=r[u+2];
      if(f>=o&&(a[l++]=h),f>=o!=d>=o){
        let m=(o-f)/(d-f);
        for(let g=3;
        g<10;
        g++)r[i+g]=r[h+g]+(r[u+g]-r[h+g])*m;
        r[i]=this.cx+r[i+8]/o,r[i+1]=this.cy+r[i+9]/o,r[i+2]=o,a[l++]=i,i+=10
      }
    }
    this.triangle(a[0],a[1],a[2]),l>3&&this.triangle(a[0],a[2],a[3])
  }
  triangle(t,e,n){
    let i=this.v,r=(i[e]-i[t])*(i[n+1]-i[t+1])-(i[e+1]-i[t+1])*(i[n]-i[t]);
    if(this.side===0&&r>=0||this.side===1&&r<=0||Math.abs(r)<.035)return;
    let o;
    i[t+1]>i[e+1]&&(o=t,t=e,e=o,r=-r),i[t+1]>i[n+1]&&(o=t,t=n,n=o,r=-r),i[e+1]>i[n+1]&&(o=e,e=n,n=o,r=-r);
    let a=i[t],l=i[t+1],c=i[e],h=i[e+1],u=i[n],f=i[n+1],d=Math.max(0,Math.ceil(l-.5)),m=Math.min(this.h,Math.ceil(f-.5));
    if(d>=m)return;
    let g=(c-a)/(h-l),x=(u-a)/(f-l),p=(u-c)/(f-h),y=(f-l)/r,_=(a-u)/r,S=(l-h)/r,R=(c-a)/r,A=1/i[t+2],w=1/i[e+2],F=1/i[n+2],
    v=(w-A)*y+(F-A)*S,b=i[t+3],O=i[t+4],z=i[t+5],V=(i[e+3]-b)*y+(i[n+3]-b)*S,M=(i[e+4]-O)*y+(i[n+4]-O)*S,I=(i[e+5]-z)*y+(i[n+5]-z)*S,
    C=this.tex,U=this.z,G=this.pixels,B=this.w,D=0,H=0,et=0,W=0,rt=0,Q=0,gt=0,_t=0;
    C&&(D=i[t+6]*A,H=i[t+7]*A,et=i[e+6]*w-D,W=i[e+7]*w-H,rt=i[n+6]*F-D,Q=i[n+7]*F-H,gt=et*y+rt*S,_t=W*y+Q*S);
    for(let tt=d;
    tt<m;
    tt++){
      let Et=tt+.5-l,Rt=a+x*Et,St=tt+.5<h?a+g*Et:c+p*(tt+.5-h),k=Math.max(0,Math.ceil(Math.min(Rt,St)-.5)),xt=Math.min(B,
      Math.ceil(Math.max(Rt,St)-.5));
      if(xt<=k)continue;
      let J=k+.5-a,$=y*J+_*Et,ot=S*J+R*Et,Ct=A+(w-A)*$+(F-A)*ot,bt=b+(i[e+3]-b)*$+(i[n+3]-b)*ot,T=O+(i[e+4]-O)*$+(i[n+4]-O)*ot,
      E=z+(i[e+5]-z)*$+(i[n+5]-z)*ot,j=D+et*$+rt*ot,mt=H+W*$+Q*ot;
      for(let X=tt*B+k,q=tt*B+xt;
      X<q;
      X++,Ct+=v,bt+=V,T+=M,E+=I,j+=gt,mt+=_t){
        let K=Ct+this.offset;
        if(this.test&&K<U[X])continue;
        let Z=bt,lt=T,at=E,it=this.blend;
        if(C){
          let P=Math.floor(j/Ct),nt=Math.floor(mt/Ct);
          (P<0||P>=C.w)&&(P=C.rx?P-Math.floor(P/C.w)*C.w:P<0?0:C.w-1),(nt<0||nt>=C.h)&&(nt=C.ry?nt-Math.floor(nt/C.h)*C.h:nt<0?0:C.h-1);
          let ft=C.data[nt*C.w+P];
          if(it*=(ft>>>24)/255,it<=.001||it<this.alphaTest)continue;
          Z*=(ft&255)/255,lt*=(ft>>>8&255)/255,at*=(ft>>>16&255)/255
        }
        if(this.useFog){
          let P=this.fog[Math.min(8191,Ct*256|0)];
          Z+=(this.fr-Z)*P,lt+=(this.fg-lt)*P,at+=(this.fb-at)*P
        }
        let alpha=255;
        if(it<1||this.add){
          const P=G[X],a=(P>>>24)/255,nt=a*(this.add?1:1-it),combined=Math.min(1,it+nt);
          if(combined<=0)continue;
          Z=Math.min(255,(Z*it+(P&255)*nt)/combined);
          lt=Math.min(255,(lt*it+(P>>>8&255)*nt)/combined);
          at=Math.min(255,(at*it+(P>>>16&255)*nt)/combined);
          alpha=Math.round(combined*255)
        }
        G[X]=alpha<<24|at<<16|lt<<8|Z,this.write&&(U[X]=K)
      }
    }
  }
};
function $o(s=0,t=!1,guest=-1){
  let e=Go,n=e.Vector3,i=Math.PI,{sin:r,cos:o,abs:a}=Math,l=$o.cache||($o.cache=[]),c=guest>=40?guest+(t?16:0):s+(t?16:0);
  if(!l[c]){
    let gt=function(X,q,K=0,Z=0,lt=0){
      let at=new e.Group;
      return at.name=q,at.position.set(K,Z,lt),X.add(at),at
    },_t=function(X,q,K,Z=0,lt=0,at=0,it=0,P=0,nt=0,ft=O){
      (it||P||nt)&&q.applyMatrix4(new e.Matrix4().makeRotationFromEuler(new e.Euler(it,P,nt))),q.translate(Z,lt,at),Q.has(X)||Q.set(X,
      new Map);
      let pt=Q.get(X);
      pt.has(ft)||pt.set(ft,{p:[],n:[],c:[],i:[]});
      let Mt=pt.get(ft),yt=Mt.p.length/3,At=new e.Color(K),It=q.attributes.position.array,Ot=q.attributes.normal.array;
      for(let ht=0;
      ht<It.length;
      ht+=3){
        Mt.p.push(It[ht],It[ht+1],It[ht+2]),Mt.n.push(Ot[ht],Ot[ht+1],Ot[ht+2]);
        let Y=ft===O?.88+.12*Ot[ht+1]:1;
        Mt.c.push(At.r*Y,At.g*Y,At.b*Y)
      }
      let Ut=q.index?.array;
      for(let ht=0;
      ht<(Ut?Ut.length:It.length/3);
      ht++)Mt.i.push(yt+(Ut?Ut[ht]:ht))
    },tt=function(X,q,K,Z,lt,at,it,P,nt=.7,ft=0,pt=16,Mt=O,yt=0,At=0){
      t&&(pt=pt<=12?6:pt<=20?8:16);
      let It=new e.SphereGeometry(1,pt,Math.max(4,Math.floor(pt/2))),Ot=It.attributes.position.array,Ut=It.attributes.normal.array;
      for(let ht=0;
      ht<Ot.length;
      ht++){
        let Y=Ot[ht];
        Ot[ht]=Math.sign(Y)*a(Y)**nt,Ut[ht]=Math.sign(Y)*a(Y)**(2-nt)
      }
      It.scale(at*.5,it*.5,P*.5),It.normalizeNormals(),_t(X,It,q,K,Z,lt,yt,At,ft,Mt)
    },Et=function(X,q,K,Z,lt,at,it,P="y",nt=16,ft=O,pt=at){
      t&&(nt=Math.max(6,nt>>1)),_t(X,new e.CylinderGeometry(at,pt,it,nt),q,K,Z,lt,P==="z"?i/2:0,0,P==="x"?i/2:0,ft)
    },Rt=function(X,q,K,Z,lt=8,at=O,it=!1,P=7){
      t&&(lt=Math.max(4,lt>>1),P=5);
      let nt=new e.CatmullRomCurve3(Z.map(ft=>new n(...ft)),it);
      _t(X,new e.TubeGeometry(nt,lt,K,P,it),q,0,0,0,0,0,0,at)
    },St=function(X,q,K,Z,lt,at,it,P,nt=0,ft=0,pt=O){
      _t(X,new e.BoxGeometry(K,Z,lt),q,at,it,P,0,ft,nt,pt)
    },k=function(X,q){
      let K=q<0?[[-.29,.31,-.03],[-.355,.596,-.041],[-.449,.88,-.045],[-.468,1.042,-.008],[-.47,1.089,.002]]:[[.28,.31,
      -.03],[.348,.585,-.028],[.474,.814,.02],[.664,.832,.12],[.758,.708,.24]];
      for(let Z=0;
      Z<2;
      Z++){
        let lt=new e.CatmullRomCurve3(K.map(pt=>new n(...pt))),at=new e.BufferGeometry,it=[],P=[],nt=t?8:16,ft=t?8:14;
        for(let pt=0;
        pt<=nt;
        pt++){
          let Mt=pt/nt,yt=Z?.11+.82*Mt:Mt,At=lt.getPoint(yt),It=lt.getTangent(yt),Ot=new n(It.y,-It.x,0).normalize(),Ut=Ot.clone().cross(It).normalize(),
          ht=Math.pow(Math.max(1e-4,r(Mt*i)),.39),Y=.114*Math.pow(Math.max(1e-4,r(yt*i)),.39);
          Z&&At.addScaledVector(Ut,Y*.88);
          for(let wt=0;
          wt<ft;
          wt++){
            let Tt=2*i*wt/ft,Bt=At.clone().addScaledVector(Ot,o(Tt)*ht*(Z?.089:.151)).addScaledVector(Ut,r(Tt)*(Z?.03*ht:Y));
            if(it.push(Bt.x,Bt.y,Bt.z),pt<nt){
              let Nt=pt*ft+wt,jt=pt*ft+(wt+1)%ft;
              P.push(Nt,Nt+ft,jt,jt,Nt+ft,jt+ft)
            }
          }
        }
        at.setAttribute("position",new e.Float32BufferAttribute(it,3)),at.setIndex(P),at.computeVertexNormals(),_t(X,at,
        Z?16765400:B)
      }
    },E=function(X,q,K,Z,lt,at,it,P=.01,nt=0,ft=O){
      let pt=new e.Shape(K.map(([yt,At])=>new n(yt,At,0))),Mt=new e.ExtrudeGeometry(pt,{steps:1,curveSegments:2,depth:it,
      bevelEnabled:P>0&&!t,bevelSegments:2,bevelSize:P,bevelThickness:P});
      _t(X,Mt,q,Z,lt,at-it*.5,0,0,nt,ft)
    },j=function(X,q,K,Z,lt,at,it,P=O,nt=0){
      _t(X,new e.TorusGeometry(at,it,t?4:7,t?14:26),q,K,Z,lt,nt,0,0,P)
    },mt=function(X,q,K,Z,lt,at,it=O){
      let P=t?14:24,nt=[];
      for(let ft=0;
      ft<P;
      ft++){
        let pt=i*2*(ft+.5)/P;
        nt.push([.5*at*r(pt)**3,at*(13*o(pt)-5*o(2*pt)-2*o(3*pt)-o(4*pt)+1.5)/32])
      }
      E(X,q,nt,K,Z,lt,at*.122,at*.033,0,it)
    },O=new e.MeshStandardMaterial({vertexColors:!0,roughness:.34,metalness:.115}),z=new e.MeshBasicMaterial({vertexColors:!0,
    toneMapped:!1}),V=new e.MeshStandardMaterial({color:528426,roughness:.18,metalness:.18}),M=1778752,I=1251115,C=10203082,
    U=16774894,G=16756526,[B,D,H,et,W]=guest>=40?guestColors56[guest-40]:[[16732295,12722776,16757707,6750207,16737926],[3004850,493975,11075551,14023762,
    16755847],[16757287,13392414,16768902,9306108,16745831],[10775548,6501553,15319039,16762199,16742588],[2596843,
    481446,12645631,6355199,16747651],[6932058,1333575,14874008,13303670,16751992],[16740657,9714980,16771528,7731967,
    16749441],[16763433,3351358,16772234,16768830,16741774],[14426962,8587837,16769237,16728956,16755640],...chairPaint][s],rt=new e.Group,
    Q=new Map,xt=gt(rt,"cas"),J=gt(rt,"seat"),$=gt(J,"mask",0,1.707,-.299),ot=gt($,"blink",0,.035,.444),Ct=gt($,"smile",
    0,-.067,.454),bt=gt($,"offline",0,.035,.444);

    const rose=guest>=40?W:[0xff5daa,0xff7b86,0xff934d,0xff8cbf,0xffb178,0xff9861,0xff6671,0xff8b83,
      0xff4781,0xff7973,0xf6abfa,0xff8c7c,0xff9870,0xc286ff,0xe9756b,0xff7951][s]||W;
    const pips=guest>=40?U:[0xffb4cc,0xffc3a9,0xffdf87,0xffaddd,0xffdda7,0xffbe93,0xffb398,
      0xffc997,0xffb1cf,0xffcec2,0xffb3f1,0xffcbac,0xffd091,0xf8baff,0xffc085,0xffb680][s]||H;
    // Flat stars with faceted edges, batched with the existing lit or emissive layers.
    function sparkle(g,color,x,y,d,size,count=5,material=O,spin=0){
      let shape=[];
      for(let p=0;p<count*2;p++){
        let theta=p*i/count+spin,rad=p%2?(count===4?.36:.55)*size:size;
        shape.push([r(theta)*rad,o(theta)*rad]);
      }
      E(g,color,shape,x,y,d,size*.23,0,0,material);
    }
    function ribbon(g,x,y,d,size,col,bead=G,tilt=0){
      for(let side of [-1,1]){
        tt(g,col,x+.118*size*side*o(tilt),y+.118*size*side*r(tilt),d,.28*size,.258*size,.141*size,.64,tilt+side*.22,12);
        if(!t)tt(g,pips,x+.153*size*side*o(tilt),y+.153*size*side*r(tilt)+.055*size,d+.06*size,.109*size,.048*size,.034*size,.9,tilt+side*.22,8);
      }
      tt(g,bead,x,y,d+.071*size,.163*size,.168*size,.139*size,.77,tilt,12);
    }
    function blossom(g,x,y,d,size,col,bead=G){
      for(let n=0;n<5;n++){
        let a=n*i*.4;
        tt(g,col,x+r(a)*size*.58,y+o(a)*size*.58,d,.775*size,.96*size,.6*size,.97,-a,10);
      }
      tt(g,bead,x,y,d+.235*size,.87*size,.87*size,.653*size,.88,0,12);
    }
    // Soft slippers, little rail pods or a floating cluster of jelly pearls.
    const feet=[0,0,0,1,2,2,0,3,1,3,2,3,1,1,3,2][s];
    tt(xt,D,0,.397,-.013,1.081,.237,.953,.54,0,14);
    if(feet===1){
      tt(xt,B,0,.322,0,1.312,.222,1.023,.53,0,16);
      Et(xt,et,0,.229,0,.475,.055,'y',16,z);
      for(let p=0;p<7;p++){
        let a=p*i*2/7,huge=p===0;
        let col=s===8?(p%2?0xffbac2:U):p%2?U:H;
        tt(xt,col,.507*r(a),.239,.398*o(a),huge?.545:.463,huge?.412:.39,.426,.94,0,12);
        if(!t||p===0)tt(xt,0xffffff,.506*r(a)-.05,.298,.427*o(a)+.158,.104,.063,.061,.98,.39,8);
      }
      if(s===8)mt(xt,rose,0,.239,.611,.247,z);
      else sparkle(xt,s===13?B:s===3?0xef79bd:0x5cbd64,0,.249,.611,.121,s===12?4:5,z);
    }else for(let side of [-1,1]){
      if(feet===2){
        // Oversized toy treads with a cream inset and two round running lights.
        let x=side*.42;
        tt(xt,M,x,.214,0,.502,.421,1.166,.561,0,14);
        tt(xt,B,x,.311,0,.534,.284,1.202,.518,0,14);
        tt(xt,H,x,.263,.574,.349,.155,.09,.74,0,10);
        tt(xt,et,x,.273,.617,.214,.091,.042,.81,0,8,z);
        for(let p of [-1,1]){
          Et(xt,D,.664*side,.216,p*.29,.18,.043,'x',12);
          Et(xt,G,.688*side,.216,p*.29,.094,.026,'x',12);
        }
      }else{
        let x=.361*side;
        let color=feet===0?U:s===9?0xffad38:s===11?0xc54854:s===7?G:0x843958;
        tt(xt,D,x,.197,-.288,.461,.39,.512,.71,0,12);
        tt(xt,B,x,.218,-.303,.48,.329,.533,.79,0,12);
        tt(xt,feet===0?B:D,x,.11,.195,.596,.21,.766,.646,0,12);
        tt(xt,color,x,.233,.234,.632,.401,.812,.783,0,16);
        if(feet===0){
          tt(xt,rose,x,.188,.637,.226,.142,.061,.848,0,10);
          for(let a=-1;a<=1;a++)tt(xt,rose,x+.133*a,.314-.037*a*a,.604,.091,.107,.069,.877,-.24*a,10);
        }else{
          tt(xt,s===7?M:U,x,.379,.037,.597,.18,.536,.62,0,12);
          for(let a=-1;a<=1;a++)tt(xt,s===9?0xffde80:U,x+.102*a,.301-.007*a*a,.603-a*a*.018,.063,.088,.064,.9,-.13*a,8);
        }
      }
    }
    Et(J,D,0,.486,0,.373,.089,"y",24,O,.29),tt(J,D,0,.567,-.008,1.31,.224,1.067,.595,0,24),tt(J,B,0,.647,-.012,1.391,
    .233,1.131,.48,0,24),tt(J,D,0,.692,-.008,1.35,.166,1.115,.5,0,20),tt(J,H,0,.763,.04,1.159,.261,1.031,.624,0,24),tt(J,
    D,0,1.212,-.438,1.25,1.293,.429,.55,0,20,O,-.078),tt(J,B,0,1.214,-.405,1.302,1.245,.426,.55,0,20,O,-.078),tt(J,
    H,0,1.106,-.256,1.069,.696,.334,.55,0,20,O,-.117);
    const buckle=gt(J,"demoBuckle");
    for(let X of[-1,1]){
      tt(J,U,.575*X,.911,.035,.28,.406,.998,.67,0,14),
      tt(J,B,.581*X,1.032,.068,.314,.211,.94,.69,0,16),
      tt(J,H,.583*X,1.107,.089,.247,.088,.765,.71,0,12),
      tt(J,D,.579*X,1.035,.513,.137,.112,.067,.75,0,10),
      tt(J,et,.58*X,1.035,.545,.074,.07,.028,.82,0,8,z),
      tt(J,D,.535*X,1.21,-.255,.238,.56,.374,.72,0,16),Et(J,M,X*.67,1.222,-.215,.136,.18,"x"),Et(J,C,X*.767,
      1.222,-.215,.103,.042,"x"),Et(J,et,X*.793,1.222,-.215,.051,.019,"x",14,z);
      for(let q=0;
      q<5;
      q++)St(J,D,.029,.009,.009,X*(.101+.064*q),.771,.555-.004*q);
      tt(buckle,D,.284*X,.921,.288,.584,.14,.098,.57,-X*.145,12,O,0,-X*.151);
      for(let q=0;
      q<4;
      q++)St(buckle,H,.035,.013,.012,X*(.153+.081*q),.953-.011*q,.315+.012*q);
      tt(buckle,M,X*.417,.637,.535,.19,.061,.038,.57,0,12),tt(buckle,et,X*.417,.638,.55,.136,.025,.024,.57,0,12,z)
    }
    
    if(s===0||s===4||s===6||s===8||s===10||s===13)ribbon(buckle,0,.953,.351,1.02,s===8?G:s===10?0xffb340:s===13?0x7050dd:rose,s===8?rose:G);
    else if(s===1||s===12)blossom(buckle,0,.95,.359,.173,s===1?0xff929c:U);
    else if(s===2||s===7||s===14){
      E(buckle,G,Array.from({length:6},(_,q)=>[.157*r(q*i/3),.153*o(q*i/3)]),0,.946,.366,.099,.012);
      sparkle(buckle,s===14?B:0xf5842b,0,.95,.427,.113,s===7?4:5,z);
    }else if(s===11||s===9||s===5){
      tt(buckle,G,0,.943,.367,.285,.274,.141,.882,0,14);
      sparkle(buckle,s===5?B:U,0,.946,.445,.099,s===9?6:5,z);
    }else if(s===3){
      tt(buckle,U,0,.948,.35,.298,.292,.179,.955,0,12);
      mt(buckle,rose,0,.945,.446,.168,z);
    }
    tt(J,M,0,1.094,-.628,1.038,.661,.178,.47,0,16),tt(J,B,0,1.096,-.652,.966,.582,.169,.48,0,16);
    for(let X=-1;
    X<=1;
    X++)St(J,M,.451,.026,.051,0,1.008+X*.069,-.72);
    for(let X=-2;
    X<=2;
    X++)St(J,et,.064,.071,.03,X*.079,1.179,-.74,0,0,z);
    if(s===1)Rt(J,B,.081,[[.19,.691,-.45],[.412,.732,-.843],[.679,.985,-.841],[.759,1.288,-.847],[.889,1.446,-.884],
    [1.031,1.48,-.912]],15),tt(J,H,1.049,1.482,-.914,.279,.167,.171,.861,.193,12),Et(J,M,.758,1.268,-.845,.087,.072,
    "y",10);
    else if(s===2)for(let X of[-1,1]){
      tt(J,D,.64*X,.748,0,.222,.42,.834,.43,0,16);
      for(let q=-1;
      q<=1;
      q++)St(J,M,.056,.048,.572,.745*X,.784+q*.062,.013)
    }else if(s===3){
      tt($,B,0,.319,-.007,.951,.586,.521,.951,0,20),tt($,H,0,.469,-.007,.576,.322,.45,.964,0,16);
      for(let X of[-1,1]){
        let q=[[X*.211,.77,-.583],[X*.589,.654,-.688],[X*.759,.497,-.239],[X*.759,.411,.254],[X*.843,.542,.441],[X*.948,
        .726,.317]];
        Rt(J,B,.084,q,15),tt(J,H,...q[5],.167,.17,.166,.974,0,12),tt(J,et,X*.946,.727,.391,.087,.086,.024,.973,0,12,z)
      }
    }

    if(guest>=40){
if([40,44,46,50].includes(guest)){
  // PALETTE 40 fff1da f382ae ffc8dd ffbc89 ff8ea4
  // PALETTE 44 72c8ff 2752ae dcf9ff 97f5ff ff929a
  // PALETTE 46 6852bd 322768 baa6fd ffe988 ff8fba
  // PALETTE 50 5aebc8 116779 d4fff3 95faff ff9d92
  const lop=guest===40,post=guest===44,luna=guest===46;
  const honey=0xffbc3f,lemon=0xffdf69,cream=0xfff5ce,rosebud=0xfb4887;
  // Sweep each ear from the head to its own rounded tip, with a raised inner panel.
  for(const side of [-1,1]){
    const flip=side<0;
    const pts=lop?[[.353,.32,-.095],[.612,.479,-.057],[.864,.389,.048],[.975,.099,.126],[1.005,-.162,.181],[1.1,-.324,.197]]:
      post?(flip?[[.269,.351,-.067],[.381,.599,-.097],[.554,.867,-.141],[.705,1.074,-.124]]:
                 [[.343,.336,-.087],[.532,.608,-.056],[.695,.785,-.123],[.836,.869,.042],[.967,.823,.134]]):
      luna?[[.283,.34,-.062],[.417,.625,-.074],[.571,.789,-.055],[.69,.952,-.082],[.709,1.049,-.116]]:
      (flip?[[.355,.313,-.055],[.492,.605,-.077],[.707,.69,.008],[.918,.511,.165],[.989,.325,.231]]:
            [[.337,.343,-.046],[.458,.646,-.072],[.532,.894,-.078],[.498,1.063,-.06]]);
    const origin=new n(pts[0][0]*side,pts[0][1],pts[0][2]);
    const ear=gt($,"ear56"+side,origin.x,origin.y,origin.z);
    const path=new e.CatmullRomCurve3(pts.map(([x,y,za])=>new n(x*side,y,za).sub(origin)));
    const w=lop?.201:post?.142:luna?.152:.165;
    const innerCol=lop?0xffabc5:post?0xffbeaf:luna?0xc099ff:0xffc890;
    const earCol=post||guest===50?U:B;
    for(const inner of [false,true]){
      const g=new e.BufferGeometry(),positions=[],index=[],rows=t?10:22,cols=t?8:14;
      for(let p=0;p<=rows;p++){
        const q=p/rows,u=inner?.155+.738*q:q,at=path.getPointAt(u),dir=path.getTangentAt(u);
        const right=new n(dir.y,-dir.x,0).normalize(),front=right.clone().cross(dir).normalize();
        const profile=Math.max(.0001,r(i*u))**.4,round=Math.max(.0001,r(i*q))**.43;
        if(inner)at.addScaledVector(front,.106*profile);
        for(let h=0;h<cols;h++){
          const phase=2*i*h/cols;
          const v=at.clone().addScaledVector(right,o(phase)*w*round*(inner?.605:1)).addScaledVector(front,r(phase)*round*(inner?.027:.119));
          positions.push(v.x,v.y,v.z);
          if(p<rows){
            const u0=p*cols+h,u1=p*cols+(h+1)%cols;
            index.push(u0,u0+cols,u1,u1,u0+cols,u1+cols)
          }
        }
      }
      g.setAttribute("position",new e.Float32BufferAttribute(positions,3));
      g.setIndex(index);g.computeVertexNormals();_t(ear,g,inner?innerCol:earCol)
    }
    function onEar(x,y,d){return [x*side-origin.x,y-origin.y,d-origin.z]}
    if(lop){
      if(flip){
        ribbon(ear,...onEar(.64,.47,.185),.869,rosebud,lemon,.419);
        mt(ear,cream,...onEar(.64,.47,.318),.077,z)
      }else{
        blossom(ear,...onEar(.756,.408,.167),.164,0x60d9d7,lemon);
        blossom(ear,...onEar(.927,.258,.215),.098,cream,rosebud)
      }
      for(let f=0;f<3;f++)tt(ear,f===1?0xfffbea:0xffdf86,...onEar(.926+.042*f,-.08-.048*f,.293+.003*f),.036,.058,.032,.98,side*.32,8)
    }else if(luna){
      sparkle(ear,lemon,...onEar(.563,.793,.084),.078,4,z);
      sparkle(ear,U,...onEar(.49,.657,.071),.042,4,z);
      tt(ear,lemon,...onEar(.651,.91,.021),.038,.039,.032,.98,0,8,z)
    }else if(!post){
      if(flip){
        j(ear,honey,...onEar(.944,.417,.318),.085,.021);
        sparkle(ear,U,...onEar(.944,.417,.334),.066,4,z)
      }else{
        tt(ear,D,...onEar(.504,.736,-.061),.344,.104,.274,.611,0,14);
        tt(ear,honey,...onEar(.504,.76,-.061),.351,.048,.28,.667,0,14)
      }
    }
  }
  // Enamel mark, visible when a patrol turns away.
  const badge=gt($,"seal56",0,.023,-.419);
  badge.rotation.y=i;
  Et(badge,lop?B:H,0,0,0,.156,.05,'z',20);
  j(badge,post?B:honey,0,0,.024,.146,.015);
  if(lop)mt(badge,rosebud,0,0,.04,.183);
  else if(post){
    tt(badge,D,0,0,.045,.21,.128,.033,.321,0,10);
    for(let side of [-1,1])tt(badge,U,.047*side,.023,.067,.117,.016,.015,.72,side*.545,8)
  }else if(luna)sparkle(badge,D,0,0,.044,.112,4);
  else{
    j(badge,D,0,0,.041,.093,.012);
    tt(badge,D,.012,.035,.053,.018,.092,.012,.743,-.36,8);
    tt(badge,D,-.024,.018,.053,.018,.073,.012,.743,.983,8)
  }
  if(lop){
    // A peppermint sweet with crimped wrappers rests between the lop ears.
    const candy=gt($,"charm56",0,.552,.184);
    for(const side of [-1,1]){
      for(let k=-1;k<=1;k++)tt(candy,k===0?0xff89bc:0xff5998,.216*side,.071*k,.002,.205,.084,.151,.675,k*side*.489,12);
      tt(candy,lemon,.159*side,0,.001,.064,.172,.164,.616,0,12)
    }
    tt(candy,rosebud,0,0,0,.347,.349,.272,.9,0,22);
    const spiral=[];
    for(let p=0;p<=28;p++){
      const th=p*.353,rad=.005+.124*p/28;
      spiral.push([rad*r(th),rad*o(th),.137-.041*(p/28)**2])
    }
    Rt(candy,U,.019,spiral,36);
    tt(candy,U,-.104,.103,.082,.065,.038,.036,.886,.55,10,z)
  }else if(post){
    const capBlue=0x3267db,darkInk=0x1d3575;
    tt($,darkInk,0,.421,.047,1.099,.157,.718,.585,0,20);
    tt($,capBlue,0,.568,.051,1.281,.379,.765,.798,0,26);
    tt($,0x4f98fa,0,.627,.051,1.279,.285,.778,.762,0,26);
    tt($,honey,0,.474,.057,1.123,.054,.744,.558,0,24);
    tt($,darkInk,0,.357,.319,1.104,.078,.52,.652,0,22,O,.133);
    tt($,capBlue,0,.382,.325,1.072,.071,.513,.625,0,22,O,.133);
    for(let side of [-1,1]){
      tt($,lemon,.505*side,.423,.302,.093,.095,.06,.964,0,10);
      for(let k=0;k<3;k++){
        tt($,k===0?lemon:U,(.253-k*.032)*side,.651-.055*k,.424,.241-k*.022,.074,.07,.8,side*(.389-.073*k),10)
      }
    }
    tt($,darkInk,0,.596,.439,.38,.258,.056,.412,0,14);
    tt($,U,0,.596,.467,.346,.223,.048,.414,0,14);
    for(let side of [-1,1]){
      tt($,D,.08*side,.632,.494,.193,.019,.019,.703,side*.602,10);
      tt($,0xf8b962,.116*side,.547,.494,.105,.016,.017,.72,-side*.55,8)
    }
    mt($,0xe43b56,0,.573,.511,.105,z)
  }else if(luna){
    // A carved crescent and a suspended star on a chain.
    const outline=[];
    for(let k=0;k<=24;k++){let a=.934+k*(2*i-1.868)/24;outline.push([.238*o(a),.238*r(a)])}
    for(let k=1;k<20;k++){let a=-1.45-k*(2*i-2.9)/20;outline.push([.118+.193*o(a),.193*r(a)])}
    E($,honey,outline,0,.602,.209,.118,.009,.356);
    E($,lemon,outline,0,.602,.276,.035,.005,.356);
    sparkle($,0xff8fd9,.106,.645,.252,.131,5,O,.246);
    sparkle($,cream,.106,.645,.276,.083,5,z,.246);
    for(let side of [-1,1]){
      Rt($,honey,.011,[[.13*side,.393,.184],[.26*side,.422,.172],[.386*side,.444,.148],[.543*side,.347,.142],[.693*side,.181,.104]],10);
      for(let p=0;p<3;p++)tt($,lemon,side*(.193+.085*p),.406+.016*p,.183-.014*p,.043,.042,.052,.948,0,8);
      sparkle($,lemon,side*.386,.461,.17,.095,4,O);
      tt($,0xac76f8,side*.693,.181,.104,.135,.139,.088,.935,0,12)
    }
    const chain=gt($,"charm56",.71,.197,.174);
    Rt(chain,honey,.014,[[0,0,0],[.037,-.102,.019],[.041,-.224,.015]],6);
    sparkle(chain,lemon,.041,-.242,.026,.104,5,O,.142);
    sparkle(chain,cream,.041,-.242,.047,.058,5,z,.142)
  }else{
    // A brass carriage clock with a winding ring and raised enamel indices.
    const cx=0,cy=.576,rim=0xca7733;
    tt($,D,0,.427,.012,.856,.237,.617,.663,0,20);
    for(const side of [-1,1]){
      for(let p=0;p<3;p++)tt($,p===1?lemon:honey,side*(.256+.069*p),.444+.031*p,.216,.155,.174-.03*p,.149,.736,-side*.262,12);
      j($,honey,side*.307,.589,.123,.118,.031);
      sparkle($,lemon,side*.307,.589,.163,.074,4,z)
    }
    j($,honey,0,.888,.181,.108,.028);
    Et($,rim,0,.807,.19,.059,.123,"y",16);
    Et($,honey,0,.827,.19,.084,.04,"y",16);
    Et($,rim,cx,cy,.211,.255,.158,"z",32);
    Et($,honey,cx,cy,.291,.252,.093,"z",32);
    j($,lemon,cx,cy,.339,.219,.025);
    Et($,D,cx,cy,.342,.204,.016,"z",32);
    Et($,cream,cx,cy,.354,.186,.012,"z",32);
    for(let num=0;num<12;num++){
      let a=num*i/6;
      tt($,num%3?rim:D,.156*r(a),cy+.156*o(a),.364,num%3?.012:.023,num%3?.031:.05,.014,.665,-a,8)
    }
    tt($,D,-.0444,cy+.026,.378,.026,.103,.022,.686,1.04,10);
    const minute=gt($,"minute56",cx,cy,.388);
    tt(minute,D,.046,.054,0,.024,.142,.021,.686,-.704,10);
    tt($,rosebud,cx,cy,.396,.054,.054,.031,.913,0,10)
  }
}

if([41,43,48,49].includes(guest)){
// PALETTE 41 ffe876 32b78c fff5ca beff92 ff916d
// PALETTE 43 e14f47 872941 ffe7bc ffd675 ff9987
// PALETTE 48 723e55 402240 ffc5df f8a9ff ff86bb
// PALETTE 49 83cfff 7563cc e5dbff ffd685 ff9cda
  const milk=0xfff5d4,lemon=0xffc82b,mint=0x34d38a,scarlet=0xc3303e,cocoa=0x412135,berry=0xff6ba7,lilac=0xc786fc;
  const addLeaf=(g,x,y,d,k,col,size=1)=>{
    tt(g,col,x,y,d,.156*size,.339*size,.128*size,.98,-k*.984,14);
    if(!t)Rt(g,0xb2f567,.009*size,[[x-k*.118*size,y-.073*size,d+.037*size],[x,y,d+.065*size],[x+k*.093*size,y+.06*size,d+.05*size]],5);
  };
  if(guest===41){
    // 柠檬汽水。帽檐垫着一片柠檬，薄荷尖在叶脉边晃动。
    tt($,D,0,.459,.075,.833,.123,.58,.744,0,16);
    tt($,mint,0,.492,.08,.78,.103,.567,.76,0,16);
    for(let k=0;k<6;k++) {
      const y=.532+.062*k;
      tt($,k%2?milk:0xff8874,.074+.025*k,y,-.014,.075,.095,.075,.18,-.38,10);
    }
    Rt($,0xff8874,.037,[[.199,.842,-.014],[.23,.904,-.014],[.369,.91,-.014]],6);
    for(let k=0;k<2;k++)tt($,k?0xff8874:milk,.278+.063*k,.909,-.014,.076,.075,.075,.25,0,10);
    addLeaf($,.236,.652,.133,1,0x21b675,1.07);
    addLeaf($,.298,.591,.17,1,0x8ce250,.77);
    const slice=gt($,'charm56',-.083,.623,.177);
    Et(slice,0xffa820,0,0,-.027,.285,.113,'z',24);
    Et(slice,lemon,0,0,.017,.28,.096,'z',24);
    Et(slice,milk,0,0,.069,.243,.025,'z',24);
    Et(slice,0xffcd2b,0,0,.083,.219,.024,'z',24);
    for(let n=0;n<8;n++){
      const a=.21+n*i/4;
      tt(slice,milk,.108*r(a),.108*o(a),.095,.022,.228,.019,.68,-a,8);
      if(n%2&&!t)tt(slice,0xfff9a7,.175*r(a+.244),.175*o(a+.244),.099,.029,.06,.019,.87,-a-.244,8);
    }
    tt(slice,milk,0,0,.101,.074,.074,.023,.95,0,10);
    blossom($,-.477,.423,.19,.14,milk,0xff9c22);
    blossom($,-.624,.345,.151,.08,0xffada0,milk);
    addLeaf($,-.618,.509,.154,-1,0x33be76,.59);
    for(let side of [-1,1]) {
      tt(J,mint,.14*side,1.332,-.018,.375,.182,.124,.7,side*.29,12);
      if(!t)tt(J,0xacf675,.128*side,1.337,.045,.242,.035,.014,.71,side*.29,8);
    }
    blossom(J,0,1.31,.058,.114,milk,lemon);
  }else if(guest===43){
    // 奶白瓷壶、釉面红心、茶包吊牌。
    tt($,scarlet,0,.462,.074,.806,.133,.614,.68,0,18);
    tt($,G,0,.486,.078,.783,.08,.621,.76,0,18);
    tt($,milk,0,.639,.075,.554,.37,.485,.874,0,20);
    tt($,scarlet,0,.797,.075,.472,.082,.437,.76,0,16);
    tt($,G,0,.811,.075,.462,.034,.446,.8,0,16);
    tt($,B,0,.844,.075,.389,.106,.373,.86,0,16);
    tt($,G,0,.926,.075,.13,.104,.13,.82,0,12);
    mt($,scarlet,0,.65,.318,.181);
    if(!t)tt($,milk,-.032,.68,.334,.04,.022,.015,.87,.428,8);
    j($,G,.277,.649,.101,.12,.027);
    j($,milk,.279,.648,.125,.116,.033);
    Rt($,milk,.073,[[-.176,.581,.065],[-.318,.625,.084],[-.387,.754,.098],[-.472,.804,.097]],10);
    tt($,G,-.47,.81,.095,.12,.055,.16,.594,.91,10);
    for(let k of [-1,1])tt($,G,.174*k,.642,.26,.047,.046,.042,.85,0,8);
    ribbon($,-.491,.413,.168,.764,0xff7b5c,G,.335);
    // 领巾沿靠背外沿绕一周，右侧挂着茶包。
    tt(J,scarlet,0,1.323,-.304,1.313,.203,.718,.602,0,18);
    if(!t)tt(J,G,0,1.277,-.288,1.291,.042,.709,.719,0,18);
    ribbon(J,0,1.318,.06,.633,0xff9660,milk,-.04);
    const tag=gt($,'charm56',.735,.203,.088);
    Rt(tag,G,.012,[[0,0,0],[.122,-.074,.055],[.132,-.29,.066]],8);
    tt(tag,milk,.131,-.337,.072,.138,.149,.061,.27,-.104,10);
    mt(tag,B,.131,-.34,.107,.076);
  }else if(guest===48){
    // 覆盆子糖浆、巧克力方块和两只振动的糖果翅膀。
    for(const k of [-1,1]){
      const wing=gt($,'ear56'+k,k*.577,.268,-.083);
      const edge=[[.04,-.098],[.154,.148],[.31,.311],[.562,.404],[.526,.264],[.523,.147],[.564,.052],[.45,.069],[.373,.052],[.336,.012],[.323,-.073],[.262,-.021],[.204,-.02],[.159,-.072],[.138,-.161]];
      for(let n=0;n<2;n++){
        const f=n?.788:1;
        E(wing,n?0xb875d7:cocoa,edge.map(([x,y])=>[k*(x*f+(1-f)*.27),y*f+(1-f)*.09]),0,0,.052*n,n?.028:.086,.01);
      }
      Rt(wing,cocoa,.013,[[.192*k,.044,.072],[.298*k,.151,.072],[.485*k,.321,.072]],5);
      Rt(wing,cocoa,.013,[[.335*k,-.05,.072],[.339*k,.133,.072],[.485*k,.321,.072]],5);
      tt(wing,berry,k*.552,.399,.003,.093,.093,.083,.95,0,10);
      tt($,berry,k*.492,.415,.14,.27,.247,.09,.965,0,12);
      mt($,milk,k*.507,.439,.183,.139);
    }
    const bar=gt($,'slab56',-.065,.635,.05);
    bar.rotation.z=.291;
    tt(bar,cocoa,0,0,0,.618,.403,.175,.19,0,16);
    for(let x=-1;x<=1;x++)for(let y of [-1,1]){
      tt(bar,0x9d5745,x*.192,y*.092,.076,.172,.17,.079,.34,0,12);
      tt(bar,0xc98159,x*.192,y*.092+.055,.112,.105,.021,.014,.69,0,8);
    }
    tt($,0xb13473,0,.464,.118,.895,.156,.464,.658,0,16);
    tt($,berry,0,.498,.133,.898,.155,.466,.725,0,18);
    for(let k=-2;k<=2;k++) {
      const y=k===0?.093:k%2?.159:.132;
      tt($,berry,.138*k,.477-y*.5,.338-.009*k*k,.101,y,.082,.8,0,10);
      tt($,k%2?milk:lemon,.153*k,.517,.368-.015*k*k,.078,.031,.021,.77,k%2?-.622:.579,8);
    }
    ribbon($,.298,.626,.238,.763,0xce3b7e,0xb68cfc,-.531);
    mt($,milk,.298,.625,.351,.084);
    tt(J,cocoa,0,1.329,-.307,1.302,.207,.721,.617,0,16);
    for(let k=-2;k<=2;k++)tt(J,k===0?berry:0xb875d7,.172*k,1.294+.016*k*k,.039,.195,.153,.079,.94,0,10);
    mt(J,milk,0,1.292,.089,.115);
  }else{
    // 小行星座。行星环与绕行的卫星分开转动。
    const saturn=gt($,'charm56',0,.65,.018);
    tt(saturn,0xb587ef,0,0,0,.628,.627,.624,.996,0,24);
    tt(saturn,0xce9eff,0,.06,0,.619,.507,.622,.996,0,22);
    const ring=gt(saturn,'ring56',0,0,0);
    ring.rotation.z=.385;
    j(ring,G,0,0,0,.444,.038,O,i/2-.21);
    j(ring,0xffec98,0,0,0,.489,.015,z,i/2-.21);
    tt(saturn,milk,-.119,.192,.208,.124,.085,.051,.917,.734,12,O,-.573,-.428);
    if(!t)tt(saturn,milk,-.041,.236,.199,.05,.052,.048,.953,0,8);
    const orbit=gt($,'orbit56',0,.659,.008);
    for(let k of [-1,1]){
      const h=k===1?.151:-.094,a=k===1?.151:.116;
      tt(orbit,k===1?0xffab75:0x66e6fb,k*.607,h,0,a,a,a,.994,0,12);
      tt(orbit,milk,k*.607-.017,h+.021,a*.397,.046,.046,.027,.945,0,8,z);
      sparkle($,G,.524*k,.437,.147,.143,5,O,.292*k);
      sparkle($,0xfff1ab,.524*k,.437,.181,.1,5,z,.292*k);
      sparkle($,0xfffaec,.694*k,.542,.126,.061,4,z);
      tt(J,D,.206*k,1.34,-.04,.488,.195,.173,.763,.272*k,12);
      sparkle(J,milk,.257*k,1.343,.054,.043,4,z);
    }
    sparkle(J,G,0,1.307,.065,.15,5);
    sparkle(J,0xffefab,0,1.307,.095,.104,5,z);
  }
}

if([42,45,47].includes(guest)){
  // PALETTE 42 45c9f6 2162b3 c8f6ff 7ffbff ff8ca6
  // PALETTE 45 7f67dd 47278d e4cfff ffe666 ff7fa5
  // PALETTE 47 ff6976 a72a58 ffdfcf 9dfff5 ff9bbe
  const milk=0xfffbeb,navy=0x143973,fire=0xff493e,lemon=0xffca3c;
  const orb=(g,c,x,y,d,w,gloss=false)=>{
    tt(g,c,x,y,d,w,w,w,.995,0,w>.14?16:10);
    if(gloss)tt(g,milk,x-w*.15,y+w*.199,d+w*.407,w*.27,w*.203,w*.142,.96,.4,8,z);
  };
  if(guest===42){
    // 浪花章鱼。水手帽的船锚、帽檐、缎带分层，救生圈挂在腕梢。
    const cap=gt($,'tideCap56',.017,.463,-.021);
    cap.rotation.z=-.106;
    for(let a of [-1,1]){
      Rt(cap,navy,.047,[[.19*a,.04,-.191],[.374*a,.066,-.33],[.45*a,-.074,-.412],[.538*a,-.168,-.354]],8);
      tt($,milk,.364*a,.407,.188,.161,.191,.135,.88,-.38*a,12);
      orb($,milk,.472*a,.367,.197,.112);
      orb($,H,.564*a,.316,.191,.071);
    }
    tt(cap,navy,0,.035,.172,.792,.082,.476,.79,0,20,O,.113);
    tt(cap,lemon,0,.015,.217,.742,.046,.392,.78,0,20,O,.128);
    Et(cap,navy,0,.101,.008,.374,.148,'y',24);
    Et(cap,milk,0,.149,.008,.381,.032,'y',24);
    tt(cap,milk,0,.255,.005,.931,.278,.733,.71,0,24);
    tt(cap,0xe3faff,0,.255,.005,.976,.084,.752,.805,0,24);
    orb(cap,fire,0,.41,0,.193,true);
    Et(cap,navy,0,.173,.37,.151,.052,'z',24);
    j(cap,lemon,0,.173,.396,.143,.014);
    j(cap,lemon,0,.255,.411,.028,.012,z);
    St(cap,lemon,.028,.144,.029,0,.159,.414,0,0,z);
    St(cap,lemon,.121,.023,.029,0,.198,.414,0,0,z);
    Rt(cap,lemon,.015,[[-.086,.143,.413],[-.064,.11,.413],[0,.086,.413],[.064,.11,.413],[.086,.143,.413]],8,z);
    const buoy=gt($,'charm56',-.817,.559,.155);
    j(buoy,milk,0,-.041,.058,.162,.052);
    for(let n=0;n<4;n++){
      const phi=n*i/2+.164;
      const pts=Array.from({length:6},(_,k)=>[.162*r(phi+k*.146),-.041+.162*o(phi+k*.146),.058]);
      Rt(buoy,fire,.055,pts,6,O,false,9);
    }
    const wave=gt($,'ear561',.814,.56,.144);
    Rt(wave,0x199df2,.071,[[-.078,-.12,.039],[.05,-.064,.046],[.114,.061,.044],[.064,.156,.039],[-.051,.182,.038]],11);
    Rt(wave,0x6af5fc,.043,[[-.053,-.069,.081],[.048,.014,.083],[.035,.116,.076],[-.088,.155,.073]],9);
    orb(wave,milk,-.086,.135,.068,.131);
    orb(wave,milk,-.155,.123,.055,.079);
    orb(wave,milk,-.148,.226,.055,.06);
    for(let a of [-1,1]){
      for(let d of [-.081,.013,.107]){
        tt(J,d===.013?milk:0x267be4,.584*a,1.122,d,.249,.08,.084,.67,0,10);
      }
      j(J,fire,.581*a,1.04,.549,.084,.022);
    }
  }else if(guest===45){
    // 墨墨章鱼。莓果色贝雷帽、蘸满颜料的画笔和斑点调色盘。
    const berry=0xe12b65,plum=0x69204a,mint=0x1de6c6,pink=0xff87bb;
    const cap=gt($,'inkCap56',.035,.51,-.016);
    cap.rotation.z=.196;
    tt(cap,plum,0,.013,0,.906,.189,.643,.66,0,20);
    tt(cap,berry,-.024,.145,.005,1.09,.348,.776,.856,0,24);
    tt(cap,0xff5a7c,-.296,.241,.275,.206,.055,.071,.916,.277,12);
    Rt(cap,plum,.045,[[.018,.248,-.044],[.074,.35,-.075],[.147,.371,-.042]],6);
    orb(cap,berry,.148,.37,-.043,.106);
    function splash(g,c,x,y,d,q){
      tt(g,c,x,y,d,.201*q,.123*q,.059*q,.887,.13,12);
      tt(g,c,x-.061*q,y-.041*q,d,.082*q,.134*q,.056*q,.813,-.11,10);
      tt(g,c,x+.022*q,y-.09*q,d,.054*q,.209*q,.054*q,.796,.022,10);
      orb(g,c,x+.102*q,y+.025*q,d-.022*q,.058*q);
    }
    splash(cap,lemon,.252,.146,.341,.964);
    splash($,mint,-.433,.403,.211,.786);
    const brush=gt($,'charm56',-.33,.423,.208);
    Rt(brush,0xf7ac4d,.035,[[.046,-.032,0],[-.16,.112,.009],[-.476,.31,.03]],8);
    tt(brush,0xd9e5fb,-.434,.282,.033,.117,.187,.103,.427,.984,12);
    tt(brush,0x3f4069,-.5,.326,.034,.127,.046,.112,.576,.984,10);
    tt(brush,0x138fad,-.574,.368,.034,.153,.224,.145,.863,.984,12);
    tt(brush,mint,-.635,.41,.05,.14,.192,.127,.878,.926,12);
    orb(brush,mint,-.709,.48,.056,.079,true);
    const palette=gt($,'inkTray56',.788,.477,.202);
    palette.rotation.z=-.39;
    tt(palette,0xd4783e,0,0,0,.443,.318,.113,.908,0,16);
    tt(palette,0xffdb91,0,.01,.03,.427,.299,.092,.914,0,16);
    for(let [k,col] of [berry,lemon,mint,0x4b88ff].entries()){
      const a=(k-1.5)*.92;
      tt(palette,col,.144*r(a),.094*o(a),.075,.094,.088,.054,.889,0,10);
    }
    tt(palette,D,.042,-.062,.077,.107,.085,.017,.951,-.293,12);
    for(let a of [-1,1]){
      splash(J,a<0?lemon:mint,.581*a,.978,.543,.59);
      orb(J,a<0?mint:pink,.582*a,1.124,.317,.118,true);
    }
  }else{
    // 珊瑚章鱼。树枝状珊瑚与珍珠贝冠缓缓摆动。
    const coral=0xf94c42,apricot=0xff9146,lime=0xffdd78,teal=0x23daca;
    for(let a of [-1,1]){
      const fan=gt($,'ear56'+a,.379*a,.317,.015);
      const stem=(pts,radius,col,tip)=>{
        const path=pts.map(([x,y,d])=>[a*x,y,d]);
        Rt(fan,col,radius,path,10);
        orb(fan,tip,...path.at(-1),radius*2.29);
      };
      stem([[0,.015,0],[.064,.187,0],[.051,.391,.006],[.112,.508,.015],[.117,.627,.024]],.061,coral,apricot);
      stem([[.064,.205,.014],[.201,.303,.063],[.244,.393,.056],[.244,.475,.057]],.049,coral,apricot);
      stem([[.065,.372,.006],[-.043,.475,.034],[-.048,.532,.044]],.041,coral,apricot);
      stem([[.202,.31,.048],[.298,.319,.049],[.392,.401,.082]],.045,apricot,lime);
      orb(fan,lime,.13*a,.089,.14,.132,true);
      orb(fan,milk,.238*a,.019,.123,.089);
      orb(fan,teal,.319*a,-.071,.133,.076);
      orb($,milk,.816*a,.557,.183,.15,true);
      orb($,teal,.901*a,.454,.166,.096,true);
      if(!t)orb($,lime,.947*a,.367,.154,.064);
    }
    const crown=gt($,'charm56',0,.434,.189);
    for(let p=-2;p<=2;p++){
      let ang=.454*p;
      tt(crown,apricot,.193*r(ang),.193*o(ang),.015,.22,.471,.129,.903,-ang,16);
      tt(crown,p%2?0xffcb9c:0xffe0bd,.182*r(ang),.182*o(ang),.042,.17,.412,.123,.895,-ang,14);
    }
    tt(crown,0xffb83c,0,.061,.151,.486,.133,.299,.791,0,16);
    orb(crown,0xfff7f0,0,.188,.173,.304,true);
    sparkle(crown,0xfffcde,-.081,.267,.311,.08,4,z);
    for(let a of [-1,1]){
      orb(crown,teal,.176*a,.061,.253,.108,true);
      orb(crown,lime,.271*a,.027,.126,.109);
    }
    for(let a of [-1,1]){
      sparkle(J,0xff973d,.579*a,.996,.552,.136,5,O,a*.249);
      orb(J,milk,.579*a,.996,.58,.086);
    }
  }
}

    }else if(s===0){
      ribbon($,-.391,.583,.141,1.066,0xfe3279,0xffdd64,.31);
      tt($,U,.678,.748,.194,.096,.147,.066,.92,-.838,10);
    }else if(s===1){
      blossom($,.474,.403,.258,.216,0xff918d,0xffde45);
      for(let side of [-1,1])tt($,H,.094*side,.392,.211,.079,.181,.077,.71,-side*.16,10);
      tt($,W,0,-.04,.459,.087,.05,.034,.832,0,10,z);
    }else if(s===2){
      // A drip of honey under a little stack of pancakes.
      tt($,0xaa5418,0,.476,.049,.603,.131,.477,.66,0,14);
      tt($,0xffdf91,0,.548,.049,.621,.128,.493,.66,0,14);
      tt($,0xd2721d,0,.61,.052,.559,.091,.436,.663,0,14);
      tt($,0xfff6ab,.023,.686,.072,.229,.127,.195,.383,0,12,O,0,.37);
      for(let side of [-1,1])tt($,0xff9333,.09*side,.532+(side>0?.039:0),.288,.101,side>0?.149:.25,.091,.829,0,10);
    }else if(s===3){
      sparkle($,0xf79927,-.367,.436,.245,.211,5,O,-.414);
      sparkle($,0xffeb79,-.367,.436,.275,.154,5,z,-.414);
      for(let q of [-1,1])tt($,M,-.367+.046*q,.448,.303,.03,.049,.023,.94,0,8,z);
      for(let x=0;x<3;x++)tt($,U,.169+x*.093,.487-x*.052,.205,.096-.016*x,.085-.012*x,.075,.972,0,8);
    }else if(s===4){
      for(let side of [-1,1])tt($,0xffba38,.422*side,.413,.195,.117,.375,.119,.881,-.86*side,10);
    }else if(s===5||s===12){
      const soil=s===5?.562:.813;
      for(let side of [-1,1])tt($,side>0?0x95e151:0x35be64,.137*side,soil+.159+(side>0?.046:0),0,.195,.435,.142,.97,-side*.794,12);
      Et($,0x59aa57,0,soil+.065,0,.043,.153,'y',8);
    }else if(s===6){
      blossom($,-.471,.435,.278,.183,0xff5e63,0xffdc54);
      tt($,0xf74e53,-.635,.18,.214,.096,.27,.081,.71,.212,10);
      tt($,G,-.673,.046,.25,.108,.107,.103,.861,0,8);
    }else if(s===7){
      blossom($,-.47,.513,.167,.172,U,rose);
    }else if(s===8){
      for(let side of [-1,1])ribbon($,.538*side,.334,.214,.788,0xff6987,0xffdf78,-.414*side);
    }else if(s===9){
      for(let n=0;n<3;n++)tt($,U,-.077+n*.068,.722+(n===1?.093:.029),.037,.158,.186,.189,.928,(n-1)*-.742,10);
      sparkle($,0xf7d450,.508,.42,.259,.147,6,O,.112);
    }else if(s===10){
      tt($,H,0,-.099,.439,.271,.155,.083,.952,0,14);
      tt($,M,0,-.042,.482,.119,.064,.055,.86,0,10);
      Ct.position.set(0,-.126,.485);Ct.scale.x=.73;
    }else if(s===11){
      ribbon($,.509,.59,.09,.877,0xe3374f,0xffda42,-.253);
    }else if(s===13){
      for(let m of [-1,1])for(let n=0;n<2;n++){
        let q=.59+.143*n;
        tt($,n?0x6fdff9:0x67c8ff,m*q,.47-n*.13,.127,.145-.033*n,.169-.043*n,.151-.023*n,.968,0,10);
        tt($,U,m*q-.02,.5-.138*n,.194,.047,.059,.044,.976,0,8,z);
      }
    }else if(s===14){
      for(let a=0;a<3;a++)tt($,a%2?0xffb658:0xc74360,-.485-.078*a,.731-.067*a,.145,.165,.455,.083,.89,.38+.32*a,12);
      tt($,G,-.43,.523,.148,.213,.217,.185,.95,0,10);
    }else if(s===15){
      for(let side of [-1,1]){ 
        tt($,0xff794f,.236*side,.412,.043,.139,.306,.126,.87,-.38*side,10);
        tt($,0xffbc4a,.282*side,.553,.046,.122,.159,.129,.91,-.213*side,10);
      }
    }
    tt($,D,0,.003,-.055,1.463,.976,.747,.73,0,28),tt($,B,0,0,-.001,1.497,.983,.721,.73,0,32),tt($,U,0,0,.185,1.34,.823,
    .407,.706,0,32),tt($,M,0,0,.222,1.274,.763,.399,.71,0,32),tt($,16777215,0,0,.274,1.215,.71,.349,.743,0,32,V);
    for(let X of[-1,1]){
      if(Et($,M,X*.719,-.018,-.048,.162,.091,"x",20),Et($,U,X*.767,-.018,-.048,.132,.067,"x",20),Et($,D,X*.797,-.018,
      -.048,.094,.026,"x"),Et($,et,X*.813,-.018,-.048,.059,.018,"x",16,z),s!==4&&s!==5){
        let cheekY=s===6?-.064:-.105,cheekZ=s===6?.432:.426;
        tt($,W,X*.411,cheekY,cheekZ,.188,.091,.041,.953,.105*X,14,z,0,.25*X);
        for(let K of [-1,1])tt($,0xffebdc,.411*X+K*.021,cheekY+.003,cheekZ+.021-K*X*.006,.014,.041,.009,.942,-.346,8,z);
      }
      let q=X*.245;
      if(s!==4&&s!==7&&s!==8){
        let iris=s===3||s===12||s===13,deep=s===0||s===1||s===2||s===11;
        let pupil=[0x333066,0x224453,0x59343d,0x48336b,0,0x195236,0x543638,0,0,0x1e4267,0x522e7a,0x543349,0x155749,0x29367c,0x512c49,0x65244a][s];
        let size=s===14?.94:s===15||s===6?.966:1;
        let y=s===10||s===15?.011:.023;
        tt(ot,et,q,y,.012,.216*size,.251*size,.06,.947,-X*.089,16,z);
        tt(ot,pupil,q,y+.01,.043,.166*size,.19*size,.044,.957,-X*.089,14,z);
        if(iris||s===10||s===14) sparkle(ot,0xfffbd0,q-.024,y+.043,.075,.069,iris?4:5,z,.121);
        else tt(ot,0xfeffff,q-.037,y+.047,.065,deep?.101:.087,deep?.104:.088,.027,.984,0,12,z);
        tt(ot,U,q+.046,y-.029,.069,.041,.045,.021,.998,0,8,z);
        if(!t)tt(ot,et,q-.018,y-.067,.058,.059,.017,.019,.916,.108*X,8,z);
        if(s===0||s===1||s===11||s===12)tt(ot,et,q+.097*X,y+.075,.018,.039,.079,.03,.854,-.84*X,8,z);
        if(s===10||s===15||s===6)tt(ot,et,q,y+.141,.005,.159,.042,.035,.896,.356*X,10,z);
      }
      for(let K of[-1,1])St(bt,16745041,.166,.037,.039,q,.014,.01,K*.79,0,z)
    }
    let T=s===1||s===6||s===10||s===11?[[-.113,.006,0],[-.069,-.035,.004],[0,.006,.004],[.069,-.035,.004],[.113,.006,0]]:[[-.096,.01,0],[-.055,
    -.041,0],[0,-.055,0],[.055,-.041,0],[.096,.01,0]];
    Rt(Ct,et,.018,T,12,z);
    for(let X of[T[0],T[4]])tt(Ct,et,...X,.033,.033,.033,1,0,10,z);
    if(St(bt,16745041,.155,.026,.024,0,-.149,.009,0,0,z),Rt($,5137541,.009,[[-.454,.167,.396],[-.38,.221,.403],[-.301,
    .247,.405],[-.185,.267,.411]],8,z),tt($,9084860,-.13,.272,.412,.034,.016,.015,1,0,10,z),s===4){
      Et($,D,0,.442,-.04,.155,.071),Et($,U,0,.521,-.04,.089,.128);
      let X=gt($,"dish",0,.614,-.04);
      Et(X,M,0,0,-.072,.15,.088,"z",22,O,.086),Et(X,B,0,0,.002,.229,.092,"z",24,O,.153),Et(X,D,0,0,.054,.21,.022,"z",
      24),j(X,et,0,0,.07,.18,.01,z),j(X,et,0,0,.076,.102,.009,z),Et(X,C,0,0,.113,.018,.14,"z",10),tt(X,G,0,0,.183,.09,
      .09,.09,1,0,10),E($,16758319,[[-.077,.026],[0,.057],[.077,.026],[.023,-.049],[0,-.06],[-.023,-.049]],0,-.103,.583,
      .086,.013),tt($,16768896,-.024,-.079,.644,.045,.018,.014,1,0,10),Ct.position.set(0,-.184,.459),Ct.scale.x=.61;
      for(let q of[-1,1]){
        let K=q*.282;
        Et($,M,K,.044,.394,.298,.157,"z",32),Et($,U,K,.044,.491,.29,.056,"z",32),Et($,D,K,.044,.534,.256,.047,"z",32),Et($,
        726836,K,.044,.56,.223,.032,"z",32),j($,et,K,.044,.581,.214,.009,z),j($,C,K,.044,.538,.252,.014),Et($,G,q*.597,
        .071,.445,.037,.088,"z",12),j(ot,et,K,.009,.149,.12,.042,z),sparkle(ot,U,K-.026,.044,.181,.077,4,z),tt(ot,16777215,K-.099,.12,.186,.058,.058,.021,1,0,
        12,z),tt(ot,U,K+.067,-.051,.191,.047,.047,.021,1,0,10,z),tt($,W,q*.448,-.218,.543,.168,.073,.046,1,0,12,z);
        for(let Z=0;
        Z<3;
        Z++)tt($,[32204,B,8056319][Z],q*(.719+.026*Z),.09+.096*Z,.012,.189,.613,.205,.88,-q*(1.61-.312*Z),14);
        tt($,B,q*.456,.354,.005,.266,.56,.295,.887,-.63*q,14),tt($,H,q*.46,.392,.123,.139,.359,.116,.87,-.63*q,14);
        for(let Z=0;
        Z<3;
        Z++)tt(J,Z===1?U:B,q*(.608+.065*Z),1.01,-.347,.155,.633-.104*Z,.24,.91,.159*q,12)
      }
      bt.position.z=.603
    }
    if(s===5){
      let X=[[0,1],[.866,.5],[.866,-.5],[0,-1],[-.866,-.5],[-.866,.5]],q=(K,Z,lt,at,it,P,nt=.04)=>E(K,P,X.map(([ft,pt])=>[ft*it,
      pt*it]),Z,lt,at,nt,.014);
      tt(J,16768395,0,1.281,-.621,1.97,1.754,.535,.912,0,24),tt(J,1788466,0,1.286,-.723,1.896,1.636,.602,.917,0,24),q(J,
      0,1.275,-1.031,.351,B,.147);
      for(let K=0;
      K<6;
      K++){
        let Z=K*i/3;
        q(J,.572*o(Z),1.275+.572*r(Z),-.893,.308,K%2?4560203:8769093,.141),q(J,.572*o(Z),1.275+.572*r(Z),-.973,.19,K%2?6596156:11263062,
        .028)
      }
      tt($,D,0,.313,-.018,1.435,.465,.754,.73,0,22),tt($,B,0,.36,-.004,1.361,.474,.691,.84,0,20),tt($,16768918,0,.307,
      .188,1.404,.095,.467,.53,0,22),q($,0,.476,.326,.145,D),q($,0,.476,.36,.082,16503126);
      for(let K of[-1,1]){
        q($,K*.297,.446,.303,.094,D),tt($,H,K*.461,-.078,.338,.225,.247,.176,.838,0,16),tt($,W,K*.469,-.066,.427,.103,.074,
        .022,1,0,8),tt($,D,K*.418,-.096,.423,.035,.035,.022,1,0,8),tt($,
        H,.059*K,-.073,.437,.21,.128,.122,.741,0,12),tt($,D,.053*K,-.049,.501,.038,.028,.017,.98,0,10);
        let Z=gt(J,"shield"+K,K*.486,.887,.531),lt=[[-.22,.204],[0,.273],[.22,.204],[.204,-.094],[.146,-.18],[0,-.281],
        [-.146,-.18],[-.204,-.094]];
        for(let[at,it,P,nt]of[[1,0,.095,D],[.911,.065,.036,16764500],[.773,.101,.042,2127196]])E(Z,nt,lt.map(([ft,pt])=>[ft*at,
        pt*at]),0,0,it,P,.017);
        q(Z,0,.009,.132,.127,B),q(Z,0,.009,.159,.075,H,.018)
      }
      Ct.position.set(0,-.124,.49)
    }
    if(s===6){
      let X=gt(J,"tails",0,.639,-.55);
      for(let q=-1;
      q<=1;
      q++){
        let K=q===0?.18:0,Z=q===0?1:q,lt=[[0,0,-.027],[q*.59+K,.015,-.29],[q*.882+K,.246,-.489],[q*.967+K,.664,-.561],[q*.913+K,
        .987,-.529],[q*.732+K,1.36,-.583],[q*.699+K,1.528,-.61]];
        if(!q)for(let nt of lt)nt[1]*=1.16,nt[2]-=.31;
        let at=new e.CatmullRomCurve3(lt.map(nt=>new n(...nt))),it=t?8:14,P=t?10:20;
        for(let nt=0;
        nt<2;
        nt++){
          let ft=new e.BufferGeometry,pt=[],Mt=[];
          for(let yt=0;
          yt<=P;
          yt++)for(let At=0;
          At<it;
          At++){
            let It=i*2*At/it,Ot=yt/P,Ut=.654+.046*Math.cos(It*5),ht=nt?Ut+(1-Ut)*Ot:Ut*Ot,Y=at.getPoint(ht),wt=at.getTangent(ht),
            Tt=new n(wt.y*Z,-wt.x*Z,0).normalize(),Bt=Tt.clone().cross(wt).normalize(),Nt=.235*(.57+.52*ht*1.47)*Math.max(1e-4,
            r(i*ht))**.66;
            if(Y.addScaledVector(Tt,Nt*o(It)).addScaledVector(Bt,Nt*r(It)),pt.push(Y.x,Y.y,Y.z),yt<P){
              let jt=yt*it+At,se=yt*it+(At+1)%it;
              Mt.push(jt,jt+it,se,se,jt+it,se+it)
            }
          }
          ft.setAttribute("position",new e.Float32BufferAttribute(pt,3)),ft.setIndex(Mt),ft.computeVertexNormals(),_t(X,ft,
          nt?H:B)
        }
      }
      for(let q of[-1,1]){
        let K=[[-.218,0],[-.081,.293],[.165,.625],[.222,.662],[.254,.576],[.254,.226],[.197,.019]];
        for(let[at,it,P,nt]of[[1,M,.267,-.043],[.926,B,.254,.047],[.68,H,.302,.112],[.39,16756100,.355,.158]])E($,it,K.map(([ft,
        pt])=>[q*ft*at,pt*at]),q*.445,P,nt,.108*at,.027*at,-q*.063);
        E($,H,[[.159,-.275],[.472,-.043],[.767,.012],[.697,-.096],[.779,-.126],[.577,-.267],[.309,-.35]].map(([at,it])=>[q*at,
        it]),0,0,.334,.095,.017);
        for(let at=0;
        at<2;
        at++)Rt($,D,.013,[[q*.45,-.178,.397],[q*.605,-.185-.035*at,.403],[q*.804,-.14-.137*at,.414]],6);
        tt($,H,q*.077,-.123,.437,.199,.127,.114,.852,0,14);
        tt($,16761197,.148*q,.349,.323,.091,.19,.034,.91,q*.22,
        12)
      }
      tt($,M,0,-.066,.512,.131,.077,.058,.722,0,12),tt($,16777215,-.021,-.055,.542,.033,.014,.01,.95,0,8,z),Ct.position.set(0,
      -.153,.497),Ct.scale.x=.72
    }
    if(s===7){
      let q=new e.MeshStandardMaterial({vertexColors:!0,transparent:!0,opacity:.68,depthWrite:!1,roughness:.22,metalness:.15});
      for(let K of[-1,1]){
        let Z=gt(J,"wing"+K,.431*K,1.171,-.576);
        Z.scale.x=.846;
        for(let it=0;
        it<2;
        it++){
          let P=it?.367:.272,nt=it?.588:.877,ft=it?1.16:.422,pt=it?.469:.477,Mt=it?.72:1.26,yt=K*(P+.096*it),At=nt;
          tt(Z,9957375,yt,At,-.11*it,pt,Mt,.089,.93,-K*ft,16,q);
          let It=[];
          for(let Ot=0;
          Ot<16;
          Ot++){
            let Ut=Ot*i/8,ht=pt*.508*o(Ut),Y=Mt*.504*r(Ut);
            It.push([yt+K*(ht*o(ft)+Y*r(ft)),At-ht*r(ft)+Y*o(ft),-.11*it])
          }
          Rt(Z,6942719,.019,It,20,z,!0,5);
          for(let Ot=0;
          Ot<3;
          Ot++)Rt(Z,11533311,.01,[It[12],It[12].map((Ut,ht)=>.5*Ut+.5*It[4][ht]+(ht===2?.067:0)),It[2+2*Ot]],6,z,!1,4)
        }
        let lt=[[.27*K,.343,.095],[.286*K,.587,.138],[.434*K,.729,.188]];
        Rt($,M,.027,lt,10),tt($,M,...lt[2],.184,.19,.187,.979,0,14),tt($,B,lt[2][0],.731,.225,.145,.151,.154,.914,0,12),
        j($,et,.434*K,.731,.244,.089,.009,z),tt($,M,.169*K,.393,.046,.125,.214,.554,.63,0,16),tt($,M,.611*K,.035,.029,.274,
        .788,.518,.795,-.327*K,16),tt($,B,.611*K,.035,.076,.244,.714,.443,.76,-.327*K,16);
        let at=K*.247;
        E(ot,et,Array.from({length:6},(it,P)=>[.126*r(P*i/3),.131*o(P*i/3)]),at,.018,.025,.029,.007,0,z);
        tt(ot,0x753350,at,.025,.052,.139,.154,.037,.93,0,12,z);
        tt(ot,U,at-.026,.065,.073,.083,.083,.021,.961,0,10,z);
        tt(ot,U,at+.041,.001,.074,.034,.034,.023,.979,0,8,z);
        for(let it=0;
        it<3;
        it++)St(J,M,.097,.173,.184,K*(.166+it*.103),.623,.481,0,0),it%2===1&&St(J,B,.106,.185,.192,K*(.166+it*.103),.626,
        .482,0,0)
      }
      for(let K=0;
      K<4;
      K++)tt(J,K%2===0?B:M,0,1.052+.187*K,-.702,.898-.06*a(K-2),.251,.46,.8,0,14)
    }
    if(s===8){
      tt(J,10030912,0,1.301,-.59,1.855,1.233,.661,.716,0,24),tt($,10030912,0,.491,-.013,.599,.478,.54,.831,0,24),Et($,
      16761407,0,.477,0,.369,.171,"y",28,O,.323),Et($,10030912,0,.475,.006,.365,.068,"y",28),j($,16768907,0,.437,0,.366,
      .026,O,i/2);
      for(let Z=0;
      Z<7;
      Z++){
        let lt=Z*2*i/7,at=Z?.256:.34,it=new e.CylinderGeometry(.026,.164,at,4);
        it.rotateY(i/4),it.scale(1.27,1,.57),_t($,it,16761407,.374*r(lt),.542+at*.5,.374*o(lt),.257*o(lt),lt,-.257*r(lt)),
        tt($,16769673,.41*r(lt),.548+at,.41*o(lt),.094,.094,.094,.95,0,10)
      }
      mt($,10030912,0,.667,.468,.223),mt($,16725605,0,.676,.489,.173,z),mt($,16761407,0,.292,.409,.168),mt($,16725605,
      0,.294,.437,.124,z),mt(J,16761407,0,.955,.405,.148),mt(J,16725605,0,.961,.427,.1,z),mt(J,16761407,0,1.27,-.96,.538),
      mt(J,16725605,0,1.27,-1.004,.447,z);
      for(let Z of[-1,1]){
        for(let at=0;
        at<6;
        at++){
          let it=Z*(.374+.089*at),P=.953+.048*at;
          tt(J,at%2?10030912:B,it,P,-.563,.256,.887+.128*at,.436,.756,-Z*.032*at,14),tt(J,16768391,it,.499-.016*at,-.566,
          .22,.112,.443,.873,-Z*.084,12),tt(J,U,it,1.359+.058*at,-.217,.23,.263,.249,.889,0,12)
        }
        mt(ot,et,Z*.241,.022,.029,.272,z),tt(ot,U,Z*.246-.054,.074,.059,.065,.067,.022,.991,0,10,z),tt(ot,0xffcadc,Z*.246+.05,.024,.06,.038,.038,.021,1,0,8,z),tt($,16761407,.698*Z,-.132,
        .142,.146,.177,.103,.78,0,12),mt($,16761407,.712*Z,-.275,.145,.146),mt($,16725605,.712*Z,-.271,.17,.122,z);
        let lt=gt(J,"queen"+Z,.728*Z,1.666,-.362);
        Rt(lt,16761407,.065,[[0,0,0],[.235*Z,.012,.021],[.331*Z,.127,.068],[.291*Z,.403,.104]],10),tt(lt,10030912,.286*Z,
        .083,.072,.204,.204,.213,.85,0,12),tt(lt,16761407,.286*Z,.083,.162,.107,.107,.065,.817,0,10),tt(lt,10030912,.304*Z,
        .293,.107,.193,.238,.199,.674,-.129*Z,12),tt(lt,16761407,.281*Z,.381,.108,.238,.058,.216,.623,0,12),tt(lt,U,.279*Z,
        .469,.114,.231,.214,.151,.798,0,14),mt(lt,16725605,.282*Z,.462,.196,.122,z);
        for(let at=-1;
        at<=1;
        at++)tt(lt,U,Z*(.279+.092*at),.587-.021*a(at),.131,.085,.189,.078,.832,-.383*at*Z,10);
        tt(lt,U,.159*Z,.531,.125,.091,.167,.094,.89,Z*.718,10)
      }
    }
    for(let X of[-1,1]){
      if(s===0&&guest<40&&k($,X),s===1){
        let it=new e.Shape;
        it.moveTo(-.21,0),it.lineTo(.05,.337),it.quadraticCurveTo(.105,.423,.134,.341),it.lineTo(.204,0),it.closePath();
        for(let P of[!1,!0]){
          let nt=new e.ExtrudeGeometry(it,{steps:1,curveSegments:5,depth:P?.017:.101,bevelEnabled:!0,bevelSegments:3,bevelSize:P?.027:.047,
          bevelThickness:P?.027:.059});
          P&&nt.scale(.62,.67,1),_t($,nt,P?16756408:B,X*.421,.32,P?.075:-.082,0,X<0?i:0,-.108*X)
        }
        for(let P=0;
        P<2;
        P++)Rt($,U,.013,[[X*.54,-.11-.03*P,.28],[X*.715,-.107-.083*P,.242],[X*.913,-.085-.162*P,.2]],6)
      }
      if(s===2&&(tt($,B,X*.491,.402,-.036,.55,.557,.274,.94,0,20),tt($,D,X*.491,.415,.043,.379,.394,.158,.91,0,16),tt($,
      H,X*.491,.426,.082,.316,.326,.119,.91,0,16),tt($,H,X*.075,-.115,.443,.176,.14,.071,.948,0,14),tt($,M,X*.018,-.068,
      .479,.064,.053,.036,.721,-.228*X,10)),s===3)for(let it of[0,1]){
        let P=[[X*.36,.158-.187*it,-.212],[X*.718,.143-.29*it,-.134],[X*(.86+.135*it),.314-.519*it,.023],[X*(.818+.242*it),
        .552-.616*it,.116]];
        Rt($,B,.09,P,11),tt($,H,...P[3],.17,.17,.17,1,0,12),tt($,et,P[3][0],P[3][1],.191,.094,.094,.023,1,0,12,z)
      }
      let q=gt(J,"upper"+X),K=gt(J,"lower"+X);
      for(let[it,P,nt,ft]of[[.476,.078,.91,C],[.28,.11,.391,M],[.25,.114,.237,B],[.664,.085,.049,M],[.81,.102,.15,D]])Et(q,
      ft,0,0,it,P,nt,"z",12);
      tt(K,M,0,0,0,.286,.286,.286,1,0,12);
      for(let[it,P,nt,ft]of[[.488,.067,.931,C],[.198,.093,.287,M],[.724,.104,.38,B],[.755,.11,.241,U],[.905,.114,.095,
      M]])Et(K,ft,0,0,it,P,nt,"z",12);
      for(let it=0;
      it<5;
      it++)Et(K,M,0,0,.379+.039*it,.084,.022,"z",10);
      if(s===7){
        for(let it=0;
        it<5;
        it++)j(K,it%2?15627559:et,0,0,.387+.071*it,.133,.029,it%2?O:z);
        Et(K,M,0,0,.537,.121,.41,"z",16);
        for(let it of[-1,1])St(K,M,.079,.116,.239,.156*it,0,.806),St(K,it>0?16732768:4901887,.083,.127,.078,.156*it,0,.916,
        0,0,z)
      }
      let Z=gt(J,"palm"+X),lt=gt(Z,"digits"+X,0,.082,.006),at=gt(Z,"outer"+X,0,.07,-.015);
      let cap=s===15?0xffd898:s===8||s===11?0xffeded:s===13?0xc4faff:U;
      let padColor=s===7||s===5||s===10?0xff9b45:rose;
      tt(Z,cap,0,.005,0,.381,.346,.245,.785,0,14);
      tt(Z,B,0,.022,-.12,.216,.168,.054,.825,0,10);
      tt(Z,D,0,-.129,0,.341,.149,.29,.689,0,12);
      tt(Z,B,0,-.147,.003,.36,.092,.299,.642,0,12);
      tt(Z,G,0,-.095,.005,.35,.042,.289,.655,0,10);
      tt(Z,cap,-X*.179,.023,.035,.146,.224,.149,.875,X*.8,12,O,.392);
      if(s===8||s===0||s===3||s===6||s===11){
        if(t)tt(Z,padColor,0,.016,.122,.194,.157,.061,.91,0,10);
        else{
          tt(Z,padColor,-.041,.023,.115,.125,.173,.057,.882,.619,10);
          tt(Z,padColor,.041,.023,.115,.125,.173,.057,.882,-.619,10);
        }
      }else if(s===10||s===13||s===14||s===7||s===4||s===15){
        sparkle(Z,s===13?B:padColor,0,.017,.132,.105,s===10||s===13?4:5);
      }else{
        tt(Z,padColor,0,.022,.119,.204,.155,.074,.879,0,12);
        if(!t)tt(Z,pips,-.038,.058,.15,.055,.028,.017,.918,.286,8);
      }
      for(let it=-1;it<=1;it++){
        const P=it===0?lt:at;
        let y=it===0?.14:it===X?.093:.109;
        tt(P,cap,it*.134,y-.018,.007,.154,.237,.154,.825,-.275*it,12,O,.159);
        tt(P,padColor,it*.143,y+.005,.076,.081,.106,.054,.925,-.231*it,10,O,.174);
      }
    }
    for(let[X,q]of Q)for(let[K,Z]of q){
      let lt=new e.BufferGeometry;
      for(let[it,P]of[["color",Z.c],["normal",Z.n],["position",Z.p]])lt.setAttribute(it,new e.Float32BufferAttribute(P,
      3));
      lt.setIndex(Z.i),lt.computeBoundingSphere();
      let at=new e.Mesh(lt,K);
      at.castShadow=at.receiveShadow=K===O,X.add(at)
    }
    s===2&&(Ct.position.set(0,-.113,.483),Ct.scale.x=.66,$.scale.x=1.077),l[c]=rt
  }
  let h=l[c].clone(),u=O=>h.getObjectByName(O),f=u("cas"),d=u("seat"),m=u("mask"),g=u("blink"),x=u("smile"),p=u("offline"),
  y=[-1,1].map(O=>["upper","lower","palm","digits","outer"].map(z=>u(z+O)));
  if(s===2)for(let[O,z,V]of y)O.scale.x=O.scale.y=z.scale.x=z.scale.y=1.18,V.scale.setScalar(1.08);
  let _={5:"shield",7:"wing",8:"queen"}[s],S=_?[-1,1].map(O=>u(_+O)):[],R=s===4?u("dish"):null,A=s===6?u("tails"):null,
  w=new n,F=new n,v=new n(0,0,1);
  function b(O,z,V,M,I,C,U){
    O.position.set(z,V,M),w.set(I,C,U),F.subVectors(w,O.position),O.scale.z=F.length(),O.quaternion.setFromUnitVectors(v,
    F.normalize())
  }
  return h.userData.pose=function(O,z="idle",V=0,M=0,I=!0){
    let C=z==="stun",U=z==="chase"||z==="grab",G=Math.min(1,Math.max(0,V)),B=C?0:U?9:3.14,D=O*B,H=r(D),et=o(D*.51),
    W=C?0:1-G;
    d.position.y=.024*H-(C?.086:0),d.rotation.x=C?.052:U?.035:0,m.rotation.set(C?.293:-.055+.036*H,C?.112:.09*et*W,
    C?.153:.051*o(D*.625)*W-.056*(!C&&!U?1:0)),g.visible=x.visible=!C,p.visible=C;
    let rt=(O+s*.73)%3.8;
    g.scale.y=.085+.915*Math.min(1,Math.abs(rt-.8)*12),x.scale.y=(s===2?.66:1)*(1+.197*H),R&&(R.rotation.y=C?0:r(D*.585)*1.08,
    R.rotation.x=C?.72:-.19,m.rotation.y*=2),A&&(A.rotation.y=C?.04:r(D*.62)*.144,A.rotation.x=C?.72:-.08+.055*H),f.rotation.y=C?0:U?.25*r(O*5):.116*r(O*1.82);
    for(let Q=0;
    Q<2;
    Q++){
      let gt=Q*2-1,[_t,tt,Et,Rt,St]=y[Q],k=S[Q];
      if(s===5){
        let T=C||!I?0:Math.max(0,(U?.94:.34+.105*H)*(1-G));
        k.position.set(gt*(.553-.312*T),.852+.325*T,.557+.099*T),k.rotation.set(C||!I?.84:.155*(1-T),gt*(.38-.23*T),-.145*gt*(1-T))
      }
      s===7&&(k.rotation.y=gt*(C?.21:.14+.42*r(D*4.57)),k.rotation.z=-gt*(C?.158:.004+.066*o(D*4.57))),s===8&&(k.rotation.z=gt*(C?.627:.074+.113*r(D*1.18+Q*i)+G*.375),
      k.rotation.x=C?.796:.03+.115*o(D*.76+Q*i)+1.27*G,k.scale.y=1+.03*H+1.1*G);
      let xt=gt*(.972+.043*H*W+.042*G),J=1.062-.105*Q+.094*gt*et*W-(C?.21:0)+G*.094,$=.131+(.513+M*.43)*G,ot=gt*((s>=4?.943:.993)+(s>=4?.027:.057)*r(D*.84)*W-G*.57),
      Ct=C?.65:(s===8?1.226:1.431)+.163*(1-Q)*W+.087*r(D+2*Q)*W+G*.017,bt=.458+.078*Q+.061*H*W+G*(1.061+M);
      b(_t,gt*.718,1.218,-.215,xt,J,$),b(tt,xt,J,$,ot,Ct,bt),Et.position.set(ot,Ct,bt),Et.rotation.set(C?2.44:.178+.128*H+G*.818,
      gt*(-.32-.448*G),C?-.23*gt:gt*(-.158+.214*r(D*1.21+1.9*Q))*W),Rt.rotation.x=C?.42:.085+.5*(.5+.5*r(D*(U?2.4:2)+Q*i))+.36*G,
      St.rotation.x=C?.55:.106+.462*(.5+.5*o(D*(U?2.4:2)+Q*i))+.41*G
    }
  },h.userData.pose(0),h
}
var kt=Go,Jn=kt.Vector3,de=1451065,Pn=3491422,bi=5335425,Rc=16757284;
var c0=2156013;
function Is(s,t,e){
  let n=document.createElement("canvas");
  n.width=s,n.height=t,e(n.getContext("2d"),s,t);
  let i=new kt.CanvasTexture(n);
  return i.colorSpace=kt.SRGBColorSpace,i.anisotropy=4,i
}
function ke(s,t,e,n=0,i=0,r=0){
  let o=new kt.Mesh(s,t);
  return e.add(o),o.position.set(n,i,r),o
}
function un(s,t={}){
  return new kt.MeshBasicMaterial({color:s,toneMapped:!1,...t})
}
function h0(s,t={}){
  return new kt.MeshStandardMaterial({color:s,...t})
}
function $n(s,t,e,n,i,r,o,a=0,l=!1,c=1){
  let h=ke(new kt.PlaneGeometry(e,n),un(16777215,{map:t,transparent:c!==1,opacity:c,depthWrite:c===1}),s,i,r,o);
  return h.rotation.set(l?-qt/2:0,a,0,"YXZ"),h
}
var pM=[h0(16777215,{vertexColors:!0,roughness:.63,metalness:.16}),un(16777215,{vertexColors:!0})],We=class{
  constructor(t){
    this.par=t,this.groups=[[],[]]
  }
  add(t,e,n,i,r,o,a,l,c){
    (o||a||l)&&t.applyMatrix4(new kt.Matrix4().makeRotationFromEuler(new kt.Euler(o,a,l,"YXZ"))),t.translate(n,i,r);
    let h=new kt.Color(e),u=new Float32Array(t.attributes.position.count*3);
    for(let f=0;
    f<u.length;
    f+=3)u[f]=h.r,u[f+1]=h.g,u[f+2]=h.b;
    t.setAttribute("color",new kt.BufferAttribute(u,3)),this.groups[c?1:0].push(t)
  }
  b(t,e,n,i,r,o,a,l=0,c=!1,h=0,u=0){
    this.add(new kt.BoxGeometry(r,o,a),t,e,n,i,u,l,h,c)
  }
  cyl(t,e,n,i,r,o,a="y",l=!1,c=16){
    this.add(new kt.CylinderGeometry(r,r,o,c),t,e,n,i,a==="z"?qt/2:0,0,a==="x"?qt/2:0,l)
  }
  pipe(t,e,n,i=20){
    this.add(new kt.TubeGeometry(new kt.CatmullRomCurve3(n.map(r=>new Jn(...r))),i,e,8,!1),t,0,0,0,0,0,0,!1)
  }
  end(t=!1){
    this.groups.forEach((e,n)=>{
      if(!e.length)return;
      let i=new Map;
      for(let r of e){
        let o=0;
        if(t){
          r.computeBoundingBox();
          let a=r.boundingBox.getCenter(new Jn);
          o=r.boundingBox.getSize(new Jn).length()>14?"far":Math.floor(a.x/6)*32+Math.floor(a.z/6)
        }
        i.has(o)||i.set(o,[]),i.get(o).push(r)
      }
      for(let r of i.values()){
        let o=Ff(r,!1);
        o.computeBoundingSphere();
        let a=ke(o,pM[n],this.par);
        a.receiveShadow=n===0,t&&n===0&&(a.userData.staticStructure=!0)
      }
      e.length=0
    })
  }
},u0=Is(128,128,(s,t,e)=>{
  let n=s.createRadialGradient(64,64,0,64,64,64);
  for(let[i,r]of[[0,1],[.16,.72],[.37,.32],[.64,.085],[1,0]])n.addColorStop(i,"rgba(255,255,255,"+r+")");
  s.fillStyle=n,s.fillRect(0,0,t,e)
});
function Ye(s,t,e,n,i,r,o,a=.4){
  let l=new kt.Sprite(new kt.SpriteMaterial({map:u0,color:t,opacity:a,blending:kt.AdditiveBlending,depthWrite:!1,
  toneMapped:!1,fog:!1}));
  return s.add(l),l.position.set(e,n,i),l.scale.set(r,o,1),l
}
function Ac(s,t,e,n,i,r=.9,o=.022,a=132886){
  let l=$n(s,u0,n,i,t,o,e,0,!0,r);
  return l.material.color.setHex(a),l.material.fog=!1,l
}
var qt=Math.PI,Ee=(s,t=0,e=1)=>Math.max(t,Math.min(s,e)),Kn=(s,t,e)=>s+(t-s)*e,ie=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),
Us=s=>Math.atan2(Math.sin(s),Math.cos(s)),Ts=s=>Ee(s)**2*(3-2*Ee(s)),en=(s,t)=>({x:s,z:t}),pn=[{name:"桃桃兔",role:"冲刺型",
reach:1.65,speed:3.55,view:12,tick:1,color:"#ff7fa8",ability:"发现目标后直线加速。绕过货箱，切断视线。"},{name:"薄荷猫",role:"追踪型",reach:1.9,
speed:3.8,view:10,tick:1.08,color:"#55efcf",ability:"听觉灵敏，能隔墙追踪脚步。蹲行可以避开它。"},{name:"蜂蜜熊",role:"警戒型",reach:2.15,
speed:2.8,view:14,tick:1.21,color:"#ffbf49",ability:"视野宽，发现你后会通知附近同伴。"},{name:"泡泡章鱼",role:"长臂型",reach:3.35,speed:2.95,
view:11,tick:1.12,color:"#c795ff",ability:"伸出长臂远程抓取。红圈收紧前射击或躲到掩体后。"},{name:"声呐枭",role:"探测型",reach:2.05,speed:3.33,
view:11.8,tick:1.1,color:"#70ddff",ability:"蓝色声波能穿墙报警。声波扫过前蹲下，或停住脚步。"},{name:"甲壳龟",role:"护盾型",reach:2.5,speed:2.93,
view:12.5,tick:1.17,color:"#9def74",ability:"正面护盾抵消一次干扰。趁护盾破裂时补射，或绕到背后。"},{name:"幻影狐",role:"分身型",reach:1.78,speed:4.02,
view:13.5,tick:1.07,color:"#ff9661",ability:"追击时投射两只分身。只有真身有地面阴影和红色抓取圈。"},{name:"磁极蜂",role:"磁吸型",reach:2.23,speed:3.58,
view:14,tick:1.16,color:"#ffd44c",ability:"蓄力后把你拉向它。看见黄线就蹲下，或绕到墙后。"},{name:"红心皇后",role:"首领型",reach:3.06,speed:3.8,
view:17,tick:1.25,color:"#ff5475",ability:"中途苏醒，远程标记红心禁区。及时离开红圈，否则会失去电量并暴露位置。"}],Yf=[{name:"警戒",time:270,count:5,
types:[0,1,2,3,4,5,6,7,8,0],rate:1.01,stun:3.7,charge:4,hold:1.9,parts:3,limit:25,lasers:6,queen:3,desc:"自由解锁"},
{name:"失控",time:300,count:7,types:[0,1,2,3,4,5,6,7,8,0,2,4,6,7],rate:1.105,stun:3.05,charge:3,hold:2.17,parts:4,
limit:28,lasers:13,queen:4,desc:"分批解锁"},{name:"噩梦",time:320,count:9,types:[0,1,2,3,4,5,6,7,8,0,2,4,6,7,1,3,5,0],
rate:1.18,stun:2.55,charge:3,hold:2.45,parts:5,limit:31,lasers:22,queen:4,desc:"随机顺序"}];
// 追加的机械椅沿用底盘和关节。每款有独立的配色、头部零件与动态附件。
const chairBosses=[8,13,14,15];
const chairPaint=[
  [0x458cd4,0x224c89,0xc7f8ff,0x76f6ff,0xff97bd],
  [0x8464ea,0x342688,0xd9cbff,0xffec69,0xff9681],
  [0xd58349,0x743644,0xffe0b8,0xffcc5b,0xff9697],
  [0x13bf9b,0x136a75,0xe4ffb6,0xbaff66,0xff9bb3],
  [0x3265dc,0x2c299b,0xa9faff,0x63fff8,0xbd89ff],
  [0x7e3749,0x382b47,0xffdb99,0xffbf54,0xff9878],
  [0xe64631,0x532345,0xffad4b,0xffdf59,0xff7042]
];
pn.push(
  {name:"霜糕企鹅",role:"冰霜型",reach:1.82,speed:3.08,view:11.8,tick:1.04,color:"#83ddff",ability:"蓄力后喷出寒雾，命中会减速 2 秒。蹲下或绕到墙后躲避。"},
  {name:"闪电刺猬",role:"竞速型",reach:1.72,speed:3.44,view:12.7,tick:1.09,color:"#c2a4ff",ability:"看到你疾跑就会加速跟上。改为步行，绕过掩体甩开它。"},
  {name:"铃铛鹿",role:"震荡型",reach:2.03,speed:3.16,view:13,tick:1.08,color:"#ffb479",ability:"铃声响起时继续移动会损失四成体力。短暂停步或离开视线。"},
  {name:"萤火菇",role:"吞噬型",reach:2.34,speed:2.87,view:12.4,tick:1.12,color:"#9afa8b",ability:"靠近诱饵就会把它吞掉，其他椅子也会恢复行动。先干扰它再投诱饵。"},
  {name:"极光鲸王",role:"潮汐首领",reach:2.93,speed:3.59,view:16.2,tick:1.22,color:"#60eaff",ability:"极光潮汐会席卷全场。倒数结束前蹲下，否则体力耗尽且减速 3 秒。"},
  {name:"发条伯爵",role:"时钟首领",reach:2.85,speed:3.77,view:16.8,tick:1.21,color:"#ffcf72",ability:"钟声落下时停步。若还在移动，限时模式扣 5 秒，无尽模式增加 5 秒技能冷却。"},
  {name:"熔岩龙王",role:"龙焰首领",reach:3.17,speed:3.72,view:17.2,tick:1.25,color:"#ff8856",ability:"会在脚下划出一条熔岩带。横移离开，避开持续 5 秒的灼热地面，否则会流失体力和电量。"}
);
const chairStandard=$o,chairDecor=new Map();
function chairParts(type,low){
  const key=type*2+Number(low);
  if(chairDecor.has(key))return chairDecor.get(key);
  const G=kt,pi=Math.PI,half=pi/2,cos=Math.cos,sin=Math.sin;
  const [shell,trim,cream,light]=chairPaint[type-9],ink=0x152338,ivory=0xfff7dd,gold=0xf3ab34,sun=0xffeb91;
  const parts={};
  function section(id){
    const g=new G.Group();
    g.name='attachment-'+id;
    parts[id]=g;
    return new We(g);
  }
  const head=section("mask"),seat=section("seat"),eyes=section("blink"),left=section("left"),right=section("right");
  const layers=[head,seat,eyes,left,right];
  function oval(group,c,x,y,z,w,h,d,angle=0,glow=false,rx=0,ry=0){
    let geom=new G.SphereGeometry(1,low?8:16,low?6:10);
    geom.scale(w/2,h/2,d/2);
    group.add(geom,c,x,y,z,rx,ry,angle,glow);
  }
  function rim(group,c,x,y,z,r,t,emissive=false,rx=0,ry=0){
    group.add(new G.TorusGeometry(r,t,low?4:6,low?18:32),c,x,y,z,rx,ry,0,emissive);
  }
  function plate(group,c,x,y,z,points,depth=.05,angle=0,glow=false,bevel=.008){
    const shape=new G.Shape(points.map(([px,py])=>new G.Vector2(px,py)));
    const geo=new G.ExtrudeGeometry(shape,{depth,bevelEnabled:!low&&bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1});
    if(!geo.index)geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i));
    geo.translate(0,0,-depth/2);
    group.add(geo,c,x,y,z,0,0,angle,glow);
  }
  function jewel(group,c,x,y,z,w,h=w,glow=false){
    plate(group,c,x,y,z,[[0,h],[-w,0],[0,-h],[w,0]],.034,0,glow,.005);
  }
  function tube(group,c,r,points,glow=false){
    const g=new G.TubeGeometry(new G.CatmullRomCurve3(points.map(p=>new G.Vector3(...p))),low?6:12,r,low?5:8,false);
    group.add(g,c,0,0,0,0,0,0,glow);
  }
  const sides=[-1,1];
  for(const dir of sides){
    // 轮毂灯和手臂指示灯。
    seat.cyl(trim,.803*dir,1.222,-.215,.114,.03,"x",false,low?8:14);
    seat.cyl(light,.823*dir,1.222,-.215,.076,.02,"x",true,low?8:14);
  }
  if(type===9){
    oval(head,trim,0,.373,-.024,1.32,.562,.721);
    oval(head,shell,0,.41,-.024,1.296,.514,.715);
    oval(head,ivory,0,.341,.018,1.522,.21,.76);
    oval(head,ivory,0,.74,-.065,.28,.267,.252);
    for(let i=-2;i<=2;i++)
      jewel(head,light,i*.181,.511-.026*i*i,.313-.026*i*i,.046,.06,true);
    plate(head,gold,0,-.083,.512,[[-.125,.027],[0,.073],[.125,.027],[0,-.068]],.086,0,false,.018);
    oval(head,sun,0,-.059,.569,.116,.024,.016);
    for(let k of sides){
      head.cyl(trim,.747*k,.013,.0,.217,.143,"x");
      head.cyl(cream,.83*k,.013,.0,.181,.065,"x");
      head.cyl(light,.862*k,.013,.0,.116,.03,"x",true);
      oval(seat,trim,.62*k,.887,-.305,.242,.676,.314,k*.398);
    }
    oval(seat,0xd64350,0,1.295,-.249,1.384,.216,.681);
    for(let i=0;i<4;i++)oval(seat,i%2?ivory:0xd64350,.273-.025*i,1.239-.104*i,.068,.242,.165,.091,-.17);
  }else if(type===10){
    for(let j=-4;j<=4;j++){
      const a=j*.399,r=.531,big=j===0;
      const geo=new G.ConeGeometry(big?.245:.212,big?.533:.424,low?5:8);
      head.add(geo,j%2?shell:trim,Math.sin(a)*(r+.229),Math.cos(a)*r,-.183,-.415,0,-a,false);
      const tip=new G.ConeGeometry(.096,big?.202:.166,6);
      head.add(tip,light,Math.sin(a)*(r+.355),Math.cos(a)*(r+.145),-.24,-.415,0,-a,true);
    }
    for(let k of sides){
      const bolt=[[.091,.196],[-.061,.196],[-.15,-.036],[-.028,-.035],[-.105,-.249],[.153,.049],[.036,.05]];
      plate(head,light,k*.65,.081,.327,bolt.map(([x,y])=>[x*k,y]),.047,-.26*k,true);
      jewel(seat,light,k*.415,.645,.564,.046,.032,true);
    }
    jewel(head,light,0,.348,.321,.077,.107,true);
  }else if(type===11){
    for(let k of sides){
      const shaft=[[.297,.366,-.032],[.393,.565,-.03],[.608,.658,-.035],[.664,.864,-.04]];
      const branches=[shaft,[[.414,.564,-.023],[.415,.729,-.026],[.38,.821,-.036]],[[.594,.659,-.033],[.784,.665,-.04],[.842,.75,-.06]]];
      for(let path of branches){
        tube(head,trim,.056,path.map(([a,b,c])=>[k*a,b,c]));
        const [a,b,c]=path.at(-1);
        oval(head,gold,k*a,b,c,.136,.132,.132);
      }
      oval(head,shell,k*.708,.299,.036,.29,.609,.192,-k*.946);
      oval(head,cream,k*.718,.296,.11,.171,.423,.097,-k*.946);
      for(let j=0;j<3;j++)oval(head,cream,k*(.033+.096*j),.404-.037*j,.267-.014*j,.079,.069,.042,0,true);
      oval(head,cream,k*.079,-.112,.437,.205,.139,.093);
      const bell=k>0?right:left;
      bell.cyl(trim,0,-.038,0,.024,.108);
      oval(bell,gold,0,-.088,0,.188,.178,.186);
      rim(bell,sun,0,-.117,0,.096,.014,false,half);
      bell.cyl(ink,0,-.133,.092,.019,.013,'z',true);
    }
    oval(head,trim,0,-.073,.496,.142,.076,.072);
    oval(head,ivory,-.022,-.064,.527,.038,.016,.009,0,true);
    oval(seat,0x197869,0,1.282,-.265,1.356,.228,.699);
    rim(seat,gold,0,1.254,.109,.089,.027);
    jewel(seat,light,0,1.254,.137,.056,.061,true);
  }else if(type===12){
    oval(head,cream,0,.389,-.021,1.949,.294,1.117);
    oval(head,shell,0,.524,-.017,1.829,.645,1.015);
    oval(head,trim,0,.413,-.021,1.975,.159,1.101);
    oval(head,light,0,.392,-.019,1.977,.063,1.104,0,true);
    for(let j=-3;j<=3;j++){
      const x=j*.231, y=.61+(Math.abs(j)%2?.04:-.046);
      const z=.501*Math.sqrt(Math.max(.01,1-(x/.913)**2-((y-.524)/.322)**2))-.017;
      const size=j%2?.159:.116;
      oval(head,j%2?cream:light,x,y,z,size,size,.068,0,true,-(y-.524)*3,x*.78);
    }
    for(let k of sides){
      const spores=k>0?right:left;
      for(let j=0;j<3;j++){
        let size=.124-.023*j;
        oval(spores,j%2?0xd7ffea:light,k*(.106+.051*j),j*.161,0,size,size,size,0,true);
      }
      for(let j=0;j<3;j++)oval(seat,j%2?shell:cream,k*(.15+.204*j),1.257,-.066,.279,.474,.182,-k*(.65+j*.26));
    }
  }else if(type===13){
    for(let k of sides){
      const wing=k>0?right:left;
      const fin=[[0,.1],[.216,.284],[.499,.308],[.684,.519],[.652,.29],[.529,-.009],[.246,-.158],[.082,-.177]];
      plate(wing,trim,0,0,-.045,fin.map(([x,y])=>[k*x,y]),.085);
      plate(wing,shell,0,.026,.024,fin.map(([x,y])=>[k*x*.967,y*.805]),.087);
      plate(wing,cream,0,.027,.079,[[.095,.008],[.377,.058],[.606,.289],[.473,-.009],[.221,-.112]].map(([x,y])=>[k*x,y]),.023);
      for(let j=0;j<2;j++)jewel(wing,light,k*(.214+.148*j),.17+j*.021,.091,.033,.051,true);
      tube(head,light,.028,[[k*.047,.465,.024],[k*.127,.687,.023],[k*.31,.804,.013],[k*.439,.755,.001]],true);
      oval(head,cream,k*.46,.729,.0,.122,.217,.115,k*.365);
      oval(head,light,k*.544,.591,.018,.066,.084,.074,.1,true);
      for(let j=0;j<3;j++)oval(head,light,k*(.42+.073*j),.27-.054*j,.299-.025*j,.052,.051,.056,0,true);
      tube(seat,light,.022,[[k*.58,.734,-.452],[k*.803,1.063,-.387],[k*.865,1.298,-.398]],true);
    }
    oval(head,cream,0,-.234,.331,1.102,.27,.186);
    for(let j=-3;j<=3;j++)head.b(shell,j*.099,-.236,.429-.0037*j*j,.024,.089,.013,0,false,j*.058);
    oval(head,trim,0,.423,.031,.409,.134,.366);
    rim(head,cream,0,.475,.031,.176,.019,false,half);
    jewel(head,0xecfffb,0,.831,.079,.095,.158,true);
    jewel(head,light,0,.312,.392,.093,.071,true);
  }else if(type===14){
    head.cyl(trim,0,.586,-.007,.434,.452);
    head.cyl(ink,0,.381,-.007,.676,.067);
    head.cyl(gold,0,.409,-.007,.656,.027);
    head.cyl(ink,0,.819,-.007,.472,.094);
    head.cyl(gold,0,.865,-.007,.473,.021);
    head.cyl(gold,0,.771,-.007,.458,.028);
    head.cyl(shell,0,.526,-.007,.443,.141);
    jewel(head,gold,0,.53,.454,.092,.104);
    jewel(head,light,0,.53,.483,.041,.058,true);
    rim(head,gold,.249,.054,.499,.192,.028);
    rim(head,sun,.249,.054,.513,.171,.008,true);
    tube(head,gold,.019,[[.434,.032,.491],[.526,-.225,.453],[.661,-.202,.382],[.734,-.057,.265]]);
    for(let k of sides){
      const gear=k>0?right:left;
      gear.cyl(trim,0,0,0,.364,.121,'z');
      rim(gear,gold,0,0,.071,.306,.046);
      rim(gear,light,0,0,.104,.274,.009,true);
      for(let j=0;j<12;j++){
        const a=j/12*pi*2;
        gear.b(gold,cos(a)*.369,sin(a)*.369,0,.124,.106,.119,0,false,a);
        gear.b(cream,cos(a)*.225,sin(a)*.225,.075,.067,.029,.031,0,true,a);
      }
      gear.b(cream,.028,.07,.095,.159,.029,.023,0,true,1.18);
      gear.b(cream,-.083,.03,.104,.198,.023,.017,0,true,-.379);
      gear.cyl(shell,0,0,.117,.047,.018,'z');
      plate(seat,shell,k*.043,1.272,.123,[[0,.03],[.245,.142],[.289,.026],[.254,-.129],[0,-.043]].map(([a,b])=>[k*a,b]),.108);
      seat.cyl(gold,k*.416,.642,.574,.046,.022,"z",false,low?8:14);
    }
    oval(seat,gold,0,1.277,.201,.145,.148,.121);
  }else if(type===15){
    const ember=0xff731d;
    for(let k of sides){
      const wing=k>0?right:left;
      const shape=[[0,0],[.089,.592],[.272,.823],[.542,1.016],[.811,1.058],[.654,.794],[.677,.507],[.798,.351],[.604,.367],[.443,.174],[.253,.257],[.154,.018]];
      const reflect=points=>points.map(([x,y])=>[k*x,y]);
      plate(wing,ink,0,0,0,reflect(shape),.093,0,false,.018);
      plate(wing,shell,k*.039,.073,.071,reflect(shape.map(([x,y])=>[x*.858,y*.86])),.059);
      tube(wing,gold,.025,reflect([[.115,.604],[.289,.806],[.543,.944],[.732,.991]]).map(([x,y])=>[x,y,.13]));
      for(let [x,y] of [[.701,.414],[.438,.239],[.218,.285]]){
        tube(wing,trim,.026,[[k*.667,.928,.123],[k*(.633+x)*.5,.59,.124],[k*x,y,.126]]);
      }
      const horn=[[.235,.313],[.382,.588],[.528,.64],[.665,.879],[.706,.736],[.676,.545],[.51,.357],[.447,.261]];
      plate(head,trim,0,0,-.002,reflect(horn),.259,0,false,.026);
      plate(head,gold,0,0,.125,reflect(horn),.098,0,false,.014);
      plate(head,sun,0,.011,.18,reflect([[.388,.498],[.57,.646],[.668,.852],[.635,.625],[.544,.494]]),.009,0,true);
      plate(head,trim,0,0,.143,reflect([[.443,.24],[.632,.439],[.925,.488],[.784,.291],[.922,.262],[.681,.076]]),.148);
      plate(head,shell,0,0,.222,reflect([[.529,.213],[.713,.395],[.843,.438],[.707,.246],[.822,.252],[.636,.156]]),.04);
      for(let j=0;j<3;j++)jewel(head,j?ember:light,k*(.535+.076*j),-.099-.03*j,.367-.039*j,.037,.058,true);
      plate(head,ivory,0,0,.486,reflect([[.104,-.075],[.181,-.072],[.154,-.204]]),.046);
      oval(head,cream,k*.097,-.141,.431,.239,.153,.105);
      oval(head,trim,k*.068,-.104,.483,.044,.027,.02,-k*.409);
      for(let j=0;j<3;j++)plate(seat,j%2?gold:trim,0,0,-.413,reflect([[.541,.661+j*.214],[.989,.839+j*.214],[.756,.65+j*.214],[.857,.607+j*.214],[.521,.518+j*.214]]),.132);
      seat.cyl(ember,k*.416,.642,.576,.041,.027,"z",true,low?8:14);
    }
    const flame=[[-.007,-.141],[-.117,-.062],[-.16,.073],[-.105,.043],[-.061,.248],[.036,.121],[.088,.213],[.15,.056],[.127,-.065]];
    plate(head,trim,0,.447,.316,flame.map(([x,y])=>[x*1.24,y*1.24]),.118);
    plate(head,ember,0,.447,.39,flame,.049,0,true);
    jewel(head,sun,0,.446,.433,.069,.128,true);
    jewel(seat,trim,0,.938,.413,.122,.133);
    jewel(seat,light,0,.938,.457,.06,.089,true);
  }
  for(const layer of layers)layer.end();
  chairDecor.set(key,parts);
  return parts;
}
$o=function(type=0,simple=false){
  let model=chairStandard(type,simple);
  if(type<9)return model;
  const ext=chairParts(type,simple),find=name=>model.getObjectByName(name);
  for(let key of ['mask','blink','seat'])find(key).add(ext[key].clone());
  const pose=model.userData.pose,arm=[];
  let point=({11:[.827,-.111,.163],12:[.737,.023,.221],13:[.574,1.369,-.501],14:[.875,1.817,-.57],15:[.616,1.177,-.562]})[type];
  if(point){
    for(let k of [-1,1]){
      let target=ext[k<0?'left':'right'].clone();
      find(type<13?'mask':'seat').add(target);
      target.position.set(k*point[0],point[1],point[2]);
      if(type===15)target.scale.set(1.27,1.19,1);
      arm.push([k,target]);
    }
  }
  if(type===9||type===11||type===13||type===15){
    const lips=find('smile');
    lips.position.set(0,type===13?-.081:-.179,type===13?.448:.464);
    lips.scale.x=type===13?1.04:.57;
  }
  model.userData.pose=function(time,state='idle',reach=0,distance=0,shield=true){
    pose(time,state,reach,distance,shield);
    let sleeping=state==='stun',active=state==='chase'||state==='grab';
    let clock=sleeping?0:time*(active?1.78:1);
    for(let [side,mesh] of arm){
      if(type===11)mesh.rotation.z=side*(.03+.19*Math.sin(clock*5));
      if(type===12)mesh.position.y=point[1]+.071*Math.sin(clock*3+side*1.174);
      if(type===13)mesh.rotation.z=side*(sleeping?-.62:.173*Math.sin(clock*3));
      if(type===14)mesh.rotation.z=side*clock*.57;
      if(type===15){
        mesh.rotation.y=side*(sleeping?.84:.073+.166*Math.sin(clock*4));
        mesh.rotation.z=side*(sleeping?-.36:.05+.113*Math.cos(clock*4));
      }
    }
  };
  model.userData.pose(0);
  return model;
};
const worldMaps=[
  {name:"07 号工厂",size:84,color:"#ffc34f",desc:"经典四区，利用货箱和走廊摆脱追击。"},
  {name:"极光冷库",size:112,color:"#79eaff",desc:"冰轨加速但会打滑，蹲下可刹车。",fog:0x20405b,base:"#213e54",edge:"#51809a",plate:0x335674,light:0x8be9ff,accent:0x72f5ff,other:0x777eff,names:["霜封库","极冰机组","北极光舱","制冰线","恒温枢纽","雪晶库","液氮站","冰脊西站","冰脊东站"]},
  {name:"熔芯铸造厂",size:120,color:"#ff935c",desc:"橙色热区消耗体力，蓝色冷却区快速恢复。",fog:0x522d34,base:"#412e38",edge:"#815055",plate:0x69414a,light:0xffc185,accent:0xff883a,other:0xff485e,names:["西铸台","退火炉","锻压机","焊接台","熔芯","储热塔","燃料泵","水冷机房","铸件库"]},
  {name:"星环中转站",size:128,color:"#bf9eff",desc:"在传送环上站定 1 秒，穿梭同号双环。",fog:0x30284e,base:"#302b54",edge:"#61538b",plate:0x413769,light:0xeab5ff,accent:0xab86ff,other:0x61c7ff,names:["航材库","星图舱","导航台","着陆台","环轨中枢","接驳舱","引擎室","信号塔","观测台"]}
];
const gameGuns = [
  {name:"经典干扰枪",desc:"四环脉冲，充能与射程均衡",color:"#65f5f2",stun:3.8,range:22,cd:.50,zoom:17},
  {name:"啵啵泡泡枪",desc:"泡泡瞬发，短距离连续控场",color:"#ff94cf",stun:2.4,range:14,cd:.22,zoom:11},
  {name:"双极闪电枪",desc:"双叉电弧，适合应对追击",color:"#ffe163",stun:3.2,range:26,cd:.36,zoom:19},
  {name:"星环引力枪",desc:"行星悬浮，近处长效定身",color:"#c499ff",stun:5.6,range:17,cd:1.1,zoom:14},
  {name:"冰棱冻结枪",desc:"六瓣雪晶，中距离冻结",color:"#84caff",stun:4.7,range:24,cd:.82,zoom:24},
  {name:"星光狙击枪",desc:"星轨长镜，远距离精确控场",color:"#a5ff78",stun:6.8,range:42,cd:1.85,zoom:40,sniper:true}
];
const gameSkins = [
  {name:"工厂原型",desc:"象牙白外壳与橘色护边",color:"#ffac49",palette:[0xfff9e8,0xc3daea,0x142338,0x293954,0x0b1224,0xff8d1f,0xffc742,0x70879f,0x206e96,0x293d60]},
  {name:"草莓软兔",desc:"长耳、蝴蝶结与粉色手套",color:"#ff91b2",palette:[0xffe4df,0xffaace,0x662f5b,0xb65274,0x371d3b,0xff5d98,0xffc9c3,0xffb49d,0xff7797,0x99365b]},
  {name:"薄荷布丁猫",desc:"奶白猫耳与薄荷色爪垫",color:"#5decc6",palette:[0xdbffef,0x8af6dc,0x115263,0x308686,0x102838,0x16cea4,0xff9fa3,0xf0cb62,0x00ceaf,0x1d6574]},
  {name:"蜂蜜奶熊",desc:"圆耳与蜂蜜色绒爪",color:"#ffce65",palette:[0xffe2a1,0xffbf63,0x593441,0x925232,0x362636,0xf09624,0xfff3d2,0xc75c31,0xffb129,0xaa5335]},
  {name:"紫电夜翼",desc:"深紫翼片与霓虹光带",color:"#d397ff",palette:[0x382d66,0x7a50d9,0x13112a,0x241945,0x090921,0xb251fc,0x12f6ff,0x9488df,0x7448bb,0x242040]},
  {name:"熔核机甲",desc:"烈焰护甲与黑金装甲手套",color:"#ff7a55",palette:[0xb42522,0xff7221,0x261c2a,0x3f2833,0x160d21,0xff4518,0xffcf3e,0xd29c53,0xe84023,0x441c2c]},
  {name:"极光龙鳞",desc:"冰蓝龙角与银白鳞甲",color:"#7ad8ff",palette:[0x2463b2,0x58afff,0x0a2148,0x164577,0x0d152f,0x42e8fa,0xd0ffff,0xa6ddff,0x037db2,0x133c6f]}
];

function buildGear(s,t=false,gunId=0,skinId=0,showcase=false){
  let e=Go,n=Math.PI,i=Math.cos,r=Math.sin,o=P=>Math.max(0,Math.min(1,P)),a=P=>(P=o(P),P*P*(3-2*P)),l=(P,nt,ft=0,
  pt=0,Mt=0)=>(P.add(nt),nt.position.set(ft,pt,Mt),nt),c=(P,...nt)=>l(P,new e.Group,...nt),h=c(s),u=c(h),f=c(u,0,
  0,-367);
  h.scale.setScalar(.001);
  let [d,m,g,x,p,y,_,S,R,A]=gameSkins[skinId].palette,w=new e.MeshStandardMaterial({vertexColors:!0,
  roughness:.36,metalness:.09}),F=P=>new e.MeshBasicMaterial({color:P,toneMapped:!1}),v=F(6815738),b=F(16056319),
  O=F(16730486),z=new e.MeshStandardMaterial({color:16740523,metalness:.06,roughness:.32});
  function V(P,nt,ft,...pt){
    let Mt=l(P,new e.Mesh(nt,typeof ft=="number"?w:ft),...pt);
    return typeof ft=="number"&&(Mt.userData.paint=ft),Mt
  }
  let M=(P,nt,ft,pt,Mt,yt,At,It,Ot=0,Ut=1)=>V(P,Ot&&(!t||Ot>=12)?new Mc(yt,At,It,t?1:Ut,Ot):new e.BoxGeometry(yt,
  At,It),nt,ft,pt,Mt),I=(P,nt,ft,pt,Mt,yt,At,It)=>{
    let Ot=V(P,new e.SphereGeometry(1,t?9:16,t?6:10),nt,ft,pt,Mt);
    return Ot.scale.set(yt,At,It),Ot
  },C=(P,nt,ft,pt,Mt,yt,At,It=yt,Ot=32)=>V(P,new e.CylinderGeometry(yt,It,At,t?Math.min(Ot,Ot>=32?14:10):Ot).rotateX(n/2),
  nt,ft,pt,Mt),U=(P,nt,ft,pt,Mt,yt,At)=>V(P,new e.TorusGeometry(yt,At,t?4:7,t?14:32),nt,ft,pt,Mt),G=(P,nt,ft,pt,Mt=16)=>V(P,
  new e.TubeGeometry(new e.CatmullRomCurve3(pt.map(yt=>new e.Vector3(...yt))),t?8:Mt,ft,t?6:9,!1),nt);
  function B(P){
    P.updateMatrixWorld(!0);
    let nt=P.matrixWorld.clone().invert(),ft=new Map;
    return P.traverse(pt=>{
      if(!pt.isMesh)return;
      let Mt=pt.geometry.index?pt.geometry.toNonIndexed():pt.geometry;
      if(Mt.applyMatrix4(new e.Matrix4().multiplyMatrices(nt,pt.matrixWorld)),Mt.deleteAttribute("uv"),pt.material===w){
        let yt=new e.Color(pt.userData.paint),At=new Float32Array(Mt.attributes.position.count*3);
        for(let It=0;
        It<At.length;
        It+=3)yt.toArray(At,It);
        Mt.setAttribute("color",new e.BufferAttribute(At,3))
      }
      ft.has(pt.material)||ft.set(pt.material,[]),ft.get(pt.material).push(Mt)
    }),P.clear(),ft.forEach((pt,Mt)=>P.add(new e.Mesh(Ff(pt,!1),Mt))),P
  }
  const gun=gameGuns[gunId],skin=gameSkins[skinId],tone=Number("0x"+gun.color.slice(1));
  let glow=F(tone),blink=F(skin.palette[6]);
  let D=c(u),front=c(D),magic=c(u);
  const muzzle=[367,335,424,418,405,622][gunId];
  f.position.z=-muzzle;
  const tip=(par,mat,px,py,pz,rad,len,sides=6)=>V(par,new e.CylinderGeometry(0,rad,len,sides),mat,px,py,pz);
  const diamond=(par,mat,px,py,pz,sx,sy,sz)=>{
    const gem=V(par,new e.OctahedronGeometry(1),mat,px,py,pz);gem.scale.set(sx,sy,sz);return gem
  };
  const shared=(len,rad)=>{
    C(front,g,0,0,-162-len*.5,rad,len,rad,16);
    C(front,y,0,0,-165-len,rad+5,15,rad+9,16);
    U(front,glow,0,0,-178-len,rad-1,5);
  };
  if(gunId===0){

  I(D,v,0,0,-314,46,46,50),C(D,g,0,0,-314,53,13),U(D,y,0,0,-317,51,6),U(D,m,0,0,-307,50,4),C(D,x,0,0,-239,43,140);
  for(let P=0;
  P<4;
  P++){
    let nt=-291+P*26;
    U(D,v,0,0,nt,46+P*2.6,8),U(D,b,0,0,nt,52+P*2.6,1.6),U(D,g,0,0,nt+12,46+P*2.5,5)
  }
  for(let P of[-1,1]){
    let nt=c(D,P*49,-17,-256);
    nt.rotation.z=-P*.28,M(nt,g,P*8,0,0,20,33,128,9),M(nt,y,P*13,2,1,16,29,130,8,2),M(nt,_,P*13,14,3,10,6,96,3);
    for(let ft of[-1,1])C(nt,x,P*21,1,48*ft,5,3,5,8).rotation.y=n/2
  }
    U(magic,glow,0,0,-322,54,2);
  }else if(gunId===1){
    shared(42,56);
    C(front,d,0,0,-239,70,47,56);
    U(front,y,0,0,-256,69,9);U(front,glow,0,0,-265,67,6);
    I(front,glow,0,0,-266,64,64,69);
    for(let [xx,yy,zz,rr] of [[-33,64,-267,25],[35,72,-276,34],[-60,28,-240,24],[4,98,-251,17],[-75,-2,-283,15],[74,36,-274,14]]){
      I(magic,glow,xx,yy,zz,rr,rr,rr);I(magic,b,xx-rr*.56,yy+rr*.43,zz+rr*.42,rr*.34,rr*.3,rr*.28)
    }
    for(let side of [-1,1]){
      C(front,y,side*68,0,-229,13,28,15,10).rotation.y=n/2;
      I(front,_,side*78,0,-229,11,11,11)
    }
  }else if(gunId===2){
    shared(65,44);
    I(front,glow,0,0,-235,29,29,36);
    for(let side of [-1,1]){
      let prong=c(front,side*57,20,-259);prong.rotation.set(.17,side*-.06,side*.42);
      M(prong,g,0,0,-26,32,52,204,13);M(prong,d,0,0,-41,34,47,163,12);
      M(prong,y,0,22,-50,25,17,123,7);
      for(let zz of [-97,-68,-39,-10])M(prong,x,0,32,zz,27,6,14,2).rotation.x=-.3;
      M(prong,x,0,0,-123,36,47,29,9);M(prong,glow,0,0,-139,28,40,15,6);
      diamond(prong,glow,0,0,-157,16,21,28);M(prong,glow,side*18,0,-51,3,9,151,1);
      M(prong,glow,0,9,-57,6,48,182,2).rotation.z=.09;
      M(front,m,side*48,19,-215,91,39,33,12).rotation.z=side*.2;
      for(let k=0;k<2;k++)M(front,y,side*70,32+16*k,-202,19,14,74,6).rotation.x=.3
    }
    G(magic,glow,5,[[-65,45,-403],[-35,58,-395],[4,49,-419],[-6,33,-399],[34,42,-390],[65,45,-403]],8)
  }else if(gunId===3){
    shared(49,50);C(front,d,0,0,-205,64,14,46,16);U(front,y,0,0,-211,59,8);
    let planet=magic;planet.position.set(0,19,-321);planet.rotation.z=.53;
    I(planet,glow,0,0,0,61,61,61);
    I(planet,b,-38,28,32,13,9,14);
    for(let rr of [84,98,117]){
      let ring=U(planet,rr===84?d:rr===98?glow:y,0,0,0,rr,rr===84?11:4);
      ring.rotation.x=1.13
    }
    for(let side of [-1,1]){
      let brace=c(front,side*73,13,-245);brace.rotation.x=.29;
      M(brace,x,0,0,0,22,39,162,9);M(brace,m,side*8,5,-7,17,34,146,8);
      M(brace,glow,side*17,9,-17,4,8,116,3);C(brace,y,0,0,-82,20,25,21,10);I(brace,glow,0,0,-100,15,15,17);
      I(planet,_,side*110,side*14,side*25,15,15,15)
    }
  }else if(gunId===4){
    shared(90,50);
    C(front,d,0,0,-258,59,37,54,6);C(front,glow,0,0,-283,51,28,50,6);
    C(front,g,0,0,-297,56,13,56,6);diamond(front,glow,0,0,-318,56,56,96);
    for(let jx=0;jx<6;jx++){
      let petal=c(magic,0,0,-257);petal.rotation.z=jx*n/3;
      M(petal,x,0,57,0,23,18,133,6);
      M(petal,y,0,67,-16,16,13,125,5).rotation.x=.24;
      diamond(petal,m,0,75,-42,17,23,84).rotation.x=.28;
      diamond(petal,glow,0,86,-46,10,14,72).rotation.x=.25;
      diamond(petal,glow,0,81,18,7,13,33).rotation.x=.25;
      M(petal,b,0,97,-35,3,3,69,1).rotation.x=.28
    }
  }else{
    shared(397,28);
    C(front,x,0,0,-294,46,191,42,10);
    for(let phase of [-1,1]){
      M(front,d,phase*39,0,-342,20,49,316,9);M(front,glow,phase*51,1,-339,6,10,302,3);
      M(front,y,phase*34,25,-338,14,12,285,5);
      M(front,_,phase*28,31,-240,11,14,80,5);
      M(front,g,phase*39,19,-496,25,37,87,6).rotation.x=-.18;
      M(front,glow,phase*37,34,-489,12,14,84,3).rotation.x=-.18;
    }
    for(let step=0;step<6;step++)U(front,step%2?x:y,0,0,-479+step*27,40,5);
    C(front,d,0,0,-550,41,85,37,10);C(front,x,0,0,-588,41,32,43,10);
    C(front,glow,0,0,-608,32,14,32,10);C(front,y,0,0,-619,39,10,39,10);
    diamond(front,b,0,0,-625,19,19,14);
    let eye=c(D,0,108,-190);
    for(let zz of [37,111])M(eye,g,0,-42,zz,38,81,31,9);
    C(eye,x,0,0,-13,29,316,29,12);C(eye,m,0,0,20,36,182,33,12);
    for(let zz of [-130,130]){
      C(eye,g,0,0,zz,43,55,44,12);C(eye,y,0,0,zz,46,30,46,12);
      U(eye,glow,0,0,zz+21,41,5)
    }
    C(eye,g,0,0,157,42,8,42,16);C(eye,glow,0,0,162,34,7,34,16);
    I(eye,b,-14,13,166,8,8,5);M(eye,_,0,40,-63,34,12,44,4);
    for(let side of [-1,1]){
      for(let k=0;k<3;k++)diamond(magic,k%2?b:glow,side*(24+11*k),116+12*k,-128-33*k,4,9,4);
    }
    M(eye,g,-32,0,-23,24,38,48,9);M(eye,glow,-45,0,-20,3,10,31,1);
  }
  B(magic);
  C(D,p,0,0,-183,70,22),U(D,v,0,0,-192,65,3),U(D,x,0,0,-171,68,6),C(D,S,0,0,-165,72,10),C(D,g,0,0,-45,74,240),M(D,
  x,0,-6,-53,168,156,214,52,3),M(D,m,0,0,-132,165,163,55,24,2),M(D,d,0,2,-126,167,164,48,18,3),M(D,g,0,1,-93,169,
  163,19,9,2),M(D,d,0,3,-17,173,164,141,48,3),M(D,m,0,-4,42,174,152,45,21,2),M(D,x,0,-4,57,164,142,25,12,2),M(D,y,
  0,-11,66,156,133,24,12,2),M(D,g,0,72,-43,58,30,134,13,2),M(D,y,0,87,-42,47,13,131,6);
  for(let P=0;
  P<5;
  P++)M(D,p,0,94,-77+P*16,31,2,7,1);
  for(let P of[-1,1]){
    let nt=c(D,P*82,9,-18);
    M(nt,g,0,0,0,14,55,116,7,2),M(nt,x,P*5,0,0,7,44,107,3);
    for(let pt=0;
    pt<4;
    pt++)M(nt,pt===0?v:m,P*9,0,-39+pt*15,3,27,7,1).rotation.x=.35;
    C(nt,S,P*9,0,36,13,6,13,8).rotation.y=n/2,C(nt,p,P*13,0,36,7,3,7,6).rotation.y=n/2,M(nt,y,0,-38,-6,22,15,155,7);
    let ft=c(D,P*56,77,-20);
    ft.rotation.z=-P*.64,M(ft,g,0,2,0,21,12,86,5),M(ft,v,0,8,0,9,3,70,1);
    for(let pt of[-55,54])C(ft,S,0,7,pt,5.5,5,6,8).rotation.x=-n/2
  }
  let H=c(D,-17,23,89);
  H.rotation.set(-.3,-.315,0,"YXZ"),C(H,x,0,0,-5,69,43,73,48),U(H,p,0,0,9,64,7),C(H,d,0,0,16,63,10,65,48),U(H,S,0,
  0,20,58,3),C(H,g,0,0,22,57,6,58,48),U(H,p,0,0,24,54,3);
  for(let P=0;
  P<4;
  P++){
    let nt=(P+.5)*n*.5;
    C(H,x,60*i(nt),60*r(nt),21,3,3,3,8)
  }
  if(skinId>0){
    const pet=skinId<4;
    for(let sign of [-1,1]){
      let ear=c(H,sign*(skinId===1?34:48),43,-24);ear.rotation.z=-sign*(skinId===1?.21:.47);
      if(skinId===1){
        M(ear,d,0,31,1,30,88,23,14,3);M(ear,y,0,35,12,16,64,6,8,2);
        I(ear,m,0,8,-2,22,19,14)
      }else if(skinId===2){
        tip(ear,d,0,23,0,34,65,5);tip(ear,_,0,22,13,18,38,5);
        for(let whisker=0;whisker<3;whisker++)M(H,_,sign*69,-5-whisker*8,9,35+whisker*4,3,3,1).rotation.z=sign*(.16-.15*whisker)
      }else if(skinId===3){
        C(ear,y,0,16,1,31,29,26);U(ear,d,0,16,12,24,7);
        C(ear,_,0,16,14,19,6);I(ear,m,0,15,16,15,14,6)
      }else if(skinId===4){
        for(let k=0;k<3;k++){
          let wing=c(ear,sign*(3+14*k),13-k*7,-1-k*7);wing.rotation.z=-sign*(.05+.32*k);
          diamond(wing,y,0,14,0,17,51-7*k,17);diamond(wing,blink,0,20,10,6,34-5*k,7)
        }
      }else if(skinId===5){
        M(ear,g,2,5,-3,42,69,38,7);M(ear,y,0,4,2,34,65,39,8);
        for(let k=0;k<3;k++)M(ear,blink,0,19-14*k,22,26,6,5,1).rotation.z=-sign*.3;
        C(H,x,sign*63,-12,4,18,26,18,6);C(H,blink,sign*63,-12,18,12,6,12,6);
        M(H,g,sign*41,-43,6,65,21,23,6).rotation.z=sign*.42
      }else{
        let horn=c(ear,0,20,-10);horn.rotation.z=sign*.19;
        tip(horn,_,0,16,0,21,77);tip(horn,m,sign*11,4,-5,12,53).rotation.z=-sign*.54;
        U(horn,y,0,-9,0,20,6).rotation.x=n/2;
        for(let k=0;k<3;k++)diamond(H,k%2?m:_,sign*(65+k*9),7-k*15,-14,16,23,10).rotation.z=-sign*1.1
      }
      let plate=c(D,sign*93,8,-20);plate.rotation.y=n/2*sign;
      M(plate,g,0,0,0,112,61,10,4);M(plate,y,0,0,6,101,53,6,3);
      if(pet){
        for(let paw=-1;paw<=1;paw++)I(plate,d,paw*13,12-Math.abs(paw)*4,9,5.5,7,5);
        I(plate,d,0,-7,11,15,11,6);
        for(let stripe of [-1,1])M(plate,m,stripe*33,1,9,7,34,3,1).rotation.z=stripe*.23
      }else{
        for(let k=-2;k<=2;k++)M(plate,k%2?g:blink,k*17,0,10,8,35-5*Math.abs(k),4,1).rotation.z=.38
      }
    }
    if(skinId===1){
      let bow=c(H,49,46,15);bow.rotation.z=-.35;
      for(let sign of [-1,1])I(bow,y,sign*14,0,0,13,15,10);
      I(bow,_,0,0,6,10,10,11)
    }
    if(skinId===2||skinId===3){
      I(H,skinId===2?S:y,0,-57,16,14,14,10);M(H,g,0,-60,25,10,3,2,1)
    }
  }
  let et=document.createElement("canvas");
  et.width=et.height=192;
  let W=et.getContext("2d"),rt=new e.CanvasTexture(et);
  rt.colorSpace=e.SRGBColorSpace;
  let Q=new e.Mesh(new e.CircleGeometry(51,48),new e.MeshBasicMaterial({map:rt,toneMapped:!1})),gt=c(u,-17,23,89);
  gt.rotation.copy(H.rotation),l(gt,Q,0,0,25.6);
  let _t=-1;
  function tt(P){
    let nt=Math.round(o(P)*100);
    if(_t===nt)return;
    _t=nt;
    const gleam=nt>24?gun.color:"#ff6745";
    let fill=W.createLinearGradient(0,0,0,180);
    fill.addColorStop(0,skinId===0?"#163750":"#"+x.toString(16).padStart(6,"0"));
    fill.addColorStop(1,"#081025");
    W.fillStyle=fill;W.fillRect(0,0,192,192);
    for(let pt=0;pt<24;pt++){
      let angle=n*(.72+pt*.066);
      W.strokeStyle=nt>pt*100/24?gleam:"#354661";
      W.lineWidth=12;W.beginPath();W.arc(96,96,81,angle,angle+.146);W.stroke()
    }
    W.textAlign="center";W.fillStyle="#ffffff";
    if(skinId===0){
      W.font="900 62px Arial,sans-serif";W.fillText(String(nt),96,114);
      W.fillStyle=gleam;W.font="bold 19px Arial,sans-serif";W.fillText("P W R",96,150);
      W.fillStyle=skin.color;W.beginPath();W.moveTo(94,32);W.lineTo(84,50);W.lineTo(95,50);W.lineTo(91,62);W.lineTo(109,43);W.lineTo(99,43);W.lineTo(106,32);W.fill()
    }else{
      for(let sign of [-1,1]){
        W.fillStyle=gleam;W.beginPath();
        if(skinId<4){
          W.roundRect(96+sign*29-8,55,16,29,8);W.fill();
          W.fillStyle=skinId===2?"#ff9b94":"#ff8db5";W.beginPath();W.ellipse(96+sign*43,90,10,5,0,0,n*2);W.fill();
          W.lineWidth=5;W.lineCap="round";W.strokeStyle="#ffffff";W.beginPath();W.arc(96+sign*8,86,8,0,n);W.stroke()
        }else{
          W.moveTo(96+sign*6,82);W.lineTo(96+sign*52,52);W.lineTo(96+sign*44,80);W.lineTo(96+sign*12,91);W.fill()
        }
      }
      W.font="900 42px Arial,sans-serif";W.fillStyle="#ffffff";W.fillText(String(nt),96,144)
    }
    rt.needsUpdate=!0
  }
  function Et(P){
    C(P,x,0,0,142,59,249,44,16),C(P,R,0,0,145,64,182,54,16);
    for(let nt of[65,81,192])U(P,nt===81?m:g,0,0,nt,nt===192?61:54,5);
    for(let nt of[-1,1])M(P,x,nt*38,46,136,8,10,101,4).rotation.z=-.65*nt;
    C(P,y,0,0,49,59,22,55,20),U(P,g,0,0,35,51,6),M(P,A,0,0,-19,92,68,127,27,2),M(P,x,0,32,-22,77,15,67,7),M(P,R,0,41,
    -22,61,6,43,3),M(P,m,0,45,-22,32,2,7,1),M(P,m,0,45,-22,7,2,30,1)
    if(skinId>0&&skinId<=3){
      I(P,y,0,46,-29,21,5,16);
      for(let dot=-1;dot<=1;dot++)I(P,d,16*dot,45,-52+Math.abs(dot)*6,6,5,7);
      U(P,d,0,0,72,58,7)
    }else if(skinId>3){
      for(let seg=0;seg<3;seg++){
        M(P,g,0,52,87+seg*33,63,12,24,4).rotation.x=-.13;
        M(P,blink,0,59,87+seg*33,47,3,6,1).rotation.x=-.13
      }
    }
  }
  if(!showcase){
  let Rt=c(D,-76,-82,-120);
  Rt.rotation.set(.36,-.54,1.05,"YXZ"),Et(Rt);
  let St=c(D,-102,-34,-98);
  St.rotation.set(.38,-.23,.32),M(St,x,0,0,0,41,42,94,18,2),M(St,R,-12,3,3,26,31,63,12),M(St,A,0,3,-36,38,44,47,17,
  2);
  for(let P=0;
  P<4;
  P++)M(D,A,25,-84,-176+28*P,82,41,29,14).rotation.z=.18;
  M(D,A,15,-92,44,112,80,86,34,2);
  let k=c(D,43,-123,89);
  k.rotation.set(.72,-.36,-.44),Et(k)
  }
  if(showcase){
    M(D,g,0,-87,27,77,110,69,20,2).rotation.x=-.2;
    M(D,y,0,-118,35,79,19,73,5);
    M(D,x,0,-135,38,83,20,78,8)
  }
  B(D);
  let xt=c(u,0,0,-muzzle),J=new e.MeshBasicMaterial({color:tone,transparent:!0,depthWrite:!1,toneMapped:!1,blending:e.AdditiveBlending});
  U(xt,J,0,0,0,54,4),I(xt,J,0,0,-12,58,59,52);
  function dispose(){
    let used=new Set();
    h.traverse(obj=>{
      if(!obj.isMesh)return;
      for(let res of [obj.geometry,obj.material.map,obj.material]){
        if(res&&!used.has(res)){used.add(res);res.dispose()}
      }
    });
    h.removeFromParent()
  }
  xt.removeFromParent();tt(1);v.color.setHex(tone);
  u.rotation.set(.21,.98,.27,"YXZ");
  h.userData.pose=function(time){
    if(gunId===0)magic.position.z=-4*r(time*3);
    if(gunId===1){magic.position.y=5*r(time*3);magic.rotation.z=.07*r(time*3)}
    if(gunId===2){magic.position.y=3*r(time*34);magic.rotation.z=.07*i(time*21)}
    if(gunId===3){magic.rotation.z=.53+.48*r(time*1.43);magic.position.y=19+4*i(time*2)}
    if(gunId===4)magic.rotation.z=time*.48;
    if(gunId===5)magic.position.y=4*i(time*2.65);
    glow.color.setHex(tone).multiplyScalar(.94+.06*i(time*3));
  };
  h.userData.pose(0);
  return h;
}
const actionSkills=[
 {name:"折光斗篷",color:"#87e6ff",cd:28,span:4.5,desc:"短暂隐身，立即甩开追兵。开火会提前解除隐身。",icon:"M12 3 3 7v5q0 6 9 10 9-4 9-10V7ZM8 12l3 3 5-6"},
 {name:"风驰电掣",color:"#ffce4b",cd:22,span:5,desc:"补满体力，移速提升 40%，疾跑不消耗体力。",icon:"M14 2 4 14h7l-1 8 10-13h-7z"},
 {name:"静音软垫",color:"#89f9bf",cd:20,span:9,desc:"跑动也不会发出脚步声。小心激光和敌人的视线。",icon:"M12 5 7 9H3v6h4l5 4zM16 9l6 6m-6 0 6-6"},
 {name:"停机脉冲",color:"#df9cff",cd:32,span:0,desc:"让 7 米内的普通椅停机 3 秒。对首领持续 1.5 秒，无法穿墙。",icon:"M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6M7 7q-5 5 0 10m10-10q5 5 0 10M4 4q-8 8 0 16M20 4q8 8 0 16"},
 {name:"能量补给",color:"#ff9972",cd:25,span:0,desc:"立即补满干扰枪电量和体力，并重置声波诱饵。",icon:"M7 3h10v18H7zM10 1h4m-2 6-2 5h4l-2 5"},
 {name:"闪速解码",color:"#64f3e2",cd:21,span:9,desc:"解除联锁的速度提高到 3 倍。解锁完成仍会引来附近的椅子。",icon:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0m-4 4v3m-2 0h4"}
];
const localMinis=[
  {name:"发条仓鼠",role:"工厂 · 报信",reach:1.62,speed:3.2,view:11.6,tick:.99,color:"#ff9eac",ability:"发条响起后蹲下或跑出粉圈，避免冲压声波引来附近的椅子。"},
  {name:"雪泡海獭",role:"冷库 · 冰泡",reach:1.68,speed:3.2,view:11.8,tick:1,color:"#71edff",ability:"脚下出现冰泡时走出蓝圈或蹲下。冰轨上的冰泡更大，命中会短暂减速。"},
  {name:"焦糖虎崽",role:"铸造厂 · 火花",reach:1.76,speed:3.2,view:11.4,tick:1.04,color:"#ffad61",ability:"吸收炉热后洒下火花。离开橙圈或站进冷却区能保住体力。"},
  {name:"星铃水母",role:"中转站 · 跃迁",reach:1.7,speed:3.2,view:12.3,tick:1.02,color:"#d8acff",ability:"会从侧面的紫色星环跳出。远离星环、打断蓄力或绕到墙后就能阻止它。"}
];

const miniatureSeatLibrary=new Map();
function makeMiniChair(type,soft=false){
  const key=2*type+Number(soft),index=type-16;
  const hamster=index===0,otter=index===1,tiger=index===2,jelly=index===3;
  if(!miniatureSeatLibrary.has(key)){
    const [coat,dark,light,trim,accent,shine]=[
      [0xffb06b,0x9c4357,0xfff1d8,0xff7299,0x67cca4,0xffec79],
      [0x75caee,0x2465a5,0xe6feff,0xa0f1fe,0x14aea9,0x95fff0],
      [0xff862d,0x793443,0xffe6ac,0xff6063,0xffb53b,0xffe66a],
      [0xab84ff,0x593fa8,0xf9ddff,0xff9fdf,0x6ae3f8,0xb1fff9],
    ][index];
    const ink=0x311f38,white=0xfffaff,berry=0xff779f,brass=0xffbd42,PI=Math.PI,half=PI/2;
    const root=new kt.Group,parts=[];
    const group=(name,parent=root,x=0,y=0,z=0)=>{
      let node=new kt.Group;node.name=name;node.position.set(x,y,z);parent.add(node);
      let layer=new We(node);parts.push(layer);return layer
    };
    // Superellipsoids give the upholstered pieces continuous piping and rounded seams.
    const puff=(b,c,x,y,z,w,h,d,power=.75,rz=0,lit=false,rx=0,ry=0)=>{
      let large=Math.max(w,h,d)>.4;
      let mesh=new kt.SphereGeometry(1,soft?(large?12:8):(large?24:14),soft?(large?8:5):(large?16:9));
      if(power!==1){
        const pos=mesh.attributes.position.array,norm=mesh.attributes.normal.array;
        for(let i=0;i<pos.length;i++){
          const f=Math.abs(pos[i]),s=Math.sign(pos[i]);
          pos[i]=s*Math.pow(f,power);norm[i]=s*Math.pow(f,2-power)
        }
        mesh.normalizeNormals()
      }
      mesh.scale(w/2,h/2,d/2);b.add(mesh,c,x,y,z,rx,ry,rz,lit)
    };
    function pipe(b,c,r,points,lit=false){
      const geo=new kt.TubeGeometry(new kt.CatmullRomCurve3(points.map(p=>new kt.Vector3(...p))),soft?7:14,r,soft?4:7,false);
      b.add(geo,c,0,0,0,0,0,0,lit)
    }
    function ring(b,c,x,y,z,r,t,tilt=0,lit=false){
      b.add(new kt.TorusGeometry(r,t,soft?5:9,soft?18:36),c,x,y,z,tilt,0,0,lit)
    }
    function spark(b,c,x,y,z,r,arms=5,rotation=0){
      const points=[];
      for(let j=0;j<arms*2;j++){
        let a=j*PI/arms+rotation,span=j%2?r*.52:r;
        points.push(new kt.Vector2(Math.sin(a)*span,Math.cos(a)*span))
      }
      const geo=new kt.ExtrudeGeometry(new kt.Shape(points),{depth:.018,bevelEnabled:!soft,bevelThickness:.007,bevelSize:.006,bevelSegments:1});
      geo.setIndex(Array.from({length:geo.attributes.position.count},(_,k)=>k));
      b.add(geo,c,x,y,z,0,0,0,true)
    }
    const cushion=group("sofa"),head=group("face",cushion.par,0,1.205,-.27);
    const eyes=group("glances",head.par,0,.026,0),tired=group("rest",head.par,0,.026,0);
    const crest=group("crest",head.par,0,.337,-.019);
    const sides=[-1,1];
    // Floating chassis with inset lights and a plush, contrasting seat.
    puff(cushion,dark,0,.169,.025,1.225,.21,.986,.46);
    puff(cushion,shine,0,.208,.023,1.296,.096,1.03,.42,0,true);
    puff(cushion,coat,0,.32,.03,1.4,.244,1.135,.49);
    puff(cushion,dark,0,.38,.195,1.005,.124,.864,.52);
    puff(cushion,light,0,.457,.194,1.016,.207,.91,.58);
    puff(cushion,coat,0,.677,-.343,1.227,.899,.464,.63,0,false,-.12);
    puff(cushion,light,0,.725,-.146,.924,.565,.259,.76,0,false,-.095);
    puff(cushion,dark,0,.301,.604,.37,.119,.055,.51);
    for(let j=-1;j<=1;j++)puff(cushion,shine,j*.088,.305,.637,.053,.045,.02,1,0,true);
    for(const k of sides){
      const arm=group(k>0?"pawR":"pawL",cushion.par,.562*k,.546,-.052);
      puff(arm,coat,0,0,.113,.39,.429,.955,.59,0,false,.063);
      puff(arm,trim,0,.139,.106,.399,.23,1.003,.62,0,false,.04);
      puff(arm,light,0,.199,.092,.38,.165,.947,.64,0,false,.04);
      puff(arm,light,.015*k,.042,.543,.354,.327,.18,.83);
      if(jelly){
        spark(arm,0xffc748,0,.047,.642,.125,5,k*.22)
      }else{
        puff(arm,tiger?dark:trim,0,.004,.642,.135,.092,.034,.9);
        for(let j=-1;j<=1;j++)puff(arm,tiger?dark:trim,.073*j,.086+(j?0:.029),.629,.059,.064,.037,1,-j*.26);
      }
      arm.cyl(dark,.191*k,-.018,.24,.114,.039,"x",false,soft?10:20);
      arm.cyl(accent,.214*k,-.018,.24,.087,.028,"x",false,soft?10:20);
      arm.cyl(shine,.231*k,-.018,.24,.043,.023,"x",true,soft?8:16);
      for(let j=-1;j<=1;j++)puff(arm,tiger?dark:accent,.191*k,-.033,-.053+.052*j,.023,.098,.022,.64,-.08,false,.26);
      if(tiger)for(let j=0;j<3;j++)puff(arm,dark,.016*k,.275,.292-.156*j,.223,.032,.043,.89,0,false,.029,.17*k);
      if(hamster||tiger)puff(cushion,light,.361*k,.178,.496,.264,.179,.241,.78);
      if(otter)puff(cushion,trim,.404*k,.148,.485,.282,.132,.374,.76,-.15*k);
    }
    // A tufted back, with a themed inset detail visible when a chair turns away.
    puff(cushion,dark,0,.693,-.582,.695,.427,.103,.5);
    puff(cushion,accent,0,.701,-.611,.61,.357,.094,.51);
    for(const k of sides)for(let j=-1;j<=1;j++)puff(cushion,dark,k*.189,.705+j*.059,-.658,.106,.022,.019,.69);
    if(hamster||jelly)spark(cushion,shine,0,.705,-.674,.119,jelly?5:6);
    else if(otter)for(let j=0;j<3;j++)puff(cushion,white,0,.699,-.675,.033,.224,.028,.61,j*PI/3,true);
    else puff(cushion,0xffe44c,0,.685,-.677,.143,.198,.088,.9,-.17,true);

    // Soft cheeks, two glints in each eye, and separate blink and sleep poses.
    puff(head,coat,0,0,0,jelly?1.326:1.258,jelly?.614:.676,.647,jelly?.88:.79);
    if(otter)puff(head,light,0,-.022,.195,1.11,.531,.291,.83);
    if(jelly)puff(head,dark,0,-.024,.166,1.087,.503,.345,.65);
    if(tiger)puff(head,light,0,-.112,.118,1.23,.444,.439,.9);
    const faceZ=otter?.352:jelly?.352:tiger?.338:.323;
    for(const k of sides){
      if(!jelly){
        puff(head,light,.28*k,-.112,.189,hamster?.636:.54,hamster?.412:.353,.302,.93);
        const earX=otter?.578:tiger?.482:.503,earY=otter?.166:tiger?.265:.293;
        const rad=otter?.253:tiger?.349:.391;
        puff(head,tiger?dark:coat,k*earX,earY,-.032,rad,rad,.219,.83,-.31*k);
        puff(head,hamster?berry:light,k*earX,earY,.056,rad*.69,rad*.7,.105,.98);
        if(tiger)puff(head,trim,k*earX,earY,.096,rad*.41,rad*.427,.071,.95);
      }
      const x=k*(otter?.226:.247);
      puff(eyes,jelly?shine:ink,x,0,faceZ,.133,.172,.074,.89,-k*.069,true);
      puff(eyes,jelly?0x98ceff:0x864657,x,-.046,faceZ+.034,.083,.036,.012,1,0,true);
      puff(eyes,white,x-.016,.036,faceZ+.036,.049,.046,.023,.95,0,true);
      puff(eyes,white,x+.025,-.012,faceZ+.039,.019,.02,.011,1,0,true);
      puff(tired,jelly?shine:ink,x,0,faceZ+.022,.121,.028,.025,.86,k*.087,true);
      puff(head,berry,.369*k,-.064,faceZ+(hamster?.01:-.018),.164,.073,.043,1,.037*k,true);
      for(let j=0;j<2;j++)puff(head,0xffc4b9,.368*k+j*.035-.015,-.063,faceZ+(hamster?.033:.007),.011,.032,.009,.93,-.35,true);
      if(!jelly){
        puff(head,light,.064*k,-.085,.32,.174,.122,.093,1);
        if(otter||tiger)for(let j=0;j<2;j++)puff(head,dark,(.135+j*.049)*k,-.094-j*.026,.354-.008*j,.021,.019,.019,1,0,true)
      }
      pipe(head,jelly?light:ink,.011,[[0,-.074,.379],[k*.033,-.101,.379],[k*.075,-.099,.376],[k*.09,-.079,.371]],true);
    }
    if(!jelly){
      puff(head,hamster?0xd84a78:ink,0,-.047,.373,otter?.127:.084,otter?.074:.059,.052,.78,0,true);
      puff(head,white,-.014,-.035,.405,.026,.014,.009,.74,0,true)
    }
    if(hamster){
      for(const k of sides){
        puff(head,white,k*.022,-.132,.35,.042,.068,.035,.56,0,true);
        puff(head,accent,k*.105,-.293,.28,.234,.166,.129,.67,-k*.163);
        puff(head,dark,k*.105,-.288,.348,.082,.017,.017,.72,-k*.23);
        ring(crest,brass,k*.088,.131,0,.081,.027);
        puff(head,light,k*.229,.183,.302,.114,.047,.036,.93,k*.17);
      }
      puff(head,shine,0,-.294,.349,.106,.116,.081,.81);
      puff(head,light,0,.149,.316,.113,.349,.041,.81);
      crest.cyl(brass,0,.046,0,.026,.154);
      crest.cyl(dark,0,-.007,0,.091,.036);
      crest.cyl(brass,0,.012,0,.073,.039);
    }else if(otter){
      puff(head,accent,0,-.289,-.021,1.062,.181,.569,.54);
      puff(head,trim,.223,-.381,.194,.174,.314,.101,.5,-.3);
      for(let j=0;j<2;j++)puff(head,light,.197-.018*j,-.417-.051*j,.25,.166,.024,.022,.59,-.3);
      for(const k of sides)for(let j=0;j<3;j++){
        pipe(head,dark,.009,[[.36*k,-.11-.039*j,.304],[.505*k,-.135-.043*j,.283],[.611*k,-.117-.045*j,.241]])
      }
      puff(crest,accent,0,-.035,0,.866,.145,.535,.52);
      puff(crest,trim,0,.024,0,.729,.227,.478,.9);
      puff(crest,white,.012,.162,0,.186,.186,.186,1);
      for(let j=0;j<3;j++)puff(crest,white,0,.036,.249,.028,.169,.034,.73,j*PI/3,true);
      for(let j=0;j<3;j++)puff(crest,white,-.141-j*.067,.045-j*.014,.225-j*.025,.025,.071,.025,.71,.33);
    }else if(tiger){
      for(const k of sides){
        for(let j=0;j<2;j++)puff(head,dark,.541*k,.11-.1*j,.197,.206,.047,.044,.82,-k*(.26-j*.3),false,0,k*.59);
        puff(head,dark,.112*k,.222,.244,.067,.157,.086,.87,.12*k,false,-.7);
        puff(head,dark,.245*k,.175,.281,.096,.046,.031,.8,.17*k,true);
        puff(head,trim,k*.118,-.288,.267,.262,.142,.11,.64,k*.275);
      }
      puff(head,dark,0,.221,.26,.068,.23,.083,.73,0,false,-.68);
      puff(head,dark,0,.234,.255,.221,.048,.089,.75);
      puff(head,brass,0,-.299,.326,.157,.17,.092,.91);
      spark(head,shine,0,-.298,.38,.063,4);
      for(const k of sides)puff(crest,trim,k*.093,.036,0,.136,.189,.139,.9,-k*.61);
      puff(crest,0xff5255,0,.075,-.002,.175,.293,.164,.91,-.23);
      puff(crest,brass,0,.058,.071,.178,.197,.093,.95,.32);
      puff(crest,shine,0,.026,.124,.106,.106,.051,.96,0,true);
    }else{
      puff(crest,trim,0,-.102,0,1.333,.392,.726,.9);
      puff(crest,coat,0,-.035,0,1.193,.451,.706,.88);
      ring(crest,brass,0,.008,0,.702,.023,half+.084,true);
      for(let j=-3;j<=3;j++)puff(crest,trim,j*.157,-.159+.008*j*j,.301-.009*j*j,.211,.137,.126,.91);
      spark(crest,shine,.022,.014,.376,.098,5,.22);
      puff(crest,brass,.643,.026,.289,.105,.105,.105,1,0,true);
      puff(crest,accent,-.536,.036,-.443,.149,.149,.149,1,0,true);
      for(const k of sides){
        for(let j=0;j<2;j++){
          const veil=group("veil"+k+"_"+j,head.par,k*(.521+.093*j),.159,-.04-j*.09);
          pipe(veil,j?trim:accent,.061-j*.014,[[0,0,0],[.09*k,-.212,.03],[.008*k,-.444,0],[.097*k,-.589,.114]]);
          puff(veil,j?shine:light,.097*k,-.589,.114,.119,.119,.117,.98,0,true)
        }
        spark(crest,light,k*.361,-.016,.291,.047,4,k*.14);
      }
      puff(head,accent,0,-.255,.086,.885,.125,.376,.59);
      spark(head,brass,0,-.275,.306,.12,5,0);
    }
    for(const part of parts)part.end();
    miniatureSeatLibrary.set(key,root)
  }
  const chair=miniatureSeatLibrary.get(key).clone();
  const part=name=>chair.getObjectByName(name);
  const base=part("sofa"),face=part("face"),eyes=part("glances"),rest=part("rest"),crest=part("crest");
  const paws=[part("pawL"),part("pawR")],veils=jelly?[-1,1].flatMap(k=>[part("veil"+k+"_0"),part("veil"+k+"_1")]):[];
  chair.userData.pose=(time,state="idle",wind=0,distance=0)=>{
    const asleep=state==="stun",active=state==="chase"||state==="grab",t=time*(active?6.8:3.4);
    const tilt=asleep?0:Math.sin(t),reach=Ee(wind);
    base.position.y=(asleep?-.054:.025)+tilt*(jelly?.048:.017);
    base.rotation.z=.026*tilt;
    face.rotation.z=asleep?-.137:.066*Math.sin(t*.47+index);
    face.rotation.x=asleep?.17:active?.07:-.028;
    eyes.visible=!asleep;rest.visible=asleep;
    eyes.scale.y=.08+.92*Ee((1-Math.cos(time*1.97+index))*74);
    crest.rotation.y=hamster?(asleep?0:Math.sin(t*.44)*1.16):jelly?.31*tilt:0;
    crest.rotation.z=tiger?.12*tilt:otter?.049*tilt:0;
    crest.position.y=.337+(jelly?.022*tilt:tiger?.018*tilt:0);
    paws.forEach((p,j)=>{
      p.position.y=.546+.013*tilt+.128*reach;
      p.position.z=-.052+reach*(.285+Math.min(distance,.38));
      p.rotation.x=-reach*.331+(asleep?0:.031*Math.cos(t+Math.PI*j));
      p.rotation.y=(j===0?1:-1)*.255*reach
    });
    veils.forEach((p,j)=>p.rotation.z=.131*Math.sin(t*1.1+j*.65));
  };
  chair.userData.pose(.77);
  return chair
}
// The four guardian loungers share a suspension, twin compression boots and telescoping paw massagers.
function makeGrandChair(type,soft=false){
  const G=kt,pi=Math.PI,half=pi/2,sin=Math.sin,cos=Math.cos,idx=type-20;
  const cache=makeGrandChair.models||(makeGrandChair.models=new Map()),key=type*2+Number(soft);
  if(!cache.has(key)){
    // Each court has its own enamel, dual metal trims, quilted lining and heraldic stone.
    const [shell,accent,piping,fur,belly,light,pad,eye,gold,dark,gem]=[
      [0xbc263e,0xff6548,0x743441,0xffab48,0xffe9c5,0xffd84a,0x5d2236,0x452034,0xffbf40,0x392134,0xff3145],
      [0x275ec6,0x4ee2fd,0x233667,0xd3efff,0xfafffa,0x72fcff,0x253a74,0x152757,0xccfaff,0x122152,0x03b8f5],
      [0x892033,0xff7b24,0x371936,0xfa5444,0xffc277,0xffad26,0x261631,0x48142d,0xffb544,0x1f142b,0xff341a],
      [0x5941b8,0xd182ff,0x3d277b,0xceaeff,0xfff0fd,0x5ff9ff,0x322960,0x402069,0xffd773,0x1d1756,0xf662c5]
    ][idx],ink=0x101426,ivory=0xfff4df,pink=0xff819a,snow=0xfdffff;
    const root=new G.Group(),batches=[],sides=[-1,1];
    function layer(name,parent,x=0,y=0,z=0){
      const t=new G.Group();t.name=name;t.position.set(x,y,z);(parent?.par||root).add(t);
      let b=new We(t);batches.push(b);return b;
    }
    function puff(b,c,x,y,z,w,h,d,e=.54,rx=0,ry=0,rz=0,lit=false,res=12){
      // Superellipsoids give the independently inflated seams a soft rolled edge.
      let n=soft?Math.max(8,Math.round(res*.52/4)*4):res;
      let geom=new G.SphereGeometry(1,n,Math.max(6,n*.5)),p=geom.attributes.position.array,q=geom.attributes.normal.array;
      if(e!==1)for(let i=0;i<p.length;i++){
        const t=Math.abs(p[i])<1e-7?0:p[i];
        p[i]=Math.sign(t)*Math.abs(t)**e;
        q[i]=Math.sign(t)*Math.abs(t)**(2-e);
      }
      geom.scale(w/2,h/2,d/2);geom.normalizeNormals();b.add(geom,c,x,y,z,rx,ry,rz,lit)
    }
    function egg(b,c,x,y,z,w,h,d,angle=0,lit=false,res=12){
      puff(b,c,x,y,z,w,h,d,.94,0,0,angle,lit,res)
    }
    function ring(b,c,x,y,z,r,a,rotationX=0,rotationY=0,lit=false){
      b.add(new G.TorusGeometry(r,a,soft?4:6,soft?16:28),c,x,y,z,rotationX,rotationY,0,lit);
    }
    function disc(b,c,x,y,z,r,length,axis='z',lit=false){
      b.cyl(c,x,y,z,r,length,axis,lit,soft?12:24)
    }
    function line(b,c,r,points,lit=false){
      let path=new G.CatmullRomCurve3(points.map(p=>new G.Vector3(...p)));
      b.add(new G.TubeGeometry(path,soft?6:12,r,soft?4:7),c,0,0,0,0,0,0,lit)
    }
    function cut(b,c,x,y,z,points,d=.045,lit=false,bevel=.008){
      let s=new G.Shape(points.map(p=>new G.Vector2(...p))),geo=new G.ExtrudeGeometry(s,{depth:d,steps:1,bevelEnabled:!soft&&bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1});
      if(!geo.index)geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i));
      geo.translate(0,0,-d/2);b.add(geo,c,x,y,z,0,0,0,lit)
    }
    function star(b,c,x,y,z,r,lit=false,turn=0){
      const pts=Array.from({length:10},(_,i)=>[r*(i%2?.51:1)*sin(i*pi/5+turn),r*(i%2?.51:1)*cos(i*pi/5+turn)]);
      cut(b,c,x,y,z,pts,r*.36,lit,.004)
    }
    function paw(b,c,x,y,z,r){
      egg(b,c,x,y-r*.23,z,r*1.18,r*.87,r*.25);
      for(let k of [-1,0,1])egg(b,c,x+r*k*.57,y+r*(.63-.21*Math.abs(k)),z,r*.46,r*.55,r*.25,-k*.38)
    }

    const base=layer('track'),body=layer('lounger'),feet=layer('boots',body,0,.57,.81);
    const face=layer('face',body,0,2.5,-.35),eyes=layer('eyes',face,0,.022),asleep=layer('sleep',face,0,.022);
    const crest=layer('crest',face,0,.56,.04),orbit=layer('orrery',body,0,2.29,-.965),flares=layer('fury',face);
    const poly=(b,c,x,y,z,pts,d,j=1,k=1,lit=false)=>cut(b,c,x,y,z,pts.map(([u,v])=>[j*u*k,v*k]),d,lit,.008);
    const rhomb=[[0,.98],[.62,.02],[0,-.98],[-.62,.02]];
    function jewel(b,x,y,z,r,clr=gem){
      poly(b,gold,x,y,z,rhomb,r*.28,1,r*1.18);
      poly(b,dark,x,y,z+r*.173,rhomb,r*.21,1,r);
      poly(b,clr,x,y,z+r*.327,rhomb,r*.16,1,r*.86,true);
      poly(b,snow,x,y,z+r*.429,[[-.46,0],[0,.76],[.03,.15]],.008,1,r,true)
    }
    function crescent(b,c,x,y,z,r,d,phi=0){
      let pts=[];
      const f=(u,v)=>[r*(u*cos(phi)-v*sin(phi)),r*(u*sin(phi)+v*cos(phi))];
      for(let n=0;n<=28;n++){
        const a=1+((pi-1)*2)*n/28;
        pts.push(f(cos(a),sin(a)))
      }
      for(let n=1;n<25;n++){
        const a=-half-pi*n/25;
        pts.push(f(cos(1)+sin(1)*cos(a),sin(1)*sin(a)))
      }
      cut(b,c,x,y,z,pts,d,false,.014)
    }
    function flake(b,x,y,z,r){
      for(let n=0;n<6;n++){
        const a=n*pi/3;
        b.b(light,x+r*.5*sin(a),y+r*.5*cos(a),z,.03,r,.025,0,true,-a);
        for(let j of sides){
          const t=a+j*.81;
          b.b(snow,x+r*(.54*sin(a)+.13*sin(t)),y+r*(.54*cos(a)+.13*cos(t)),z,.025,r*.3,.03,0,true,-t)
        }
      }
    }
    function seal(b,x,y,z,r){
      if(idx===0)paw(b,gold,x,y,z,r);
      if(idx===1)flake(b,x,y,z,r);
      if(idx===2){
        let flame=[[-.94,.45],[-.27,.18],[0,1.15],[.28,.26],[.9,.52],[.8,-.51],[0,-1],[-.75,-.52]];
        poly(b,accent,x,y,z,flame,.022,1,r,true);poly(b,light,x,y-r*.32,z+.025,flame,.022,1,r*.59,true)
      }
      if(idx===3)star(b,gold,x,y,z,r,true)
    }
    // A layered travelling plinth with brakes, stepped gold plating and glowing vents.
    for(const [c,y,w,h,d,lit] of [[ink,.156,2.43,.276,1.92],[light,.249,2.49,.097,1.986,true],[dark,.342,2.55,.2,2.02],[gold,.444,2.49,.072,1.996],[shell,.54,2.4,.18,1.94]]){
      puff(base,c,0,y,0,w,h,d,.33,0,0,0,!!lit,20);
    }
    for(let j of sides){
      puff(base,piping,j*1.04,.263,.89,.411,.412,.439,.38);
      puff(base,dark,j*1.04,.253,.932,.365,.338,.422,.35);
      for(let n=-1;n<=1;n++)base.b(n?gold:light,j*1.04+n*.089,.252,1.154,.046,.147,.017,0,true,-j*.26);
    }
    // Quilted throne and U-shaped bolsters.
    puff(body,dark,0,1.396,-.528,2.125,2.21,.904,.41,-.162,0,0,false,20);
    puff(body,gold,0,1.461,-.483,2.144,2.168,.78,.38,-.178,0,0,false,20);
    puff(body,shell,0,1.435,-.368,2.086,2.04,.706,.4,-.17,0,0,false,20);
    puff(body,pad,0,1.481,-.238,1.761,1.76,.61,.52,-.23);
    puff(body,dark,0,.813,.129,1.54,.497,1.674,.44);
    puff(body,gold,0,.94,.134,1.586,.198,1.402,.51,-.07);
    puff(body,idx===2?piping:shell,0,1.024,.137,1.55,.329,1.398,.54,-.09);
    for(let n=0;n<4;n++){
      const y=1.21+n*.186,z=.053-n*.047;
      puff(body,n===0?accent:idx===2?piping:shell,0,y,z,1.26,.21,.323,.563,-.156);
      for(let f=-1;f<=1;f+=2)egg(body,gold,f*(.162+(n%2)*.124),y-.08,z+.124,.059,.048,.04)
    }
    for(let j of sides){
      puff(body,dark,j*.771,1.57,-.048,.47,1.314,.498,.41,-.245,0,-j*.082);
      puff(body,gold,j*.684,1.572,-.061,.394,1.288,.664,.56,-.25,0,-j*.106);
      puff(body,pad,j*.638,1.571,-.003,.359,1.229,.63,.54,-.253,0,-j*.106);
      line(body,accent,.025,[[j*.611,1.134,.373],[j*.577,1.525,.307],[j*.649,1.918,.201]],true);
      // Arm pods descend into independently sculpted shoulder plates and a pair of heraldic engines.
      puff(body,dark,j*1.011,.96,.092,.644,1.248,1.756,.405,-.081,0,0,false,16);
      puff(body,idx===2?dark:shell,j*1.036,1.022,.104,.641,1.077,1.811,.37,-.073,0,0,false,16);
      puff(body,idx===2?accent:gold,j*1.036,1.115,.252,.658,.589,1.596,.46,-.042);
      puff(body,dark,j*1.039,1.172,.326,.612,.442,1.579,.42);
      puff(body,belly,j*1.04,1.015,.36,.548,.099,1.534,.45);
      puff(body,pad,j*1.04,1.359,.31,.612,.189,1.602,.41);
      puff(body,gold,j*1.046,1.433,.264,.717,.183,1.667,.42,-.055);
      puff(body,dark,j*1.046,1.497,.243,.678,.209,1.657,.51,-.061);
      puff(body,shell,j*1.047,1.541,.242,.611,.201,1.628,.54,-.065);
      
      disc(body,piping,j*1.334,1.086,-.264,.489,.172,'x');
      disc(body,dark,j*1.40,1.086,-.264,.446,.173,'x');
      ring(body,gold,j*1.48,1.086,-.264,.405,.046,0,half);
      ring(body,light,j*1.493,1.086,-.264,.316,.018,0,half,true);
      disc(body,accent,j*1.502,1.086,-.264,.249,.047,'x');
      disc(body,light,j*1.531,1.086,-.264,.154,.038,'x',true);
      puff(body,gold,j*.914,1.377,-.961,.141,1.714,.202,.38,-.169);
      puff(body,dark,j*.95,1.386,-.986,.092,1.746,.221,.38,-.166);
      line(body,light,.023,[[j*.914,.638,-.958],[j*.914,1.43,-1.085],[j*.914,2.131,-1.191]],true);
    }
    // Two deep foot wells, channelled kneading pads and an insignia on each boot.
    puff(feet,dark,0,.003,.03,1.623,.991,.739,.381,-.12);
    puff(feet,gold,0,.024,.063,1.581,.951,.751,.359,-.147);
    for(let j of sides){
      puff(feet,dark,j*.379,.082,.24,.739,.866,.503,.387,-.157);
      for(let k=0;k<3;k++){
        puff(feet,k===2?accent:shell,j*.379,.013+.162*k,.463-.027*k,.515,.136,.107,.725)
      }
      for(let k of sides)puff(feet,pad,j*.379+k*.278,.131,.399,.122,.667,.273,.412,-.21);
      puff(feet,shell,j*.379,-.208,.429,.711,.359,.416,.382,-.094);
      puff(feet,piping,j*.379,-.227,.522,.706,.316,.297,.414,-.08);
      seal(feet,j*.379,-.227,.683,.146);
    }
    jewel(feet,0,.264,.498,.127);
    // Distinct secondary silhouettes at the front of the massage chassis. The gold
    // lion's gate, ice sledge, clawed scale plates and comet cuffs retain their
    // own motifs even while the rider obscures the centre of the backrest.
    for(const j of sides){
      const x=1.038*j;
      if(idx===0){
        const shield=[[-.304,.227],[.304,.227],[.264,-.097],[0,-.276],[-.269,-.097]];
        poly(body,dark,x,.77,1.041,shield,.084,j);
        poly(body,gold,x,.77,1.086,shield,.054,j,.908);
        poly(body,shell,x,.77,1.132,shield,.043,j,.773);
        jewel(body,x,.766,1.169,.146);
        for(let k of sides)puff(feet,gold,j*.379+k*.306,-.231,.648,.076,.201,.126,.34);


      }else if(idx===1){
        // Furred cuffs wrap around the foot pockets, flanked by paired ice runners.
        for(let k=-2;k<=2;k++){
          egg(feet,k%2===0?belly:fur,j*.379+k*.121,-.068,.643,.204,.141,.131,0,false,12)
        }
        const ice=[[-.225,.304],[.179,.223],[.292,.079],[.227,-.121],[.157,-.249],[.082,-.146],[-.046,-.312],[-.192,-.178]];
        poly(body,gold,x,.748,1.012,ice,.111,j);
        poly(body,accent,x,.748,1.078,ice,.062,j,.883);
        poly(body,0x328ae7,x,.748,1.112,[[-.197,.243],[.147,.151],[.161,-.13],[.054,-.031],[-.035,-.212]],.047,j);
        jewel(body,x,.743,1.14,.128,snow);
        for(let k of sides){
          const tipX=k*.092;
          poly(base,accent,x+tipX,.345,1.081,[[0,0],[.105,-.219],[.068,-.27],[.003,-.304],[-.044,-.227]],.18,j);
        }
      }else if(idx===2){
        const scale=[[0,.282],[.272,.124],[.287,-.092],[.181,-.054],[0,-.252],[-.23,-.064],[-.253,.171]];
        for(let n=0;n<2;n++){
          const y=.82-n*.191;
          poly(body,accent,x,y,1.073-.118*n,scale,.113,j,1-.087*n,true);
          poly(body,piping,x,y+.054,1.112-.118*n,scale,.091,j,.947-.091*n)
        }
        poly(body,gold,x,.818,1.19,[[0,.014],[.209,.079],[.105,-.032],[-.024,-.101],[-.178,.003]],.042,j);
        // The talons travel with the hinged foot plates.
        for(let n=-1;n<=1;n++){
          const u=j*.379+n*.176;
          poly(feet,gold,u,-.316,.69,[[0,.024],[.092,-.023],[.013,-.223],[-.082,-.018]],.117,j);
          poly(feet,belly,u,-.319,.746,[[0,.019],[.071,-.032],[.013,-.179],[.003,-.02]],.032,j);
        }
        for(let q=0;q<2;q++){
          const fang=[[.043,-.076],[.114,.144],[.281,.165],[.446,.339],[.341,.067],[.19,-.152]];
          poly(body,gold,j*1.14,1.729-q*.14,.413,fang,.104,j,1-.156*q);
          poly(body,accent,j*1.145,1.729-q*.14,.466,fang,.069,j,.828-.167*q)
        }
      }else{
        const ribbon=[[-.249,.168],[.242,.212],[.261,-.111],[.177,-.041],[0,-.241],[-.191,-.052],[-.266,-.147]];
        poly(body,gold,x,.818,1.077,ribbon,.092,j);
        poly(body,pad,x,.828,1.148,ribbon,.078,j,.842);
        crescent(body,gold,x,.822,1.218,.121,.044,.52*j);
        star(body,light,x+.046,.838,1.238,.081,true);
        for(let n=-2;n<=2;n++)egg(feet,n===0?light:gold,.379*j+n*.126,-.076-.011*n*n,.639,.081,.081,.083,0,n===0,8)
      }
    }
    puff(body,shell,0,1.39,-.987,1.69,1.722,.168,.43,-.154);
    puff(body,dark,0,1.413,-1.066,1.576,1.612,.154,.428,-.154);
    disc(body,gold,0,1.627,-1.157,.498,.164);
    disc(body,piping,0,1.627,-1.197,.441,.158);
    ring(body,light,0,1.627,-1.27,.349,.032,0,0,true);
    disc(body,gem,0,1.627,-1.291,.229,.103);
    for(let n=0;n<3;n++)body.b(n===1?light:shell,0,.842+.095*n,-1.079-n*.015,.996,.037,.084,0,n===1);
    // Royal mantles. Their bearings are independent of the head, so the drape can
    // trail behind as the throne moves and open into a larger silhouette in combat.
    const flaps=sides.map(j=>layer('flap'+j,body,j*.811,2.106,-.696));

    for(const j of sides){
      const wing=flaps[j>0?1:0];
      function leaf(c,pts,z,d,k=1,x=0,y=0,lit=false){poly(wing,c,j*x,y,z,pts,d,j,k,lit)}
      if(idx===0){
        // Scarlet cape, fringed pauldron and the clockwork wings of the factory.
        const cloak=[[-.14,.476],[.27,.351],[.553,.13],[.682,-.696],[1.005,-1.481],[.439,-1.252],[.297,-1.392],[-.05,-1.151]];
        leaf(gold,cloak,0,.166);leaf(shell,cloak,.074,.116,.93);
        leaf(piping,[[-.015,.291],[.429,.086],[.517,-.556],[.619,-1.029],[.393,-.781],[.374,-1.029],[.215,-.986]],.136,.065);
        for(let k=0;k<3;k++){
          const endX=.74-.09*k,endY=1.137-k*.26;
          const feather=[[0,0],[.29,.26],[endX-.104,endY-.337],[endX,endY],[endX+.044,endY-.447],[endX-.058,endY-.638],[.38,-.07],[.191,-.17]];
          leaf(0xc97b23,feather,-.109+k*.079,.136,1,.115*k,-.024*k);
          leaf(gold,feather,-.045+k*.079,.094,.926,.115*k+.016,-.024*k+.026);
          line(wing,light,.024,[[j*(.271+.072*k),.13,.024+k*.079],[j*(.57+.056*k),.407-.134*k,.012+k*.08],[j*(.686+.035*k),.823-.238*k,.009+k*.08]],true)
        }
        puff(wing,dark,j*.299,-.11,.309,.752,.472,.871,.41,0,.089*j,-.228*j);
        puff(wing,gold,j*.312,-.029,.304,.77,.399,.851,.44,0,.089*j,-.228*j);
        puff(wing,shell,j*.31,.038,.326,.658,.321,.832,.48,0,.086*j,-.236*j);
        for(let n=-1;n<3;n++){
          const x=j*(.337+n*.104),y=-.396-.045*n;
          puff(wing,gold,x,y,.506,.076,.351,.149,.58,-.24,0,.145*j);
        }
        jewel(wing,.369*j,-.037,.775,.145)
      }else if(idx===1){
        // Prism feathers, beveled facets picked up by the cold fill light.
        for(let n=0;n<5;n++){
          const x=[.286,.742,1.092,1.05,.975][n],y=[1.342,1.113,.727,.25,-.327][n];
          const len=Math.hypot(x,y),a=Math.atan2(x,y),u=sin(a),v=cos(a);
          const blade=pts=>pts.map(([r,s])=>[u*r*len+v*s,v*r*len-u*s]);
          const shape=blade([[0,-.13],[.69,-.19],[1,0],[.69,.19],[0,.146]]);
          leaf(piping,shape,n*.058,.157,1);
          leaf(accent,shape,n*.058+.055,.104,.956,.011,.012);
          leaf(0x2ba1dc,blade([[0,0],[.91,0],[.626,.145],[0,.128]]),n*.058+.124,.041);
          leaf(snow,blade([[.57,-.13],[.694,-.123],[.939,0],[.668,-.016]]),n*.058+.144,.025,1,0,0,true);
        }
        const sail=[[-.18,.096],[.167,.129],[.629,-.175],[.714,-.671],[.772,-1.117],[.449,-.833],[.213,-1.083],[.021,-.418]];
        leaf(gold,sail,.211,.12);leaf(shell,sail,.281,.091,.922);
        leaf(accent,[[.386,-.114],[.477,-.465],[.677,-.969],[.59,-.413]],.338,.055);
        flake(wing,j*.439,-.291,.464,.219);
        egg(wing,belly,j*.327,.102,.342,.497,.449,.443,-j*.121)
      }else if(idx===2){
        const bat=[[-.138,-.381],[-.102,.417],[.29,.816],[.742,1.021],[1.159,1.063],[.956,.763],[.913,.437],[1.036,.045],[.71,.17],[.532,.067],[.454,-.311],[.246,-.223],[.127,-.562]];
        leaf(dark,bat,.024,.159,1);
        leaf(gold,bat,.107,.062,.946,.015,.018);
        leaf(shell,bat,.16,.042,.889,.034,.063);
        const spike=[[.083,.119],[.273,.584],[.636,.809],[.963,.902],[.624,.634],[.43,.484],[.237,.042]];
        leaf(accent,spike,.194,.039);
        leaf(piping,[[.42,.572],[.37,.144],[.436,-.116],[.527,.196],[.731,.698]],.196,.043);
        leaf(piping,[[.666,.62],[.651,.278],[.829,.206],[.794,.496],[.856,.804]],.194,.045);
        line(wing,gold,.035,[[.16*j,-.013,.244],[.38*j,.413,.248],[.677*j,.728,.249],[1.024*j,.952,.224]]);
        const shred=[[.075,.211],[.576,-.17],[.633,-.505],[.516,-.449],[.778,-1.214],[.328,-.922],[.304,-1.13],[.04,-.737]];
        leaf(dark,shred,-.063,.152);leaf(shell,shred,.035,.074,.926);
        leaf(accent,[[.376,-.431],[.483,-.583],[.648,-1.005],[.416,-.756]],.1,.064);
        for(let n=0;n<3;n++){
          const plume=[[-.277,.01],[.075,.198],[.453,.384],[.358,.011],[.213,-.096],[.0,-.215]];
          leaf(gold,plume,.36+n*.083,.145,1-n*.078,.378,-.054-n*.187);
          leaf(piping,plume,.446+n*.083,.062,.876-n*.083,.357,-.062-n*.187);
        }
        jewel(wing,j*.367,-.362,.657,.18,light)
      }else{
        // Comet-shaped sleeves split around the gold tassels.
        const wingtip=[[0,-.19],[.068,.196],[.511,.485],[1.089,.543],[.923,.347],[.802,.094],[.677,-.133],[.394,-.202],[.149,-.385]];
        for(let n=0;n<3;n++){
          const k=1-.12*n;
          leaf(gold,wingtip,n*.098,.15,k,.051*n,-.322*n);
          leaf([0x965be9,0xca90f8,0x7467e3][n],wingtip,n*.098+.084,.086,k-.074,.016+.051*n,-.328*n);
          line(wing,light,.019,[[j*.171,-.1-.33*n,n*.098+.138],[j*.452,.012-.364*n,n*.098+.138],[j*(.807-.064*n),.27-.371*n,n*.098+.138]],true)
        }
        const drape=[[0,.299],[.592,.22],[.641,-.344],[.689,-.806],[.943,-1.24],[.481,-1.122],[.31,-1.396],[.171,-.399]];
        leaf(gold,drape,-.116,.157);leaf(pad,drape,-.036,.094,.921);
        for(let k=0;k<3;k++)star(wing,k===1?light:gold,j*(.526+.084*k),-.69-.106*k,.052,k===1?.079:.047,true);
        ring(wing,gold,.542*j,-.293,.392,.168,.033);
        star(wing,light,.542*j,-.293,.407,.132,true);
        line(wing,gold,.023,[[.541*j,-.449,.379],[.571*j,-.588,.354],[.643*j,-.719,.407]]);
        jewel(wing,.646*j,-.797,.407,.127)
      }
    }
    if(idx===0){
      // Planetary gear rotating behind the royal crown.
      ring(orbit,piping,0,0,0,1.124,.128);ring(orbit,gold,0,0,.064,1.136,.086);
      ring(orbit,light,0,0,.161,1.116,.023,0,0,true);
      for(let n=0;n<22;n++){
        const a=n*pi/11;
        orbit.b(gold,1.248*sin(a),1.248*cos(a),0,.198,.234,.159,0,false,-a);
        orbit.b(light,1.282*sin(a),1.282*cos(a),.094,.084,.127,.035,0,true,-a)
      }
    }else if(idx===1){
      ring(orbit,accent,0,0,0,1.154,.034,0,0,true);
      for(let n=0;n<12;n++){
        const a=n*pi/6;
        const x=1.16*sin(a),y=1.16*cos(a);
        orbit.b(snow,x,y,0,.1,.1,.114,0,true,pi*.25-a)
      }
    }else if(idx===2){
      ring(orbit,gem,0,0,.037,1.154,.052,0,0,true);
      for(let n=0;n<12;n++){
        const a=n*pi/6;
        orbit.b(gold,1.154*sin(a),1.154*cos(a),.043,.131,.131,.145,0,true,pi*.25-a)
      }
    }else{
      crescent(orbit,0x9567e4,0,0,0,1.315,.102,-.63);
      ring(orbit,light,0,0,.115,1.335,.021,0,0,true);
      for(let n=0;n<8;n++){
        const a=n*.785+.187,r=1.315;
        star(orbit,n%2?gold:light,r*sin(a),r*cos(a),.192,n%2?.087:.178,true,a)
      }
    }
    // A raised collar with a separate, gem-set clasp on each throne.
    for(let j of sides){
      puff(body,piping,j*.352,2.017,.096,.871,.344,.402,.43,0,-j*.158,j*.264);
      puff(body,gold,j*.349,2.051,.138,.825,.247,.413,.49,0,-j*.166,j*.251);
      if(idx===1){
        for(let k=0;k<5;k++){
          const x=.12+k*.169;
          egg(body,belly,j*x,1.979+.197*x*x,.294-.124*x,.34,.297,.354)
        }
      }else{
        puff(body,shell,j*.35,2.081,.191,.814,.216,.406,.515,0,-j*.181,j*.314);
        line(body,accent,.018,[[.121*j,1.964,.395],[.357*j,2.051,.444],[.597*j,2.124,.418]])
      }
    }
    disc(body,dark,0,1.952,.396,.217,.118);ring(body,gold,0,1.952,.453,.204,.039);
    seal(body,0,1.952,.512,.149);
    for(let k=0;k<3;k++)egg(body,gold,0,1.669-k*.118,.194,.088,.093,.071,0,true,8);
    // Four sculpted faces with layered eyes, painted brows, muzzle and moving crest.
    const surface=idx===1?belly:fur;
    puff(face,idx===0?0xd16b23:idx===1?0x6fc8fc:idx===2?piping:shell,0,.038,-.047,2.065,1.211,1.15,.74,0,0,0,false,32);
    puff(face,fur,0,.027,.122,2.031,1.165,.973,.746,0,0,0,false,32);
    puff(face,surface,0,-.034,.234,1.918,1.003,.904,.722,0,0,0,false,32);
    if(idx===3)puff(face,belly,0,-.098,.338,1.703,.867,.757,.731,0,0,0,false,32);
    for(let j of sides){
      const x=.376*j,center=idx===3?.683:.648;
      egg(eyes,eye,x,-.008,center,.281,.312,.104,-.096*j,false,16);
      egg(eyes,idx===1?0x4967cf:idx===3?0x843caa:idx===2?0xff5128:0x923339,x,-.04,center+.034,.245,.233,.09,-.029*j,false,16);
      egg(eyes,ink,x,.015,center+.053,.211,.201,.085,0,false,16);
      egg(eyes,light,x+.018*j,-.088,center+.073,.129,.037,.031,j*.174,true,12);
      egg(eyes,snow,x-.039,.052,center+.096,.091,.089,.039,0,true,12);
      egg(eyes,snow,x+.053,-.042,center+.094,.047,.043,.022,0,true,8);
      if(idx===3)star(eyes,light,x+.073,-.041,center+.097,.066,true,.319);
      line(asleep,eye,.026,[[x-.119,.013,center],[x,-.028,center+.026],[x+.119,.013,center]]);
      const brow=idx===3?[[-.132,-.057],[-.061,-.077],[.174,.03],[.193,.079],[.055,.041],[-.109,-.003]]:idx===1?[[-.147,-.067],[-.026,-.057],[.194,.063],[.241,.109],[.072,.085],[-.081,.044]]:[[-.165,-.083],[-.043,-.083],[.161,.033],[.231,.116],[.072,.077],[-.109,.032]];
      poly(face,idx===0?piping:idx===1?0x2868ab:idx===2?eye:0x7841b1,x,idx===3?.177:.188,center+.045,brow,.043,j,idx===2?1.15:.964);
      poly(flares,light,x,.21,center+.092,brow,.023,j,.824,true);
      puff(face,pink,j*.613,-.142,idx===3?.655:.635,.242,.121,.066,.86,0,.411*j,.106*j,false,16);
      for(let k of sides)puff(face,0xffe7e5,j*.615+k*.041,-.132,(idx===3?.691:.674)-k*j*.019,.024,.054,.022,.84,0,0,-.295,true,8);
      // Angled channels in the swept inlay on each cheek.
      if(idx===2)for(let n=0;n<2;n++)egg(face,gold,j*(.71+n*.068),.065+n*.073,.567-n*.051,.104,.049,.063,j*.436);
      if(idx===3)star(face,gold,j*.678,.052,.643,.087,true,.016);
      if(idx===1)for(let n=0;n<2;n++)line(face,0x487cbd,.016,[[j*.523,-.172-n*.054,.66],[j*.834,-.127-n*.127,.566],[j*1.007,-.072-n*.224,.544]]);
    }
    if(idx<2){
      egg(face,idx===1?0xc1e9fe:belly,0,-.122,.672,.641,.346,.168,0,false,20);
      for(let j of sides)egg(face,idx===1?belly:ivory,.106*j,-.108,.71,.311,.233,.125,0,false,16);
      egg(face,eye,0,-.041,.781,.172,.116,.071);
      egg(face,snow,-.024,-.021,.817,.056,.026,.013,0,true,8);
      for(let j of sides)line(face,eye,.019,[[0,-.072,.786],[.048*j,-.154,.787],[j*.14,-.124,.77]]);
    }else if(idx===2){
      puff(face,belly,0,-.147,.665,.587,.34,.228,.73,0,0,0,false,20);
      for(let j of sides){
        egg(face,piping,.103*j,-.087,.78,.055,.044,.03,j*.576);
        cut(face,snow,.164*j,-.274,.741,[[-.055,.041],[.054,.041],[0,-.083]],.035)
      }
      line(face,eye,.019,[[-.197,-.19,.761],[0,-.237,.775],[.197,-.19,.761]]);
    }else{
      egg(face,gem,0,-.061,.73,.128,.086,.067);
      for(let j of sides)line(face,eye,.018,[[0,-.08,.749],[j*.061,-.161,.737],[.147*j,-.126,.721]])
    }
    const ears=sides.map(j=>layer('aile'+j,face,j*.792,.307,.02));
    for(let j of sides){
      const ear=ears[j>0?1:0];
      if(idx===0){
        egg(ear,piping,j*.045,.061,0,.654,.677,.392);
        egg(ear,fur,j*.045,.071,.044,.611,.609,.426);
        egg(ear,belly,j*.043,.081,.231,.413,.421,.115);
        egg(ear,0xff958c,j*.045,.081,.262,.313,.302,.073);
        ring(ear,gold,j*.167,-.102,.304,.114,.038)
      }else if(idx===1){
        // Ivory water wings anchor each side of the floating ice diadem.
        ear.par.position.set(.851*j,-.263,.043);
        egg(ear,accent,.176*j,-.06,-.017,.692,.381,.285,-.523*j);
        egg(ear,fur,.199*j,-.086,.018,.684,.327,.274,-.52*j);
        star(ear,light,.271*j,-.122,.161,.092,true)
      }else if(idx===2){
        // Twin forward-swept horns with a hollow black and gold centre.
        const horn=[[-.317,-.085],[-.164,.268],[.208,.487],[.433,.793],[.394,.319],[.312,.052],[.124,-.127],[-.112,-.217]];
        poly(ear,piping,0,0,.082,horn,.359,j,1.019);
        poly(ear,gold,0,0,.211,horn,.198,j,.968);
        poly(ear,accent,0,0,.322,[[-.263,-.101],[-.096,.165],[.225,.407],[.336,.597],[.244,.148],[.065,-.05]],.029,j);
        poly(ear,dark,0,0,.356,[[-.133,-.112],[.007,.082],[.278,.292],[.145,.03],[.054,-.093]],.046,j);
        for(let n=0;n<2;n++){
          const x=j*(.155+.022*n),y=-.259-.147*n;
          poly(ear,gold,x,y,.135,[[-.16,-.057],[.279,.093],[.133,-.117],[-.102,-.165]],.162,j)
        }
      }else{
        // Long ears paired with small comet pendants.
        puff(ear,shell,j*.247,-.322,-.043,.478,1.502,.428,.713,.211,0,j*.217,false,20);
        puff(ear,fur,j*.25,-.332,.051,.459,1.483,.428,.752,.201,0,j*.222,false,20);
        puff(ear,0xfface0,j*.265,-.356,.214,.297,1.218,.206,.813,.185,0,j*.213,false,16);
        puff(ear,gold,j*.364,-.786,.213,.459,.127,.351,.421,.013,0,j*.214);
        star(ear,gold,j*.384,-.879,.379,.136,true,-.21*j);
        jewel(ear,j*.411,-1.086,.362,.1,light)
      }
    }
    if(idx===0){
      // Pudding bear's carved carmine enamel crown.
      puff(face,piping,0,.391,.098,1.693,.165,1.197,.56,0,0,0,false,24);
      puff(face,gold,0,.433,.121,1.734,.151,1.177,.57,0,0,0,false,24);
      puff(face,shell,0,.558,.082,1.437,.366,1.121,.54,0,0,0,false,24);
      const crown=[[0,.618],[.218,.289],[.436,.511],[.492,.199],[.737,.364],[.647,-.069],[0,-.18],[-.647,-.069],[-.737,.364],[-.492,.199],[-.436,.511],[-.218,.289]];
      poly(crest,0xae5f2c,0,0,.059,crown,.742);
      poly(crest,gold,0,.01,.297,crown,.366,1,.984);
      poly(crest,shell,0,-.004,.485,crown,.052,1,.755);
      for(const k of [-2,-1,0,1,2]){
        const x=Math.sign(k)*[0,.43,.721][Math.abs(k)],y=[.591,.503,.348][Math.abs(k)];
        egg(crest,gold,x,y,.328,.128,.128,.132,0,false,12);
        egg(crest,snow,x-.014,y+.022,.382,.053,.053,.03,0,true,8)
      }
      jewel(crest,0,.147,.552,.213);
      for(let k=-2;k<=2;k++)egg(crest,k?gem:light,k*.28,-.118,.668,.11,.107,.065,0,true);
    }else if(idx===1){
      // Crest of the polar tide.
      for(let n=-2;n<=2;n++){
        const h=.653-.101*Math.abs(n),x=n*.225,z=.236-.049*Math.abs(n);
        const spear=[[-.164,-.149],[-.188,h*.43],[x*.34,h],[.184,h*.43],[.151,-.149]];
        poly(crest,gold,x,0,z,spear,.233);
        poly(crest,accent,x,0,z+.104,spear,.103,1,.862,true);
        poly(crest,0x4c8bed,x,0,z+.163,[[0,-.116],[x*.29,h*.826],[.154,h*.37],[.115,-.116]],.038)
      }
      for(const j of sides)poly(face,piping,0,0,.565,[[0,.274],[.523,.356],[.778,.514],[.654,.329],[.214,.27],[0,.204]],.103,j);
      puff(face,gold,0,.363,.184,1.409,.123,1.08,.571,0,0,0,false,24);
      disc(face,shell,0,.444,.753,.179,.062);
      ring(face,gold,0,.444,.789,.177,.027);
      flake(face,0,.444,.817,.146);
    }else if(idx===2){
      const blaze=[[0,.632],[.073,.348],[.221,.195],[.319,.392],[.368,.104],[.271,-.092],[0,-.31],[-.29,-.086],[-.378,.151],[-.211,.064],[-.225,.377],[-.121,.268]];
      poly(crest,gem,0,0,.145,blaze,.364);
      poly(crest,accent,0,-.017,.354,blaze,.224,1,.851,true);
      poly(crest,light,0,-.066,.474,blaze,.158,1,.524,true);
      for(const j of sides){
        poly(face,gold,0,0,.551,[[0,.291],[.171,.52],[.312,.436],[.583,.513],[.336,.322],[.241,.315],[0,.211]],.124,j);
      }
      jewel(face,0,.378,.676,.172)
    }else{
      puff(face,gold,0,.376,.164,1.455,.126,1.116,.519,0,0,0,false,24);
      for(let j of sides){
        poly(face,shell,0,0,.452,[[0,.33],[.198,.472],[.374,.418],[.729,.675],[.602,.44],[.429,.36],[.221,.337],[0,.216]],.098,j)
      }
      crescent(crest,piping,0,.23,.214,.454,.136,.3);crescent(crest,gold,0,.23,.331,.401,.117,.3);
      star(crest,light,.134,.264,.462,.229,true,.091);
      star(crest,gold,.474,.306,.315,.108,true,.071);
      ring(crest,gold,0,.079,.036,.788,.021,half-.081,0,true);
      jewel(face,0,.357,.745,.134,gem)
    }
    // Telescopic gold-banded armature and three independently coloured massage heads.
    for(let j of sides){
      const piston=layer('piston'+j,body),hand=layer('hand'+j,body),rotor=layer('rotor'+j,hand,0,0,.151);
      puff(body,piping,j*1.031,1.563,.311,.466,.294,.598,.526);
      disc(piston,ink,0,0,.5,.093,.99);
      disc(piston,light,0,0,.079,.126,.077,'z',true);
      for(let k=0;k<4;k++)disc(piston,k%2?shell:gold,0,0,.214+k*.201,.119,.165);
      disc(hand,dark,0,0,0,.289,.23);
      disc(hand,gold,0,0,.056,.273,.21);
      disc(hand,piping,0,0,.11,.247,.147);
      ring(hand,light,0,0,.177,.232,.017,0,0,true);
      disc(rotor,ink,0,0,.031,.201,.064);
      for(let k=0;k<3;k++){
        let a=2*pi*k/3;
        egg(rotor,belly,.126*sin(a),.126*cos(a),.102,.174,.174,.169)
      }
      egg(rotor,gem,0,0,.143,.093,.093,.072,0,true);
    }
    batches.forEach(b=>b.end());
    const fitted=new G.Group();root.scale.set(.962,1,.921);root.position.z=-.094;fitted.add(root);
    cache.set(key,fitted);
  }
  const root=cache.get(key).clone(),part=k=>root.getObjectByName(k);
  const body=part("lounger"),face=part("face"),eyes=part("eyes"),asleep=part("sleep"),feet=part("boots"),crest=part("crest"),orbit=part("orrery"),flares=part("fury");
  const pair=[-1,1].map(j=>({j,hand:part('hand'+j),piston:part('piston'+j),rotor:part('rotor'+j),flap:part('flap'+j),ear:part('aile'+j)}));
  const axis=new G.Vector3(0,0,1),vec=new G.Vector3();
  root.userData.pose=function(time,state='idle',wind=0,distance=0,shell=true,fury=false){
    const still=state==='stun',moving=state==='chase'||state==='grab',rage=fury&&!still;
    const a=still?0:time*(moving?4.2:2.27),s=sin(a),c=cos(a*.71),charge=still?0:Math.max(0,Math.min(1,wind));
    body.position.y=still?-.062:(.022+charge*.019)*s;
    face.rotation.set(still?.194:-.014+.026*s+(moving?.064:0),-.045*c,still?.091:.019*c);
    eyes.visible=!still;asleep.visible=still;flares.visible=rage;
    eyes.scale.y=.09+.91*Math.min(1,Math.abs((time+idx*.615)%4.2-.21)*13);
    feet.rotation.x=still?.14:-.056+.022*c-charge*.187;
    orbit.rotation.z=idx===3?.183*c:time*(idx===0?.205:idx===1?-.254:.421);
    orbit.scale.setScalar(1+(rage?.071:0)+.019*s);
    if(idx===2)crest.scale.y=1+.127*s;
    else if(idx===3){crest.rotation.z=.106*c;crest.position.y=.578+.038*s}
    for(const {j,hand,piston,rotor,flap,ear} of pair){
      ear.rotation.z=j*(still?-.151:(idx===0?.095:idx===1?.211:idx===2?.043:.096)*sin(a*.97+j*.33));
      flap.rotation.z=j*(still?-.281:(idx===2?.141:.057)*sin(a*.683)+(charge*.057));
      flap.rotation.y=j*(still?.821:rage?.085:.362+.13*c-.157*charge);
      flap.scale.setScalar((idx===2?1.075:idx===0?1.089:idx===3?1.062:1)*(still?.814:rage?1.104+.024*c:1+.021*c+.077*charge));
      const x=j*(1.037+(.045*c-.45*charge)),y=still?1.63:1.818+.041*s+j*.055*c+.131*charge,z=still?.778:.765+.047*j*s+charge*(.811+Math.min(1.95,distance));
      hand.position.set(x,y,z);hand.rotation.set(still?.625:.162+.091*s,-j*(.154+charge*.47),0);
      rotor.rotation.z=j*a*(rage?2.8:1.221);
      piston.position.set(1.031*j,1.565,.313);
      vec.subVectors(hand.position,piston.position);
      piston.scale.z=vec.length();piston.quaternion.setFromUnitVectors(axis,vec.normalize())
    }
  };
  root.userData.pose(0);
  return root;
}
const grandNames=["布丁熊总管","雪团海豹王","桃焰小龙王","星梦垂耳兔"];
const grandColors=["#ffcf74","#88eaff","#ff967f","#daa6ff"];
const grandMoves=["布丁震波","冰雪漩涡","桃焰喷泉","星光摇篮"];
const grandCounters=["蹲下或离开黄圈，保住一格电量","离开蓝圈，避开减速","离开橙圈，保住体力","停步或离开紫圈，避开干扰"];
// 图鉴、机关挂载、动画和脱困提示共用一份配置。种类由椅型决定，和难度、地图、皮肤无关。
const rigZones=["手指","手心","小腿","脚心"];
function makeRigProfile(name,rank,order){
  const zones=rigZones.slice(0,rank);
  const phases=order.map(parts=>({
    active:zones.map((_,i)=>parts.includes(i)),
    text:parts.map(i=>zones[i]).join("＋")
  }));
  return {name,rank,zones:zones.join("、"),phases}
}
const rigProfiles=[
  makeRigProfile("普通款",1,[[0]]),
  makeRigProfile("进阶款",2,[[0],[1]]),
  makeRigProfile("小 BOSS",3,[[0],[1],[2]]),
  makeRigProfile("大 BOSS",4,[[0,3],[1,2],[0,2],[1,3]])
];
function rigProfile(type){
  if(type>=43)return rigProfiles[1];
  if(type>=32)return rigProfiles[0];
  if(type>=27)return hoverProfile53;
  if(chairBosses.includes(type))return rigProfiles[2];
  if(type>=20&&type<=23)return rigProfiles[3];
  if(type>=4)return rigProfiles[1];
  return rigProfiles[0]
}
pn.push(...localMinis,...grandNames.map((name,k)=>({
  name,role:"按摩椅大 BOSS",color:grandColors[k],speed:localMinis[k].speed*1.25,
  view:24,reach:2.53,tick:1.23,
  ability:worldMaps[k].name+"的电梯守卫。"+grandMoves[k]+"蓄力时，"+grandCounters[k]+"。耐久降至一半时进入狂暴，连续释放两次技能。"
})));
const classicSeat=$o;
$o=function(type=0,soft=false){
  return type>=51?specialChair59(type,soft):type>=40?guestModel56(type,soft):type>=32?makeBasic54(type-32,soft):type>=27?makeHover53(type-27,soft):type>=24?makeCrewChair(type,soft):type>=20?makeGrandChair(type,soft):type>=16?makeMiniChair(type,soft):classicSeat(type,soft)
};
// 柔软的椅套和棉拖由分片曲面组成。同一型号共享网格，每个实例独立摆动。
function crewWorkshop(key,soft,build){
  const G=kt,library=crewWorkshop.templates||(crewWorkshop.templates=new Map);
  const id=key+'-'+Number(!!soft);
  if(!library.has(id)){
    const root=new G.Group,layers=[],forms=new Map;
    function layer(name,parent,x=0,y=0,z=0){
      const node=new G.Group;node.name=name;node.position.set(x,y,z);
      (parent?parent.par:root).add(node);
      const brush=new We(node);layers.push(brush);return brush
    }
    function oval(b,c,x,y,z,w,h,d,rz=0,n=.81,lit=false,rx=0,ry=0){
      const seg=soft?(Math.max(w,h,d)>.38?12:8):Math.max(w,h,d)>.58?24:Math.max(w,h,d)>.13?16:12;
      const name=seg+"-"+n;
      let sphere=forms.get(name);
      if(!sphere){
        sphere=new G.SphereGeometry(1,seg,Math.max(seg/2,6));
        const p=sphere.attributes.position.array,q=sphere.attributes.normal.array;
        for(let j=0;j<p.length;j++){
          const v=Math.abs(p[j])<1e-7?0:p[j];
          p[j]=Math.sign(v)*Math.abs(v)**n;
          q[j]=Math.sign(v)*Math.abs(v)**(2-n);
        }
        sphere.normalizeNormals();forms.set(name,sphere)
      }
      b.add(sphere.clone().scale(w*.5,h*.5,d*.5),c,x,y,z,rx,ry,rz,lit)
    }
    function tube(b,c,r,points,lit=false){
      const curve=new G.CatmullRomCurve3(points.map(p=>new G.Vector3(...p)));
      b.add(new G.TubeGeometry(curve,Math.max(points.length,soft?6:12),r,soft?5:8,false),c,0,0,0,0,0,0,lit)
    }
    function cut(b,c,x,y,z,xy,d=.04,lit=false){
      let path=new G.Shape(xy.map(([u,v])=>new G.Vector2(u,v)));
      let mesh=new G.ExtrudeGeometry(path,{depth:d,bevelEnabled:!soft,bevelSegments:2,bevelThickness:.005,bevelSize:.004});
      if(!mesh.index)mesh.setIndex(Array.from({length:mesh.attributes.position.count},(_,i)=>i));
      b.add(mesh,c,x,y,z-d/2,0,0,0,lit)
    }
    function star(b,c,x,y,z,r,angle=0){
      cut(b,c,x,y,z,Array.from({length:10},(_,i)=>{
        let a=i*Math.PI/5+angle,s=i%2?r*.51:r;
        return [s*Math.sin(a),s*Math.cos(a)]
      }),r*.32,true)
    }
    function ring(b,c,x,y,z,r,r0,axis='z',lit=false){
      b.add(new G.TorusGeometry(r,r0,soft?5:8,soft?16:28),c,x,y,z,axis==='y'?Math.PI/2:0,axis==='x'?Math.PI/2:0,0,lit)
    }
    build(layer,oval,tube,cut,star,ring);
    for(const part of layers)part.end();
    if(typeof key==="string"&&key.startsWith("special59-"))finishSeat59(root);
    library.set(id,root)
  }
  return library.get(id).clone()
}
function makeCrewChair(type,soft=false){
  const sheep=type===24,raccoon=type===25,dolphin=type===26,
    {sin,cos,PI}=Math,ink=0x301e3f,white=0xfffaff,gold=0xffca50,peach=0xff8a9e,sides=[-1,1];
  const [coat,shell,edging,cream,accent,signal]=[
    [0xffb9b2,0xff84a3,0x99496d,0xfff0db,0x9276ef,0xffec93],
    [0xf3a450,0xffbf35,0x713b42,0xffecb2,0xe16332,0xfff17d],
    [0x36d8db,0x309ce9,0x27497e,0xe6ffff,0x38e6ab,0x91ffff]
  ][type-24];
  const chair=crewWorkshop(type,soft,(part,o,line,shape,star,ring)=>{
    const float=part("float"),body=part("seat",float),head=part("face",body,0,1.715,-.263),
      eye=part("eyes",head,0,.006,0),sleep=part("sleep",head,0,.006,0),crest=part("crest",head,0,.35,-.015),
      tail=part("tail",body,0,.54,-.651);
    float.par.scale.x=.94;
    // A thick cushion, bolsters, contrast piping and a pair of slipper-shaped feet.
    o(float,edging,0,.18,-.03,1.495,.28,1.295,0,.44);
    o(float,signal,0,.245,-.02,1.576,.12,1.35,0,.4,true);
    o(float,shell,0,.352,-.009,1.68,.237,1.46,0,.42);
    o(body,coat,0,.981,-.405,1.45,1.462,.54,0,.53,false,-.114);
    o(body,edging,0,.526,.064,1.53,.273,1.366,0,.46);
    o(body,cream,0,.601,.08,1.49,.276,1.393,0,.48);
    o(body,accent,0,.643,.117,1.22,.232,1.352,0,.52);
    o(body,cream,0,.682,.095,1.182,.227,1.35,0,.52);
    o(body,cream,0,1.068,-.205,1.12,.829,.294,0,.52,false,-.18);
    for(let j=-1;j<=1;j++)o(body,sheep?0xffcdcb:raccoon?0xffda84:0x9ef3ea,0,1.035+j*.178,-.068-j*.035,.924,.149,.112,0,.7,false,-.164);
    o(body,shell,0,.923,-.695,1.14,.792,.183,0,.49,false,-.1);
    o(body,edging,0,.924,-.732,.812,.483,.148,0,.51,false,-.1);
    o(body,accent,0,.926,-.765,.702,.394,.116,0,.56,false,-.1);
    star(body,signal,0,.934,-.835,.134,.17);
    for(const k of sides){
      const hand=part("paw"+k,body,k*.678,.765,-.355);
      const foot=part("toe"+k,float,k*.392,.176,.561);
      // Foam mitten actuators on slide rails.
      o(body,shell,.652*k,.624,-.024,.477,.624,1.329,0,.57);
      o(body,edging,.671*k,.75,-.008,.461,.421,1.252,0,.6);
      o(hand,coat,0,.085,.416,.462,.401,1.205,.012*k,.62,false,-.057);
      o(hand,cream,0,.207,.391,.451,.203,1.112,0,.7,false,-.045);
      o(hand,accent,0,.095,1.007,.457,.417,.207,0,.74);
      o(hand,cream,0,.108,1.067,.433,.391,.235,0,.88);
      hand.cyl(edging,k*.217,.076,.128,.168,.067,"x",false,soft?10:20);
      hand.cyl(accent,k*.254,.077,.128,.139,.039,"x",false,soft?10:20);
      ring(hand,signal,.28*k,.077,.128,.071,.018,"x",true);
      for(let j=0;j<3;j++)o(hand,edging,k*.23,.096,.407+j*.074,.029,.137,.035,0,.63,false,.28);
      if(raccoon){
        o(hand,edging,0,.096,1.183,.316,.316,.066,0,1);
        o(hand,0xffb13c,0,.106,1.212,.284,.284,.067,0,1);
        for(let j=0;j<6;j++){
          const a=j*2.4,r=j%2?.092:.066;
          o(hand,edging,r*cos(a),.104+r*sin(a),1.242,.034,.041,.019,j,.64)
        }
        for(let j=0;j<3;j++)o(hand,edging,.102*(j-1),.301+.018*(j===1),1.086,.071,.079,.089,.24*(1-j),.9);
      }else if(sheep){
        o(hand,shell,0,.078,1.187,.162,.097,.042,0,.85);
        for(let j=-1;j<=1;j++)o(hand,shell,.086*j,.17+.027*(!j),1.171,.069,.068,.041,-.26*j,.89)
      }else{
        ring(hand,edging,0,.101,1.176,.128,.036);
        ring(hand,accent,0,.101,1.201,.1,.02);
        o(hand,0x4184ef,0,.101,1.186,.163,.163,.066);
        star(hand,signal,0,.101,1.222,.057);
      }
      o(foot,edging,0,-.067,-.056,.493,.117,.671,0,.56);
      o(foot,cream,0,-.009,-.056,.504,.159,.683,0,.61);
      o(foot,sheep?(k<0?0xff789f:0x9870ee):accent,0,.06,.033,.489,.263,.529,0,.8);
      o(foot,cream,0,.157,-.063,.507,.168,.218,0,.84,false,.28);
      if(sheep)star(foot,signal,0,.061,.303,.083,k*.2);
      else for(let i=-1;i<=1;i++)o(foot,cream,i*.096,.056,.294-.021*Math.abs(i),.049,.093,.026,-.11*i,.7);
    }
    // Faces have separate eyelids and iris glints so blinking never distorts the head.
    o(head,coat,0,0,0,1.485,.855,.904,0,.71);
    if(sheep){
      for(let i=0;i<14;i++){
        const a=2*PI*i/14;
        o(head,cream,.618*sin(a),.337*cos(a),.066,.402,.33,.677,a,.937)
      }
      o(head,0xffc7ad,0,-.035,.272,1.223,.701,.47,0,.79);
    }else if(raccoon){
      o(head,cream,0,-.124,.179,1.468,.648,.623,0,.87);
      o(head,0x83413a,0,.028,.365,1.115,.237,.284,0,.89)
    }else{
      o(head,cream,0,-.172,.132,1.337,.538,.64,0,.79);
      o(head,coat,0,-.061,.382,.57,.258,.691,0,.84);
      o(head,cream,0,-.141,.386,.558,.169,.644,0,.8);
      line(head,edging,.014,[[-.21,-.104,.63],[0,-.131,.721],[.21,-.104,.63]],true)
    }
    for(let k of sides){
      const a=k*(dolphin?.341:.266),z=sheep?.503:raccoon?.564:.43;
      if(raccoon){
        o(head,edging,.321*k,.013,.375,.638,.42,.369,.217*k,.83);
        o(head,cream,.263*k,.219,.388,.214,.072,.078,.197*k,.92)
      }
      o(eye,ink,a,.004,z,.153,.203,.079,0,.89,true);
      o(eye,0x924b69,a,-.052,z+.033,.098,.049,.022,0,.93,true);
      o(eye,white,a-.021,.046,z+.037,.057,.057,.022,0,.98,true);
      o(eye,white,a+.029,-.019,z+.038,.022,.022,.015,0,.99,true);
      line(sleep,ink,.014,[[a-.076,.021,z+.031],[a,-.013,z+.044],[a+.076,.022,z+.031]],true);
      const bx=k*(dolphin?.46:.415),bz=z-(raccoon?.059:.034);
      o(head,peach,bx,-.097,bz,.171,.082,.065,-.128*k,.87,true);
      for(let i=-1;i<=1;i++)o(head,0xffd5ce,bx+i*.027,-.097,bz+.032,.014,.035,.01,-.23,.68,true);
      if(!dolphin){
        const muzzle=raccoon?.555:.512;
        o(head,cream,.074*k,-.078,muzzle,.218,.166,.124,0,.98);
        line(head,ink,.012,[[0,-.049,muzzle+.071],[.038*k,-.105,muzzle+.068],[.087*k,-.106,muzzle+.064],[.121*k,-.084,muzzle+.053]],true);
      }
      if(sheep){
        o(head,coat,.749*k,-.082,.011,.378,.177,.263,-.42*k,.87);
        o(head,shell,.764*k,-.092,.109,.251,.109,.098,-.42*k,.87);
        o(head,0xb36b46,.638*k,.164,.13,.428,.43,.336);
        const spiral=[];
        for(let j=0;j<=23;j++){
          const a=j*.31-.38,r=.164-j*.0058;
          spiral.push([(.636+sin(a)*r)*k,.159+cos(a)*r,.265+j*.003])
        }
        line(head,0xffc15f,.044,spiral);
        o(head,0xffde85,...spiral[23],.081,.081,.081);
        for(let j=0;j<2;j++)o(head,cream,k*(.078+.158*j),.291+.039*j,.354,.286,.219,.297,-k*.17,.92)
      }else if(raccoon){
        o(head,edging,k*.525,.341,-.062,.414,.454,.241,-k*.42,.76);
        o(head,cream,k*.525,.341,.035,.324,.347,.142,-k*.42,.78);
        o(head,peach,k*.525,.341,.079,.227,.245,.108,-k*.42,.91);
        for(let i=0;i<2;i++)o(head,edging,k*.214,.296-.085*i,.359,.056,.098,.039,-.18*k,.81,true);
      }else{
        o(head,coat,.704*k,-.129,.021,.258,.498,.358,.723*k,.76);
        o(head,accent,.275*k,.186,.403,.183,.072,.076,-k*.14,.79);
      }
      o(head,accent,k*.106,-.386,.345,.249,.155,.137,.319*k,.59);
    }
    if(!dolphin){
      const mz=sheep?.588:.627;
      o(head,sheep?0xbd536b:ink,0,-.032,mz,.125,.082,.063,0,.71,true);
      o(head,white,-.018,-.019,mz+.031,.032,.013,.01,0,.71,true)
    }
    o(head,gold,0,-.4,.389,.154,.161,.13);
    star(head,signal,0,-.395,.454,.057);
    if(sheep){
      // A soft, folded nightcap with a little bell tassel.
      o(crest,accent,.063,.138,-.017,.866,.494,.661,-.145,.79);
      o(crest,accent,.351,.189,0,.561,.32,.449,-.437,.84);
      o(crest,accent,.545,.091,.05,.293,.218,.26,-.809,.78);
      o(crest,cream,0,.039,.066,.973,.154,.798,-.055,.69);
      star(crest,gold,.056,.231,.307,.096,.195);
      star(crest,signal,-.166,.17,.286,.05,-.17);
      star(crest,signal,.263,.165,.297,.031,.21);
      o(crest,white,.638,.015,.079,.239,.236,.247,0,.93);
      o(tail,cream,0,.119,-.143,.437,.437,.437,0,.95);
    }else if(raccoon){
      // Miniature honey pot with a gilded lip and three honey runs.
      o(crest,accent,0,.162,.062,.466,.308,.471,0,.59);
      ring(crest,edging,0,.249,.062,.183,.039,"y");
      ring(crest,gold,0,.265,.062,.194,.039,"y");
      for(let i=-1;i<=1;i++)o(crest,gold,i*.084,.21-.031*(i!==0),.277-i*i*.018,.086,i===1?.222:.136,.084,0,.8);
      o(crest,gold,0,.293,.059,.327,.142,.337,0,.94);
      for(let i=0;i<6;i++)o(tail,i%2?edging:coat,.142*i,.083*i,-.139-.063*i,.327,.364,.375,-.26,.87)
    }else{
      shape(crest,shell,-.048,-.022,-.082,[[-.219,.017],[-.11,.172],[.009,.251],[.183,.317],[.229,.301],[.154,.145],[.188,.017]],.295);
      for(let k of sides)o(tail,shell,k*.156,.09,-.205,.459,.283,.521,k*.54,.76);
      for(let k=0;k<3;k++){
        const bubble=part("fizz"+k,head,k===1?-.341:.296,.422,.067);
        const r=[.083,.061,.044][k];
        ring(bubble,signal,0,0,0,r,.013,'z',true);
        o(bubble,white,-r*.33,r*.37,0,r*.49,r*.37,r*.39,-.62,.85,true)
      }
    }
  });
  const get=name=>chair.getObjectByName(name),base=get("float"),head=get("face"),eyes=get("eyes"),sleep=get("sleep"),crest=get("crest"),tail=get("tail");
  const paws=sides.map(k=>get("paw"+k)),feet=sides.map(k=>get("toe"+k));
  const bubbles=dolphin?[0,1,2].map(i=>get("fizz"+i)):[];
  chair.userData.pose=(time,state="idle",wind=0,distance=0)=>{
    const rest=state==="stun",rush=state==="grab"||state==="chase";
    const t=time*(rush?7.6:3.1),bob=rest?0:sin(t),grab=Ee(wind);
    base.position.y=rest?-.028:.019+.019*bob;
    base.rotation.z=.017*bob;
    head.rotation.z=rest?-.12:.057*sin(t*.44+type);
    head.rotation.x=rest?.131:rush?.045:-.025;
    crest.rotation.z=.06*bob;
    tail.rotation.y=.28*bob;
    const blink=rest||cos(time*2.13+type*.66)>.993;
    eyes.visible=!blink;sleep.visible=blink;
    for(let j=0;j<2;j++){
      const swing=(rush?.124:.021)*bob*sides[j],p=paws[j];
      p.position.z=-.355+grab*(.279+Math.min(.364,distance))+swing;
      p.position.y=.765+grab*.223+.31*swing;
      p.rotation.x=-.341*grab;
      p.rotation.y=-sides[j]*.194*grab;
      feet[j].position.z=.561-swing;
      feet[j].rotation.x=.84*swing
    }
    bubbles.forEach((o,i)=>{
      let q=(.545*time+i/3)%1;
      o.position.y=.373+.317*q;o.position.x=(i===1?-1:1)*(.272+.122*q)+.058*sin(t+i);
      o.scale.setScalar(Math.max(.002,sin(q*PI)));o.visible=!rest
    })
  };
  chair.userData.pose(.713);
  return chair
}

// 左脚草莓牛奶，右脚香芋奶霜。鞋头上仰，第一人称从斜上方也能看见表情。
function makeSlipper(side,soft=false){
  const flip=side?1:-1,night=side?0x54377e:0xa83c65,trim=side?0x9975e9:0xfa749d,
    plush=side?0xe2d4ff:0xffc6d7,velvet=side?0xc7adff:0xff9db4,
    eyeshine=side?0xab79db:0xcb6b78,cream=0xfff1db,honey=0xffb753,sugar=0xfff9ef,ink=0x342037;
  const pet=crewWorkshop('lambslip'+Number(!!side),soft,(part,o,line,shape,star)=>{
    const base=part('bunnyHop'),face=part('plush',base,0,.231,.146),
          eyes=part('eyes',face,0,.007,0),bow=part('bow',face,.092*flip,.156,.201);
    const pearl=new kt.SphereGeometry(1,soft?6:9,soft?4:6);
    function puff(b,c,x,y,z,w,h,d,turn=0,lit=false,rx=0,ry=0){
      b.add(pearl.clone().scale(w*.5,h*.5,d*.5),c,x,y,z,rx,ry,turn,lit)
    }
    // 厚实软底向脚跟收窄，边缘夹一层奶油色滚条。
    function cushion(c,y,w,h,d,z,style){
      const shell=new kt.SphereGeometry(1,soft?16:24,soft?8:12);
      const arr=shell.attributes.position.array;
      for(let j=0;j<arr.length;j+=3){
        const f=v=>Math.sign(v)*Math.abs(v)**style,along=f(arr[j+2]);
        arr[j]=w*.5*f(arr[j])*(1+.124*along);
        arr[j+1]=h*.5*f(arr[j+1])+.016*along*along;
        arr[j+2]=along*d*.5
      }
      shell.computeVertexNormals();
      base.add(shell,c,0,y,z,0,0,0,false)
    }
    cushion(night,.045,.422,.087,.791,0,.66);
    cushion(trim,.083,.455,.109,.808,0,.65);
    cushion(cream,.115,.456,.073,.801,0,.67);
    cushion(velvet,.14,.438,.093,.782,0,.66);
    o(base,trim,0,.166,-.148,.323,.058,.431,0,.72);
    o(base,plush,0,.171,-.149,.302,.052,.395,0,.77);
    // 鞋垫绣小爪印，后跟带一个短提环。
    puff(base,trim,0,.195,-.232,.103,.02,.076);
    for(let i=-1;i<=1;i++)puff(base,trim,i*.047,.198,-.163-.009*Math.abs(i),.033,.013,.042,0,false,0,-i*.31);
    line(base,trim,.015,[[-.034,.134,-.359],[-.029,.194,-.387],[0,.207,-.39],[.029,.194,-.387],[.034,.134,-.359]]);
    o(base,trim,0,.225,.118,.465,.236,.407,0,.8);
    o(base,velvet,0,.258,.122,.455,.255,.36,0,.8);
    const cuff=[];
    for(let i=0;i<=12;i++){
      const a=i*Math.PI/12;
      cuff.push([.206*Math.cos(a),.18+.186*Math.sin(a),-.092+.034*Math.sin(a)])
    }
    line(base,cream,.031,cuff);
    o(base,night,0,.169,-.078,.374,.351,.077,0,.92,false,.16);
    // 绵羊的额前卷毛、耳内软绒和小羊角。
    o(face,cream,0,.003,.049,.503,.345,.344,0,.87);
    o(face,0xffcfb6,0,-.012,.162,.402,.272,.191,0,.87);
    for(const k of [-1,1]){
      const ear=part('flop'+k,face,k*.192,-.008,.067);
      o(ear,cream,.032*k,-.017,0,.113,.081,.08,-.49*k,.93);
      puff(ear,velvet,.036*k,-.02,.03,.075,.045,.022,-.49*k);
      o(face,honey,k*.193,.092,.09,.121,.117,.1,0,.95);
      const coil=[];
      for(let j=0;j<=11;j++){
        const a=j*.561-.21,r=.045-.003*j;
        coil.push([k*(.195+r*Math.sin(a)),.091+r*Math.cos(a),.132+.0013*j])
      }
      line(face,0xffdf86,.011,coil);
      for(let n=0;n<2;n++)puff(face,cream,k*(.183+.019*n),-.049+.072*n,.104,.086,.115,.122);
      o(face,sugar,.128*k,.108,.12,.123,.105,.141,0,.95);
      o(face,sugar,.066*k,.13,.145,.112,.104,.114,0,.95);
      // 圆眼、下眼睑的色光和两粒高光。
      const x=k*.082;
      o(eyes,ink,x,0,.246,.069,.084,.038,0,.92,true);
      puff(eyes,eyeshine,x,-.023,.261,.044,.023,.009,0,true);
      puff(eyes,sugar,x-.011,.014,.265,.024,.024,.009,0,true);
      puff(eyes,0xffffff,x+.012,-.002,.266,.011,.011,.008,0,true);
      puff(face,0xff708a,k*.138,-.033,.231,.068,.041,.028,0,true,0,.41*k);
      for(let i of [-1,1])puff(face,0xffc2bf,k*.137+.009*i,-.032,.245-.004*i*k,.006,.018,.006,-.25,true);
      puff(face,sugar,k*.022,-.038,.251,.075,.052,.032);
      line(face,ink,.0048,[[0,-.025,.269],[.018*k,-.043,.27],[.034*k,-.042,.269],[.046*k,-.032,.264]],true);
    }
    o(face,0xbf5374,0,-.018,.27,.041,.026,.019,0,.88,true);
    puff(face,sugar,-.005,-.014,.279,.011,.006,.006,0,true);
    o(face,sugar,0,.115,.17,.123,.119,.091,0,.91);
    // 蝴蝶结上缝着不同的小扣子，辨别左右脚。
    for(let k of [-1,1]){
      o(bow,trim,k*.041,.002,0,.086,.08,.051,k*.32,.65);
      puff(bow,velvet,.041*k,.002,.025,.043,.017,.015,.22*k)
    }
    puff(bow,honey,0,0,.025,.061,.061,.031);
    if(side)star(bow,0xfff181,0,0,.045,.028,-.17);
    else shape(bow,0xffec8c,0,0,.044,[[0,-.025],[-.022,-.003],[-.024,.011],[-.016,.021],[-.007,.02],[0,.013],[.007,.02],[.016,.021],[.024,.011],[.022,-.003]],.009,true);
  });
  const get=n=>pet.getObjectByName(n),hop=get('bunnyHop'),head=get('plush'),
        eyes=get('eyes'),bow=get('bow'),ears=[get('flop-1'),get('flop1')];
  pet.userData.pose=(time,state='idle')=>{
    const fast=state==='chase',t=time*(fast?11.8:5.2)+side*2.7,
      paw=Math.sin(t),step=paw*paw,land=Math.cos(2*t),sway=Math.sin(t-.52);
    hop.position.y=.004+(fast?.045:.019)*step;
    hop.rotation.z=(fast?.068:.037)*paw;
    hop.rotation.x=(fast?.114:.057)*Math.sin(t*2);
    hop.scale.set(.966,.927*(1-(fast?.052:.031)*land),.966);
    head.rotation.x=-.45+.046*Math.sin(2*t-.35);
    head.rotation.z=flip*.072*sway;
    bow.rotation.z=-flip*.26+.084*sway;
    eyes.scale.y=.08+.92*Ee((1-Math.cos(time*2.12+side+.42))*47);
    for(let j=0;j<2;j++)ears[j].rotation.z=(j?1:-1)*(.19*Math.cos(2*t-.63)+.08)
  };
  pet.userData.pose(.39);return pet
}


// All maps share one sealed present. Contents only exist once somebody opens it.
function makeLootBoxes(scene,soft){
  const gift=new kt.Group(),batch=new We(gift),pink=0xff467e,rose=0xe22862,peach=0xff91a9,
        ivory=0xfff0ce,honey=0xffae44,ink=0x703453;
  gift.name="神秘礼盒";
  // Keep the edges of the lid, satin bands and medallion smooth in both renderers.
  const round=(color,x,y,z,w,h,d,r)=>{
    const mesh=new kt.BoxGeometry(w,h,d,3,3,3),pos=mesh.attributes.position,nor=mesh.attributes.normal;
    for(let i=0;i<pos.count;i++){
      const v=new Jn().fromBufferAttribute(pos,i),base=v.clone();
      base.x=Ee(v.x,r-w/2,w/2-r);base.y=Ee(v.y,r-h/2,h/2-r);base.z=Ee(v.z,r-d/2,d/2-r);
      v.sub(base).normalize();
      nor.setXYZ(i,v.x,v.y,v.z);
      v.multiplyScalar(r).add(base);pos.setXYZ(i,v.x,v.y,v.z)
    }
    batch.add(mesh,color,x,y,z)
  };
  round(ivory,0,.328,0,.804,.608,.804,.052);
  round(honey,0,.594,0,.818,.052,.818,.022);
  round(pink,0,.329,0,.128,.611,.814,.019);
  round(pink,0,.329,0,.814,.611,.128,.019);
  round(peach,0,.69,0,.864,.158,.864,.041);
  round(pink,0,.693,0,.142,.168,.878,.018);
  round(pink,0,.693,0,.878,.168,.142,.018);
  for(let s of [-1,1]){
    const path=[[0,.821,0],[.119,.945,.018],[.246,.976,.033],[.295,.877,.015],
      [.205,.825,0],[.068,.824,0],[0,.832,0]].map(([x,y,z])=>new Jn(x*s,y,z*s));
    const loop=new kt.TubeGeometry(new kt.CatmullRomCurve3(path),soft?12:20,.029,8,false);
    loop.scale(1,1,2.5);
    batch.add(loop,pink,0,0,0);
    batch.b(rose,s*.136,.815,0,.23,.023,.106,s*.83);
  }
  round(honey,0,.862,0,.153,.133,.18,.046);
  for(let face=0;face<4;face++){
    const angle=face*Math.PI/2,dx=Math.sin(angle),dz=Math.cos(angle),axis=face%2?"x":"z";
    const at=(x,y,z)=>[z*dx+x*dz,y,z*dz-x*dx];
    batch.cyl(rose,...at(0,.33,.412),.166,.018,axis,false,20);
    batch.cyl(honey,...at(0,.337,.426),.147,.016,axis,false,20);
    batch.cyl(ivory,...at(0,.337,.435),.126,.009,axis,false,20);
    batch.pipe(ink,.019,[[-.056,.375],[-.029,.404],[.024,.405],[.052,.371],[.041,.345],[.007,.326],[0,.302]]
      .map(([x,y])=>at(x,y,.442)),soft?8:12);
    batch.cyl(ink,...at(0,.263,.443),.019,.014,axis,false,8);
    for(let s of [-1,1]){
      batch.cyl(peach,...at(.263*s,.189,.401),.036,.008,axis,false,8);
      batch.b(honey,...at(.264*s,.462,.403),.069,.069,.009,angle,false,Math.PI/4)
    }
  }
  batch.end();
  return gift;
}
pn.push(
 {name:"棉团羊",role:"跟班型",reach:2.06,speed:3.05,view:12,tick:1.08,color:"#ffa7d5",ability:"带两只棉拖出场。棉拖双倍视听，静默追击，一只套脚会叫来另一只。可用脱鞋键解除。"},
 {name:"蜜糖小浣熊",role:"陷阱型",reach:1.92,speed:3.12,view:12,tick:1.07,color:"#ffc66f",ability:"巡逻时会留下蜂蜜饼干陷阱。踩中会减速并暴露位置，蹲行就能安全通过。"},
 {name:"汽水海豚",role:"泡泡型",reach:1.88,speed:3.32,view:14,tick:1.1,color:"#71f4ef",ability:"发现你后发射一颗汽水泡，命中会消耗体力。看见蓄力提示时，蹲下或横移避开。"}
);
const hoverProfile53={rank:0,name:"悬浮椅",zones:"仅运送",phases:[{text:"运送",active:[]},{text:"运送",active:[]}]};
const hoverTypes53=[27,28,29,30,31];
pn.push(...[
  ["云朵兔","冲刺型","#7ff6d8",1.70,3.7,14,"直线冲到你面前，看到蓄力时横移。"],
  ["铃音猫","追踪型","#ffdb6b",1.85,3.5,15,"铃响时停步或蹲下，否则会被持续追踪 8 秒。"],
  ["泡泡鲸","减速型","#7cdcff",1.85,3.3,13,"发射减速泡。离开落点或躲到掩体后。"],
  ["磁力狐","牵引型","#d6adff",1.75,3.4,13,"磁吸会把你拉近，蹲下或绕到墙后可躲开。"],
  ["星盾熊","防护型","#ffad96",1.95,3.1,14,"正面盾能挡一次干扰，9 秒后恢复。可绕后或再命中一次。"]
].map(([name,role,color,reach,speed,view,detail])=>({name,role,color,reach,speed,view,tick:0,ability:detail+"丢失视野后会加速搜索。抓到你就运往最近的椅子，决战时送往大 BOSS。"})));
function makeHover53(index,soft=false){
  const {sin,cos,PI}=Math,side=[-1,1],rabbit=index===0,cat=index===1,whale=index===2,fox=index===3,bear=index===4;
  const [coat,hull,dark,light,rose,flare]=[
    [0x99f6dc,0x15baae,0x196383,0xe7fff5,0xff909d,0x85fff2],
    [0xffdc72,0xee9040,0x90424c,0xfff5ca,0xec5252,0xffec7f],
    [0x65bff6,0x5469d7,0x373c86,0xe1faff,0xff86b6,0x89f9ff],
    [0xce98ff,0x875bde,0x4b358e,0xffedff,0xff6390,0xffabff],
    [0xffb893,0xf37068,0x8a3b56,0xffffde,0xef6a86,0xffe180]
  ][index];
  const night=0x242846,jet=0x444868,warm=0xffbe47,lemon=0xffeb86,milk=0xfff9ed,eyeInk=0x31213b;
  const chair=crewWorkshop('hover53-'+index,soft,(part,o,line,shape,star,ring)=>{
    const base=part('hoverDeck'),face=part('hoverFace',base,0,1.71,-.292),
      eyes=part('hoverGaze',face),shut=part('hoverShut',face),jewel=part('hoverCharm',face,0,-.363,.292);
    const pipe=(b,c,r,pts,bright=false)=>line(b,c,r,pts,bright);
    const circle=(b,c,x,y,z,r,d,ax='z',lit=false)=>b.cyl(c,x,y,z,r,d,ax,lit,soft?12:22);
    function feather(b,c,x,y,z,w,h,tilt){
      o(b,c,x,y,z,w,h,.146,tilt,.83)
    }
    function heart(b,c,x,y,z,r){
      const pts=[];
      for(let i=0;i<22;i++){const a=i*PI/11;pts.push([r*sin(a)**3,r*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+1.9)/16])}
      shape(b,c,x,y,z,pts,.033)
    }
    function shield(b,x,y,z,s){
      const plate=(c,at,w,glow)=>shape(b,c,x,y,at,[[0,.85],[.81,.64],[.72,-.28],[.44,-.69],[0,-1.02],[-.44,-.69],[-.72,-.28],[-.81,.64]].map(([a,d])=>[a*w,d*w]),.043,glow);
      plate(warm,z,s);plate(hull,z+.027,s*.77);star(b,light,x,y,z+.064,.50*s)
    }
    // 椅背、包边、三段式靠垫和悬空的环形发动机。
    o(base,dark,0,.585,0,1.43,.237,1.04,0,.52);
    o(base,flare,0,.613,.017,1.526,.136,1.122,0,.49,true);
    o(base,hull,0,.673,.032,1.559,.199,1.17,0,.49);
    o(base,coat,0,.733,.054,1.489,.154,1.157,0,.48);
    o(base,dark,0,.776,.079,1.302,.107,1.092,0,.48);
    o(base,light,0,.807,.094,1.185,.152,1.052,0,.54);
    o(base,coat,0,1.183,-.438,1.245,1.127,.453,0,.51,false,-.118);
    o(base,hull,0,1.228,-.403,1.218,.988,.532,0,.5,false,-.15);
    o(base,light,0,1.131,-.234,1.036,.811,.298,0,.56,false,-.14);
    for(let i=0;i<3;i++)o(base,i===1?milk:light,0,.925+.136*i,-.112-.024*i,.913,.143,.131,0,.55,false,-.154);
    o(base,dark,0,1.18,-.655,.802,.64,.088,0,.56,false,-.111);
    o(base,hull,0,1.18,-.695,.674,.54,.089,0,.5);
    for(let i=-1;i<=1;i++)o(base,flare,0,1.15+.115*i,-.743,.35-.072*Math.abs(i),.043,.023,0,.59,true);
    o(base,dark,0,.679,.624,.383,.142,.049,0,.55);
    for(let i=-1;i<=1;i++)o(base,i===0?lemon:flare,.105*i,.68,.65,.065,.06,.026,0,.54,true);
    circle(base,night,0,.478,0,.446,.114,'y');
    circle(base,jet,0,.427,0,.404,.082,'y');
    ring(base,flare,0,.398,0,.362,.033,'y',true);
    const rotor=part('hoverReactor',base,0,.409,0);
    for(let j=0;j<6;j++){
      const a=j*PI/3;
      rotor.b(hull,.217*sin(a),.003,.217*cos(a),.048,.036,.27,a+.24)
    }
    circle(rotor,flare,0,-.024,0,.129,.027,'y',true);
    for(let k of side){
      const x=k*.664;
      o(base,dark,x,.829,.018,.339,.397,1.03,0,.51);
      o(base,hull,x,.878,.028,.326,.366,1.098,0,.49);
      o(base,light,x,.972,.067,.291,.291,1.061,0,.55);
      o(base,coat,x,.978,.511,.282,.276,.226,0,.73);
      o(base,dark,x,.961,.605,.171,.169,.069,0,.9);
      o(base,flare,x,.961,.638,.108,.105,.032,0,.92,true);
      // 两侧矢量喷口使底部轮廓和常规椅区别开。
      const engine=part('hoverJet'+k,base,k*.727,.628,.107);
      circle(engine,dark,0,0,0,.226,.271,'y');
      circle(engine,coat,0,.048,0,.242,.139,'y');
      circle(engine,hull,0,-.031,0,.24,.088,'y');
      circle(engine,night,0,-.115,0,.214,.106,'y');
      circle(engine,flare,0,-.108,0,.218,.043,'y',true);
      circle(engine,jet,0,-.179,0,.178,.064,'y');
      circle(engine,flare,0,-.211,0,.148,.037,'y',true);
      const flow=part('hoverFlow'+k,engine,0,-.232,0);
      ring(flow,flare,0,-.045,0,.119,.016,'y',true);
      ring(flow,light,0,-.103,0,.067,.01,'y',true);
      // 伸缩机械手只负责拉回乘员，尖端是一对带肉垫的软爪。
      const boom=part('hoverBoom'+k,base);
      circle(boom,jet,0,0,.5,.072,1);circle(boom,dark,0,0,.187,.105,.375);
      for(let t of [.11,.265,.67])circle(boom,flare,0,0,t,t<.5?.11:.077,.06,'z',true);
      circle(base,dark,k*.756,1.132,-.275,.177,.154,'x');
      circle(base,coat,k*.855,1.132,-.275,.142,.068,'x');
      circle(base,hull,k*.896,1.132,-.275,.107,.034,'x');
      ring(base,flare,k*.915,1.132,-.275,.065,.017,'x',true);
      const paw=part('hoverPaw'+k,base);
      o(paw,hull,0,0,-.02,.334,.326,.295,0,.78);
      o(paw,milk,0,.013,.055,.31,.295,.208,0,.86);
      o(paw,rose,0,.006,.153,.168,.126,.041,0,.83);
      for(let j=-1;j<=1;j++){
        o(paw,milk,.103*j,.151-.032*Math.abs(j),.056,.119,.142,.153,-j*.39,.87);
        o(paw,rose,.103*j,.159-.032*Math.abs(j),.127,.066,.075,.029,-j*.39,.93)
      }
      o(paw,light,-k*.161,-.004,.057,.117,.17,.132,-k*.48,.87);
      // 侧翼根据型号变化，折叠姿态会跟随转向和抓取。
      const wing=part('hoverWing'+k,base,k*.663,1.02,-.38);
      if(rabbit){
        for(let j=0;j<3;j++)feather(wing,j===1?light:milk,(.26-.041*j)*k,.207-.144*j,-.037*j,.489-j*.062,.143,(.638-.197*j)*k)
      }else if(cat){
        shape(wing,hull,0,0,-.057,[[0,0],[k*.383,.378],[k*.349,.052],[k*.156,-.101]],.098);
        shape(wing,light,0,0,0,[[k*.042,.028],[k*.323,.289],[k*.276,.082],[k*.158,-.016]],.044)
      }else if(whale){
        feather(wing,hull,.124*k,.105,0,.525,.284,.661*k);
        feather(wing,coat,.197*k,.142,.037,.419,.138,.661*k)
      }else if(fox){
        for(let j=0;j<2;j++){
          const a=.19-.199*j;
          shape(wing,j?rose:hull,0,a,0,[[k*-.09,-.124],[k*.387,.172],[k*.254,-.104],[k*.06,-.19]],.099);
          shape(wing,light,0,a,.057,[[0,-.081],[k*.304,.091],[k*.181,-.067]],.025,true)
        }
      }else{
        shield(wing,k*.148,.047,0,.275)
      }
    }
    // 玩偶头像。特色部件位于独立关节上，剧场里可为座位腾空。
    o(face,coat,0,0,0,whale?1.452:1.306,.79,.811,0,whale?.91:.74);
    o(face,light,0,-.082,.124,whale?1.402:1.262,.65,.696,0,.83);
    o(face,coat,0,.054,.158,whale?1.374:1.246,.57,.634,0,.88);
    if(whale)o(face,light,0,-.115,.163,1.371,.468,.69,0,.86);
    if(fox){
      for(let k of side)o(face,light,.254*k,-.039,.34,.631,.354,.261,.299*k,.8);
      o(face,light,0,-.108,.411,.355,.253,.181,0,.91)
    }
    for(let k of side){
      const ear=part('hoverEar'+k,face,.404*k,.237,-.018);
      if(rabbit){
        o(ear,coat,.053*k,.161,0,.243,.632,.222,-k*.32,.84);
        o(ear,rose,.055*k,.178,.093,.123,.452,.072,-k*.32,.87);
        o(ear,milk,.045*k,.076,.048,.225,.177,.162,0,.93)
      }else if(cat||fox){
        const pts=[[.018,-.107],[.244,-.052],[.219,fox?.429:.323],[.16,fox?.463:.361],[-.232,.036]];
        shape(ear,fox?hull:coat,0,0,0,pts.map(([x,y])=>[k*x,y]),.236);
        shape(ear,rose,k*.024,.007,.124,pts.map(([x,y])=>[k*x*.71,y*.75]),.043);
        if(fox)shape(ear,light,0,0,.127,[[.096*k,.382],[.216*k,.321],[.219*k,.429],[.16*k,.463]],.034)
      }else if(whale){
        o(ear,hull,.031*k,.073,0,.374,.21,.189,.318*k,.93);
        o(ear,light,.088*k,.076,.079,.166,.071,.058,.318*k,.9)
      }else{
        o(ear,dark,.055*k,.076,0,.403,.387,.26,0,.95);
        o(ear,coat,.055*k,.076,.059,.373,.348,.239,0,.95);
        o(ear,rose,.048*k,.087,.154,.217,.2,.093,0,.98)
      }
      // 飞行耳机和触点。
      const hz=whale?.694:.618;
      circle(face,dark,hz*k,-.023,-.007,.174,.112,'x');
      circle(face,hull,(hz+.063)*k,-.023,-.007,.142,.057,'x');
      circle(face,flare,(hz+.096)*k,-.023,-.007,.092,.025,'x',true);
      ring(face,light,(hz+.11)*k,-.023,-.007,.074,.014,'x');
      // 眼神光、腮红和笑眯眯的休眠表情。
      const xx=k*(whale?.286:.231),ey=whale?-.014:.006,depth=whale?.481:fox?.474:.456;
      const width=cat?.154:bear?.167:.143;
      o(eyes,eyeInk,xx,ey,depth,width,.189,.079,fox?-.138*k:0,.84);
      o(eyes,dark,xx,ey-.032,depth+.033,width*.71,.096,.028,0,.81);
      o(eyes,flare,xx+.014*k,ey-.054,depth+.052,.063,.034,.016,0,.86,true);
      o(eyes,milk,xx-.017,ey+.042,depth+.042,.062,.061,.018,0,1,true);
      o(eyes,milk,xx+.03,ey+.001,depth+.054,.027,.027,.012,0,1,true);
      pipe(shut,eyeInk,.018,[[xx-.071,ey+.024,depth+.023],[xx,ey-.027,depth+.038],[xx+.071,ey+.024,depth+.023]]);
      const cx=(whale?.402:.365)*k,cz=whale?.44:fox?.433:.423;
      o(face,0xff83a2,cx,-.107,cz,.161,.08,.047,.063*k,.91,false,0,.282*k);
      for(let j=-1;j<=1;j++)o(face,0xffe2da,cx+.032*j,-.106,cz+.026-.009*j*k,.011,.037,.009,-.33,.89,true);
      if(cat)for(let n=0;n<2;n++)pipe(face,dark,.009,[[.401*k,-.036-.032*n,.387],[.625*k,.021-.131*n,.298]]);
    }
    if(whale){
      pipe(face,eyeInk,.016,[[-.127,-.06,.498],[0,-.12,.514],[.127,-.06,.498]]);
      for(let i=-1;i<=1;i++)o(face,hull,.133*i,.228-.019*Math.abs(i),.389,.088,.059,.069,0,.91);
      const foam=part('hoverFoam',face,0,.343,0);
      for(let j=0;j<3;j++){
        const q=(j-1)*.216,level=j===1?.263:.137,w=j===1?.115:.078;
        o(foam,flare,q,level,0,w*2,w*2,w*2,0,.96);o(foam,milk,q-.028,level+.035,w,.048,.038,.019,0,.93,true)
      }
    }else{
      const nz=fox?.532:bear?.551:.509;
      if(bear)o(face,milk,0,-.085,.451,.344,.212,.158,0,.92);
      o(face,fox||bear?eyeInk:rose,0,-.048,nz,.104,.064,.074,0,.86);
      for(let k of side)pipe(face,eyeInk,.013,[[0,-.066,nz+.004],[.066*k,-.11,nz],[.126*k,-.071,nz-.017]]);
    }
    if(rabbit){
      for(let k of [-1,0,1])o(face,milk,.146*k,.302-(k?.053:0),.279,k?.247:.301,k?.203:.268,.25,0,.89);
      star(face,warm,.369,.247,.36,.107,.31);
      heart(jewel,rose,0,-.043,.094,.139);o(jewel,milk,-.064,.011,.116,.048,.027,.014,.49,.9,true)
    }else if(cat){
      for(let j=-1;j<=1;j++)o(face,hull,.119*j,.263,.326,.061,.126-.023*Math.abs(j),.066,j*.26,.78);
      o(jewel,rose,0,.018,0,.474,.098,.163,0,.62);
      o(jewel,warm,0,-.024,.081,.236,.231,.18,0,.97);
      o(jewel,lemon,0,.003,.152,.227,.027,.043);
      o(jewel,eyeInk,0,-.066,.164,.044,.049,.018);
      star(face,warm,.417,.198,.343,.108,-.15)
    }else if(whale){
      star(jewel,warm,0,-.021,.076,.136,.177)
    }else if(fox){
      shape(face,light,0,.219,.398,[[0,.118],[.085,.045],[0,-.092],[-.085,.045]],.049);
      pipe(jewel,dark,.044,[[-.102,.028,.043],[-.083,-.084,.043],[0,-.124,.043],[.083,-.084,.043],[.102,.028,.043]]);
      for(let k of side)o(jewel,k>0?0x50d7ff:rose,k*.101,.034,.046,.097,.112,.104,0,.46,true)
    }else{
      shield(face,0,.275,.345,.144);shield(jewel,0,0,.079,.137)
    }
  });
  const pick=s=>chair.getObjectByName(s),deck=pick('hoverDeck'),head=pick('hoverFace'),eyes=pick('hoverGaze'),closed=pick('hoverShut'),badge=pick('hoverCharm'),rotor=pick('hoverReactor'),foam=pick('hoverFoam');
  const kit=side.map(k=>({k,wing:pick('hoverWing'+k),ear:pick('hoverEar'+k),jet:pick('hoverJet'+k),flow:pick('hoverFlow'+k),boom:pick('hoverBoom'+k),hand:pick('hoverPaw'+k)}));
  deck.scale.x=.934;
  for(const {wing} of kit)wing.scale.x=.86;
  const axis=new kt.Vector3(0,0,1),vec=new kt.Vector3();
  chair.userData.pose=(time,state='idle',wind=0,distance=0)=>{
    const stun=state==='stun',run=state==='grab'||state==='chase',t=time*(run?6.62:3.09)+index*.94;
    const lift=stun?0:sin(t),reach=stun?0:Ee(wind),yaw=sin(t*.55);
    deck.position.y=stun?-.18:.045*lift;
    deck.rotation.z=stun?.08:.033*yaw*(1-reach);
    deck.rotation.x=stun?.09:run?.046-.021*lift:.014*lift;
    head.rotation.set(stun?.249:run?.053:-.018+.033*lift,.109*yaw*(1-reach),stun?-.126:.052*cos(t*.6));
    eyes.visible=!stun;closed.visible=stun;
    eyes.scale.y=.05+.95*Ee(Math.abs((time+.653*index)%3.75-.316)*14);
    badge.rotation.z=stun?0:(cat?.326:.137)*cos(t);
    rotor.rotation.y=stun?0:time*(run?13:7);
    if(foam)foam.position.y=.343+.068*lift;
    for(const {k,wing,ear,jet,flow,boom,hand} of kit){
      ear.rotation.z=k*(stun?-.52:.087*lift+.119*reach);
      wing.rotation.z=k*(stun?-.68:(rabbit?.33:.142)*sin(t*(run?1.95:1.32))+.24*reach);
      wing.rotation.y=-k*(run?.26:.08);
      jet.rotation.z=k*(stun?-.12:.12+.067*lift);
      jet.rotation.x=run?.31:.043;
      flow.visible=!stun;
      flow.scale.y=1.27+.33*sin(t*2.18+k)+(run?.51:0);
      const x=k*(.836+.043*yaw-.404*reach),y=1.193+.061*lift+.041*k*yaw+(stun?-.28:reach*.079);
      const z=.464+.039*k*lift+reach*(.895+Math.max(0,Math.min(distance,1.74)));
      hand.position.set(x,y,z);hand.rotation.set(stun?1.335:.119+.14*lift+reach*.416,-k*(.09+reach*.447),k*(.09+.196*cos(t+k)));
      boom.position.set(.744*k,1.132,-.275);
      vec.subVectors(hand.position,boom.position);boom.scale.z=vec.length();boom.quaternion.setFromUnitVectors(axis,vec.normalize())
    }
  };
  chair.userData.pose(0);return chair
}
function makeBasic54(kind,soft=false){
 const {sin,cos,PI}=Math,sides=[-1,1];
 const frog=kind===0,panda=kind===1,ax=kind===2,pup=kind===3,berry=kind===4,koala=kind===5,lion=kind===6,dino=kind===7;
 const [main,coat,trim,ink,pad,accent,light]=[
 [0x99ed75,0x54cc88,0x22a880,0x206457,0xfff9c5,0xff8297,0xefff89],
 [0xfffcf1,0x68d5ac,0x338f87,0x303249,0xf5fff1,0xa0d553,0xe2ff87],
 [0xffcee9,0xff95be,0xd76ba8,0x864884,0xfff3fc,0xff607f,0xffec8d],
 [0xffbd68,0xfb903e,0xce6541,0x7e4336,0xfff3cf,0xf45552,0xffe774],
 [0xffe8c7,0xff6872,0xdd415c,0x953550,0xfff8e6,0x5fc584,0xffe7ae],
 [0xaecbf8,0x83aaf3,0x667dc1,0x3f467b,0xf4fbff,0x44d1b7,0x9dffdf],
 [0xffd76c,0xff9d3e,0xe3672a,0x943934,0xfff8c5,0xe64a39,0xfff893],
 [0x6cede1,0x21bfce,0x3784c0,0x235190,0xdffcff,0xffad44,0x99ffea]
 ][kind];
 const white=0xfffdf5,dark=0x302642,tire=0x302e4b,cheek=0xff8ca1,gold=0xffcf52,leaf=0x4ec682;
 const model=crewWorkshop('basic54-'+kind,soft,(part,o,pipe,cut,star,ring)=>{
   const base=part("float"),seat=part("seat",base),face=part("face",seat,0,1.715,-.263),
    blink=part("pupils",face),shut=part("shut",face),tuft=part("tuft",face,0,.351,0),tail=part("tail",seat,0,.685,-.65);
   const disk=(b,c,x,y,z,r,d,axis='z',lit=false)=>b.cyl(c,x,y,z,r,d,axis,lit,soft?12:20);
   function petal(b,c,x,y,z,a,w=.097,h=.207,d=.087){o(b,c,x,y,z,w,h,d,a,.94)}
   function daisy(b,c,x,y,z,s=1){
     for(let j=0;j<5;j++){
       let a=j*2*PI/5;
       petal(b,c,x+.067*s*sin(a),y+.067*s*cos(a),z,-a,.088*s,.126*s,.07*s)
     }
     o(b,gold,x,y,z+.03*s,.1*s,.1*s,.071*s,0,.98)
   }
   function gem(b,x,y,z,s){
     if(frog||ax||berry)daisy(b,berry?white:frog?0xff9fc5:0xffe5fd,x,y,z,s);
     else if(panda||koala){
       for(let k of sides)petal(b,k<0?0xb9e563:leaf,x+k*.045*s,y+.006*s,z,-k*.68,.091*s,.195*s,.057)
     }else if(pup){
       for(let k of sides)o(b,accent,x+.039*k*s,y,z,.131*s,.197*s,.057,-k*.64,.85)
     }else if(lion){
       for(let j=0;j<8;j++){
         const a=j*PI/4;
         petal(b,accent,x+.09*s*sin(a),y+.09*s*cos(a),z,-a,.046*s,.079*s,.037)
       }
       o(b,gold,x,y,z+.019,.139*s,.139*s,.081,0,.97)
     }else star(b,gold,x,y,z,.114*s,.21)
   }
   // 双色轮毂、包边、夹心坐垫与软靠背。
   o(base,ink,0,.262,-.023,1.478,.205,1.212,0,.44);
   o(base,light,0,.328,-.012,1.565,.105,1.295,0,.47,true);
   o(base,trim,0,.415,.008,1.656,.212,1.37,0,.44);
   o(seat,coat,0,.992,-.409,1.342,1.401,.551,0,.48,false,-.143);
   o(seat,main,0,.522,.033,1.576,.220,1.385,0,.51);
   o(seat,trim,0,.619,.091,1.329,.175,1.284,0,.43);
   o(seat,pad,0,.679,.118,1.225,.241,1.334,0,.51);
   o(seat,pad,0,1.09,-.223,1.17,.887,.351,0,.49,false,-.188);
   for(let j=-1;j<=1;j++){
     if(pup||dino||panda)o(seat,main,0,1.047+j*.154,-.041-j*.032,.945,.15,.109,0,.68,false,-.178);
     else o(seat,main,j*.307,1.034,-.06,.293,.477,.126,0,.58,false,-.165)
   }
   o(seat,ink,0,.463,.732,.368,.167,.077,0,.52);
   for(let j=-1;j<=1;j++)o(seat,j?light:gold,j*.093,.464,.773,.06,.051,.021,0,.58,true);
   o(seat,trim,0,1.013,-.68,1.072,.636,.16,0,.47);
   const skirt=part("frontSkirt",seat);
   if(frog||ax||lion||berry){
     for(let j=-2;j<=2;j++){
       const a=.23*j;
       o(skirt,lion?(j%2?trim:coat):berry?(j%2?leaf:accent):j%2?coat:main,.231*j,.414+.035*j*j,.662-.011*j*j,.267,.244,.152,a,.841);
       if(berry)o(skirt,pad,.228*j,.426+.035*j*j,.735-.011*j*j,.053,.076,.029,a,.894)
     }
   }else if(panda||koala){
     for(let k of sides){
       o(skirt,ink,.34*k,.475,.689,.453,.144,.111,0,.574);
       for(let j=-1;j<=1;j++)o(skirt,main,.335*k+.099*j,.478,.741,.052,.097,.038,-.238,.539)
     }
   }else if(dino){
     for(let k of sides)for(let j=0;j<3;j++)o(skirt,main,(.261+j*.09)*k,.459,.697,.054,.092,.04,k*.223,.594)
   }else{
     for(let k of sides){
       o(skirt,trim,.36*k,.473,.7,.331,.124,.097,0,.591);
       o(skirt,light,.36*k,.473,.753,.262,.047,.035,0,.528,true)
     }
   }
   o(seat,ink,0,1.027,-.735,.68,.414,.126,0,.62);
   for(let j=-1;j<=1;j++)o(seat,light,0,1.047+.086*j,-.806,.386-.11*(j*j),.035,.022,0,.51,true);
   for(const k of sides){
     const arm=part("arm"+k,seat,.673*k,.818,-.309),paw=part("mitten"+k,arm,0,.095,.989);
     const wheel=part("wheel"+k,base,k*.584,.21,.424);
     disk(wheel,tire,0,0,0,.207,.232,'x');
     disk(wheel,trim,k*.099,0,0,.183,.089,'x');
     disk(wheel,main,k*.146,0,0,.133,.021,'x');
     disk(wheel,ink,k*.163,0,0,.072,.034,'x');
     for(let j=0;j<3;j++)o(wheel,pad,k*.16,.101*cos(j*2*PI/3),.101*sin(j*2*PI/3),.023,.035,.035);
     disk(base,tire,.504*k,.172,-.451,.163,.256,'x');
     disk(base,coat,.648*k,.172,-.451,.114,.06,'x');
     o(seat,coat,.659*k,.635,-.018,.444,.512,1.224,0,.57);
     o(seat,ink,.67*k,.757,-.013,.402,.315,1.159,0,.52);
     const slider=part("rail"+k,seat,.673*k,.757,-.324);
     disk(slider,ink,0,0,.505,.127,1);
     disk(slider,trim,0,0,.166,.154,.309);
     disk(slider,pad,0,0,.65,.093,.427);
     for(let j=0;j<2;j++)disk(slider,light,0,0,.371+j*.18,.138,.058,'z',true);
     o(arm,trim,0,.055,.396,.428,.363,1.18,0,.49,false,-.036);
     o(arm,panda?ink:main,0,.166,.39,.45,.252,1.139,0,.55,false,-.032);
     disk(arm,ink,.205*k,.057,.101,.144,.064,'x');
     disk(arm,coat,.247*k,.057,.101,.1,.04,'x');
     disk(arm,light,.273*k,.057,.101,.052,.023,'x',true);
     if(panda||pup||koala){
       for(let j=0;j<3;j++)o(arm,panda?accent:trim,k*.222,.119,.411+j*.087,.035,.137,.039,0,.69,false,.346)
     }else if(frog||berry||lion){
       for(let j=0;j<3;j++)o(arm,lion?accent:berry?leaf:trim,k*.221,.115,.377+j*.139,.071,.127,.124,0,.921)
     }else if(ax){
       for(let j=0;j<3;j++)o(arm,accent,k*(.251-j*.016),.103,.386+j*.133,.177,.247-j*.046,.109,.17,.91,false,.498)
     }else{
       for(let j=0;j<3;j++)o(arm,accent,k*.187,.222,.36+j*.147,.168,.229,.128,-k*.402,.926)
     }
     // 只有一组抓手，前端的软爪伸到座位外侧。
     o(paw,coat,0,0,-.053,.469,.459,.265,0,.73);
     o(paw,panda?ink:pad,0,.01,.025,.411,.384,.235,0,.79);
     if(frog||ax||dino){
       for(let j=-1;j<=1;j++){
         o(paw,main,j*.118,.105-.023*Math.abs(j),.112,.149,.189,.123,-.235*j,.93);
         o(paw,dino?white:cheek,j*.118,.129-.023*Math.abs(j),.17,.086,.082,.049,0,.94)
       }
       o(paw,coat,0,-.051,.126,.175,.114,.048,0,.9)
     }else if(pup||panda||koala){
       let c=panda?cheek:pup?0xff956b:trim;
       o(paw,c,0,-.035,.137,.176,.116,.039,0,.76);
       for(let j=-1;j<=1;j++)o(paw,c,.099*j,.079-.022*j*j,.135,.066,.08,.036,-.39*j,.89)
     }else gem(paw,0,.015,.159,1.12);
   }
   // 不同轮廓的头枕和耳饰。眼睛可独立眨动，停机时换成弯曲的闭眼线。
   const width=frog?1.492:ax?1.381:koala?1.287:lion?1.228:1.402;
   const height=frog?.748:pup?.886:berry?.876:.84;
   const depth=berry?.819:.911;
   const roundness=pup?.429:dino?.586:frog?.752:.831;
   o(face,berry?coat:main,0,0,0,width,height,depth,0,roundness);
   if(frog){
     o(face,pad,0,-.127,.248,1.198,.414,.439,0,.835);
     // 荷叶偏戴，留出青蛙两只高眼眶。
     o(tuft,trim,-.223,.08,.046,.723,.11,.526,.201,.87);
     o(tuft,leaf,-.244,.106,.043,.684,.113,.49,.201,.88);
     daisy(tuft,0xff9abe,-.293,.227,.188,1.205);
     o(tail,leaf,0,.012,-.127,.385,.249,.317,0,.94);
   }else if(panda){
     o(tail,ink,0,.036,-.145,.341,.325,.319,0,.98);
     pipe(tuft,trim,.023,[[0,-.021,.151],[.034,.138,.133],[.001,.205,.146]]);
     petal(tuft,leaf,-.087,.205,.154,.915,.154,.332,.12);
     petal(tuft,accent,.121,.165,.147,-1.12,.138,.316,.098)
   }else if(ax){
     // 半透明感的浅色额斑和外鳃。
     for(let j=-1;j<=1;j++)o(face,white,.122*j,.239-j*j*.039,.364,.079,.06,.048,0,.9);
     for(let j=0;j<3;j++){
       const b=part("bubble"+j,face);
       ring(b,light,0,0,0,.076-j*.015,.011,'z',true);
       o(b,white,-.021,.019,0,.032,.029,.025,0,.97,true)
     }
     for(let k of sides)petal(tail,coat,k*.112,.109,-.175,-k*.619,.219,.469,.257)
   }else if(pup){
     // 吐司边与面包芯，白色鼻梁一直延伸到眉间。
     o(face,trim,0,.053,-.132,1.491,1.037,.676,0,.428);
     o(face,0xffe2a6,0,.056,.089,1.421,.948,.624,0,.427);
     o(face,pad,0,-.149,.294,1.312,.419,.395,0,.742);
     o(face,pad,0,.072,.439,.216,.548,.093,0,.895);
     o(tuft,gold,.055,.195,.114,.437,.147,.422,-.092,.377,false,0,.43);
     o(tail,main,0,.08,-.156,.362,.361,.362,0,.868);
     o(tail,pad,0,.052,-.231,.331,.216,.273,0,.86)
   }else if(berry){
     // 草莓刺猬，用莓籽、叶冠和软刺组成一体的帽沿。
     o(face,main,0,-.069,.261,1.182,.648,.517,0,.84);
     for(let j=0;j<12;j++){
       const a=PI*(j-5.5)/9.1,x=.61*sin(a),y=.37*cos(a);
       o(face,j%2?coat:trim,x,y,.027,.313,.365,.663,-a,.872);
       if(Math.abs(j-5.5)>1)petal(face,light,x*1.03,y+.009,.342,-a,.047,.071,.031)
     }
     for(let j=-2;j<=2;j++)petal(tuft,accent,.133*j,.135-.024*Math.abs(j),.015,-j*.789,.151,.367,.204);
     daisy(tuft,white,-.241,.107,.245,1.152);
     o(tail,coat,0,.046,-.119,.31,.264,.26)
   }else if(koala){
     o(face,pad,0,-.134,.262,.774,.458,.461,0,.931);
     for(let j=0;j<3;j++)petal(tuft,j===1?accent:leaf,.108*j-.201,.095+.046*(j===0),.054,(1-j)*.688,.137,.365,.132);
     o(tail,pad,0,.049,-.155,.287,.278,.256)
   }else if(lion){
     for(let i=0;i<14;i++){
       const a=2*PI*i/14;
       petal(face,i%2?trim:coat,.624*sin(a),.438*cos(a),-.018,-a,.343,.48,.657)
     }
     for(let i=0;i<3;i++)petal(face,coat,.112*(i-1),.276,.332,.422,.14,.191,.101);
     pipe(tail,main,.041,[[0,-.096,-.121],[.224,-.001,-.248],[.47,.091,-.312],[.53,.305,-.236]]);
     petal(tail,trim,.53,.344,-.244,-.297,.157,.27,.183)
   }else{
     o(face,pad,0,-.141,.327,1.162,.498,.509,0,.742);
     // 背鳍和尾部的奶油色条纹。
     for(let j=0;j<3;j++)petal(tuft,j===1?gold:accent,(j-1)*.233,.068+.069*(j===1),-.051,-(j-1)*.46,.221,.348,.362);
     for(let j=0;j<4;j++)o(tail,coat,.113*j,.041*j,-.192-.102*j,.509-j*.09,.425-j*.078,.371-j*.061,-.247,.892)
   }
   for(let k of sides){
     const ear=part('ear'+k,face,k*(frog?.389:panda?.499:koala?.62:ax?.577:pup?.512:.464),frog?.268:ax?0:koala?.093:pup?.422:.295,0);
     if(frog){
       o(ear,main,0,-.026,.033,.502,.482,.64,0,.925);
       o(ear,pad,0,-.027,.257,.354,.334,.266,0,.969)
     }else if(panda){
       o(ear,ink,0,.035,-.035,.468,.464,.303,0,.934);
       o(ear,0x554d69,0,.04,.05,.338,.333,.217,0,.958);
       o(face,ink,.276*k,.007,.387,.373,.341,.15,-k*.532,.834,false,0,k*.235)
     }else if(ax){
       for(let j=-1;j<=1;j++){
         const a=-k*(PI/2-j*.766);
         const x=k*(j?.167:.199),y=j*.236;
         petal(ear,accent,x,y,0,a,.183,.452,.247);
         petal(ear,0xff8abd,x+.036*k,y+j*.026,.098,a,.086,.331,.112)
       }
       if(k===1)daisy(ear,white,.156,.235,.179,1.078)
     }else if(pup){
       o(ear,trim,.061*k,.082,-.03,.407,.623,.314,-.358*k,.609);
       o(ear,main,.064*k,.093,.047,.396,.584,.213,-.358*k,.608);
       o(ear,0xff9d96,.061*k,.124,.122,.266,.415,.117,-.354*k,.656);
       o(face,pad,.275*k,.177,.441,.146,.054,.058,-.214*k,.951)
     }else if(koala){
       o(ear,coat,.022*k,0,.006,.557,.566,.391,0,.969);
       for(let j=-2;j<=2;j++)o(ear,main,k*(.195-.025*j*j),.103*j,.049,.262,.227,.218,0,.94);
       o(ear,pad,.048*k,0,.081,.471,.474,.321,0,.958);
       o(ear,0xffb7be,.048*k,.009,.16,.341,.337,.23,0,.98)
     }else if(lion){
       o(ear,main,.017*k,.013,.269,.291,.289,.176,0,.96);
       o(ear,trim,.017*k,.013,.335,.183,.179,.132,0,.94)
     }else if(dino){
       for(let j=0;j<2;j++)o(face,coat,k*(.384+.11*j),.241-.068*j,.322,.114,.074,.092,0,.881);
       o(face,ink,.121*k,-.081,.579,.058,.067,.04,-k*.356,.96)
     }else{
       o(ear,main,0,-.072,.213,.244,.247,.187,0,.96);
       o(ear,cheek,0,-.071,.273,.152,.151,.1,0,.94)
     }
     const xx=(frog?.389:pup?.293:lion?.234:.251)*k,yy=frog?.251:berry?-.024:dino?.158:.014;
     const z=frog?.39:panda?.461:berry?.509:pup?.46:dino?.448:.445;
     const sz=frog?1.13:panda?.93:.981;
     if(panda)o(blink,0xd7e5ff,xx,yy,z-.008,.179*sz,.215*sz,.082,0,.865);
     o(blink,dark,xx,yy,z,.16*sz,.196*sz,.079,0,.859);
     o(blink,panda?0x71c2bc:0x905474,xx,yy-.054,z+.031,.109*sz,.056,.019,0,.871);
     o(blink,white,xx-.026,yy+.041,z+.041,.058,.058,.023,0,.974,true);
     o(blink,white,xx+.028,yy-.016,z+.043,.027,.027,.016,0,.976,true);
     pipe(shut,dark,.017,[[xx-.069,yy+.022,z+.03],[xx,yy-.017,z+.044],[xx+.069,yy+.022,z+.03]]);
     const cx=(frog?.424:lion?.359:koala?.36:.416)*k;
     const cz=frog?.407:panda?.417:berry?.454:pup?.464:dino?.542:.393;
     o(face,cheek,cx,berry?-.121:-.099,cz,.158,.081,.052,.125*k,.887,false,0,k*.244);
     for(let j=-1;j<=1;j++)o(face,0xffebe2,cx+j*.029,berry?-.121:-.099,cz+.026-.008*j*k,.01,.037,.011,-.251,.727,true);
     if(!frog&&!ax&&!dino&&!koala){
       const nz=berry?.53:pup?.514:.469;
       if(lion)for(let j=0;j<3;j++)o(face,trim,k*(.175+j*.043),-.046-.015*(j%2),.457,.019,.019,.022);
       o(face,pad,.078*k,-.083,nz,.213,.156,.151,0,.953);
       pipe(face,dark,.012,[[0,-.056,nz+.077],[.039*k,-.11,nz+.074],[.095*k,-.115,nz+.073],[.123*k,-.081,nz+.064]])
     }
     o(face,accent,.117*k,-.391,.289,.246,.177,.152,.392*k,.626)
   }
   if(frog||ax||dino||koala){
     const z=frog?.479:ax?.465:koala?.493:.589,y=koala?-.174:dino?-.17:-.055;
     const w=koala?.087:dino?.228:frog?.227:.144;
     pipe(face,dark,.014,[[-w,y,z-.021],[-.47*w,y-.047,z-.009],[0,y-.058,z],[.47*w,y-.047,z-.009],[w,y,z-.021]]);
     if(koala){
       o(face,dark,0,-.047,.499,.192,.251,.141,0,.736);
       o(face,white,-.031,.009,.57,.058,.029,.018,.349,.898,true)
     }
     if(dino)for(const k of sides)petal(face,white,k*.177,-.234,.586,-.226*k,.069,.104,.042)
   }else{
     const z=berry?.611:pup?.599:.552;
     o(face,lion?trim:dark,0,-.043,z,.128,.086,.066,0,.77);
     o(face,white,-.019,-.027,z+.034,.036,.014,.011,.161,.919,true);
     if(pup)o(face,cheek,0,-.147,z-.019,.111,.106,.05,0,.812)
   }
   gem(face,0,-.401,.377,1.047)
 });
 const get=id=>model.getObjectByName(id),base=get('float'),seat=get('seat'),head=get('face'),eyes=get("pupils"),shut=get("shut"),tail=get("tail"),tuft=get('tuft');
 const parts=sides.map(k=>({k,ear:get('ear'+k),arm:get('arm'+k),slider:get('rail'+k),paw:get('mitten'+k),wheel:get('wheel'+k)}));
 const fizz=ax?[0,1,2].map(j=>get('bubble'+j)):[];
 base.scale.x=.942;
 const span=new kt.Vector3,direction=new kt.Vector3(0,0,1);
 model.userData.pose=(time,state="idle",wind=0,distance=0)=>{
   const rest=state==='stun',run=state==='grab'||state==='chase',t=time*(run?7.51:3.14)+kind*.69;
   const catchUp=rest?0:Ee(wind),sway=rest?0:sin(t),hop=rest?0:cos(2*t);
   head.rotation.set(rest?.182:run?.042:-.028+.026*sway,rest?0:.091*sin(t*.52),rest?-.154:.057*sin(t*.618));
   if(frog)head.scale.y=1+.035*sway;
   seat.position.y=.009+.014*sway+(run?.021:0)*hop;
   seat.rotation.z=.023*sway;
   const blink=rest||Math.cos(1.714*time+.41*kind)>.995;
   eyes.visible=!blink;shut.visible=blink;
   tail.rotation.y=(pup?.594:.206)*sin(t*(pup?1.77:1));
   tail.rotation.z=.166*sway;
   tuft.rotation.z=(panda||koala?.163:.052)*sway;
   for(const {k,ear,arm,slider,paw,wheel} of parts){
     ear.rotation.z=frog?0:k*(rest?-.316:.098*sway+.21*catchUp);
     arm.position.z=-.309+k*(run?.091:.021)*sway+catchUp*(.239+Math.min(.394,distance));
     arm.position.y=.818+catchUp*.181+.028*k*sway;
     arm.rotation.set(-.31*catchUp,-k*.204*catchUp,k*.023*sway);
     slider.visible=catchUp>.021;
     if(slider.visible){
       span.subVectors(arm.position,slider.position);
       slider.scale.z=span.length();
       slider.quaternion.setFromUnitVectors(direction,span.normalize())
     }
     paw.rotation.z=k*(.118*sway+.379*catchUp);
     paw.rotation.x=-.089*sway+.327*catchUp;
     wheel.rotation.x=rest?0:time*(run?13:2.36)
   }
   fizz.forEach((b,j)=>{
     const q=(time*.65+.33*j)%1;
     b.position.set((j===1?-.39:.27)+.067*sin(t+j),.34+.282*q,.063);
     b.scale.setScalar(Math.max(.001,sin(q*PI)));b.visible=!rest
   })
 };
 model.userData.pose(.73);
 return model
}

// 它们都使用一组手指绒轮，按同样的难度规则脱困。
pn.push(...[
  ["荷叶蛙","短跃型","#8ceb96",1.73,3.13,12.4,1,"中距离时突然向前蹦一段，转过墙角就能拉开距离。"],
  ["竹笋熊猫","厚垫型","#87ddbf",2.08,2.75,12,1.08,"移动较慢，厚厚的竹垫让停机时间缩短 22%。别在它面前停留。"],
  ["樱花六角龙","长臂型","#ff9bbb",2.68,2.96,11,1.07,"花枝扶手能伸到较远处，收拢稍慢。后退或绕到货箱另一侧。"],
  ["吐司柯基","听声型","#ffb257",1.76,3.62,10.4,1.01,"竖起双耳追踪脚步。它看不太远，提前蹲行可以避开它。"],
  ["草莓刺猬","快跑型","#ff7885",1.62,3.91,10.7,1.03,"直线追击很快，但抓取距离很短。利用转角和诱饵甩掉它。"],
  ["桉叶考拉","灵耳型","#97bfff",2.04,2.82,9.65,1.13,"听距是桃桃兔的两倍，视距较短。贴着掩体安静移动。"],
  ["小太阳狮","远望型","#ffc950",1.89,3.02,16.1,1.07,"看得远，视野也很宽。蹲在矮箱后等它转身。"],
  ["苏打恐龙","快扣型","#62d9de",1.84,3.31,12.1,1.09,"扶手合拢很快。留出两米以上的空间，别被它堵在墙角。"]
].map(([name,role,color,reach,speed,view,tick,ability])=>({name,role,color,reach,speed,view,tick,ability})));
const guestColors56=[[0xfff1da,0xf382ae,0xffc8dd,0xffbc89,0xff8ea4],[0xffe876,0x32b78c,0xfff5ca,0xbeff92,0xff916d],[0x45c9f6,0x2162b3,0xc8f6ff,0x7ffbff,0xff8ca6],[0xe14f47,0x872941,0xffe7bc,0xffd675,0xff9987],[0x72c8ff,0x2752ae,0xdcf9ff,0x97f5ff,0xff929a],[0x7f67dd,0x47278d,0xe4cfff,0xffe666,0xff7fa5],[0x6852bd,0x322768,0xbaa6fd,0xffe988,0xff8fba],[0xff6976,0xa72a58,0xffdfcf,0x9dfff5,0xff9bbe],[0x723e55,0x402240,0xffc5df,0xf8a9ff,0xff86bb],[0x83cfff,0x7563cc,0xe5dbff,0xffd685,0xff9cda],[0x5aebc8,0x116779,0xd4fff3,0x95faff,0xff9d92]];
// 新成员复用经典款的底盘、机械臂与面罩，冠饰、配色和关节单独建模。
function guestModel56(id,soft){
  const body=[0,2,3,2,0,3,0,3,2,2,0][id-40];
  const actor=chairStandard(body,soft,id);
  const get=n=>actor.getObjectByName(n),minute=get("minute56"),orbit=get("orbit56"),charm=get("charm56");
  const ears=[get("ear56-1"),get("ear561")],drive=actor.userData.pose;
  actor.userData.guest=id;
  actor.userData.pose=function(t,state="idle",wind=0,...extra){
    drive(t,state,wind,...extra);
    const run=state==="chase"||state==="grab",off=state==="stun";
    const phase=off?0:t*(run?8.5:3.4)+id*.7;
    ears.forEach((part,k)=>{
      if(part)part.rotation.z=(k?1:-1)*(off?.18:(run?.138:.083)*Math.sin(phase+k*.49))
    });
    if(charm)charm.rotation.z=.19*Math.sin(phase);
    if(minute)minute.rotation.z=off?0:-t*.65;
    if(orbit)orbit.rotation.y=off?0:t*.99;
  };
  actor.userData.pose(0);
  return actor
}
pn.push(...[
 ["奶糖垂耳兔","追足迹","#ffaccf",1.72,3.16,11.6,1.01,"会追查你最近 4 秒的疾跑足迹。提前松开疾跑，换个方向走。"],
 ["柠檬熊","酸汽泡","#ffe66a",1.92,2.89,12.5,1.04,"酸汽爆开时，仍在疾跑会损失三成体力。改为步行或绕到墙后。"],
 ["浪花章鱼","推浪","#6bdaff",2.38,2.94,12.4,1.04,"沿着蓄力时的方向推出一道海浪。横移出浪道，或蹲下躲过。"],
 ["红茶熊","暖茶修复","#ff9084",2.06,3.13,12.9,1.10,"为 9 米内一台停机的巡逻椅缩短 1.5 秒停机时间。先干扰它，再对付同伴。"],
 ["邮差兔","预判截路","#8edaff",1.86,3.74,13.5,1.09,"观察跑动方向，抢先赶往你即将经过的位置。突然折返就能骗过它。"],
 ["墨墨章鱼","泼墨","#b9a0ff",2.26,3.12,13,1.10,"瞄准脚下泼墨，命中会遮住视野边缘 3 秒。离开落点即可避开。"],
 ["月蚀兔","对视定身","#c6abff",1.85,4.2,15,1.14,"追击时，正对它的脸能令它停下并松手。定住它后倒退绕过掩体。"],
 ["珊瑚章鱼","珊瑚脉冲","#ff899c",2.66,3.11,14.1,1.15,"放出扩张的珊瑚环，触碰会损失一格电并暂停自然回电 3 秒。蹲下避开。"],
 ["黑糖熊","黑糖外壳","#ff9acf",2.14,3.3,14,1.15,"远处命中只会敲碎糖壳，4 秒后再生。靠近到 6 米内可直接让它停机。"],
 ["星轨熊","集星","#9ecaff",2.05,3.01,12.8,1.1,"每解开两处联锁就攒一颗星，每星提升 8% 追速。命中使它停机可清空星星。"],
 ["时钟兔","钟摆冲刺","#6bf5d0",1.83,3.32,13.2,1.09,"追击时每隔 4 秒冲刺一次，随后停顿 1 秒。趁它停顿穿过路口。"]
].map(([name,role,color,reach,speed,view,tick,ability],n)=>({
  name,role,color,reach,speed,view,tick,ability,exclusive:(n>=9?"无尽":Yf[Math.floor(n/3)].name)+"专属"
})));
// 51–62 是新增的特殊款。图鉴和开局抽签共用同一个列表。
const chairs59=[
  ["雷达狐","射击侦测","#5ce8c5",1.92,3.13,14,1.06,2.6,"扫描期间开火会向 24 米内的巡逻椅暴露位置。暂时停火，或一枪让雷达狐停机。"],
  ["风扇企鹅","横向气流","#72d5ff",1.94,2.95,13,1.08,2.8,"扇叶预热 1 秒后，持续把你吹向侧面。蹲下稳住脚步，或躲到墙后。"],
  ["霜铃鹿","临时冰场","#b0ecff",2.04,3.08,13,1.08,6.2,"锁定脚下，1.2 秒后冻出一片持续 5 秒的冰面。提前离开，或蹲下刹车。"],
  ["弹簧袋鼠","定点弹射","#ffba73",1.86,3.16,13,1.06,2.55,"压缩弹簧后冲向标记点，落地会停顿 1 秒。看到橙圈就横移，别沿直线后退。"],
  ["发条猫","倒拨发条","#ffd568",1.89,3.02,12.8,1.08,2.2,"蓄力结束时给主动技能最多增加 4 秒冷却。正对它的脸保持 0.4 秒就能打断。"],
  ["灯笼鱼","过热闪光","#9da3ff",2.02,3.12,13.2,1.09,1.8,"闪光时仍朝向它，干扰枪会过热 1.8 秒。倒计时结束前转身背对它。"],
  ["蜜蜂队长","编队助推","#ffe274",1.86,3.16,13,1.06,4,"与 10 米内的一台地面巡逻椅连线，令同伴提速 30%。用墙隔开它们或干扰其中一台。"],
  ["线轴蜘蛛","绊线圈","#df99ff",2.03,2.96,13,1.07,2.2,"在脚下拉起半径 2.6 米的线圈。提前出圈会减速 1.6 秒。留在圈内或先干扰它。"],
  ["棱镜孔雀","折射光幕","#58efd9",2.01,2.94,13,1.08,3.2,"展开一道悬空光幕，拦截穿过光幕的干扰弹。蹲下从底部低射，也可以绕到侧面。"],
  ["磁带蜗牛","位置回放","#ff97c0",2.12,2.83,13.5,1.08,2.6,"记录你的位置，2.6 秒后沿直线将你拉回最多 4 米。转过墙角或离开标记 8 米即可摆脱。"],
  ["灯塔猫头鹰","探照巡扫","#ff995e",1.93,3.06,11,1.06,3.2,"巡逻时用探照灯扫过 17 米内的通道。被扫中会引来附近的椅子。蹲下从光束下通过。"],
  ["鼓点海獭","双拍挑战","#ff8497",1.87,3.04,13,1.08,3.2,"听鼓点变换姿势，第一拍蹲下，第二拍站起。每错一拍损失 20% 体力。"]
].map(([name,role,color,reach,speed,view,tick,span,ability])=>({name,role,color,reach,speed,view,tick,span,ability}));
const newSpecials59=chairs59.map((_,i)=>51+i);
const specialTypes59=[...newSpecials59,24,25,26];
pn.push(...chairs59);

// 特殊款的烤漆、软包与金属部件分开处理。只在创建模板时烘焙一次近处的遮蔽，
// 展台、对局与停机回放共用顶点色，不增加每帧的阴影贴图或绘制批次。
function finishSeat59(root){
  const size=48,plane=size*size,volume=new Float32Array(size*plane);
  const parts=[],surfaces=new Map();
  root.updateMatrixWorld(true);
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.material.isMeshBasicMaterial)return;
    const name=mesh.parent.name;
    const style=name==="seat"?"soft":name==="float"?"metal":name==="face"||name==="tail"?"shell":"trim";
    if(!surfaces.has(style)){
      const mat=mesh.material.clone();
      const [roughness,metalness]={soft:[.57,.04],metal:[.37,.29],shell:[.36,.075],trim:[.31,.19]}[style];
      mat.roughness=roughness;mat.metalness=metalness;surfaces.set(style,mat)
    }
    mesh.material=surfaces.get(style);
    const {position,normal,color}=mesh.geometry.attributes;
    const points=new Float32Array(position.count*6);
    const p=new kt.Vector3,n=new kt.Vector3;
    for(let i=0,j=0;i<position.count;i++,j+=6){
      p.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);
      n.fromBufferAttribute(normal,i).transformDirection(mesh.matrixWorld);
      const x=points[j]=24+p.x*12,y=points[j+1]=6+p.y*12,z=points[j+2]=24+p.z*12;
      n.toArray(points,j+3);
      const at=Math.round(x-.42*n.x)+size*Math.round(y-.42*n.y)+plane*Math.round(z-.42*n.z);
      volume[at]=1
    }
    parts.push([points,color.array])
  });
  // 两次可分离模糊，让灯带、关节与靠垫之间的接触阴影平滑过渡。
  for(let pass=0;pass<2;pass++)for(const stride of [1,size,plane]){
    const copy=volume.slice();
    for(let i=stride;i<volume.length-stride;i++)
      volume[i]=.5*copy[i]+.25*(copy[i-stride]+copy[i+stride])
  }
  function sample(x,y,z){
    const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);
    if(i<0||i>=size-1||j<0||j>=size-1||k<0||k>=size-1)return 0;
    const a=i+j*size+k*plane,b=a+plane,u=x-i,v=y-j,w=z-k;
    return (1-w)*((1-v)*Kn(volume[a],volume[a+1],u)+v*Kn(volume[a+size],volume[a+size+1],u))
      +w*((1-v)*Kn(volume[b],volume[b+1],u)+v*Kn(volume[b+size],volume[b+size+1],u))
  }
  for(const [pts,tint] of parts){
    for(let i=0,j=0;i<pts.length;i+=6,j+=3){
      const x=pts[i],y=pts[i+1],z=pts[i+2],nx=pts[i+3],ny=pts[i+4],nz=pts[i+5];
      const close=sample(x+1.18*nx,y+1.18*ny,z+1.18*nz);
      const far=sample(x+2.64*nx,y+2.64*ny,z+2.64*nz);
      const shade=Math.min(.58,.63*close+.40*far);
      const gain=1.025+.095*ny-.095*Ee((12-y)/5);
      tint[j]*=gain*(1-shade);tint[j+1]*=gain*(1-.97*shade);tint[j+2]*=gain*(1-.81*shade)
    }
  }
}

// 特殊款沿用工坊的合并网格与停机骨架。每种外壳只建一次，动作在各自的副本上播放。
function specialChair59(id,soft=false){
  const {PI,sin,cos}=Math,sides=[-1,1],milk=0xfff9e9,ink=0x282039,blush=0xff8f9e,gold=0xffc348;
  const [coat,trim,edge,pad,accent,light]=[
    [0x21c3ae,0x128887,0x18435c,0xe0fff1,0xff9259,0x68ffd5],
    [0x3556af,0x1b84d9,0x222e67,0xf3faff,0xffa439,0x83edff],
    [0x8edbff,0x728deb,0x454a9f,0xf1fcff,0xee8cbb,0xc6faff],
    [0xf79d4b,0xd75d3e,0x773a42,0xffe7b3,0x38c5aa,0xffdf78],
    [0xf9bf58,0xb46431,0x5a3244,0xfff5cf,0x3aa9a2,0xffe18b],
    [0x6f60d1,0x49359a,0x30275d,0xd7deff,0xf180bd,0x9afcff],
    [0xffc237,0xe98b32,0x513448,0xfff0aa,0x8fe6f5,0xffed79],
    [0x9a64df,0x7944a9,0x422263,0xf1dfff,0xff83b8,0xeab5ff],
    [0x20bda8,0x3d66c7,0x233671,0xd7fffb,0xffbb52,0x70ffe8],
    [0xfa99ae,0xd35787,0x5f407a,0xffe3ce,0x42cbbb,0xffc9ee],
    [0xe97943,0xb0423f,0x622d3b,0xffedc9,0x2968a2,0xffdc6a],
    [0xb06747,0xe34556,0x552e43,0xffdeaf,0x24b0b0,0xff95a8]
  ][id-51];
  const chair=crewWorkshop("special59-"+id,soft,(part,o,line,cut,star,ring)=>{
    const base=part("float"),seat=part("seat",base),head=part("face",seat,0,1.715,-.263);
    const eyes=part("eyes",head),sleep=part("sleep",head);
    const crest=part("crest",head,0,.36,0),tail=part("tail",seat,0,.77,-.68);
    const disc=(p,c,x,y,z,r,d,a="z",lit=false)=>p.cyl(c,x,y,z,r,d,a,lit,soft?12:24);
    const dot=(p,c,x,y,z,r,lit=false)=>o(p,c,x,y,z,r*2,r*2,r*2,0,1,lit);
    const diamond=(p,c,x,y,z,r)=>cut(p,c,x,y,z,[[0,r],[r*.72,0],[0,-r],[-r*.72,0]],.027,true);
    function propeller(p,r){
      for(let j=0;j<4;j++){
        const a=PI*j/2;
        o(p,pad,r*.51*sin(a),r*.51*cos(a),0,r*.45,r*.9,.04,.42-a,.79)
      }
      disc(p,accent,0,0,.015,.041,.063);
    }
    // 座垫的车线、侧翼和脚踏都装在原骨架上。工具随前臂伸缩，轮罩留在底盘上。
    const sporty=[51,52,54,57].includes(id),royal=[53,55,59,62].includes(id);
    const brass=royal?gold:accent,seatTone=sporty?edge:royal?trim:coat;
    const polygon=(n,r,start=0)=>Array.from({length:n},(_,j)=>{
      const a=start+j*PI*2/n;return [r*sin(a),r*cos(a)]
    });
    // 两道镶边夹住座垫，前缘向上翻，露出下方的配色腰线。
    o(base,edge,0,.246,-.04,1.537,.247,1.252,0,.41);
    o(base,light,0,.329,-.047,1.641,.085,1.347,0,.42,true);
    o(base,trim,0,.418,-.033,1.712,.192,1.439,0,.45);
    o(seat,edge,0,.536,.036,1.626,.261,1.428,0,.45);
    o(seat,brass,0,.604,.077,1.418,.164,1.444,0,.429);
    o(seat,seatTone,0,.639,.094,1.34,.152,1.424,0,.478);
    o(seat,pad,0,.689,.104,1.269,.229,1.409,0,.544);
    line(seat,coat,.014,[[-.412,.772,.591],[-.34,.782,.664],[0,.784,.695],[.34,.782,.664],[.412,.772,.591]]);
    o(seat,coat,0,1.035,-.419,1.442,1.435,.56,0,.515,false,-.125);
    o(seat,brass,0,1.077,-.249,1.254,.997,.339,0,.496,false,-.17);
    o(seat,seatTone,0,1.078,-.211,1.174,.954,.344,0,.509,false,-.17);
    if(sporty){
      // 赛车桶椅的拼色斜纹，蜜蜂的条带延续到靠背。
      for(let j=0;j<3;j++)for(const k of sides){
        const stripe=id===57?(j===1?edge:coat):j===1?brass:pad;
        o(seat,stripe,k*.235,.875+.154*j,.005-.025*j,.526,.152,.129,.276*k,.539,false,-.168)
      }
    }else if(royal){
      // 贝壳形扇面，绗缝从靠腰向肩部散开。
      for(let j=-2;j<=2;j++){
        const a=Math.abs(j);
        o(seat,j===0&&id===59?light:pad,.192*j,1.054-.018*a,-.018-.02*a,
          .209,.618-.054*a,.19,-j*.122,.648,false,-.203);
        if(a===1)dot(seat,brass,.188*j,1.015,.067,.032)
      }
    }else{
      // 蒸汽软包和深色压缝，腰枕与肩枕各自鼓起。
      for(let j=0;j<2;j++)for(let i=-1;i<=1;i++)
        o(seat,pad,i*.326,.919+j*.246,-.007-.043*j,.341,.255,.161,0,.52,false,-.156);
      for(const k of sides)disc(seat,brass,k*.163,1.043,.044,.046,.058)
    }
    // 背部散热窗与两侧护肩。
    o(seat,trim,0,1.008,-.707,1.18,.801,.177,0,.55,false,-.09);
    o(seat,edge,0,1.159,-.787,.728,.341,.119,0,.55,false,-.09);
    for(let j=-1;j<=1;j++)o(seat,light,0,1.158+j*.082,-.85-j*.008,.516-j*j*.132,.034,.042,0,.59,true);
    for(const k of sides){
      const wing=sporty?-.298:royal?-.174:.081;
      o(seat,trim,k*.643,1.048,-.264,royal?.373:.333,.851,.497,wing*k,.541,false,-.166);
      o(seat,coat,k*.618,1.083,-.134,.305,.733,.417,wing*k,.657,false,-.184);
      line(seat,royal?gold:pad,.023,[[k*.508,.841,.092],[k*.537,1.088,.085],[k*(.523-wing*.22),1.34,.019]]);
      // 胎肩露出轮罩，两层轮毂之间留一圈暗色凹槽。
      for(const z of [.443,-.467]){
        const r=sporty?.215:.201;
        disc(base,ink,.646*k,r,z,r,.278,"x");
        disc(base,edge,.774*k,r,z,r+.005,.057,"x");
        disc(base,royal?gold:pad,.805*k,r,z,r*.786,.028,"x");
        disc(base,trim,.823*k,r,z,r*.644,.024,"x");
        disc(base,brass,.847*k,r,z,.071,.039,"x");
        if(!soft)disc(base,edge,.869*k,r,z,.031,.008,"x");
        o(base,coat,k*.668,.419,z,.449,.19,.531,0,.563)
      }
      // 两节铰链连接防撞条和独立的防滑踏板。
      const stepX=k*(sporty?.306:royal?.321:.291),stepZ=sporty?.79:.76;
      o(base,edge,stepX,.231,.616,.186,.147,.413,0,.38,false,.31);
      o(base,edge,stepX,.137,stepZ,.531,.126,.476,0,royal?.7:.415,false,-.107,-k*.075);
      o(base,sporty?coat:brass,stepX,.194,stepZ+.005,.51,.104,.454,0,royal?.7:.435,false,-.107,-k*.075);
      o(base,royal?pad:seatTone,stepX,.231,stepZ,.432,.091,.383,0,.528,false,-.125,-k*.075);
      for(let j=-1;j<=1;j++)base.b(royal?trim:light,stepX+j*.091,.273,stepZ+.031,.032,.014,.211,-k*.075,!royal,0,-.125);
      o(seat,trim,k*.677,.618,-.023,.483,.433,1.214,0,.51);
      o(seat,edge,k*.697,.744,-.024,.461,.331,1.176,0,.481);
      o(seat,coat,k*.902,.64,.021,.091,.198,.891,0,.53,false,sporty?-.076:.042);
      line(seat,brass,.028,[[k*.845,.521,-.477],[k*.915,.514,-.257],[k*.94,.522,.248],[k*.844,.567,.548]]);
      o(seat,edge,k*.681,.524,.583,.342,.206,.207,0,.49);
      o(seat,light,k*.68,.519,.681,.212,.074,.054,0,.47,true);
    }
    // 前保险杠中央是每款的识别纹样，袋鼠在这里装口袋。
    if(id===54){
      o(seat,trim,0,.449,.78,.894,.394,.177,0,.708);
      o(seat,accent,0,.437,.834,.812,.333,.179,0,.695);
      line(seat,pad,.034,[[-.392,.559,.873],[-.262,.534,.912],[0,.495,.938],[.262,.534,.912],[.392,.559,.873]]);
      disc(seat,edge,0,.418,.926,.097,.057);
      star(seat,gold,0,.418,.962,.08)
    }else{
      o(seat,royal?gold:coat,0,.456,.742,royal?.794:.913,.245,.153,0,royal?.708:.424);
      o(seat,edge,0,.457,.804,royal?.711:.827,.179,.103,0,.53);
      if(id===51||id===60||id===62){
        for(let j=-4;j<=4;j++){
          const level=id===51?.043+(j===0?.098:Math.abs(j)===1?.052:0):.089+.046*sin(j*1.6+id);
          seat.b(j%3?light:brass,.076*j,.455,.859,.042,level,.02,0,true)
        }
      }else if(id===52||id===57){
        for(const k of sides)for(let j=0;j<2;j++)
          cut(seat,j?light:accent,0,.456,.857,[[.061,.065],[.143,0],[.061,-.065],[.132,-.065],[.216,0],[.132,.065]].map(([x,y])=>[k*(x+j*.141),y]),.018,true)
      }else{
        for(const k of sides)o(seat,light,k*.207,.457,.855,.174,.032,.022,0,.46,true);
        if(id===59||id===53)diamond(seat,brass,0,.458,.862,.137);
        else if(id===55)star(seat,gold,0,.458,.86,.132);
        else if(id===58)cut(seat,accent,0,.456,.862,polygon(6,.119),.027,true);
        else disc(seat,accent,0,.458,.851,.11,.052);
        if(id!==55)dot(seat,light,0,.46,.883,.05,true)
      }
    }
    for(const k of sides){
      const arm=part("paw"+k,seat,.666*k,.816,-.322),ay=.088;
      // 伸缩滑轨、护套与转轴。扶手外侧的弧线在斜视时也能辨认。
      o(arm,trim,0,.035,.367,.453,.384,1.137,0,.518,false,-.051);
      o(arm,coat,0,.079,.361,.489,.318,1.102,0,.556,false,-.048);
      o(arm,seatTone,0,.165,.343,.467,.176,.992,0,.544,false,-.036);
      o(arm,pad,0,.216,.346,.44,.181,.922,0,.617,false,-.039);
      disc(arm,edge,k*.231,.068,.103,.185,.078,"x");
      disc(arm,brass,k*.278,.068,.103,.147,.034,"x");
      disc(arm,trim,k*.3,.068,.103,.107,.031,"x");
      disc(arm,light,k*.324,.068,.103,.059,.027,"x",true);
      if(sporty){
        for(let j=0;j<3;j++)o(arm,j===2?brass:edge,k*.237,.066,.38+j*.105,.042,.17,.062,0,.492,false,-.361)
      }else{
        line(arm,royal?gold:edge,.022,[[k*.237,.136,.251],[k*.252,.034,.415],[k*.246,.078,.581],[k*.212,.13,.741]]);
        dot(arm,brass,k*.251,.104,.586,.048)
      }
      disc(arm,edge,0,ay,.823,.215,.174);
      disc(arm,brass,0,ay,.876,.227,.042);
      if(id===51){
        // 扇形扫描波和偏心信标。
        o(arm,trim,0,ay,.978,.522,.439,.281,0,.434);
        o(arm,edge,0,ay,1.085,.465,.383,.121,0,.471);
        for(const r of [.105,.175]){
          line(arm,light,.017,Array.from({length:9},(_,j)=>{
            const a=(j-4)*.272;return [r*sin(a),ay-.087+r*cos(a),1.159]
          }),true)
        }
        dot(arm,accent,0,ay-.086,1.155,.042,true);
        o(arm,accent,k*.172,ay+.211,.98,.069,.084,.159,0,.53)
      }else if(id===52){
        // 涡扇、进风唇口和导流翼。
        disc(arm,trim,0,ay,.967,.241,.249);
        disc(arm,edge,0,ay,1.092,.237,.054);
        ring(arm,light,0,ay,1.122,.216,.024,"z",true);
        propeller(part("fan"+k,arm,0,ay,1.147),.203);
        o(arm,accent,k*.235,ay+.081,.955,.152,.266,.29,-k*.401,.58,false,.306)
      }else if(id===53){
        // 六棱冰晶喷口，雪花从深色内衬上浮起。
        cut(arm,trim,0,ay,.981,polygon(6,.281),.187);
        cut(arm,light,0,ay,1.087,polygon(6,.253),.052,true);
        cut(arm,edge,0,ay,1.12,polygon(6,.213),.034);
        for(let j=0;j<6;j++){
          const a=j*PI/3,x=sin(a),y=cos(a);
          arm.b(pad,.083*x,ay+.083*y,1.15,.027,.163,.019,0,true,-a);
          for(const s of sides)arm.b(light,.12*x+s*.024*y,ay+.12*y-s*.024*x,1.149,.022,.081,.021,0,true,-a-.704*s)
        }
        dot(arm,accent,0,ay,1.154,.044)
      }else if(id===54){
        // 弹簧拳套，螺旋钢丝绕着收缩杆。
        disc(arm,edge,0,ay,1.009,.093,.258);
        line(arm,gold,.026,Array.from({length:29},(_,j)=>{
          const a=j*PI/4;return [.145*sin(a),ay+.145*cos(a),.892+j*.009]
        }));
        o(arm,trim,0,ay,1.151,.418,.391,.157,0,.432);
        o(arm,accent,0,ay+.031,1.319,.479,.463,.382,0,.665);
        o(arm,accent,-k*.205,ay-.055,1.319,.204,.287,.27,k*.412,.816);
        line(arm,pad,.016,[[-.171,ay+.041,1.477],[0,ay+.025,1.513],[.171,ay+.041,1.477]]);
        star(arm,milk,0,ay+.116,1.508,.082)
      }else if(id===55){
        // 齿轮表壳与反拨指针。
        disc(arm,trim,0,ay,.965,.214,.193);
        for(let j=0;j<8;j++){
          const a=j*PI/4;
          arm.b(gold,.222*sin(a),ay+.222*cos(a),1.063,.091,.079,.113,0,false,-a)
        }
        disc(arm,gold,0,ay,1.087,.222,.117);
        disc(arm,edge,0,ay,1.142,.19,.039);
        disc(arm,pad,0,ay,1.163,.161,.028);
        const dial=part("dial"+k,arm,0,ay,1.188);
        dial.b(edge,.051*k,.031,0,.128,.031,.018,0,false,.557*k);
        dial.b(edge,-.021*k,.059,.001,.03,.134,.018,0,false,.335*k);
        dot(arm,accent,0,ay,1.199,.034)
      }else if(id===56){
        // 灯笼鱼的花瓣反光罩，中央装半球闪光灯。
        for(let j=0;j<6;j++){
          const a=j*PI/3;
          o(arm,j%2?trim:accent,.178*sin(a),ay+.178*cos(a),.999,.166,.242,.269,-a,.722)
        }
        disc(arm,edge,0,ay,1.065,.196,.136);
        ring(arm,pad,0,ay,1.137,.157,.023);
        o(arm,light,0,ay,1.134,.279,.279,.241,0,1,true);
        dot(arm,milk,-.046,ay+.062,1.227,.037,true)
      }else if(id===57){
        // 蜂巢式三联助推器，深浅相间的喷口。
        cut(arm,edge,0,ay,.981,polygon(6,.28),.187);
        cut(arm,coat,0,ay,1.081,polygon(6,.26),.045);
        for(const [x,y] of [[0,.107],[-.096,-.054],[.096,-.054]]){
          cut(arm,edge,x,ay+y,1.124,polygon(6,.105),.065);
          cut(arm,accent,x,ay+y,1.157,polygon(6,.076),.038,true);
          disc(arm,milk,x,ay+y,1.18,.032,.019,"z",true)
        }
      }else if(id===58){
        // 线轮侧面缠线，正面是收束成一束的蛛网。
        disc(arm,accent,0,ay,.992,.183,.222);
        for(let j=0;j<3;j++)disc(arm,j%2?light:coat,0,ay,.94+j*.054,.19,.018);
        disc(arm,edge,0,ay,1.111,.247,.068);
        ring(arm,accent,0,ay,1.149,.224,.021);
        for(let j=0;j<4;j++)arm.b(light,0,ay,1.154,.017,.413,.018,0,true,j*PI/4);
        const web=polygon(8,.136);
        line(arm,light,.011,[...web,web[0]].map(([x,y])=>[x,ay+y,1.159]),true);
        dot(arm,accent,0,ay,1.166,.057)
      }else if(id===59){
        // 对称金框和分色棱镜，各块切面共用一条中脊。
        const kite=[[0,.302],[.223,.025],[0,-.272],[-.223,.025]];
        cut(arm,edge,0,ay,.989,kite,.219);
        cut(arm,gold,0,ay,1.095,kite.map(([x,y])=>[x*.927,y*.936]),.064);
        for(const s of sides){
          cut(arm,s===k?light:coat,0,ay,1.153,[[0,.205],[.149*s,.019],[0,-.021]],.048,true);
          cut(arm,s===k?coat:trim,0,ay,1.153,[[0,-.187],[.149*s,.019],[0,-.021]],.048)
        }
        diamond(arm,milk,0,ay,1.193,.075)
      }else if(id===60){
        // 双卷盘，回放键与卷带窗。
        o(arm,trim,0,ay,.981,.528,.443,.312,0,.425);
        o(arm,pad,0,ay,1.113,.457,.411,.093,0,.475);
        disc(arm,edge,0,ay+.034,1.16,.158,.037);
        disc(arm,accent,0,ay+.034,1.185,.11,.032);
        const reel=part("reel"+k,arm,0,ay+.034,1.206);
        for(let j=0;j<5;j++){
          const a=j*PI*.4;
          disc(reel,edge,.076*sin(a),.076*cos(a),0,.026,.016)
        }
        dot(arm,pad,0,ay+.034,1.206,.033);
        for(const x of [-.036,.036])cut(arm,trim,x,ay-.151,1.164,[[.032,.035],[.032,-.035],[-.032,0]],.013)
      }else if(id===61){
        // 灯塔的条纹聚光筒与半包围遮光檐。
        for(let j=0;j<3;j++)disc(arm,j===1?trim:pad,0,ay,.926+j*.075,.207+j*.013,.077);
        disc(arm,accent,0,ay,1.134,.244,.07);
        disc(arm,edge,0,ay,1.175,.206,.058);
        o(arm,light,0,ay,1.206,.352,.352,.129,0,1,true);
        ring(arm,milk,0,ay,1.251,.113,.012);
        o(arm,accent,0,ay+.221,1.145,.393,.078,.294,0,.557,false,.099)
      }else{
        // 双面鼓的拉索、鼓箍和压皮铆钉。
        disc(arm,trim,0,ay,1.004,.203,.237);
        for(let j=0;j<8;j++){
          const a=j*PI/4,b=a+PI/4;
          line(arm,pad,.013,[[.22*sin(a),ay+.22*cos(a),.9],[.22*sin(b),ay+.22*cos(b),1.117]]);
          disc(arm,edge,.211*sin(a),ay+.211*cos(a),1.166,.022,.022)
        }
        disc(arm,gold,0,ay,1.132,.247,.064);
        disc(arm,pad,0,ay,1.168,.181,.033);
        dot(arm,accent,-.039,ay-.049,1.188,.054);
        arm.b(accent,.001,ay+.019,1.195,.034,.153,.026);
        arm.b(accent,.032,ay+.078,1.196,.095,.041,.025,0,false,-.32)
      }
    }

    // 按头型分别确定眼距、睫线和虹膜色。饰面为独立曲面，停机时只合上眼皮。
    const [wide,tall,depth,round,eyeX,eyeY,eyeZ,ew,eh,iris,glow]=[
      [1.422,.844,.908,.815,.273,.034,.498,.213,.242,0x107676,0x7dffe6],
      [1.312,.957,.918,.704,.252,.011,.525,.195,.252,0x254aaa,0x85d9ff],
      [1.283,.882,.918,.861,.271,.011,.465,.218,.263,0x5054ae,0xd9b2ff],
      [1.245,.923,.903,.752,.242,.036,.452,.207,.224,0x8b402e,0xffbf65],
      [1.415,.876,.892,.743,.268,.016,.473,.203,.239,0x22777d,0x7fffc9],
      [1.495,.877,1.01,.866,.308,.036,.483,.225,.235,0x513898,0xc398ff],
      [1.319,.929,.896,.834,.247,.036,.516,.215,.263,0x883a42,0xffb46b],
      [1.459,.868,.898,.662,.288,.005,.516,.224,.264,0x8b327a,0xff97ca],
      [1.238,.929,.884,.884,.246,.007,.483,.211,.249,0x154e9a,0x6ffaff],
      [1.345,.702,.899,.746,.305,.501,.283,.215,.239,0x6444b3,0xffbded],
      [1.437,.943,.865,.707,.297,.029,.566,.258,.283,0xac4121,0xffc843],
      [1.507,.866,.904,.792,.291,.034,.453,.186,.204,0x693447,0xffb47a]
    ][id-51];
    const white=0xfffefe,navy=0x211b39,honey=0xffe28b;
    const tiny=new kt.SphereGeometry(1,soft?6:10,soft?4:6);
    const bead=(p,c,x,y,z,r,lit=false)=>p.add(tiny.clone().scale(r,r,r),c,x,y,z,0,0,0,lit);
    // 沿两端连线弯折收尖，得到有厚度的耳廓、侧鳍、羽片和绒毛。
    function plume(p,c,x,y,z,X,Y,Z,w,d,bend=0,lit=false){
      const g=new kt.SphereGeometry(1,soft?8:14,soft?6:10),pos=g.attributes.position;
      const length=Math.hypot(X-x,Y-y)||1,dx=(X-x)/length,dy=(Y-y)/length;
      for(let n=0;n<pos.count;n++){
        const t=(1+pos.getY(n))/2,arc=4*t*(1-t),scale=.71-.53*t;
        const r=pos.getX(n)*scale*w+bend*arc;
        pos.setXYZ(n,x+t*(X-x)+r*dy,y+t*(Y-y)-r*dx,z+t*(Z-z)+pos.getZ(n)*d*scale)
      }
      g.computeVertexNormals();
      p.add(g,c,0,0,0,0,0,0,lit)
    }
    function screw(p,x,y,z,r=.027){
      disc(p,edge,x,y,z,r,.024);
      p.b(honey,x,y,z+.014,r*1.3,r*.34,.012,0,true,.74)
    }
    function twinkle(p,c,x,y,z,r){
      cut(p,c,x,y,z,[[0,r],[.24*r,.21*r],[.81*r,0],[.24*r,-.21*r],[0,-r],[-.24*r,-.21*r],[-.81*r,0],[-.24*r,.21*r]],.012,true)
    }
    function cheek(k,x,y,z,w=.146){
      o(head,id===58?0xf476bd:blush,x*k,y,z,w,.071,.046,k*.154,.942,true);
      for(let i=-1;i<=1;i++)o(head,0xffd4c8,x*k+i*.03,y+.003,z+.022,.012,.032,.01,-.31,.895,true)
    }
    function bow(c){
      for(const k of sides){
        o(head,c,k*.148,-.375,.315,.282,.179,.146,k*.299,.65);
        plume(head,trim,.013*k,-.353,.396,.208*k,-.339,.378,.048,.022);
        plume(head,c,.038*k,-.368,.3,.183*k,-.544,.331,.118,.074,-.011*k)
      }
      o(head,gold,0,-.371,.393,.14,.14,.119,0,.716)
    }
    function beak(w){
      o(head,0xe46229,0,-.119,.509,w*.795,.131,.17,0,.831);
      o(head,ink,0,-.084,.521,w*.832,.078,.182,0,.85);
      o(head,gold,0,-.055,.531,w,.142,.193,0,.827);
      o(head,0xffec97,-.024,-.024,.614,w*.281,.024,.017,.226,.91,true)
    }
    function snout(w,z,nose,opened){
      if(opened){
        o(head,pad,0,-.151,z-.137,.275,.214,.237,0,.863);
        o(head,ink,0,-.153,z-.044,.172,.152,.114,0,.882,true);
        o(head,0xff7786,0,-.184,z+.002,.119,.066,.036,0,.939,true)
      }
      for(const k of sides){
        o(head,pad,k*w*.264,-.081,z-.091,w*.608,.175,.171,0,.931);
        line(head,ink,.011,[[0,-.054,z],[k*.052,-.111,z-.001],[k*w*.327,-.117,z-.005],[k*w*.413,-.088,z-.011]],true)
      }
      o(head,nose,0,-.03,z+.013,w*.383,.098,.097,0,.87);
      o(head,milk,-.018,-.011,z+.058,.046,.016,.015,.216,.97,true)
    }
    o(head,coat,0,0,0,wide,tall,depth,0,round);
    for(const k of sides){
      const x=eyeX*k,y=eyeY,z=eyeZ,cat=id===55,lined=id===58||id===56;
      // 深色眼缘、半月虹膜、瞳孔和两点带方向的反光，避免单色眼珠。
      if(lined)o(eyes,id===58?light:pad,x,y,z-.013,ew+.04,eh+.034,.081,0,.884,true);
      o(eyes,navy,x,y,z,ew,eh,.088,0,.886,true);
      o(eyes,iris,x,y-.011,z+.027,ew*.833,eh*.802,.059,0,.911,true);
      o(eyes,glow,x,y-.054,z+.043,ew*.641,eh*.339,.031,0,.953,true);
      o(eyes,navy,x,y+.012,z+.046,ew*(cat?.369:.643),eh*.617,.047,0,.942,true);
      bead(eyes,white,x-ew*.148,y+eh*.191,z+.067,ew*.146,true);
      bead(eyes,white,x+ew*.179,y-.029,z+.065,.014,true);
      if(!soft)bead(eyes,white,x-.008,y-.07,z+.06,.009,true);
      const lash=lined?light:ink;
      if([51,53,55,57,59].includes(id)){
        plume(eyes,ink,x+k*ew*.211,y+eh*.316,z+.023,x+k*ew*.772,y+eh*.466,z-.01,.043,.025,k*.019,true);
        if(id===53||id===59)plume(eyes,ink,x+k*ew*.412,y+eh*.218,z+.016,x+k*ew*.725,y+eh*.222,z-.015,.029,.017,0,true)
      }
      line(sleep,lash,.017,[[x-ew*.47,y+.014,z+.017],[x,y-.024,z+.035],[x+ew*.47,y+.014,z+.017]],true);
      if(id===51||id===52||id===54||id===55||id===57||id===62){
        const angle=([51,54,57].includes(id)?.315:-.207)*k;
        o(head,id===52?trim:edge,x-.021*k,y+(id===54?.143:.16),z-(id===52?.028:id===57?.046:id===54?.044:.064),.129,.044,.057,angle,.918)
      }
    }

    if(id===51){
      // 雷达狐。两层耳廓和向外挑起的颊毛，帽徽本身是一枚可转动的指示器。
      for(const k of sides){
        plume(head,edge,k*.435,.165,-.042,k*.754,.845,-.142,.498,.366,k*.021);
        plume(head,coat,k*.428,.196,.041,k*.731,.793,-.06,.426,.306,k*.024);
        plume(head,trim,k*.445,.257,.142,k*.698,.713,.039,.306,.168,k*.01);
        plume(head,0xffb69c,k*.484,.315,.207,k*.682,.682,.063,.231,.087);
        for(let j=-1;j<=1;j++)plume(head,pad,k*(.459+.071*j),.259,.283,k*(.514+.099*j),.501-.044*j*j,.216,.139,.102,k*.027);
        o(head,pad,.249*k,-.043,.291,.677,.527,.426,k*.114,.887);
        for(let j=0;j<3;j++){
          const b=.148*j;
          plume(head,j===0?coat:pad,k*(.378-.035*j),.017-.103*j,.254,k*(.881-.05*j),.123-b,.158,.256,.253,k*.047)
        }
        plume(head,trim,k*.142,.263,.372,k*.315,.386,.284,.079,.058,-k*.016);
        cheek(k,.443,-.095,.447,.164)
      }
      snout(.354,.588,navy,true);
      for(const k of sides)plume(head,pad,k*.281,-.301,.275,k*.094,-.517,.294,.221,.181,-k*.032);
      o(head,edge,0,-.358,.309,.202,.216,.216,0,.51);
      diamond(head,accent,0,-.359,.417,.102);
      const dial=part("sweep",crest,0,.171,.178);
      disc(crest,edge,0,.171,0,.245,.207);
      disc(crest,trim,0,.171,.099,.214,.044);
      ring(crest,light,0,.171,.126,.198,.013,"z",true);
      disc(crest,0x113d49,0,.171,.13,.182,.022);
      for(const r of [.064,.119,.173])ring(crest,0x39b794,0,.171,.145,r,.004,"z",true);
      for(let j=0;j<8;j++){
        const a=j*PI/4;
        crest.b(j%2?accent:light,.226*sin(a),.171+.226*cos(a),.118,.022,.041,.026,0,true,-a)
      }
      for(const k of sides){
        crest.b(0x39b794,0,.171,.146,.007,.349,.01,0,true,k*PI/4);
        bead(crest,k>0?accent:light,.082*k,.161+.074*k,.157,.021,true)
      }
      for(let j=0;j<3;j++){
        const a=j*.17;
        dial.b([light,0x44cdac,0x22a280][j],-.084*sin(a),.084*cos(a),0,.016,.17,.012,0,true,a)
      }
      bead(dial,honey,0,0,.007,.023,true);
      plume(tail,trim,.143,.064,-.089,.896,.554,-.326,.492,.403,-.116);
      plume(tail,coat,.384,.164,-.204,.955,.856,-.288,.472,.392,.085);
      plume(tail,pad,.811,.476,-.316,.851,.981,-.213,.29,.302,.059)
    }else if(id===52){
      // 风洞顶盖、弧形耳机梁与包边的双层小翅膀。
      for(const k of sides){
        o(head,pad,.235*k,-.061,.308,.658,.699,.448,-k*.213,.928);
        cheek(k,.396,-.127,.485);
        line(head,edge,.052,[[.259*k,.427,-.01],[.557*k,.341,.018],[.654*k,.09,.021]]);
        disc(head,edge,.638*k,.036,.03,.257,.163,"x");
        disc(head,trim,.732*k,.036,.03,.218,.097,"x");
        ring(head,light,.79*k,.036,.03,.155,.021,"x",true);
        disc(head,accent,.792*k,.036,.03,.119,.056,"x");
        for(let i=-1;i<=1;i++)o(head,edge,.826*k,.036,.03+i*.055,.032,.118-i*i*.039,.025);
        plume(tail,coat,.547*k,.618,.127,.987*k,.009,.442,.448,.196,-.025*k);
        plume(tail,trim,.639*k,.509,.221,.931*k,.103,.514,.235,.084,-.032*k)
      }
      beak(.292);bow(accent);
      disc(crest,edge,0,.228,.034,.286,.227);
      ring(crest,trim,0,.228,.144,.267,.043);
      ring(crest,light,0,.228,.183,.239,.012,"z",true);
      const fan=part("fan",crest,0,.228,.195);
      for(let j=0;j<5;j++){
        const a=j*PI*.4;
        plume(fan,pad,.015*sin(a),.015*cos(a),0,.231*sin(a+.457),.231*cos(a+.457),.005,.116,.035,-.041);
        bead(crest,accent,.269*sin(a),.228+.269*cos(a),.186,.017)
      }
      disc(fan,trim,0,0,.025,.081,.067);
      disc(fan,gold,0,0,.067,.061,.035);
      star(fan,milk,0,0,.086,.045);
      for(let j=0;j<4;j++){
        const a=j*PI*.5+.41;
        line(crest,edge,.012,[[.236*sin(a),.228+.236*cos(a),.183],[.137*sin(a),.228+.137*cos(a),.26],[.067*sin(a),.228+.067*cos(a),.26]])
      }
      ring(crest,edge,0,.228,.26,.07,.012)
    }else if(id===53){
      // 霜铃鹿。分叉的霜枝、珠链、雪滴和铜铃。
      for(const k of sides){
        plume(head,trim,k*.394,.141,-.029,k*.988,.421,-.093,.372,.265,-.023*k);
        plume(head,pad,k*.489,.198,.056,k*.887,.377,.008,.255,.179,-.028*k);
        plume(head,accent,k*.567,.222,.141,k*.833,.341,.095,.122,.04,-.016*k);
        o(head,pad,.226*k,-.124,.253,.586,.506,.459,-.296*k,.916);
        cheek(k,.407,-.129,.438);
        line(crest,trim,.058,[[k*.218,-.094,0],[k*.317,.122,.009],[k*.523,.274,.029],[k*.581,.489,0]]);
        line(crest,coat,.031,[[k*.208,-.072,.046],[k*.302,.138,.06],[k*.521,.281,.078],[k*.574,.457,.038]]);
        for(const j of [-1,1]){
          const x=k*(.493+.193*j),y=.26-.061*j;
          line(crest,trim,.039,[[k*.464,.238,.008],[x,y,0],[x+.03*k*j,y+.121,0]]);
          dot(crest,light,x+.03*k*j,y+.121,0,.046,true)
        }
        dot(crest,light,k*.581,.489,0,.063,true);
        for(let j=0;j<3;j++)bead(head,pad,k*(.192+.091*j),.296-j*.027,.339-.012*j,.028);
        if(k>0){
          line(crest,gold,.009,[[.693,.219,.023],[.699,.122,.026],[.701,.018,.029]]);
          twinkle(crest,honey,.701,.003,.036,.076)
        }
      }
      for(let j=-1;j<=1;j++)plume(head,pad,j*.07,.362,.287,j*.136,.211-.034*(1-j*j),.445,.137,.141,.034);
      twinkle(head,trim,0,.122,.464,.053);
      snout(.409,.587,0xed557b,false);
      bow(accent);
      const bell=part("charm",head,0,-.303,.334);
      ring(bell,gold,0,-.034,.124,.047,.015);
      dot(bell,gold,0,-.163,.121,.122);
      ring(bell,trim,0,-.17,.121,.119,.012,"y");
      bead(bell,edge,0,-.206,.232,.023);
      bead(bell,milk,-.042,-.108,.224,.019,true);
      for(let j=-1;j<=1;j++)dot(tail,pad,j*.078,.074-j*j*.058,-.147,.14)
    }else if(id===54){
      // 弹簧袋鼠的运动头带、护耳和弹簧发束。
      for(const k of sides){
        plume(head,trim,k*.301,.213,-.109,k*.653,.936,-.094,.344,.323,-.02*k);
        plume(head,coat,k*.319,.276,-.037,k*.645,.902,-.054,.332,.288,-.025*k);
        plume(head,pad,k*.342,.292,.051,k*.608,.806,.019,.23,.158,-.021*k);
        plume(head,0xf68772,k*.369,.321,.126,k*.576,.74,.089,.151,.068,-.025*k);
        o(head,pad,k*.199,-.136,.253,.564,.492,.441,k*.211,.862);
        cheek(k,.361,-.116,.436);
        for(let i=0;i<3;i++)bead(head,trim,k*(.321+.038*i),-.186+.021*(i%2),.446-.019*i,.014);
        line(head,accent,.058,[[0,.277,.367],[.305*k,.271,.346],[.528*k,.222,.19],[.596*k,.212,0],[.392*k,.205,-.31]]);
        line(head,milk,.013,[[0,.305,.414],[.306*k,.3,.392],[.547*k,.248,.23],[.63*k,.233,0]]);
        plume(head,accent,k*.064,-.31,.286,k*.322,-.422,.218,.141,.117,.02)
      }
      star(head,honey,0,.273,.447,.092,-.128);
      snout(.444,.602,edge,true);
      for(let j=0;j<3;j++)plume(crest,j===1?coat:trim,(j-1)*.101,-.053,.182,(j-1)*.142+.134,.161+.074*(1-j%2),.029,.174,.223,-.056);
      for(let j=0;j<3;j++)ring(head,j%2?gold:accent,-.46-.015*j,.394+.032*j,-.041,.141,.018,"y");
      line(tail,coat,.15,[[0,.03,0],[.014,-.167,-.24],[.329,-.323,-.464],[.761,-.28,-.489]]);
      plume(tail,pad,.629,-.289,-.476,1.067,-.191,-.449,.292,.261,-.061)
    }else if(id===55){
      // 发条猫。琥珀条纹、黄铜单片镜和镂空双环钥匙。
      for(const k of sides){
        plume(head,edge,k*.342,.192,-.063,k*.664,.742,-.096,.518,.389,.05*k);
        plume(head,coat,k*.359,.211,.025,k*.649,.705,-.036,.449,.299,.047*k);
        plume(head,0xf58a73,k*.399,.264,.141,k*.616,.617,.059,.306,.111,.041*k);
        plume(head,pad,k*.414,.301,.197,k*.568,.49,.173,.194,.113,.039*k);
        o(head,pad,k*.222,-.117,.239,.634,.5,.478,.31*k,.973);
        for(let j=0;j<2;j++)plume(head,trim,k*.67,.136-.123*j,.209,k*.419,.127-.105*j,.432,.087,.112,-.012*k);
        cheek(k,.397,-.13,.421);
        for(const j of [-1,1])line(head,edge,.01,[[k*.411,-.119,.431],[k*.582,-.117+.044*j,.371],[k*.769,-.123+.094*j,.349]]);
      }
      snout(.36,.57,0xdb645a,false);
      for(let j=-1;j<=1;j++)plume(head,trim,j*.16,.359,.267,j*.111,.231-.071*(1-j*j),.444,.101,.111);
      bow(accent);
      ring(head,edge,.268,.016,.551,.194,.027);
      ring(head,gold,.268,.016,.579,.197,.017);
      ring(head,honey,.268,.016,.582,.169,.008,"z",true);
      for(let j=0;j<6;j++){
        const a=j*PI/3;
        bead(head,gold,.268+.196*sin(a),.016+.196*cos(a),.585,.016)
      }
      line(head,gold,.012,[[.461,.022,.561],[.526,-.199,.481],[.609,-.261,.336],[.67,-.093,.133]]);
      bead(head,accent,.599,-.255,.357,.036);
      disc(crest,edge,0,.051,0,.157,.137,"y");
      ring(crest,gold,0,.104,0,.139,.024,"y");
      const key=part("key",crest);
      disc(key,gold,0,.202,0,.048,.219,"y");
      for(const k of sides){
        ring(key,trim,k*.13,.322,0,.129,.049);
        ring(key,gold,k*.13,.322,.02,.129,.041);
        ring(key,honey,k*.13,.322,.057,.131,.011,"z",true)
      }
      diamond(key,accent,0,.32,.075,.089);
      line(tail,coat,.113,[[0,.013,0],[.334,.081,-.238],[.794,.293,-.309],[.834,.703,-.189],[.65,.739,-.226]]);
      for(let j=0;j<3;j++)ring(tail,trim,.831,.427+.102*j,-.284+.027*j,.104,.021,"y");
      dot(tail,pad,.642,.739,-.227,.121)
    }else if(id===56){
      // 灯笼鱼的发光饵由弯管伸到额前，鳍条和两边的光点沿脸颊排列。
      o(head,pad,0,-.167,.221,1.213,.467,.591,0,.84);
      line(head,ink,.014,[[-.164,-.079,.511],[-.066,-.139,.525],[.061,-.14,.525],[.155,-.078,.511]],true);
      for(const k of sides){
        plume(head,milk,k*.111,-.119,.519,k*.103,-.181,.534,.047,.032);
        cheek(k,.423,-.124,.461);
        for(let j=-1;j<=1;j++){
          const x=k*(1.051-.112*j*j),y=.222*j;
          plume(head,j===0?accent:trim,k*.566,.037*j,-.074,x,y,-.066,.226,.197,k*j*.026);
          plume(head,j===0?pad:0xa897fe,k*.678,.057*j,.027,x-.068*k,y*.889,.007,.051,.041,k*j*.018)
        }
        for(let j=0;j<4;j++)bead(head,light,k*(.199+.117*j),.235-.025*j,.437-.03*j,.034-.003*j,true);
        plume(tail,trim,.021*k,.028,-.093,k*.524,.556,-.432,.441,.224,.043*k);
        plume(tail,accent,.052*k,.093,-.153,k*.461,.482,-.536,.192,.157,.039*k)
      }
      line(crest,edge,.047,[[0,-.016,-.148],[0,.364,.004],[0,.46,.394],[0,.297,.626]]);
      line(crest,light,.011,[[.043,.014,-.115],[.043,.369,.014],[.043,.46,.394],[.043,.292,.625]],true);
      ring(crest,accent,0,.07,-.136,.089,.027,"y");
      disc(crest,trim,0,.295,.626,.098,.111,"y");
      ring(crest,gold,0,.257,.626,.097,.02,"y");
      const lure=part("lure",crest,0,.144,.626);
      dot(lure,light,0,0,0,.134,true);
      ring(lure,accent,0,-.032,0,.142,.012,"y");
      bead(lure,white,-.042,.055,.121,.037,true);
      twinkle(lure,white,.026,-.057,.125,.044)
    }else if(id===57){
      // 蜜蜂队长的蜂巢帽徽、金色帽绳和双层翅脉。
      o(head,pad,0,-.024,.287,1.119,.722,.468,0,.812);
      o(head,ink,0,-.093,.525,.161,.144,.057,0,.845,true);
      o(head,0xf9757d,0,-.123,.554,.112,.058,.023,0,.903,true);
      for(const k of sides){
        cheek(k,.391,-.087,.479);
        for(let j=-1;j<=1;j++)o(head,edge,k*.585,.145*j,.145,.17,.122,.423,-.156*k,.729);
        line(head,edge,.027,[[.368*k,.262,.042],[.51*k,.575,.018],[.697*k,.647,0],[.788*k,.538,.019]]);
        dot(head,edge,.788*k,.538,.019,.097);
        dot(head,gold,.811*k,.552,.063,.069);
        bead(head,milk,.795*k,.575,.128,.016,true);
        for(let j=0;j<2;j++){
          const x=k*(1.322-.132*j),y=.514+.909*j;
          plume(tail,trim,k*.312,.497,.03,x,y,-.083,.573,.211,.042*k);
          plume(tail,accent,k*.349,.517,.123,x-.053*k,y-.054*j,.026,.492,.106,.042*k);
          for(const h of [-1,1])plume(tail,pad,k*.483,.561,.165,x-k*(.191+.099*h),y+.128*h-.152*j,.091,.047,.029,.054*k*h)
        }
      }
      o(crest,edge,0,.167,.033,.826,.33,.698,0,.636);
      o(crest,trim,0,.069,.073,.778,.157,.662,0,.559);
      o(crest,edge,0,.023,.266,.812,.104,.493,-.022,.563);
      line(crest,gold,.017,[[-.335,.097,.325],[-.216,.052,.399],[0,.038,.421],[.216,.052,.399],[.335,.097,.325]]);
      for(const k of sides){
        bead(crest,gold,.335*k,.095,.325,.033);
        for(let j=0;j<3;j++)plume(crest,gold,k*.073,.163-.014*j,.391,k*(.263-.035*j),.239-.046*j,.354,.041,.035)
      }
      crest.cyl(gold,0,.18,.386,.125,.047,"z",false,6);
      crest.cyl(edge,0,.18,.415,.096,.021,"z",false,6);
      star(crest,light,0,.18,.436,.073);
      bow(edge)
    }else if(id===58){
      // 线轴蜘蛛。八根有关节的支腿、瓷质导线孔和缠绕的彩线。
      o(head,edge,0,.007,.295,1.288,.683,.451,0,.72);
      line(head,light,.015,[[-.112,-.066,.526],[0,-.119,.524],[.112,-.066,.526]],true);
      for(const k of sides){
        plume(head,milk,k*.105,-.079,.533,k*.097,-.154,.543,.054,.047);
        cheek(k,.441,-.132,.476);
        for(let j=0;j<2;j++){
          const x=k*(.109+.112*j),y=.212+.029*j,z=.493-.027*j;
          dot(eyes,trim,x,y,z,.057);
          bead(eyes,light,x,y,z+.042,.041,true);
          bead(eyes,white,x-.012,y+.013,z+.076,.012,true)
        }
        for(let j=0;j<4;j++){
          const x=.827+.108*j,y=.214+.205*j;
          line(tail,edge,.051,[[k*.32,.338,.046],[x*k,y,.198],[(x+.11)*k,y+.133,.287],[(x+.247)*k,y-.188,.564]]);
          dot(tail,trim,(x+.11)*k,y+.133,.287,.088);
          disc(tail,light,(x+.11)*k,y+.133,.363,.037,.029,"z",true);
          plume(tail,j%2?trim:coat,(x+.112)*k,y+.105,.307,(x+.266)*k,y-.222,.587,.128,.141);
          dot(tail,light,(x+.247)*k,y-.188,.564,.064,true)
        }
        disc(crest,edge,k*.263,.218,0,.231,.076,"x");
        disc(crest,trim,k*.311,.218,0,.194,.041,"x");
        ring(crest,gold,k*.339,.218,0,.154,.017,"x");
        disc(crest,light,k*.339,.218,0,.073,.034,"x",true)
      }
      disc(crest,accent,0,.218,0,.171,.469,"x");
      for(let j=-4;j<=4;j++)ring(crest,j%2?0xd7519d:blush,j*.049,.218,0,.167,.018,"x");
      line(crest,pad,.016,[[.092,.339,.121],[.284,.235,.204],[.519,.073,.226],[.708,-.175,.206]]);
      ring(crest,gold,.708,-.184,.204,.067,.017);
      plume(crest,gold,.708,-.196,.212,.716,-.371,.172,.043,.042);
      diamond(crest,accent,.716,-.391,.176,.066);
      bow(accent)
    }else if(id===59){
      // 棱镜孔雀的扇屏以金色羽轴串接，每片尾羽都有独立的眼斑与折光菱面。
      for(let j=-3;j<=3;j++){
        const a=j*.384,s=sin(a),c=cos(a),x=1.188*s,y=.438+1.188*c,z=-.149-.024*Math.abs(j);
        plume(tail,j%2?trim:0x178c9c,.208*s,.315+.186*c,-.047,1.545*s,.438+1.545*c,z,.592,.16,.018*j);
        line(tail,honey,.015,[[.24*s,.368+.133*c,.047],[.721*s,.438+.721*c,z+.135],[x,y,z+.057]]);
        o(tail,edge,x,y,z+.044,.444,.59,.158,-a);
        o(tail,gold,x,y,z+.113,.391,.51,.137,-a);
        o(tail,coat,x,y,z+.158,.317,.426,.093,-a);
        o(tail,0x2645aa,x-.019*s,y-.019*c,z+.197,.235,.304,.072,-a);
        diamond(tail,light,x,y,z+.241,.104);
        bead(tail,milk,x-.053,y+.078,z+.242,.024,true);
        if(!soft)for(const k of sides)for(let i=0;i<3;i++){
          const r=.724+.09*i,u=(.192+.031*i)*k;
          plume(tail,0x6befcc,(r-.119)*s,.438+(r-.119)*c,z+.104,r*s+u*c,.438+r*c-u*s,z+.133,.037,.018)
        }
      }
      for(const k of sides){
        o(head,pad,.239*k,-.037,.282,.608,.611,.414,-k*.33,.912);
        plume(head,trim,.168*k,.196,.447,.55*k,.292,.163,.081,.062,-.032*k);
        for(let j=0;j<2;j++)plume(head,j?trim:gold,.435*k,.091-.068*j,.399,.745*k,.256-.102*j,.132,.079,.133,-.021*k);
        cheek(k,.375,-.107,.449,.131);
        line(head,gold,.017,[[.022*k,.237,.411],[.185*k,.311,.333],[.414*k,.24,.251]]);
        ring(head,gold,.571*k,-.132,.112,.064,.016);
        diamond(head,light,.571*k,-.237,.112,.063)
      }
      beak(.189);
      for(let j=-1;j<=1;j++){
        const y=.301-.044*j*j;
        line(crest,gold,.019,[[0,-.042,0],[.135*j,.115,.013],[.229*j,y,.03]]);
        diamond(crest,gold,.229*j,y+.029,.042,.119);
        diamond(crest,j?trim:coat,.229*j,y+.029,.069,.088);
        twinkle(crest,light,.229*j,y+.036,.088,.053)
      }
      diamond(head,gold,0,.244,.438,.102);
      diamond(head,trim,0,.244,.471,.061);
      bow(trim)
    }else if(id===60){
      // 磁带蜗牛的眼柄从耳机梁前伸出，领结式磁带和螺旋壳共用粉绿条纹。
      o(head,pad,0,-.106,.231,1.161,.445,.525,0,.792);
      o(head,ink,0,-.061,.499,.182,.144,.05,0,.788,true);
      o(head,0xf77693,0,-.091,.522,.109,.075,.019,0,.892,true);
      line(head,edge,.054,[[-.617,.04,-.029],[-.511,.313,-.087],[0,.378,-.145],[.511,.313,-.087],[.617,.04,-.029]]);
      for(const k of sides){
        line(head,coat,.071,[[.189*k,.16,.129],[.241*k,.376,.084],[.305*k,.506,.062]]);
        dot(head,trim,.305*k,.501,.085,.216);
        dot(head,pad,.305*k,.501,.14,.171);
        cheek(k,.338,-.035,.458,.184);
        plume(head,blush,k*.494,.103,.312,k*.625,.228,.139,.099,.067);
        plume(head,blush,k*.531,.062,.286,k*.699,.117,.122,.079,.045);
        disc(head,edge,k*.613,.037,.085,.254,.224,"x");
        disc(head,trim,k*.728,.037,.085,.211,.112,"x");
        disc(head,accent,k*.794,.037,.085,.166,.054,"x");
        ring(head,pad,k*.814,.037,.085,.148,.019,"x");
        for(let j=-2;j<=2;j++)o(head,milk,k*.827,.037,.085+.043*j,.029,.142-j*j*.022,.024)
      }
      const tape=part("cassette",head,0,-.311,.361);
      o(tape,edge,0,0,0,.642,.297,.131,0,.353);
      o(tape,pad,0,.012,.061,.576,.209,.044,0,.429);
      o(tape,trim,0,.035,.088,.45,.139,.034,0,.575);
      for(const k of sides){
        disc(tape,edge,k*.143,.034,.108,.061,.026);
        ring(tape,pad,k*.143,.034,.124,.04,.011);
        tape.b(accent,k*.211,-.068,.089,.117,.032,.019);
        screw(tape,k*.276,-.102,.062,.017)
      }
      tape.b(accent,0,.034,.11,.111,.049,.012);
      tape.b(gold,0,-.068,.089,.292,.029,.017);
      disc(tail,edge,0,.213,-.184,.609,.434);
      disc(tail,trim,0,.213,-.412,.561,.097);
      ring(tail,accent,0,.213,-.466,.494,.035);
      const spiral=Array.from({length:36},(_,j)=>[(.442-.011*j)*sin(j*.382),.213+(.442-.011*j)*cos(j*.382),-.461]);
      line(tail,light,.031,spiral,true);
      for(let j=0;j<16;j++){
        const a=j*PI/8;
        o(tail,j%2?trim:coat,.586*sin(a),.213+.586*cos(a),-.206,.183,.107,.372,-a,.681)
      }
    }else if(id===61){
      // 灯塔猫头鹰。镜筒、护栏、旋灯和锥形灯顶分层装配。
      for(const k of sides){
        for(let j=0;j<3;j++)plume(head,j%2?trim:edge,.416*k,.152,.031,k*(.794-.062*j),.388+.123*j,-.082,.299,.292,-.063*k);
        o(head,pad,.279*k,-.035,.262,.723,.714,.401,-k*.198,.91);
        disc(head,edge,eyeX*k,eyeY,.443,.274,.153);
        ring(head,gold,eyeX*k,eyeY,.52,.239,.028);
        disc(head,pad,eyeX*k,eyeY,.527,.206,.067);
        for(let j=0;j<4;j++){
          const a=PI*.5*j+.417;
          screw(head,eyeX*k+.246*sin(a),eyeY+.246*cos(a),.546,.014)
        }
        plume(head,edge,.023*k,.237,.476,.694*k,.391,.298,.186,.144,.018*k);
        plume(head,pad,.017*k,.246,.551,.678*k,.446,.318,.164,.118,-.023*k);
        cheek(k,.39,-.223,.418,.131);
        for(let j=0;j<3;j++){
          plume(tail,j%2?trim:coat,.55*k,.515,.226,k*(.765+.157*j),.031+.104*j,.377,.393,.301,.051*k);
          plume(tail,pad,.683*k,.405,.342,k*(.762+.146*j),.109+.102*j,.439,.087,.062)
        }
      }
      beak(.171);
      for(let j=0;j<3;j++)disc(crest,j%2?milk:trim,0,j*.075,0,.183-j*.016,.089,"y");
      disc(crest,edge,0,.215,0,.235,.039,"y");
      disc(crest,light,0,.329,0,.133,.203,"y",true);
      const beacon=part("beacon",crest);
      for(let j=0;j<6;j++){
        const a=j*PI/3;
        disc(crest,gold,.217*sin(a),.26,.217*cos(a),.009,.089,"y");
        if(!(j%2))disc(beacon,accent,.136*sin(a),.342,.136*cos(a),.029,.211,"y")
      }
      ring(crest,gold,0,.298,0,.218,.011,"y");
      ring(crest,edge,0,.439,0,.181,.02,"y");
      crest.add(new kt.ConeGeometry(.225,.147,soft?12:22),trim,0,.501,0,0,0,0,false);
      dot(crest,gold,0,.583,0,.039);
      bow(accent)
    }else{
      // 鼓点海獭。编绳鼓身、双层鼓皮和两根可摆动的鼓槌。
      o(head,pad,0,-.163,.192,1.298,.523,.542,0,.912);
      snout(.469,.583,edge,true);
      for(const k of sides){
        dot(head,edge,k*.611,.243,-.039,.211);
        dot(head,coat,k*.627,.255,.021,.186);
        dot(head,pad,k*.645,.256,.103,.122);
        o(head,pad,k*.198,.343,.198,.309,.136,.141,.419*k);
        cheek(k,.459,-.119,.403);
        for(let j=-1;j<=1;j++){
          line(head,edge,.01,[[k*.478,-.107,.417],[k*.638,-.108+.058*j,.392],[k*.821,-.104+.109*j,.34]]);
          bead(head,trim,k*(.258+.049*j),-.127-.056*(1-j*j),.473-.022*j,.016)
        }
        line(head,accent,.039,[[0,.309,.343],[k*.251,.301,.327],[k*.538,.25,.206],[k*.633,.229,.16]]);
        const stick=part("stick"+k,head,k*.578,.311,.253);
        line(stick,edge,.032,[[0,0,0],[-.131*k,.145,.011],[-.303*k,.341,-.08]]);
        line(stick,gold,.018,[[-.012*k,.013,.023],[-.139*k,.143,.032],[-.295*k,.329,-.055]]);
        dot(stick,accent,-.303*k,.341,-.08,.079);
        bead(stick,milk,-.323*k,.379,-.011,.019,true)
      }
      disc(crest,trim,0,.154,0,.303,.298,"y");
      for(const y of [.042,.273])ring(crest,gold,0,y,0,.306,.026,"y");
      disc(crest,pad,0,.302,0,.291,.025,"y");
      ring(crest,edge,0,.307,0,.28,.014,"y");
      const cord=[];
      for(let j=0;j<=16;j++){
        const a=j*PI/8;
        cord.push([.317*sin(a),j%2?.079:.24,.317*cos(a)]);
        if(j<16)bead(crest,gold,...cord[j],.022)
      }
      line(crest,milk,.013,cord);
      for(const k of sides){
        plume(crest,accent,k*.274,.14,.032,k*.398,-.022,.086,.1,.071,.018*k);
        dot(crest,gold,k*.294,.143,.068,.043)
      }
      star(head,gold,0,.322,.392,.076);
      o(tail,coat,0,-.177,-.28,.456,.915,.196,.127,.78,false,.658)
    }

  });
  const get=n=>chair.getObjectByName(n),base=get("float"),head=get("face"),crest=get("crest"),tail=get("tail");
  const eyes=get("eyes"),sleep=get("sleep"),sweep=get("sweep"),key=get("key"),fan=get("fan");
  const charm=get("charm"),lure=get("lure"),beacon=get("beacon"),tape=get("cassette");
  const arms=sides.map(k=>({k,arm:get("paw"+k),rotor:get("fan"+k),dial:get("dial"+k),reel:get("reel"+k),stick:get("stick"+k)}));
  base.scale.x=.94;
  chair.userData.pose=(time,state="idle",wind=0,distance=0)=>{
    const off=state==="stun",run=state==="chase"||state==="grab",grab=off?0:Ee(wind);
    const t=off?0:time*(run?7.6:3.1)+id*.58,bob=sin(t),blink=off||cos(time*2.07+id)>.994;
    base.position.y=off?-.024:.012+.013*bob+(id===54?.058*Math.abs(bob):0);
    base.rotation.z=.013*bob;
    head.rotation.set(off?.154:run?.047:-.021+.019*bob,.088*sin(t*.55),off?-.133:.047*sin(t*.7));
    eyes.visible=!blink;sleep.visible=blink;
    crest.rotation.z=.046*bob;
    tail.rotation.y=(id===51?.412:.154)*bob;
    if(id===57)tail.scale.x=.94+.093*sin(t*3.2);
    if(id===58)tail.rotation.z=.066*bob;
    if(id===59)tail.scale.x=1+.093*sin(.78*t);
    if(sweep)sweep.rotation.z=-t;
    if(key)key.rotation.y=.98*sin(t*.521);
    if(fan)fan.rotation.z=-t*2.1;
    if(charm)charm.rotation.z=.324*bob;
    if(lure)lure.scale.setScalar(1+.113*sin(t*1.8));
    if(beacon)beacon.rotation.y=t;
    if(tape)tape.rotation.z=.094*bob;
    for(const {k,arm,rotor,dial,reel,stick} of arms){
      const swing=k*(run?.1:.016)*bob;
      arm.position.z=-.322+swing+grab*(.24+Math.min(.381,distance));
      arm.position.y=.816+.242*swing+.205*grab;
      arm.rotation.set(-.308*grab,-k*.198*grab,.027*swing);
      if(rotor)rotor.rotation.z=t*2.51*k;
      if(dial)dial.rotation.z=t*(k===1?.42:.12);
      if(reel)reel.rotation.z=t*1.24;
      if(stick)stick.rotation.z=.294*sin(t*1.84)+.133*k
    }
  };
  chair.userData.pose(.69);
  return chair
}

const motorPoses57=new WeakMap(),motorSurfaces57=new Map();
function powerRig57(actor){
  const G=kt, drive=actor.userData.pose, parts=[], skins=[];
  const get=name=>actor.getObjectByName(name),head=get('mask')||get('face')||get('hoverFace');
  const classic=!!get('mask'),grand=!!get('lounger'),hover=!!get('hoverDeck'),small=!!get('sofa'),boots=get('boots');
  const body=grand?get('lounger'):hover?get('hoverDeck'):small?get('sofa'):get('seat');
  const links=[],sideArms=[],axis=new G.Vector3(0,0,1),line=new G.Vector3();
  function link(from,to){if(from&&to)links.push({from,to})}
  for(const sign of [-1,1]){
    link(get('upper'+sign),get('lower'+sign));link(get('lower'+sign),get('palm'+sign));
    link(get('piston'+sign),get('hand'+sign));
    link(get('hoverBoom'+sign),get('hoverPaw'+sign));
    link(get('rail'+sign),get('arm'+sign));
    const arm=get('palm'+sign)||get('hand'+sign)||get('hoverPaw'+sign)||get('arm'+sign)||get('paw'+sign)||get(sign===1?'pawR':'pawL');
    if(arm)sideArms.push({arm,sign})
  }
  const snapshot=node=>({p:node.position.clone(),q:node.quaternion.clone(),s:node.scale.clone(),v:node.visible});
  actor.traverse(node=>{
    if(node===actor)return;
    if(node.isMesh){
      const src=node.material;
      // 只切换当前实例的材质引用。绝不改写由图鉴、场景及各台椅子共享的原材质。
      if(!src?.vertexColors||src.map||src.opacity<1)return;
      if(/^(rest|shut|offline|sleep|hoverShut)$/.test(node.parent.name))return;
      const key=[src.type,src.roughness,src.metalness,src.side,src.toneMapped].join('/');
      let table=motorSurfaces57.get(key);
      if(!table){
        table=[src];motorSurfaces57.set(key,table);
        for(let i=1;i<=20;i++){
          const m=src.clone(),k=i/20;
          const gain=src.isMeshBasicMaterial?1-.96*k:1-.63*k;
          m.color.multiply(new G.Color(gain*(1-.13*k),gain,gain*(1+.17*k)));
          table.push(m)
        }
      }
      skins.push({node,src,table});
      return
    }
    if(!node.isGroup||!node.name||node.name==='demoBuckle')return;
    const name=node.name;
    const hand=/^(upper|lower|palm|digits|outer|arm|rail|mitten|hand|piston|rotor|paw|hoverPaw|hoverBoom)/.test(name);
    const fringe=/^(ear|tuft|crest|flap|aile|tail|charm|hoverEar|hoverWing|hoverCharm|hoverFlow|attachment-left|attachment-right)/.test(name);
    const eye=/^(blink|eyes|pupils|glances|hoverGaze|smile)$/.test(name);
    const shut=/^(rest|shut|offline|sleep|hoverShut)$/.test(name);
    const sign=/-1$|L$/.test(name)?-1:1;
    parts.push({node,home:snapshot(node),angles:node.rotation.clone(),lag:hand?.27+.105*sign:fringe?-.39:node===head?-.21:0,eye,shut,hand})
  });
  // 在零时刻计算静止骨架，停机后的尾巴、车轮与旋翼也随之静止。
  drive(0,"stun",0,0,false,false);
  for(const part of parts)part.off=snapshot(part.node);
  let touched=true,level=0;
  const reset=()=>{
    if(!touched)return;
    touched=false;
    for(const {node,home,angles} of parts){
      node.position.copy(home.p);node.rotation.copy(angles);node.scale.copy(home.s);node.visible=home.v
    }
  };
  function shades(amount){
    const next=Math.round(Ts(amount)*20);
    if(level===next)return;
    level=next;
    for(const {node,src,table} of skins)node.material=level?table[level]:src
  }
  const pulses=new G.Group();
  pulses.visible=false;actor.add(pulses);
  if(!powerRig57.light){
    const shape=new G.Shape;
    for(let n=0;n<8;n++){
      const a=n*Math.PI*.25,r=n%2?.34:1;
      shape[n?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)
    }
    shape.closePath();
    const burst=new G.ExtrudeGeometry(shape,{depth:.11,bevelEnabled:false});
    powerRig57.light={burst,amber:un(0xffb043),aqua:un(0x52ffe0),snow:un(0xfff6cb)}
  }
  const {burst,amber,aqua,snow}=powerRig57.light;
  const motes=Array.from({length:6},()=>ke(burst,snow,pulses));
  const unit=grand?1.38:small?.74:1;
  // 直接恢复原模型的 pose（例如退出图鉴演示）时，清理所有临时效果。
  actor.userData.pose=(...args)=>{
    reset();shades(0);pulses.visible=false;drive(...args)
  };
  reset();
  function play(args,r,k,boot,dark){
    reset();
    let [time,state,wind=0,distance=0,shell=true,fury=false]=args;
    if(state==="stun")state="idle";
    if(r<1)drive(time,state,wind,distance,shell,fury);
    touched=true;
    const u=r*(1-r),lift=boot?Math.sin(2.3*Math.PI*r)*(1-r):0;
    const shut=Ts((r-(boot?.31:.105))/.32);
    for(const {node,off,lag,eye,shut:lid} of parts){
      // 肩、头、耳和两侧掌部略微错开。开机时先点亮眼睛再打开双臂。
      const a=r+u*lag*(boot?-1:1);
      node.position.lerp(off.p,a);
      node.quaternion.slerp(off.q,a);
      node.scale.lerp(off.s,a);
      if(eye)node.scale.y*=1-.95*shut;
      if(lid&&shut>.83)node.scale.y*=.57+.43*Ts((shut-.83)/.17);
      if((eye||lid)?shut>.83:a>.54)node.visible=off.v
    }
    const pose=boot?lift:0;
    const nod=(classic?.064:hover?.09:.18)*r+.085*Math.sin(3.7*r)*u*4-.21*k-.21*pose;
    if(head){
      head.position.y+=unit*(-.069*r+.048*k+.072*pose);
      head.position.z+=unit*(.059*r-.104*k+.032*pose);
      head.rotation.x+=nod;
      head.rotation.z+=(boot?-.065:.12)*u*4+.075*k
    }
    if(boots){boots.position.y+=.077*r;boots.rotation.x-=.119*r}
    if(body){
      body.position.y+=unit*(.047*k+.046*Math.max(0,lift));
      body.position.z-=unit*.061*k
    }
    for(const {arm,sign} of sideArms){
      const shock=k*(1+.16*sign),curl=(boot?-.12:.18)*u*4;
      arm.position.x+=sign*unit*(.06*shock+.075*u*4);
      arm.position.y+=unit*(.076*shock+(grand?-.18:classic||hover?0:-.046)*r+.116*pose);
      arm.rotation.x+=curl-.169*shock+(classic||hover?.0:grand?.34:.23)*r;
      arm.rotation.z+=sign*(.097*k+.17*pose)
    }
    // 两级连杆分别连接肩、肘和掌心。直接插值旋转角会导致末端在中途脱节。
    for(const {from,to} of links){
      if(!from.visible)continue;
      line.subVectors(to.position,from.position);
      from.scale.z=Math.max(.0001,line.length());
      from.quaternion.setFromUnitVectors(axis,line.normalize())
    }
    shades(boot?r*r:r);
    const phase=boot?1-r:r;
    const flare=boot?Math.sin(phase*Math.PI):Math.max(k,Math.sin(Math.min(1,r*1.57)*Math.PI));
    pulses.visible=!dark&&flare>.038;
    if(pulses.visible){
      for(let j=0;j<6;j++){
        const n=j%3,side=j<3?-1:1,m=motes[j];
        const path=boot?phase:.74*phase+.26*k;
        const size=(.084+.048*(n===1))*flare*unit;
        m.material=n===1?snow:boot?aqua:amber;
        const x=boot?.89+.119*n+.221*Math.sin((path-.25)*Math.PI):.73+.23*n+.477*path;
        const y=boot?.51+1.74*path+.224*n:1.42+.383*n+(.77-.24*n)*path;
        m.position.set(side*x*unit,y*unit,(.079+.146*n)*unit);
        m.rotation.set(.15,(.53-.21*n)*side,side*(path*1.8+.25*n));
        m.scale.set(size,size*(boot?1.66:1.24),size*2)
      }
    }
  }
  return {play}
}
function pose57(actor,args,rest,recoil=0,recovering=false,dark=false){
  if(rest<=0&&recoil<=0){actor.userData.pose(...args);return}
  let rig=motorPoses57.get(actor);
  if(!rig){rig=powerRig57(actor);motorPoses57.set(actor,rig)}
  rig.play(args,Ee(rest),Ee(recoil),recovering,dark)
}

// 独立展柜 API
const custom=Object.create(null);
const entries=pn.map((item,n)=>{
  const tier=rigProfile(n).name;
  return {
    category:'chair',id:'chair-'+n,name:item.name,color:item.color,
    special:specialTypes59.includes(n),new59:newSpecials59.includes(n),
    tag:item.exclusive||tier,tier,role:item.role,exclusive:item.exclusive||'',
    desc:item.ability,
    stats:[['类型',item.role],['抓取',item.reach+' 米'],['视距',item.view+' 米']]
  }
});
const skins=gameSkins.map(({name,color,desc})=>({name,color,desc}));
gameGuns.forEach((item,n)=>entries.push({
    category:'gear',id:'gear-'+n,name:item.name,color:item.color,tag:'干扰装备',skins,
    desc:item.desc+'。',stats:[['控制',item.stun.toFixed(1)+' 秒'],['射程',item.range+' 米'],['间隔',item.cd+' 秒']]
}));
entries.push(
  {id:'prop-left',category:'prop',name:'爱心棉拖',color:'#ff96cc',tag:'棉团羊跟班',
   desc:'粉色棉拖会悄悄追上来套住左脚，每隔 5 秒向周围的机械椅报位。按 X 开始脱鞋，滑块进入绿色区域时确认。',
   stats:[['位置','左脚'],['报位范围','19 米'],['重生','3–5 秒']]},
  {id:'prop-right',category:'prop',name:'星星棉拖',color:'#bc95ff',tag:'棉团羊跟班',
   desc:'紫色棉拖盯着右脚。两只都套上时，棉团羊会持续收到你的坐标。按 Z 可以优先脱掉右脚的棉拖。',
   stats:[['位置','右脚'],['报位范围','19 米'],['重生','3–5 秒']]},
  {id:'prop-gift',category:'prop',name:'神秘礼盒',color:'#ff82aa',tag:'随机补给',
   desc:'靠近礼盒，对准后按一下 E 或 F。可能获得回电、体力或护盾，也可能暴露位置、清空电量或减速。触屏玩家可点「交互」。',
   stats:[['距离','2.8 米内'],['增益','3 种'],['负面效果','3 种']]}
);
const byId=new Map(entries.map(e=>[e.id,e]));
function exhibit(id,skinIndex=0,low=false){
  if(custom[id])return custom[id](skinIndex,low);
  const e=byId.get(id);if(!e)throw new Error('未知展品 '+id);
  let actor;
  switch(e.category){
    case 'chair': actor=$o(Number(id.slice(6)),low);break;
    case 'gear': {
      const root=new kt.Group;
      root.add(buildGear(root,low,Number(id.slice(5)),skinIndex,true));
      root.userData.pose=root.children[0].userData.pose;
      actor=root;break
    }
    default: actor=id==='prop-gift'?makeLootBoxes(null,low):makeSlipper(+(id==='prop-right'),low)
  }
  actor.userData.exhibit=id;
  return actor
}
function displayPose(actor,t,state='idle'){
  if(typeof actor.userData.pose==='function')actor.userData.pose(t,state,0)
}
function motorCycle(actor,t,elapsed){
  if(!actor.userData.exhibit?.startsWith('chair-')||elapsed>=3.55||elapsed<0){
    displayPose(actor,t);return
  }
  const boot=elapsed>2.05,rest=boot?1-Ts((elapsed-2.05)/1.22):Ts(elapsed/.84),
        kick=Ts(elapsed/.08)*(1-Ts((elapsed-.08)/.3));
  pose57(actor,[t,"idle",0,0,true,false],rest,kick,boot,false);
}
window.GW={T:kt,SoftRenderer:Bf,entries,skins,actionSkills,worldMaps,custom,
           make:exhibit,pose:displayPose,motor:motorCycle};
})();
