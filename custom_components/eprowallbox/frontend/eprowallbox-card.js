(()=>{var j=globalThis,k=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,I=Symbol(),et=new WeakMap,E=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==I)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(k&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=et.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&et.set(e,t))}return t}toString(){return this.cssText}},st=r=>new E(typeof r=="string"?r:r+"",void 0,I),z=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((s,i,n)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[n+1],r[0]);return new E(e,r,I)},it=(r,t)=>{if(k)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=j.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,r.appendChild(s)}},B=k?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return st(e)})(r):r;var{is:yt,defineProperty:bt,getOwnPropertyDescriptor:At,getOwnPropertyNames:xt,getOwnPropertySymbols:wt,getPrototypeOf:St}=Object,$=globalThis,rt=$.trustedTypes,Et=rt?rt.emptyScript:"",Ct=$.reactiveElementPolyfillSupport,C=(r,t)=>r,W={toAttribute(r,t){switch(t){case Boolean:r=r?Et:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},ot=(r,t)=>!yt(r,t),nt={attribute:!0,type:String,converter:W,reflect:!1,useDefault:!1,hasChanged:ot};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),$.litPropertyMetadata??($.litPropertyMetadata=new WeakMap);var m=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=nt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&bt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:n}=At(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let l=i?.call(this);n?.call(this,o),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??nt}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;let t=St(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){let e=this.properties,s=[...xt(e),...wt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(B(i))}else t!==void 0&&e.push(B(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return it(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:W).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=s.getPropertyOptions(i),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:W;this._$Em=i;let l=o.fromAttribute(e,n.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(t!==void 0){let o=this.constructor;if(i===!1&&(n=this[t]),s??(s=o.getPropertyOptions(t)),!((s.hasChanged??ot)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),n!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,n]of s){let{wrapped:o}=n,l=this[i];o!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};m.elementStyles=[],m.shadowRootOptions={mode:"open"},m[C("elementProperties")]=new Map,m[C("finalized")]=new Map,Ct?.({ReactiveElement:m}),($.reactiveElementVersions??($.reactiveElementVersions=[])).push("2.1.2");var O=globalThis,at=r=>r,D=O.trustedTypes,lt=D?D.createPolicy("lit-html",{createHTML:r=>r}):void 0,_t="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,mt="?"+v,Pt=`<${mt}>`,A=document,U=()=>A.createComment(""),T=r=>r===null||typeof r!="object"&&typeof r!="function",J=Array.isArray,Ot=r=>J(r)||typeof r?.[Symbol.iterator]=="function",V=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ct=/-->/g,ht=/>/g,y=RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),dt=/'/g,pt=/"/g,gt=/^(?:script|style|textarea|title)$/i,X=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),u=X(1),Vt=X(2),Ft=X(3),x=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),ut=new WeakMap,b=A.createTreeWalker(A,129);function ft(r,t){if(!J(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return lt!==void 0?lt.createHTML(t):t}var Ut=(r,t)=>{let e=r.length-1,s=[],i,n=t===2?"<svg>":t===3?"<math>":"",o=P;for(let l=0;l<e;l++){let a=r[l],c,d,h=-1,_=0;for(;_<a.length&&(o.lastIndex=_,d=o.exec(a),d!==null);)_=o.lastIndex,o===P?d[1]==="!--"?o=ct:d[1]!==void 0?o=ht:d[2]!==void 0?(gt.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=y):d[3]!==void 0&&(o=y):o===y?d[0]===">"?(o=i??P,h=-1):d[1]===void 0?h=-2:(h=o.lastIndex-d[2].length,c=d[1],o=d[3]===void 0?y:d[3]==='"'?pt:dt):o===pt||o===dt?o=y:o===ct||o===ht?o=P:(o=y,i=void 0);let f=o===y&&r[l+1].startsWith("/>")?" ":"";n+=o===P?a+Pt:h>=0?(s.push(c),a.slice(0,h)+_t+a.slice(h)+v+f):a+v+(h===-2?l:f)}return[ft(r,n+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},N=class r{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,o=0,l=t.length-1,a=this.parts,[c,d]=Ut(t,e);if(this.el=r.createElement(c,s),b.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=b.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(_t)){let _=d[o++],f=i.getAttribute(h).split(v),H=/([.?@])?(.*)/.exec(_);a.push({type:1,index:n,name:H[2],strings:f,ctor:H[1]==="."?q:H[1]==="?"?K:H[1]==="@"?Y:S}),i.removeAttribute(h)}else h.startsWith(v)&&(a.push({type:6,index:n}),i.removeAttribute(h));if(gt.test(i.tagName)){let h=i.textContent.split(v),_=h.length-1;if(_>0){i.textContent=D?D.emptyScript:"";for(let f=0;f<_;f++)i.append(h[f],U()),b.nextNode(),a.push({type:2,index:++n});i.append(h[_],U())}}}else if(i.nodeType===8)if(i.data===mt)a.push({type:2,index:n});else{let h=-1;for(;(h=i.data.indexOf(v,h+1))!==-1;)a.push({type:7,index:n}),h+=v.length-1}n++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function w(r,t,e=r,s){if(t===x)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,n=T(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(r),i._$AT(r,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=i:e._$Cl=i),i!==void 0&&(t=w(r,i._$AS(r,t.values),i,s)),t}var F=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??A).importNode(e,!0);b.currentNode=i;let n=b.nextNode(),o=0,l=0,a=s[0];for(;a!==void 0;){if(o===a.index){let c;a.type===2?c=new M(n,n.nextSibling,this,t):a.type===1?c=new a.ctor(n,a.name,a.strings,this,t):a.type===6&&(c=new G(n,this,t)),this._$AV.push(c),a=s[++l]}o!==a?.index&&(n=b.nextNode(),o++)}return b.currentNode=A,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},M=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=w(this,t,e),T(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==x&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ot(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=N.createElement(ft(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new F(i,this),o=n.u(this.options);n.p(e),this.T(o),this._$AH=n}}_$AC(t){let e=ut.get(t.strings);return e===void 0&&ut.set(t.strings,e=new N(t)),e}k(t){J(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let n of t)i===e.length?e.push(s=new r(this.O(U()),this.O(U()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=at(t).nextSibling;at(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let n=this.strings,o=!1;if(n===void 0)t=w(this,t,e,0),o=!T(t)||t!==this._$AH&&t!==x,o&&(this._$AH=t);else{let l=t,a,c;for(t=n[0],a=0;a<n.length-1;a++)c=w(this,l[s+a],e,a),c===x&&(c=this._$AH[a]),o||(o=!T(c)||c!==this._$AH[a]),c===p?t=p:t!==p&&(t+=(c??"")+n[a+1]),this._$AH[a]=c}o&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},q=class extends S{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},K=class extends S{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},Y=class extends S{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=w(this,t,e,0)??p)===x)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},G=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){w(this,t)}};var Tt=O.litHtmlPolyfillSupport;Tt?.(N,M),(O.litHtmlVersions??(O.litHtmlVersions=[])).push("3.3.3");var $t=(r,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let n=e?.renderBefore??null;s._$litPart$=i=new M(t.insertBefore(U(),n),n,void 0,e??{})}return i._$AI(r),i};var R=globalThis,g=class extends m{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=$t(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};g._$litElement$=!0,g.finalized=!0,R.litElementHydrateSupport?.({LitElement:g});var Nt=R.litElementPolyfillSupport;Nt?.({LitElement:g});(R.litElementVersions??(R.litElementVersions=[])).push("4.2.2");var Mt="0.3.0";console.info(`%c EPROWALLBOX-CARD %c v${Mt} `,"color: orange; font-weight: bold; background: black","color: white; font-weight: bold; background: dimgray");var vt="eprowallbox",Z=["l1","l2","l3"],Rt=["voltage","thd_voltage","current","thd_current","active_power","reactive_power","apparent_power","active_energy","reactive_energy"].flatMap(r=>Z.map(t=>`${r}_${t}`)),Ht={sensor:["serial_number","firmware_version","modbus_map_version","device_type","hw_current_limit","actual_error","general_status","ocpp_status","user_current_limit","current_limit","fallback_current","load_unbalance_current","watchdog_timer","meter_used","charge_time","temperature",...Rt],binary_sensor:["status","load_unbalance_limiting","dpm_limiting","temperature_derating","dpm_enabled","mid_meter_enabled","load_unbalance_enabled","watchdog_enabled"],switch:["charging_enabled"],number:["current_limit_setpoint"]},jt=[{label:"No vehicle (A1)",icon:"mdi:power-plug-off",color:"var(--secondary-text-color)"},{label:"No vehicle (A2)",icon:"mdi:power-plug-off",color:"var(--secondary-text-color)"},{label:"Vehicle connected (B1)",icon:"mdi:car-electric",color:"var(--info-color, var(--primary-color))"},{label:"Vehicle connected (B2)",icon:"mdi:car-electric",color:"var(--info-color, var(--primary-color))"},{label:"Charging (C1)",icon:"mdi:ev-station",color:"var(--success-color, green)"},{label:"Charging (C2)",icon:"mdi:ev-station",color:"var(--success-color, green)"},{label:"Charging, ventilation (D1)",icon:"mdi:ev-station",color:"var(--success-color, green)"},{label:"Charging, ventilation (D2)",icon:"mdi:ev-station",color:"var(--success-color, green)"},{label:"Error (E)",icon:"mdi:alert-circle",color:"var(--error-color, red)"},{label:"Fault (F)",icon:"mdi:alert-circle",color:"var(--error-color, red)"}],kt=["Available","Preparing","Charging","Suspended by EVSE","Suspended by EV","Finishing","Reserved","Unavailable","Faulted"],L=["unavailable","unknown"],Q=class extends g{static get properties(){return{hass:{type:Object},config:{type:Object},_busy:{state:!0},_limitDraft:{state:!0}}}static getConfigElement(){return document.createElement("eprowallbox-card-editor")}static getStubConfig(){return{header:"eProWallbox",show_phases:!0,show_details:!0}}setConfig(t){if(!t)throw new Error("Invalid configuration");this.config={header:"eProWallbox",show_phases:!0,show_details:!0,...t},this._resolved=null}getCardSize(){return 6}getGridOptions(){return{rows:6,columns:12,min_rows:3,min_columns:6}}_resolve(){let t=this.hass;if(!t||!t.entities)return{};if(this._resolved&&this._resolvedFor===t.entities)return this._resolved;let e=Object.values(t.entities),s=this.config.device_id;if(!s){let n=e.find(o=>o.platform===vt&&o.device_id);s=n?n.device_id:null}let i={};if(s)for(let n of e){if(n.device_id!==s)continue;let[o,l]=n.entity_id.split("."),a=Ht[o];if(!a)continue;let c=null;for(let d of a)(l===d||l.endsWith(`_${d}`))&&(!c||d.length>c.length)&&(c=d);c&&(i[c]=n.entity_id)}return Object.assign(i,this.config.entities||{}),this._resolved=i,this._resolvedFor=t.entities,i}_stateObj(t){let e=this._resolve()[t];return e?this.hass.states[e]:void 0}_num(t){let e=this._stateObj(t);if(!e||L.includes(e.state))return null;let s=parseFloat(e.state);return Number.isNaN(s)?null:s}_isOn(t){let e=this._stateObj(t);return!!e&&e.state==="on"}_fmt(t,e=0,s=""){return t==null?"\u2013":`${t.toFixed(e)}${s?` ${s}`:""}`}_fmtPower(t){return t===null?"\u2013":Math.abs(t)>=1e3?`${(t/1e3).toFixed(2)} kW`:`${Math.round(t)} W`}_fmtDuration(t){if(t===null)return"\u2013";let e=Math.round(t),s=Math.floor(e/3600),i=Math.floor(e%3600/60),n=e%60,o=l=>String(l).padStart(2,"0");return`${o(s)}:${o(i)}:${o(n)}`}_sum(t){let e=Z.map(s=>this._num(`${t}_${s}`));return e.every(s=>s===null)?null:e.reduce((s,i)=>s+(i??0),0)}_moreInfo(t){let e=this._resolve()[t];e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}async _toggleCharging(){let t=this._resolve().charging_enabled;if(!t||this._busy)return;let e=this._isOn("charging_enabled")?"turn_off":"turn_on";this._busy=!0;try{await this.hass.callService("switch",e,{entity_id:t})}finally{setTimeout(()=>{this._busy=!1},1500)}}_limitInput(t){this._limitDraft=Number(t.target.value)}async _setLimit(t){let e=this._resolve().current_limit_setpoint;if(!e)return;let s=Number(t.target.value);this._limitDraft=s;try{await this.hass.callService("number","set_value",{entity_id:e,value:s})}finally{setTimeout(()=>{this._limitDraft=null},1500)}}render(){if(!this.hass||!this.config)return u`
        <ha-card>
          <div class="card-content loading">
            <ha-spinner size="small"></ha-spinner>
          </div>
        </ha-card>
      `;let t=this._resolve();return!t.general_status&&!t.charging_enabled?u`
        <ha-card header="${this.config.header||""}">
          <div class="card-content">
            <ha-alert alert-type="warning">
              No eProWallbox entities found. Select the device in the card
              editor (device_id), or check that the integration is set up.
            </ha-alert>
          </div>
        </ha-card>
      `:u`
      <ha-card header="${this.config.header||""}">
        <div class="card-content">
          ${this._renderStatus()} ${this._renderChips()}
          ${this._renderControl()} ${this._renderLimit()}
          ${this.config.show_phases?this._renderPhases():""}
          ${this.config.show_details?this._renderDetails():""}
        </div>
      </ha-card>
    `}_renderStatus(){let t=this._stateObj("general_status"),e=t&&!L.includes(t.state),s=this._num("general_status"),i=e&&s!==null?jt[s]||{label:`Status ${s}`,icon:"mdi:help-circle",color:"var(--secondary-text-color)"}:{label:"Unavailable",icon:"mdi:lan-disconnect",color:"var(--disabled-text-color)"},n=this._num("ocpp_status"),o=n!==null?kt[n]:null,l=this._sum("active_power");return u`
      <div class="status" @click=${()=>this._moreInfo("general_status")}>
        <ha-icon
          class="status-icon"
          .icon=${i.icon}
          style="color: ${i.color}"
        ></ha-icon>
        <div class="status-text">
          <div class="status-label">${i.label}</div>
          ${o?u`<div class="status-sub">OCPP: ${o}</div>`:""}
        </div>
        <div class="status-power">${this._fmtPower(l)}</div>
      </div>
    `}_renderChips(){let t=[],e=this._num("actual_error");return e!==null&&e!==0&&t.push({icon:"mdi:alert-circle",text:`Error ${e}`,type:"error"}),this._isOn("temperature_derating")&&t.push({icon:"mdi:thermometer-alert",text:"Temperature derating",type:"warning"}),this._isOn("dpm_limiting")&&t.push({icon:"mdi:speedometer-slow",text:"DPM limiting",type:"warning"}),this._isOn("load_unbalance_limiting")&&t.push({icon:"mdi:scale-unbalanced",text:"Load unbalance limiting",type:"warning"}),t.length?u`
      <div class="chips">
        ${t.map(s=>u`
            <span class="chip ${s.type}">
              <ha-icon .icon=${s.icon}></ha-icon>${s.text}
            </span>
          `)}
      </div>
    `:""}_renderControl(){let t=this._stateObj("charging_enabled");if(!t)return u`<div class="empty">Charging switch not found</div>`;let e=L.includes(t.state),s=t.state==="on";return u`
      <div class="control">
        <button
          class="action ${s?"stop":"start"}"
          ?disabled=${e||this._busy}
          @click=${this._toggleCharging}
        >
          <ha-icon .icon=${s?"mdi:stop":"mdi:play"}></ha-icon>
          ${s?"Stop charging":"Start charging"}
        </button>
        <div class="control-hint">
          ${e?"Switch unavailable":s?"Charging is enabled":"Charging is disabled"}
        </div>
      </div>
    `}_renderLimit(){let t=this._stateObj("current_limit_setpoint");if(!t)return"";let e=L.includes(t.state),s=t.attributes,i=s.min??6,n=s.max??32,o=s.step??1,l=e?i:parseFloat(t.state),a=this._limitDraft??l;return u`
      <div class="limit">
        <div class="limit-header">
          <span class="label">Current limit setpoint</span>
          <span class="value">${e?"\u2013":`${a} A`}</span>
        </div>
        <input
          type="range"
          min=${i}
          max=${n}
          step=${o}
          .value=${String(a)}
          ?disabled=${e}
          @input=${this._limitInput}
          @change=${this._setLimit}
        />
      </div>
    `}_renderPhases(){return u`
      <table class="phases">
        <thead>
          <tr>
            <th></th>
            <th>Voltage</th>
            <th>Current</th>
            <th>Power</th>
          </tr>
        </thead>
        <tbody>
          ${Z.map(t=>u`
              <tr>
                <td class="phase">${t.toUpperCase()}</td>
                <td>${this._fmt(this._num(`voltage_${t}`),1,"V")}</td>
                <td>${this._fmt(this._num(`current_${t}`),2,"A")}</td>
                <td>${this._fmtPower(this._num(`active_power_${t}`))}</td>
              </tr>
            `)}
        </tbody>
      </table>
    `}_renderDetails(){let t=this._sum("active_energy"),e=[["Charge time",this._fmtDuration(this._num("charge_time")),"charge_time"],["Energy counter",t===null?"\u2013":`${(t/1e3).toFixed(2)} kWh`,"active_energy_l1"],["Current limit",this._fmt(this._num("current_limit"),0,"A"),"current_limit"],["User limit",this._fmt(this._num("user_current_limit"),0,"A"),"user_current_limit"],["Temperature",this._fmt(this._num("temperature"),1,"\xB0C"),"temperature"]];return u`
      <div class="details">
        ${e.map(([s,i,n])=>u`
            <div class="row" @click=${()=>this._moreInfo(n)}>
              <span class="label">${s}</span>
              <span class="value">${i}</span>
            </div>
          `)}
      </div>
    `}static get styles(){return z`
      :host {
        display: block;
      }
      .card-content {
        padding: 0 16px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .loading {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 32px 16px;
      }
      .status {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
      }
      .status-icon {
        --mdc-icon-size: 40px;
      }
      .status-text {
        flex: 1;
        min-width: 0;
      }
      .status-label {
        font-size: 1.1em;
        font-weight: 500;
        color: var(--primary-text-color);
      }
      .status-sub {
        font-size: 0.85em;
        color: var(--secondary-text-color);
      }
      .status-power {
        font-size: 1.6em;
        font-weight: bold;
        color: var(--primary-text-color);
        white-space: nowrap;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 10px 2px 6px;
        border-radius: 12px;
        font-size: 0.85em;
        color: var(--primary-text-color);
        --mdc-icon-size: 16px;
      }
      .chip.warning {
        background: color-mix(in srgb, var(--warning-color, orange) 25%, transparent);
      }
      .chip.error {
        background: color-mix(in srgb, var(--error-color, red) 25%, transparent);
      }
      .control {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
      }
      .action {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 16px;
        border: none;
        border-radius: 12px;
        font-size: 1em;
        font-weight: 500;
        font-family: inherit;
        color: var(--text-primary-color, white);
        cursor: pointer;
      }
      .action.start {
        background: var(--success-color, green);
      }
      .action.stop {
        background: var(--error-color, red);
      }
      .action:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .control-hint {
        text-align: center;
        font-size: 0.85em;
        color: var(--secondary-text-color);
      }
      .limit {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .limit-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .limit input[type="range"] {
        width: 100%;
        accent-color: var(--primary-color);
      }
      .phases {
        width: 100%;
        border-collapse: collapse;
        text-align: right;
        color: var(--primary-text-color);
      }
      .phases th {
        font-weight: 500;
        font-size: 0.85em;
        color: var(--secondary-text-color);
        padding: 4px 0;
      }
      .phases td {
        padding: 4px 0;
      }
      .phases .phase {
        text-align: left;
        font-weight: 500;
      }
      .details {
        border-top: 1px solid var(--divider-color);
        padding-top: 8px;
      }
      .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 4px 0;
        cursor: pointer;
      }
      .label {
        color: var(--secondary-text-color);
      }
      .value {
        font-weight: 500;
        color: var(--primary-text-color);
      }
      .empty {
        color: var(--secondary-text-color);
        font-style: italic;
        text-align: center;
        padding: 8px;
      }
    `}},Dt=[{name:"header",selector:{text:{}}},{name:"device_id",selector:{device:{integration:vt}}},{name:"show_phases",selector:{boolean:{}}},{name:"show_details",selector:{boolean:{}}}],Lt={header:"Header",device_id:"Device (optional, auto-detected)",show_phases:"Show per-phase measurements",show_details:"Show details (charge time, limits, temperature)"},tt=class extends g{static get properties(){return{hass:{type:Object},config:{type:Object}}}setConfig(t){this.config=t}render(){return!this.hass||!this.config?u``:u`
      <ha-form
        .hass=${this.hass}
        .data=${this.config}
        .schema=${Dt}
        .computeLabel=${t=>Lt[t.name]||t.name}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){let e={...t.detail.value};e.device_id||delete e.device_id,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};customElements.get("eprowallbox-card")||customElements.define("eprowallbox-card",Q);customElements.get("eprowallbox-card-editor")||customElements.define("eprowallbox-card-editor",tt);window.customCards=window.customCards||[];window.customCards.push({type:"eprowallbox-card",name:"eProWallbox Card",description:"Status and charging control for eProWallbox chargers",preview:!0});})();
