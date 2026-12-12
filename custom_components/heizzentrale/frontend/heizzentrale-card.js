var Yt=Object.defineProperty;var Jt=Object.getOwnPropertyDescriptor;var R=(d,i,e,t)=>{for(var n=t>1?void 0:t?Jt(i,e):i,s=d.length-1,o;s>=0;s--)(o=d[s])&&(n=(t?o(i,e,n):o(n))||n);return t&&n&&Yt(i,e,n),n};var ye=globalThis,xe=ye.ShadowRoot&&(ye.ShadyCSS===void 0||ye.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Fe=Symbol(),ht=new WeakMap,ae=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==Fe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(xe&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=ht.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&ht.set(e,i))}return i}toString(){return this.cssText}},mt=d=>new ae(typeof d=="string"?d:d+"",void 0,Fe),B=(d,...i)=>{let e=d.length===1?d[0]:i.reduce((t,n,s)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+d[s+1],d[0]);return new ae(e,d,Fe)},_t=(d,i)=>{if(xe)d.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),n=ye.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,d.appendChild(t)}},Ke=xe?d=>d:d=>d instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return mt(e)})(d):d;var{is:Xt,defineProperty:Qt,getOwnPropertyDescriptor:en,getOwnPropertyNames:tn,getOwnPropertySymbols:nn,getPrototypeOf:sn}=Object,$e=globalThis,ft=$e.trustedTypes,on=ft?ft.emptyScript:"",rn=$e.reactiveElementPolyfillSupport,le=(d,i)=>d,de={toAttribute(d,i){switch(i){case Boolean:d=d?on:null;break;case Object:case Array:d=d==null?d:JSON.stringify(d)}return d},fromAttribute(d,i){let e=d;switch(i){case Boolean:e=d!==null;break;case Number:e=d===null?null:Number(d);break;case Object:case Array:try{e=JSON.parse(d)}catch{e=null}}return e}},ke=(d,i)=>!Xt(d,i),gt={attribute:!0,type:String,converter:de,reflect:!1,useDefault:!1,hasChanged:ke};Symbol.metadata??=Symbol("metadata"),$e.litPropertyMetadata??=new WeakMap;var Z=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=gt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(i,t,e);n!==void 0&&Qt(this.prototype,i,n)}}static getPropertyDescriptor(i,e,t){let{get:n,set:s}=en(this.prototype,i)??{get(){return this[e]},set(o){this[e]=o}};return{get:n,set(o){let r=n?.call(this);s?.call(this,o),this.requestUpdate(i,r,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??gt}static _$Ei(){if(this.hasOwnProperty(le("elementProperties")))return;let i=sn(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(le("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(le("properties"))){let e=this.properties,t=[...tn(e),...nn(e)];for(let n of t)this.createProperty(n,e[n])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let n of t)e.unshift(Ke(n))}else i!==void 0&&e.push(Ke(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _t(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),n=this.constructor._$Eu(i,t);if(n!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:de).toAttribute(e,t.type);this._$Em=i,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(i,e){let t=this.constructor,n=t._$Eh.get(i);if(n!==void 0&&this._$Em!==n){let s=t.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:de;this._$Em=n;let r=o.fromAttribute(e,s.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(i,e,t,n=!1,s){if(i!==void 0){let o=this.constructor;if(n===!1&&(s=this[i]),t??=o.getPropertyOptions(i),!((t.hasChanged??ke)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(i)&&!this.hasAttribute(o._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:n,wrapped:s},o){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,o??e??this[i]),s!==!0||o!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),n===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,s]of t){let{wrapped:o}=s,r=this[n];o!==!0||this._$AL.has(n)||r===void 0||this.C(n,void 0,s,r)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};Z.elementStyles=[],Z.shadowRootOptions={mode:"open"},Z[le("elementProperties")]=new Map,Z[le("finalized")]=new Map,rn?.({ReactiveElement:Z}),($e.reactiveElementVersions??=[]).push("2.1.2");var Ye=globalThis,vt=d=>d,ze=Ye.trustedTypes,bt=ze?ze.createPolicy("lit-html",{createHTML:d=>d}):void 0,zt="$lit$",Y=`lit$${Math.random().toFixed(9).slice(2)}$`,St="?"+Y,an=`<${St}>`,Q=document,pe=()=>Q.createComment(""),ue=d=>d===null||typeof d!="object"&&typeof d!="function",Je=Array.isArray,ln=d=>Je(d)||typeof d?.[Symbol.iterator]=="function",Ie=`[ 	
\f\r]`,ce=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,wt=/-->/g,yt=/>/g,J=RegExp(`>|${Ie}(?:([^\\s"'>=/]+)(${Ie}*=${Ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),xt=/'/g,$t=/"/g,Et=/^(?:script|style|textarea|title)$/i,Xe=d=>(i,...e)=>({_$litType$:d,strings:i,values:e}),c=Xe(1),O=Xe(2),Ln=Xe(3),ee=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),kt=new WeakMap,X=Q.createTreeWalker(Q,129);function At(d,i){if(!Je(d)||!d.hasOwnProperty("raw"))throw Error("invalid template strings array");return bt!==void 0?bt.createHTML(i):i}var dn=(d,i)=>{let e=d.length-1,t=[],n,s=i===2?"<svg>":i===3?"<math>":"",o=ce;for(let r=0;r<e;r++){let a=d[r],l,u,p=-1,_=0;for(;_<a.length&&(o.lastIndex=_,u=o.exec(a),u!==null);)_=o.lastIndex,o===ce?u[1]==="!--"?o=wt:u[1]!==void 0?o=yt:u[2]!==void 0?(Et.test(u[2])&&(n=RegExp("</"+u[2],"g")),o=J):u[3]!==void 0&&(o=J):o===J?u[0]===">"?(o=n??ce,p=-1):u[1]===void 0?p=-2:(p=o.lastIndex-u[2].length,l=u[1],o=u[3]===void 0?J:u[3]==='"'?$t:xt):o===$t||o===xt?o=J:o===wt||o===yt?o=ce:(o=J,n=void 0);let b=o===J&&d[r+1].startsWith("/>")?" ":"";s+=o===ce?a+an:p>=0?(t.push(l),a.slice(0,p)+zt+a.slice(p)+Y+b):a+Y+(p===-2?r:b)}return[At(d,s+(d[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},he=class d{constructor({strings:i,_$litType$:e},t){let n;this.parts=[];let s=0,o=0,r=i.length-1,a=this.parts,[l,u]=dn(i,e);if(this.el=d.createElement(l,t),X.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=X.nextNode())!==null&&a.length<r;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(zt)){let _=u[o++],b=n.getAttribute(p).split(Y),h=/([.?@])?(.*)/.exec(_);a.push({type:1,index:s,name:h[2],strings:b,ctor:h[1]==="."?Ve:h[1]==="?"?Ze:h[1]==="@"?Ge:se}),n.removeAttribute(p)}else p.startsWith(Y)&&(a.push({type:6,index:s}),n.removeAttribute(p));if(Et.test(n.tagName)){let p=n.textContent.split(Y),_=p.length-1;if(_>0){n.textContent=ze?ze.emptyScript:"";for(let b=0;b<_;b++)n.append(p[b],pe()),X.nextNode(),a.push({type:2,index:++s});n.append(p[_],pe())}}}else if(n.nodeType===8)if(n.data===St)a.push({type:2,index:s});else{let p=-1;for(;(p=n.data.indexOf(Y,p+1))!==-1;)a.push({type:7,index:s}),p+=Y.length-1}s++}}static createElement(i,e){let t=Q.createElement("template");return t.innerHTML=i,t}};function ne(d,i,e=d,t){if(i===ee)return i;let n=t!==void 0?e._$Co?.[t]:e._$Cl,s=ue(i)?void 0:i._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(d),n._$AT(d,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(i=ne(d,n._$AS(d,i.values),n,t)),i}var Ue=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,n=(i?.creationScope??Q).importNode(e,!0);X.currentNode=n;let s=X.nextNode(),o=0,r=0,a=t[0];for(;a!==void 0;){if(o===a.index){let l;a.type===2?l=new me(s,s.nextSibling,this,i):a.type===1?l=new a.ctor(s,a.name,a.strings,this,i):a.type===6&&(l=new qe(s,this,i)),this._$AV.push(l),a=t[++r]}o!==a?.index&&(s=X.nextNode(),o++)}return X.currentNode=Q,n}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},me=class d{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,n){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=ne(this,i,e),ue(i)?i===m||i==null||i===""?(this._$AH!==m&&this._$AR(),this._$AH=m):i!==this._$AH&&i!==ee&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):ln(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==m&&ue(this._$AH)?this._$AA.nextSibling.data=i:this.T(Q.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,n=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=he.createElement(At(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let s=new Ue(n,this),o=s.u(this.options);s.p(e),this.T(o),this._$AH=s}}_$AC(i){let e=kt.get(i.strings);return e===void 0&&kt.set(i.strings,e=new he(i)),e}k(i){Je(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let s of i)n===e.length?e.push(t=new d(this.O(pe()),this.O(pe()),this,this.options)):t=e[n],t._$AI(s),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=vt(i).nextSibling;vt(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},se=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,n,s){this.type=1,this._$AH=m,this._$AN=void 0,this.element=i,this.name=e,this._$AM=n,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=m}_$AI(i,e=this,t,n){let s=this.strings,o=!1;if(s===void 0)i=ne(this,i,e,0),o=!ue(i)||i!==this._$AH&&i!==ee,o&&(this._$AH=i);else{let r=i,a,l;for(i=s[0],a=0;a<s.length-1;a++)l=ne(this,r[t+a],e,a),l===ee&&(l=this._$AH[a]),o||=!ue(l)||l!==this._$AH[a],l===m?i=m:i!==m&&(i+=(l??"")+s[a+1]),this._$AH[a]=l}o&&!n&&this.j(i)}j(i){i===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},Ve=class extends se{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===m?void 0:i}},Ze=class extends se{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==m)}},Ge=class extends se{constructor(i,e,t,n,s){super(i,e,t,n,s),this.type=5}_$AI(i,e=this){if((i=ne(this,i,e,0)??m)===ee)return;let t=this._$AH,n=i===m&&t!==m||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,s=i!==m&&(t===m||n);n&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},qe=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){ne(this,i)}};var cn=Ye.litHtmlPolyfillSupport;cn?.(he,me),(Ye.litHtmlVersions??=[]).push("3.3.3");var Tt=(d,i,e)=>{let t=e?.renderBefore??i,n=t._$litPart$;if(n===void 0){let s=e?.renderBefore??null;t._$litPart$=n=new me(i.insertBefore(pe(),s),s,void 0,e??{})}return n._$AI(d),n};var Qe=globalThis,D=class extends Z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Tt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ee}};D._$litElement$=!0,D.finalized=!0,Qe.litElementHydrateSupport?.({LitElement:D});var pn=Qe.litElementPolyfillSupport;pn?.({LitElement:D});(Qe.litElementVersions??=[]).push("4.2.2");var Mt={loading:"Loading plant\u2026",no_plant:"No plant found. Add the Heizzentrale integration under Settings \u2192 Devices & services.",empty:"This plant has no parts yet. Open the integration and add a heat source, circuits and rooms.",mode_observe:"Observing",mode_off:"Off",mode_active:"Switching",x_mode_active:"Switching: Heizzentrale closes circuits no room needs and switches the pump group off when no circuit needs heat. When in doubt everything stays open.",mode_confirm:"From now on Heizzentrale switches your circuits and the pump group itself. A circuit closes after 10 minutes without demand and opens at once when a room asks for heat. You can go back to observing at any time; everything is then opened and switched on again.",mode_confirm_yes:"Yes, switch now",x_adv_closed:"Heizzentrale has closed it.",x_adv_by_hand:"Someone opened it by hand. Heizzentrale leaves it like that until a room needs heat again.",x_padv_off:"No circuit needs heat: Heizzentrale has switched the pump group off.",x_padv_by_hand:"Someone switched it on by hand. Heizzentrale leaves it like that until a circuit needs heat again.",x_padv_hand_off:"A circuit needs heat, but the pump group was switched off by hand. Heizzentrale only switches on what it switched off itself.",plan_window:"A window is open: {action}.",set_flow:"Flow temperature by demand",flow_hint:"If every room that asks for heat reaches its setpoint, the heating curve is set hotter than needed. Heizzentrale then lowers one number of your heat source in small steps, and raises it again as soon as a room stays too cold. Pick the number that shifts the heating curve, for example the room setpoint of the heating circuit.",flow_entity:"Number that shifts the heating curve",flow_none:"Not used",flow_min:"Lowest value",flow_max:"Highest value",flow_step:"Step",flow_now:"Now: {value}.",flow_r_unknown:"The value cannot be read.",flow_r_hold:"No change needed right now.",flow_r_waiting:"{rooms} is not getting warm. After the last change Heizzentrale waits an hour before raising again.",flow_r_lagging:"{rooms} has been more than half a degree too cold for over 90 minutes: one step up to {target}.",flow_r_covered:"For four hours every room that asked for heat reached its setpoint: one step down to {target}.",flow_r_at_max:"The highest value is reached. {rooms}",flow_r_at_min:"The lowest value is reached.",flow_apply_off:"Heizzentrale only shows what it would set and does not change the number.",flow_apply_on:'Heizzentrale changes the number itself, one step at a time and only inside your limits. "Only show" puts it back to the value from before.',x_flow:"Flow temperature by demand: {text}",set_preheat:"Preheating",preheat_on:"Start early",preheat_off:"Start at the switch point",preheat_max:"Start at most this many minutes early",preheat_hint:'A schedule then says when a room should be warm. Heizzentrale measures how fast each room warms up and switches the thermostat early enough. Only towards warmer, never towards colder, and only when schedules are set to "Apply".',preheat_learned:"Measured so far, in degrees per hour: {rooms}.",preheat_learning:"No room has been measured yet. That happens on its own the next time a room heats up for at least 20 minutes.",plan_preheat:'Preheating for schedule "{name}": {action}.',set_window:"Open windows",window_on:"Switch room off",window_off:"Change nothing",window_delay:"Wait before switching off (minutes)",window_hint:"While a window of a room is open its thermostat is switched off and put back when the window closes. A room without a window contact is never affected.",outdoor:"Outdoor",other_rooms:"Other rooms",plant_room:"Plant room",flow:"Flow",return:"Return",spread:"Spread",target:"Target",heating:"heating",idle:"idle",window_open:"Window open",open:"open",closed:"closed",unknown:"unknown",running:"running",close:"Close",system_two_pipe:"two-pipe",system_one_pipe:"one-pipe",system_underfloor:"underfloor heating",system_other:"circuit",kind_pellet:"Pellet boiler",kind_wood:"Wood boiler",kind_gas:"Gas boiler",kind_oil:"Oil boiler",kind_heat_pump:"Heat pump",kind_district:"District heating",kind_other:"Heat source",x_what_circuit:"{name} is a {system} circuit. Hot water flows to the radiators (flow) and comes back cooler (return).",x_spread:"Flow {flow}, return {ret}: the spread is {spread}. A larger spread means the water gives off more heat on its way.",x_no_spread:"Flow and return sensors are needed to show the spread.",x_open_nc:"The circuit is open because its actuator is powered. Without power this actuator closes (NC).",x_closed_nc:"The circuit is closed because its actuator has no power. Without power this actuator closes (NC).",x_open_no:"The circuit is open because its actuator has no power. Without power this actuator opens (NO).",x_closed_no:"The circuit is closed because its actuator is powered. Without power this actuator opens (NO).",x_open_valve:"The valve reports that it is open.",x_closed_valve:"The valve reports that it is closed.",x_valve_unknown:"The actuator does not report a state right now. Heizzentrale treats the circuit as possibly open.",x_no_valve:"This circuit has no actuator, so it is always open.",x_rooms_on:"Rooms on this circuit: {rooms}.",x_room_heating:"{name} is heating: it is {current} and should be {target}.",x_room_idle:"{name} is not heating: it is {current}, target {target}.",x_room_off:"{name} is switched off.",x_room_unavailable:"The thermostat of {name} is not reachable right now.",x_room_window:"A window is open, so heating is paused here.",x_room_preset:"Active preset: {preset}.",x_room_circuit:"Its radiators are supplied by the circuit {circuit}.",x_buffer:"{name} stores hot water so the heat source does not have to start for every small demand. Hot water collects at the top.",x_buffer_mean:"Mean temperature: {mean}.",x_source:"{name} produces the heat for the house. Status: {status}.",x_source_temp:"Temperature: {temp}.",x_mode_observe:"Observe mode: Heizzentrale measures and explains but does not switch any circuit or pump.",x_mode_off:"Off: Heizzentrale only measures.",settings:"Settings",back:"Back to the house",circuit:"Circuit",why:"What is happening",room_turn_off:"Switch heating off in this room",room_turn_on:"Switch heating on in this room",floor_actions:"Switch all rooms of this floor",floor_all:"All {count} at once",floor_turn_off:"All off",floor_turn_on:"All on",unavailable:"not reachable",floor_hint:"A mode only changes rooms that are switched on. Schedules and rules change the rooms again at their next switch.",open_thermostat:"Open thermostat details",preset_temps:"Adjust temperatures",preset_temps_hint:"This is how warm the room gets when the mode is chosen, by hand or by a schedule. It applies to this room only and is stored in the thermostat.",preset_save_failed:"Could not save. Is the thermostat reachable?",set_mode:"Operating mode",set_sources:"Heat sources",set_buffers:"Buffer tanks",set_tree:"Circuits and rooms",tree_hint:"Tap a circuit to show or hide its rooms.",no_circuit:"Without a circuit",one_note:"1 note",n_notes:"{count} notes",none_yet:"Nothing added yet.",n_rooms:"{count} rooms",one_room:"1 room",n_sensors:"{count} sensors",valve_nc:"actuator closes without power",valve_no:"actuator opens without power",valve_none:"no actuator",has_window:"window contact",warn_no_sensor:"No temperature sensor assigned.",warn_no_pipe_sensors:"Flow or return sensor missing, so no spread can be shown.",warn_no_rooms:"No room uses this circuit yet.",warn_no_circuit:"No circuit assigned, so no pipe is drawn to this room.",warn_no_floor:"No floor found. Assign the thermostat to an area with a floor in Home Assistant.",edit_parts:"Add or change parts",edit_hint:"Opens the Heizzentrale page of Home Assistant. Heat sources, buffers, circuits and rooms are added and changed there.",pump_group:"Pump group",pump_stopped:"stopped",set_pumps:"Pump groups",n_circuits:"{count} circuits",pump_switchable:"can be switched",warn_no_control:"No entity to switch it chosen. Heizzentrale will not be able to turn it off when all circuits are closed.",x_pump:"{name} pushes the heating water into the circuits behind it. A mixer, if there is one, sets how hot that water is.",x_pump_flow:"Flow temperature behind the mixer: {temp}.",x_pump_flow_set:"The heat source is aiming for {temp} there right now.",target_short:"Target",x_pump_needed:"It is needed right now because these circuits are open: {circuits}.",x_pump_idle:"All circuits behind it are closed, so it has nothing to do. Once switching is enabled, Heizzentrale turns it off in this situation.",x_pump_running:"The pump reports that it is running.",x_pump_stopped:"The pump reports that it is stopped.",x_pump_control:"An entity to switch it is chosen. Heizzentrale only observes for now and does not use it yet.",x_pump_modes:"Off is the mode \u201C{off}\u201D, on is the mode \u201C{on}\u201D.",x_pump_no_control:"No entity to switch it is chosen yet.",setup_title:"Setup",setup_intro:"Add the parts of your heating in this order. Only the name is required each time; sensors can be filled in later.",setup_done:"The basics are set up. You can add or change parts at any time.",setup_optional:"only if you have one",setup_source:"Heat source",setup_source_hint:"Your boiler or heat pump.",setup_buffer:"Buffer tank",setup_buffer_hint:"The tank that stores hot water, with its temperature sensors.",setup_pump:"Pump group",setup_pump_hint:"The pump, with or without mixer, that feeds the circuits.",setup_circuits:"Circuits",setup_circuits_hint:"Every branch that can be opened and closed on its own, for example one per floor.",setup_rooms:"Rooms",setup_rooms_hint:"One per thermostat. Name and floor come from Home Assistant on their own.",n_windows:"{count} window contacts",set_language:"Language",lang_auto:"Like Home Assistant",lang_de:"Deutsch",lang_en:"English",set_language_hint:"Applies to this view for everyone. The setup dialogs of Home Assistant always follow the language in your user profile.",editor_plant:"Plant",editor_title:"Title (optional)",editor_first:"First plant",stove_in_room:"In a room",stove_own_tile:"Own tile on a floor",stove_out:"out",would_close:"would close now",would_open:"would open now",would_on:"would switch on now",would_off:"would switch off now",x_adv_rooms_calling:"This circuit is needed: {rooms} is asking for heat.",x_adv_unknown_room:"This circuit stays open to be safe, because the thermostat of {rooms} cannot be read.",x_adv_no_rooms:"No rooms are assigned to this circuit, so it always counts as needed.",x_adv_waiting:"No room is asking for heat right now. After 10 minutes without demand the circuit would close.",x_adv_no_demand:"For more than 10 minutes no room on this circuit has asked for heat.",x_adv_would_close:"Heizzentrale would close it now. While observing it switches nothing.",x_adv_would_open:"Heizzentrale would open it now. While observing it switches nothing.",x_padv_manual:"Its control entity is in a mode someone chose by hand. Heizzentrale leaves it like that.",x_padv_would_off:"No circuit needs heat: Heizzentrale would switch the pump group off now. While observing it switches nothing.",x_padv_would_on:"A circuit needs heat: Heizzentrale would switch the pump group on now. While observing it switches nothing.",edit_grip:"Drag to move",edit_house:"Arrange the house",edit_done:"Done",edit_note:"Drag rooms to where they belong, also onto another floor, or use the arrows. Add further sensors to any tile.",edit_drop:"Drag a room here",edit_left:"Move left",edit_right:"Move right",edit_sensor:"Sensor",edit_sensor_title:"Sensors for {name}",edit_sensor_hint:"Shown on the tile in addition, for example humidity or a second temperature.",edit_sensor_search:"Search sensors",edit_sensor_label:"Short label (optional)",edit_sensor_add:"Add sensor",set_stoves:"Stoves",stoves_intro:"A wood stove warms its room and the rooms around it. While it burns, the radiators there are not needed. Choose per room what happens then.",add_stove:"New stove",stove_placeholder:'For example "Wood stove living room"',stove_sensor:"Temperature sensor at the stove",stove_sensor_hint:"A sensor on the stove or its flue pipe. It only has to tell whether the stove is burning.",choose:"Please choose",stove_threshold:"Burning from",stove_now:"Right now:",stove_room:"Where is the stove?",stove_room_none:"Do not show in the house",stove_actions:"While the stove burns",stove_actions_hint:"For example the room with the stove off and rooms further away on Eco. Once the stove has cooled down, the schedule applies again.",stove_leave:"Leave as it is",stove_burning:"burning",stove_summary:"Counts as burning from {degrees} \xB0C.",stove_while:"While it burns:",stove_no_rooms:"No room chosen yet, so this stove changes nothing.",stove_no_sensor:"No temperature sensor chosen yet.",plan_stove:'Stove "{name}" is burning: {action}.',stove:"Stove",day_0:"Mon",day_1:"Tue",day_2:"Wed",day_3:"Thu",day_4:"Fri",day_5:"Sat",day_6:"Sun",days_all:"Daily",decimal:".",act_on:"On",act_off:"Off",act_temperature:"Temperature \u2026",action:"Action",time:"Time",name:"Name",floors:"Whole floors",rooms_single:"Single rooms",assigned_none:"nothing yet",unnamed:"Unnamed",edit:"Edit",remove:"Remove",save:"Save",cancel:"Cancel",delete:"Delete",and:"and",minutes:"minutes",save_failed:"Could not save. Only administrators can change this.",set_schedules:"Schedules",schedules_intro:"A schedule sets thermostats at fixed times, for example Comfort in the morning and Eco at night. Assign it to single rooms or to whole floors.",add_schedule:"New schedule",schedule_placeholder:'For example "Workdays"',points:"Switch points",points_hint:"Each switch point applies from its time until the next one. If you change a thermostat by hand, that stays until the next switch point.",add_point:"Add switch point",no_points:"No switch points yet, so this schedule does nothing.",kind:"Written as",kind_week:"Week plan",kind_points:"Switch points",kind_week_impossible:"This schedule uses several presets or on and off. Blocks can only hold temperatures, so it stays with switch points.",week_hint:"Each block is a time with a temperature. If you change a thermostat by hand, that stays until the next block starts or ends.",week_base:"Outside the blocks",week_base_hint:"This applies whenever no block is drawn, for example at night.",week_else:"Otherwise:",pick_comfort:"Comfort",pick_eco:"Eco",pick_night:"Night",applies_to:"Applies to:",assign_hint:"A schedule for a single room wins over the schedule of its floor.",set_absence:"Absence",absence_intro:"Turn rooms down automatically while nobody is home, without building an automation. When someone is back, the schedule applies again.",add_rule:"New absence rule",rule_placeholder:'For example "Jake away"',rule_who:"Who has to be away?",rule_who_hint:"People, phones or presence sensors. With several entries all of them have to be away. If a device cannot be reached, it counts as present, so the house stays warm when in doubt.",rule_add_entity:"Add person or device",rule_home_zones:"These zones count as home too",rule_home_zones_hint:"People and phones count as present in Home. If another zone covers your house (for example one from Shape Zones), Home Assistant may show its name instead. Tick it so that this does not count as away.",rule_delay:"Away for at least",rule_then:"Then set the rooms to",rule_sentence:"As soon as {who} is away: {targets} to {action}.",rule_sentence_delay:"When {who} has been away for more than {minutes} minutes: {targets} to {action}.",rule_back:"On return the schedule applies again; without a schedule the thermostat goes back to how it was.",rule_active:"applies now",no_entities:"No person or device chosen yet, so this rule does nothing.",set_apply:"Schedules, absence and stoves",apply_off:"Only show",apply_on:"Apply",apply_off_hint:'Heizzentrale only shows what it would set and does not touch any thermostat. Check in the room windows whether it fits, then switch to "Apply".',apply_on_hint:"Heizzentrale sets the thermostats at the switch points and when an absence rule or a stove starts or ends.",plan:"Plan",plan_schedule:'Schedule "{name}": {action}.',plan_absence:'Absence rule "{name}" applies: {action}.',plan_would:'Not applied yet, because schedules are set to "Only show".',plan_none:"No schedule assigned."},un={loading:"Anlage wird geladen \u2026",no_plant:"Keine Anlage gefunden. F\xFCge die Integration Heizzentrale unter Einstellungen \u2192 Ger\xE4te & Dienste hinzu.",empty:"Diese Anlage hat noch keine Teile. \xD6ffne die Integration und f\xFCge W\xE4rmeerzeuger, Kreise und R\xE4ume hinzu.",mode_observe:"Beobachtet",mode_off:"Aus",mode_active:"Schaltet",x_mode_active:"Schaltet: Heizzentrale schlie\xDFt Str\xE4nge, die kein Raum braucht, und schaltet die Pumpengruppe aus, wenn kein Strang W\xE4rme braucht. Im Zweifel bleibt alles offen.",mode_confirm:"Ab jetzt schaltet Heizzentrale deine Str\xE4nge und die Pumpengruppe selbst. Ein Strang schlie\xDFt nach 10 Minuten ohne Bedarf und \xF6ffnet sofort, wenn ein Raum W\xE4rme will. Du kannst jederzeit zur\xFCck auf Beobachten; dann wird alles wieder ge\xF6ffnet und eingeschaltet.",mode_confirm_yes:"Ja, jetzt schalten",x_adv_closed:"Heizzentrale hat ihn geschlossen.",x_adv_by_hand:"Jemand hat ihn von Hand ge\xF6ffnet. Heizzentrale l\xE4sst das so, bis wieder ein Raum W\xE4rme braucht.",x_padv_off:"Kein Strang braucht W\xE4rme: Heizzentrale hat die Pumpengruppe ausgeschaltet.",x_padv_by_hand:"Jemand hat sie von Hand eingeschaltet. Heizzentrale l\xE4sst das so, bis wieder ein Strang W\xE4rme braucht.",x_padv_hand_off:"Ein Strang braucht W\xE4rme, aber die Pumpengruppe wurde von Hand ausgeschaltet. Heizzentrale schaltet nur wieder ein, was sie selbst ausgeschaltet hat.",plan_window:"Ein Fenster ist offen: {action}.",set_flow:"Vorlauf nach Bedarf",flow_hint:"Wenn alle R\xE4ume, die W\xE4rme wollen, ihre Solltemperatur erreichen, ist die Heizkurve hei\xDFer eingestellt als n\xF6tig. Heizzentrale senkt dann eine Zahl deines W\xE4rmeerzeugers in kleinen Schritten ab und hebt sie wieder an, sobald ein Raum zu kalt bleibt. W\xE4hle die Zahl, die die Heizkurve verschiebt, zum Beispiel die Raum-Solltemperatur des Heizkreises.",flow_entity:"Zahl, die die Heizkurve verschiebt",flow_none:"Nicht nutzen",flow_min:"Kleinster Wert",flow_max:"Gr\xF6\xDFter Wert",flow_step:"Schrittweite",flow_now:"Jetzt: {value}.",flow_r_unknown:"Der Wert ist nicht lesbar.",flow_r_hold:"Gerade ist keine \xC4nderung n\xF6tig.",flow_r_waiting:"{rooms} wird nicht warm. Nach der letzten \xC4nderung wartet Heizzentrale eine Stunde, bevor sie weiter anhebt.",flow_r_lagging:"{rooms} ist seit \xFCber 90 Minuten mehr als ein halbes Grad zu kalt: einen Schritt hoch auf {target}.",flow_r_covered:"Seit vier Stunden erreicht jeder Raum, der W\xE4rme wollte, seine Solltemperatur: einen Schritt runter auf {target}.",flow_r_at_max:"Der gr\xF6\xDFte Wert ist erreicht. {rooms}",flow_r_at_min:"Der kleinste Wert ist erreicht.",flow_apply_off:"Heizzentrale zeigt nur, was sie stellen w\xFCrde, und \xE4ndert die Zahl nicht.",flow_apply_on:"Heizzentrale \xE4ndert die Zahl selbst, immer nur einen Schritt und nur innerhalb deiner Grenzen. \u201ENur anzeigen\u201C stellt sie zur\xFCck auf den Wert von vorher.",x_flow:"Vorlauf nach Bedarf: {text}",set_preheat:"Rechtzeitig vorheizen",preheat_on:"Fr\xFCher starten",preheat_off:"Am Schaltpunkt starten",preheat_max:"H\xF6chstens so viele Minuten fr\xFCher starten",preheat_hint:"Ein Zeitplan sagt dann, wann ein Raum warm sein soll. Heizzentrale misst, wie schnell jeder Raum warm wird, und stellt das Thermostat entsprechend fr\xFCher um. Nur in Richtung w\xE4rmer, nie in Richtung k\xE4lter, und nur wenn Zeitpl\xE4ne auf \u201EAnwenden\u201C stehen.",preheat_learned:"Bisher gemessen, in Grad pro Stunde: {rooms}.",preheat_learning:"Noch ist kein Raum gemessen. Das passiert von selbst, sobald ein Raum das n\xE4chste Mal mindestens 20 Minuten aufheizt.",plan_preheat:"Heizt vor f\xFCr Zeitplan \u201E{name}\u201C: {action}.",set_window:"Offene Fenster",window_on:"Raum ausschalten",window_off:"Nichts \xE4ndern",window_delay:"Wartezeit bis zum Ausschalten (Minuten)",window_hint:"Solange ein Fenster eines Raums offen ist, wird sein Thermostat ausgeschaltet und beim Schlie\xDFen wieder zur\xFCckgestellt. Ein Raum ohne Fensterkontakt ist nie betroffen.",outdoor:"Au\xDFen",other_rooms:"Weitere R\xE4ume",plant_room:"Heizraum",flow:"Vorlauf",return:"R\xFCcklauf",spread:"Spreizung",target:"Soll",heating:"heizt",idle:"ruht",window_open:"Fenster offen",open:"offen",closed:"zu",unknown:"unbekannt",running:"l\xE4uft",close:"Schlie\xDFen",system_two_pipe:"Zweirohr",system_one_pipe:"Einrohr",system_underfloor:"Fu\xDFbodenheizung",system_other:"Kreis",kind_pellet:"Pelletkessel",kind_wood:"Holzkessel",kind_gas:"Gastherme",kind_oil:"\xD6lkessel",kind_heat_pump:"W\xE4rmepumpe",kind_district:"Fernw\xE4rme",kind_other:"W\xE4rmeerzeuger",x_what_circuit:"{name} ist ein Strang ({system}). Hei\xDFes Wasser flie\xDFt zu den Heizk\xF6rpern (Vorlauf) und kommt k\xFChler zur\xFCck (R\xFCcklauf).",x_spread:"Vorlauf {flow}, R\xFCcklauf {ret}: Die Spreizung betr\xE4gt {spread}. Eine gr\xF6\xDFere Spreizung hei\xDFt, das Wasser gibt unterwegs mehr W\xE4rme ab.",x_no_spread:"F\xFCr die Spreizung braucht es einen Vorlauf- und einen R\xFCcklauff\xFChler.",x_open_nc:"Der Strang ist offen, weil sein Stellantrieb Strom bekommt. Ohne Strom schlie\xDFt dieser Antrieb (NC).",x_closed_nc:"Der Strang ist zu, weil sein Stellantrieb keinen Strom bekommt. Ohne Strom schlie\xDFt dieser Antrieb (NC).",x_open_no:"Der Strang ist offen, weil sein Stellantrieb keinen Strom bekommt. Ohne Strom \xF6ffnet dieser Antrieb (NO).",x_closed_no:"Der Strang ist zu, weil sein Stellantrieb Strom bekommt. Ohne Strom \xF6ffnet dieser Antrieb (NO).",x_open_valve:"Das Ventil meldet, dass es offen ist.",x_closed_valve:"Das Ventil meldet, dass es zu ist.",x_valve_unknown:"Der Stellantrieb meldet gerade keinen Zustand. Heizzentrale behandelt den Strang als m\xF6glicherweise offen.",x_no_valve:"Dieser Strang hat keinen Stellantrieb und ist deshalb immer offen.",x_rooms_on:"R\xE4ume an diesem Strang: {rooms}.",x_room_heating:"{name} heizt gerade: Es hat {current} und soll {target} haben.",x_room_idle:"{name} heizt nicht: Es hat {current}, Soll {target}.",x_room_off:"{name} ist ausgeschaltet.",x_room_unavailable:"Das Thermostat von {name} ist gerade nicht erreichbar.",x_room_window:"Ein Fenster ist offen, deshalb pausiert die Heizung hier.",x_room_preset:"Aktives Preset: {preset}.",x_room_circuit:"Die Heizk\xF6rper h\xE4ngen am Strang {circuit}.",x_buffer:"{name} speichert hei\xDFes Wasser, damit der W\xE4rmeerzeuger nicht f\xFCr jeden kleinen Bedarf starten muss. Oben sammelt sich das hei\xDFe Wasser.",x_buffer_mean:"Mittlere Temperatur: {mean}.",x_source:"{name} erzeugt die W\xE4rme f\xFCr das Haus. Status: {status}.",x_source_temp:"Temperatur: {temp}.",x_mode_observe:"Beobachtungsmodus: Heizzentrale misst und erkl\xE4rt, schaltet aber keinen Strang und keine Pumpe.",x_mode_off:"Aus: Heizzentrale misst nur.",settings:"Einstellungen",back:"Zur\xFCck zum Haus",circuit:"Strang",why:"Was gerade passiert",room_turn_off:"Heizung in diesem Raum ausschalten",room_turn_on:"Heizung in diesem Raum einschalten",floor_actions:"Alle R\xE4ume dieses Stockwerks schalten",floor_all:"Alle {count} auf einmal",floor_turn_off:"Alle aus",floor_turn_on:"Alle an",unavailable:"nicht erreichbar",floor_hint:"Ein Modus \xE4ndert nur R\xE4ume, die eingeschaltet sind. Zeitpl\xE4ne und Regeln stellen die R\xE4ume bei ihrem n\xE4chsten Wechsel wieder um.",open_thermostat:"Details zum Thermostat \xF6ffnen",preset_temps:"Temperaturen anpassen",preset_temps_hint:"So warm wird der Raum, wenn der Modus gew\xE4hlt ist, von Hand oder durch einen Zeitplan. Das gilt nur f\xFCr diesen Raum und wird im Thermostat gespeichert.",preset_save_failed:"Speichern nicht m\xF6glich. Ist das Thermostat erreichbar?",set_mode:"Betriebsart",set_sources:"W\xE4rmeerzeuger",set_buffers:"Pufferspeicher",set_tree:"Str\xE4nge und R\xE4ume",tree_hint:"Tippe auf einen Strang, um seine R\xE4ume auf- oder zuzuklappen.",no_circuit:"Ohne Strang",one_note:"1 Hinweis",n_notes:"{count} Hinweise",none_yet:"Noch nichts angelegt.",n_rooms:"{count} R\xE4ume",one_room:"1 Raum",n_sensors:"{count} F\xFChler",valve_nc:"Stellantrieb stromlos zu",valve_no:"Stellantrieb stromlos offen",valve_none:"kein Stellantrieb",has_window:"Fensterkontakt",warn_no_sensor:"Kein Temperaturf\xFChler zugewiesen.",warn_no_pipe_sensors:"Vorlauf- oder R\xFCcklauff\xFChler fehlt, deshalb gibt es keine Spreizung.",warn_no_rooms:"Noch kein Raum h\xE4ngt an diesem Strang.",warn_no_circuit:"Kein Strang zugewiesen, deshalb f\xFChrt keine Leitung zu diesem Raum.",warn_no_floor:"Kein Stockwerk gefunden. Weise das Thermostat in Home Assistant einem Bereich mit Stockwerk zu.",edit_parts:"Teile hinzuf\xFCgen oder \xE4ndern",edit_hint:"\xD6ffnet die Heizzentrale-Seite von Home Assistant. Dort werden W\xE4rmeerzeuger, Puffer, Str\xE4nge und R\xE4ume angelegt und ge\xE4ndert.",pump_group:"Pumpengruppe",pump_stopped:"steht",set_pumps:"Pumpengruppen",n_circuits:"{count} Str\xE4nge",pump_switchable:"schaltbar",warn_no_control:"Keine Entit\xE4t zum Schalten gew\xE4hlt. Heizzentrale kann sie dann nicht ausschalten, wenn alle Str\xE4nge zu sind.",x_pump:"{name} dr\xFCckt das Heizwasser in die Str\xE4nge dahinter. Ein Mischer, falls vorhanden, bestimmt, wie hei\xDF dieses Wasser ist.",x_pump_flow:"Vorlauftemperatur hinter dem Mischer: {temp}.",x_pump_flow_set:"Der W\xE4rmeerzeuger strebt dort gerade {temp} an.",target_short:"Soll",x_pump_needed:"Sie wird gerade gebraucht, weil diese Str\xE4nge offen sind: {circuits}.",x_pump_idle:"Alle Str\xE4nge dahinter sind zu, sie hat also nichts zu tun. Sobald das Schalten freigegeben ist, schaltet Heizzentrale sie in dieser Lage aus.",x_pump_running:"Die Pumpe meldet, dass sie l\xE4uft.",x_pump_stopped:"Die Pumpe meldet, dass sie steht.",x_pump_control:"Eine Entit\xE4t zum Schalten ist gew\xE4hlt. Heizzentrale beobachtet vorerst nur und benutzt sie noch nicht.",x_pump_modes:"Aus ist der Modus \u201E{off}\u201C, An ist der Modus \u201E{on}\u201C.",x_pump_no_control:"Es ist noch keine Entit\xE4t zum Schalten gew\xE4hlt.",setup_title:"Einrichtung",setup_intro:"Lege die Teile deiner Heizung in dieser Reihenfolge an. Pflicht ist jeweils nur der Name, F\xFChler kannst du nachtragen.",setup_done:"Die Grundeinrichtung steht. Du kannst jederzeit Teile hinzuf\xFCgen oder \xE4ndern.",setup_optional:"nur falls vorhanden",setup_source:"W\xE4rmeerzeuger",setup_source_hint:"Dein Kessel oder deine W\xE4rmepumpe.",setup_buffer:"Pufferspeicher",setup_buffer_hint:"Der Speicher f\xFCr hei\xDFes Wasser mit seinen Temperaturf\xFChlern.",setup_pump:"Pumpengruppe",setup_pump_hint:"Die Pumpe, mit oder ohne Mischer, die die Str\xE4nge versorgt.",setup_circuits:"Str\xE4nge",setup_circuits_hint:"Jeder Teil, der sich einzeln \xF6ffnen und schlie\xDFen l\xE4sst, zum Beispiel einer pro Stockwerk.",setup_rooms:"R\xE4ume",setup_rooms_hint:"Einer pro Thermostat. Name und Stockwerk kommen von selbst aus Home Assistant.",n_windows:"{count} Fensterkontakte",set_language:"Sprache",lang_auto:"Wie Home Assistant",lang_de:"Deutsch",lang_en:"English",set_language_hint:"Gilt f\xFCr diese Ansicht bei allen. Die Einrichtungsdialoge von Home Assistant folgen immer der Sprache in deinem Benutzerprofil.",editor_plant:"Anlage",editor_title:"Titel (optional)",editor_first:"Erste Anlage",stove_in_room:"In einem Raum",stove_own_tile:"Eigene Kachel im Stockwerk",stove_out:"aus",would_close:"w\xFCrde jetzt schlie\xDFen",would_open:"w\xFCrde jetzt \xF6ffnen",would_on:"w\xFCrde jetzt einschalten",would_off:"w\xFCrde jetzt ausschalten",x_adv_rooms_calling:"Der Strang wird gebraucht: {rooms} will W\xE4rme.",x_adv_unknown_room:"Der Strang bleibt sicherheitshalber offen, weil das Thermostat von {rooms} nicht lesbar ist.",x_adv_no_rooms:"Diesem Strang sind keine R\xE4ume zugeordnet, deshalb gilt er immer als gebraucht.",x_adv_waiting:"Gerade will kein Raum W\xE4rme. Nach 10 Minuten ohne Bedarf w\xFCrde der Strang schlie\xDFen.",x_adv_no_demand:"Seit \xFCber 10 Minuten will kein Raum an diesem Strang W\xE4rme.",x_adv_would_close:"Heizzentrale w\xFCrde ihn jetzt schlie\xDFen. Solange sie nur beobachtet, schaltet sie nichts.",x_adv_would_open:"Heizzentrale w\xFCrde ihn jetzt \xF6ffnen. Solange sie nur beobachtet, schaltet sie nichts.",x_padv_manual:"Die Steuer-Entit\xE4t steht in einem Modus, den jemand von Hand gew\xE4hlt hat. Heizzentrale l\xE4sst das so.",x_padv_would_off:"Kein Strang braucht W\xE4rme: Heizzentrale w\xFCrde die Pumpengruppe jetzt ausschalten. Solange sie nur beobachtet, schaltet sie nichts.",x_padv_would_on:"Ein Strang braucht W\xE4rme: Heizzentrale w\xFCrde die Pumpengruppe jetzt einschalten. Solange sie nur beobachtet, schaltet sie nichts.",edit_grip:"Zum Verschieben ziehen",edit_house:"Haus anordnen",edit_done:"Fertig",edit_note:"Ziehe R\xE4ume an ihren Platz, auch in ein anderes Stockwerk, oder nutze die Pfeile. An jede Kachel kannst du weitere F\xFChler h\xE4ngen.",edit_drop:"Raum hierher ziehen",edit_left:"Nach links",edit_right:"Nach rechts",edit_sensor:"F\xFChler",edit_sensor_title:"F\xFChler f\xFCr {name}",edit_sensor_hint:"Wird zus\xE4tzlich auf der Kachel angezeigt, zum Beispiel Luftfeuchte oder eine zweite Temperatur.",edit_sensor_search:"F\xFChler suchen",edit_sensor_label:"Kurze Beschriftung (optional)",edit_sensor_add:"F\xFChler hinzuf\xFCgen",set_stoves:"\xD6fen",stoves_intro:"Ein Schwedenofen w\xE4rmt seinen Raum und die R\xE4ume drumherum. Solange er brennt, braucht es dort keine Heizk\xF6rper. Lege pro Raum fest, was dann passiert.",add_stove:"Neuer Ofen",stove_placeholder:"Zum Beispiel \u201ESchwedenofen Wohnzimmer\u201C",stove_sensor:"Temperaturf\xFChler am Ofen",stove_sensor_hint:"Ein F\xFChler am Ofen oder am Ofenrohr. Er muss nur verraten, ob der Ofen brennt.",choose:"Bitte w\xE4hlen",stove_threshold:"Brennt ab",stove_now:"Gerade:",stove_room:"Wo steht der Ofen?",stove_room_none:"Nicht im Haus anzeigen",stove_actions:"Solange der Ofen brennt",stove_actions_hint:"Zum Beispiel den Raum mit dem Ofen aus und weiter entfernte R\xE4ume auf Eco. Ist der Ofen abgek\xFChlt, gilt wieder der Zeitplan.",stove_leave:"So lassen",stove_burning:"brennt",stove_summary:"Gilt als an ab {degrees} \xB0C.",stove_while:"Solange er brennt:",stove_no_rooms:"Noch kein Raum gew\xE4hlt, dieser Ofen \xE4ndert also nichts.",stove_no_sensor:"Noch kein Temperaturf\xFChler gew\xE4hlt.",plan_stove:"Ofen \u201E{name}\u201C brennt: {action}.",stove:"Ofen",day_0:"Mo",day_1:"Di",day_2:"Mi",day_3:"Do",day_4:"Fr",day_5:"Sa",day_6:"So",days_all:"T\xE4glich",decimal:",",act_on:"An",act_off:"Aus",act_temperature:"Temperatur \u2026",action:"Aktion",time:"Uhrzeit",name:"Name",floors:"Ganze Stockwerke",rooms_single:"Einzelne R\xE4ume",assigned_none:"noch nichts",unnamed:"Ohne Namen",edit:"Bearbeiten",remove:"Entfernen",save:"Speichern",cancel:"Abbrechen",delete:"L\xF6schen",and:"und",minutes:"Minuten",save_failed:"Speichern nicht m\xF6glich. Das d\xFCrfen nur Administratoren \xE4ndern.",set_schedules:"Zeitpl\xE4ne",schedules_intro:"Ein Zeitplan stellt Thermostate zu festen Zeiten um, zum Beispiel morgens auf Komfort und nachts auf Eco. Du weist ihn einzelnen R\xE4umen oder ganzen Stockwerken zu.",add_schedule:"Neuer Zeitplan",schedule_placeholder:"Zum Beispiel \u201EWerktage\u201C",points:"Schaltpunkte",points_hint:"Jeder Schaltpunkt gilt ab seiner Uhrzeit bis zum n\xE4chsten. Stellst du ein Thermostat von Hand um, bleibt das bis zum n\xE4chsten Schaltpunkt so.",add_point:"Schaltpunkt hinzuf\xFCgen",no_points:"Noch keine Schaltpunkte, dieser Zeitplan macht also nichts.",kind:"Schreibweise",kind_week:"Wochenplan",kind_points:"Schaltpunkte",kind_week_impossible:"Dieser Zeitplan nutzt mehrere Presets oder Ein und Aus. Bl\xF6cke k\xF6nnen nur Temperaturen tragen, deshalb bleibt er bei Schaltpunkten.",week_hint:"Jeder Block ist eine Zeit mit einer Temperatur. Stellst du ein Thermostat von Hand um, bleibt das, bis der n\xE4chste Block beginnt oder endet.",week_base:"Au\xDFerhalb der Bl\xF6cke",week_base_hint:"Das gilt immer dann, wenn kein Block gezeichnet ist, zum Beispiel nachts.",week_else:"Sonst:",pick_comfort:"Komfort",pick_eco:"Eco",pick_night:"Nacht",applies_to:"Gilt f\xFCr:",assign_hint:"Ein Zeitplan f\xFCr einen einzelnen Raum hat Vorrang vor dem Zeitplan seines Stockwerks.",set_absence:"Abwesenheit",absence_intro:"R\xE4ume automatisch absenken, solange niemand da ist, ganz ohne eigene Automation. Ist wieder jemand da, gilt der Zeitplan weiter.",add_rule:"Neue Abwesenheitsregel",rule_placeholder:"Zum Beispiel \u201EJake unterwegs\u201C",rule_who:"Wer muss weg sein?",rule_who_hint:"Personen, Handys oder Anwesenheitssensoren. Bei mehreren Eintr\xE4gen m\xFCssen alle weg sein. Ist ein Ger\xE4t nicht erreichbar, z\xE4hlt es als anwesend, damit es im Zweifel warm bleibt.",rule_add_entity:"Person oder Ger\xE4t hinzuf\xFCgen",rule_home_zones:"Diese Zonen z\xE4hlen auch als zuhause",rule_home_zones_hint:"Personen und Handys z\xE4hlen in Home als anwesend. Liegt eine andere Zone \xFCber deinem Haus (etwa von Shape Zones), zeigt Home Assistant manchmal deren Namen. Hak sie an, damit das nicht als weg z\xE4hlt.",rule_delay:"Mindestens weg seit",rule_then:"Dann die R\xE4ume stellen auf",rule_sentence:"Sobald {who} weg ist: {targets} auf {action}.",rule_sentence_delay:"Wenn {who} l\xE4nger als {minutes} Minuten weg ist: {targets} auf {action}.",rule_back:"Bei R\xFCckkehr gilt wieder der Zeitplan; ohne Zeitplan geht das Thermostat auf den Stand von vorher zur\xFCck.",rule_active:"trifft gerade zu",no_entities:"Noch keine Person und kein Ger\xE4t gew\xE4hlt, diese Regel macht also nichts.",set_apply:"Zeitpl\xE4ne, Abwesenheit und \xD6fen",apply_off:"Nur anzeigen",apply_on:"Anwenden",apply_off_hint:"Heizzentrale zeigt nur, was sie stellen w\xFCrde, und fasst kein Thermostat an. Schau in den Raumfenstern, ob es passt, und stelle dann auf \u201EAnwenden\u201C.",apply_on_hint:"Heizzentrale stellt die Thermostate an den Schaltpunkten um und wenn eine Abwesenheitsregel beginnt oder endet oder ein Ofen an- oder ausgeht.",plan:"Plan",plan_schedule:"Zeitplan \u201E{name}\u201C: {action}.",plan_absence:"Abwesenheitsregel \u201E{name}\u201C trifft zu: {action}.",plan_would:"Noch nicht angewendet, weil Zeitpl\xE4ne auf \u201ENur anzeigen\u201C stehen.",plan_none:"Kein Zeitplan zugewiesen."};function et(d){let i=(d??"en").toLowerCase().startsWith("de")?un:Mt;return(e,t={})=>(i[e]??Mt[e]??e).replace(/\{(\w+)\}/g,(n,s)=>t[s]??"")}var C=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Se(d){let[i,e]=d.split(":").map(n=>parseInt(n,10)),t=(i||0)*60+(e||0);return Math.max(0,Math.min(1440,t))}function te(d,i=!0){let e=Math.floor(d/60),t=d%60,n=`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`;return i?`${n}:00`:n}function ie(){return Object.fromEntries(C.map(d=>[d,[]]))}function _e(d){return[...d].sort((i,e)=>i.from-e.from)}function I(d){let i=ie();for(let e of C)i[e]=d[e].map(t=>({...t,...t.data?{data:{...t.data}}:{}}));return i}function oe(d,i){return Math.max(0,Math.min(1440,Math.round(d/i)*i))}function hn(d,i){let e=Object.keys(d??{}),t=Object.keys(i??{});return e.length!==t.length?!1:e.every(n=>d[n]===i[n])}function fe(d,i){if(d.length!==i.length)return!1;let e=_e(d),t=_e(i);return e.every((n,s)=>n.from===t[s].from&&n.to===t[s].to&&hn(n.data,t[s].data))}function re(d){return d==="all"?[[...C]]:d==="weekdays"?[["monday","tuesday","wednesday","thursday","friday"],["saturday"],["sunday"]]:C.map(i=>[i])}function Ct(d){return C.every(t=>fe(d[t],d.monday))?"all":["tuesday","wednesday","thursday","friday"].every(t=>fe(d[t],d.monday))?"weekdays":"each"}function Ee(d,i){let e=[];for(let t of re(i))for(let n of t.slice(1))fe(d[n],d[t[0]])||e.push(n);return e}function Pt(d,i){let e=I(d);for(let t of re(i))for(let n of t.slice(1))e[n]=I(d)[t[0]];return e}function tt(d,i,e){let t=I(d);for(let n of i)t[n]=_e(e).map(s=>({...s,...s.data?{data:{...s.data}}:{}}));return t}function nt(d,i,e){let t=_e(d),n=0,s=1440;if(i>=0){let r=d[i];for(let a of t)a!==r&&(a.to<=r.from&&(n=Math.max(n,a.to)),a.from>=r.to&&(s=Math.min(s,a.from)));return{min:n,max:s}}let o=e??0;for(let r of t)r.to<=o&&(n=Math.max(n,r.to)),r.from>o&&(s=Math.min(s,r.from));return{min:n,max:s}}function st(d,i){return d.findIndex(e=>i>=e.from&&i<e.to)}function Ae(d,i,e=-1){let t=d.filter((r,a)=>a!==e),n=[];for(let r of t){if(r.to<=i.from||r.from>=i.to){n.push(r);continue}r.from<i.from&&n.push({...r,to:i.from}),r.to>i.to&&n.push({...r,from:i.to})}let s={...i};n.push(s);let o=_e(n.filter(r=>r.to>r.from));return{blocks:o,index:o.indexOf(s)}}function it(d,i,e){let t=d[i],{min:n,max:s}=nt(d,i),o=t.to-t.from,r=Math.max(n,Math.min(s-o,t.from+e));return d.map((a,l)=>l===i?{...a,from:r,to:r+o}:a)}function ot(d,i,e,t,n){let s=d[i],{min:o,max:r}=nt(d,i),a={...s};return e==="from"?a.from=Math.max(o,Math.min(s.to-n,t)):a.to=Math.min(r,Math.max(s.from+n,t)),d.map((l,u)=>u===i?a:l)}function Te(d,i,e,t,n){if(st(d,i)>=0)return null;let{min:s,max:o}=nt(d,-1,i),r=Math.max(s,Math.min(i,e)),a=Math.min(o,Math.max(i,e));return a-r<t&&(a=Math.min(o,r+t),a-r<t&&(r=Math.max(s,a-t))),a-r<t?null:{from:r,to:a,...n?{data:{...n}}:{}}}function rt(d,i){return d.filter((e,t)=>t!==i)}function Rt(d,i=new Date){try{let e=new Intl.DateTimeFormat("en-GB",{timeZone:d,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(i),t=s=>e.find(o=>o.type===s)?.value??"",n=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].indexOf(t("weekday"));return{day:n<0?0:n,minute:parseInt(t("hour"),10)*60+parseInt(t("minute"),10)}}catch{return{day:(i.getDay()+6)%7,minute:i.getHours()*60+i.getMinutes()}}}function Ht(d,i){if(!d||!i)return null;let e=1/0,t=-1/0;for(let n of C)for(let s of d[n]){let o=s.data?.[i];typeof o=="number"&&(e=Math.min(e,o),t=Math.max(t,o))}return e<=t?{min:e,max:t}:null}function at(d,i,e){if(!i||typeof d!="number")return null;let t=e?.min??i.min??0,n=e?.max??i.max??100;return e&&e.max-e.min<1e-9?.6:n<=t?.5:Math.max(0,Math.min(1,(d-t)/(n-t)))}var lt=[{id:"workday",name:"tpl_workday",blocks:[["06:00","08:00"],["16:30","22:00"]]},{id:"homeoffice",name:"tpl_homeoffice",blocks:[["06:30","22:00"]]},{id:"weekend",name:"tpl_weekend",blocks:[["08:00","23:00"]]},{id:"allday",name:"tpl_allday",blocks:[["00:00","24:00"]]},{id:"empty",name:"tpl_empty",blocks:[]}];function Ot(d,i){return d.blocks.map(([e,t])=>({from:Se(e),to:Se(t),...i?{data:{...i}}:{}}))}var Me="temperature:",mn=7*1440,Ce=d=>`${String(Math.floor(d/60)).padStart(2,"0")}:${String(d%60).padStart(2,"0")}`,_n=d=>{let[i,e]=d.split(":").map(Number);return(i||0)*60+(e||0)};function Nt(d){if(!d.startsWith(Me))return;let i=Number(d.slice(Me.length));return Number.isFinite(i)?i:void 0}var Dt=d=>Number(d.data?.temperature);function Wt(d,i){let e=new Map,t=(s,o,r)=>{let a=`${o}|${r}`;e.has(a)||e.set(a,{minute:o,action:r,days:new Set}),e.get(a).days.add(s)},n=C.map(s=>[...d[s]??[]].sort((o,r)=>o.from-r.from));return n.forEach((s,o)=>{for(let r of s)if(t(o,r.from,`${Me}${Dt(r)}`),r.to>=1440){let a=(o+1)%7;n[a].some(l=>l.from===0)||t(a,0,i)}else s.some(a=>a.from===r.to)||t(o,r.to,i)}),e.size||t(0,0,i),[...e.values()].map(s=>({days:[...s.days].sort((o,r)=>o-r),time:Ce(s.minute),action:s.action})).sort((s,o)=>s.days[0]-o.days[0]||s.time.localeCompare(o.time))}function Bt(d){let i=new Map;for(let r of d)for(let a of r.days){let l=a*1440+_n(r.time);i.has(l)||i.set(l,r.action)}let e=[...i.entries()].sort((r,a)=>r[0]-a[0]);if(!e.length)return;let t=new Set,n=[];for(let[,r]of e){let a=Nt(r);a===void 0?t.add(r):n.push(a)}if(t.size>1)return;let s=t.size?[...t][0]:`${Me}${Math.min(...n)}`,o=ie();e.forEach(([r,a],l)=>{if(a===s)return;let u=Nt(a),p=e[(l+1)%e.length][0],_=p>r?p:p+mn,b=r;for(;b<_;){let h=Math.floor(b/1440),v=Math.min(_,(h+1)*1440),w=o[C[h%7]],y={from:b-h*1440,to:v-h*1440},$=w.find(f=>f.to===y.from&&Dt(f)===u);$?$.to=y.to:w.push({...y,data:{temperature:u}}),b=v}});for(let r of C)o[r].sort((a,l)=>a.from-l.from);return{week:o,base:s}}function Lt(d){let i=[];return C.forEach((e,t)=>{let n=d[e]??[];if(!n.length)return;let s=i.find(o=>fe(o.blocks,n));s?s.days.push(t):i.push({days:[t],blocks:[...n].sort((o,r)=>o.from-r.from)})}),i}var fn={mode_all:"Mo\u2013So",mode_weekdays:"Mo\u2013Fr \xB7 Sa \xB7 So",mode_each:"Jeder Tag",mode_help_all:"Ein Plan f\xFCr die ganze Woche.",mode_help_weekdays:"Ein Plan f\xFCr Werktage, je einer f\xFCr Samstag und Sonntag.",mode_help_each:"Jeder Tag hat seinen eigenen Plan.",mode_overwrite:"{days} bekommen dann den Plan von {source}. Das ersetzt deren eigene Zeiten.",apply:"\xDCbernehmen",cancel:"Abbrechen",days_short:"Mo,Di,Mi,Do,Fr,Sa,So",days_long:"Montag,Dienstag,Mittwoch,Donnerstag,Freitag,Samstag,Sonntag",group_all:"Mo\u2013So",group_work:"Mo\u2013Fr",paint_hint:"Auf eine freie Stelle tippen oder dar\xFCber ziehen legt einen Block an. Block antippen zum Bearbeiten, an den Griffen ziehen \xE4ndert Start und Ende.",readonly_hint:"Nur Admins k\xF6nnen Zeitpl\xE4ne \xE4ndern. Du siehst den Plan nur.",yaml_hint:"Dieser Zeitplan steht in der YAML-Konfiguration. \xC4ndern geht nur dort, die Karte zeigt ihn an.",undo:"R\xFCckg\xE4ngig",templates:"Vorlage",copy:"Kopieren",copy_help:"W\xE4hle die Tage, die diesen Plan bekommen sollen.",copy_do:"Einf\xFCgen",from:"Von",to:"Bis",value:"Wert",delete:"L\xF6schen",done:"Fertig",block:"Block",why_block:"In dieser Zeit ist der Zeitplan \u201Ean\u201C{value}. Au\xDFerhalb der Bl\xF6cke ist er \u201Eaus\u201C.",why_value:" und gibt {value} weiter",no_value:"Kein Wert",tpl_workday:"Arbeitstag",tpl_homeoffice:"Homeoffice",tpl_weekend:"Wochenende",tpl_allday:"Ganzer Tag",tpl_empty:"Leer (immer aus)",tpl_applied:"Vorlage \u201E{name}\u201C \xFCbernommen.",edit:"Bearbeiten",save:"Speichern",saving:"Speichert \u2026",discard:"Verwerfen",saved:"Gespeichert.",save_failed:"Speichern hat nicht geklappt: {error}",unsaved:"Nicht gespeicherte \xC4nderungen",now_on:"An",now_off:"Aus",until:"bis {when}",then:"dann {value}",never_changes:"\xE4ndert sich nie",today:"",tomorrow:"morgen",empty_plan:"Noch keine Zeiten. Tippe auf \u201EBearbeiten\u201C, um welche anzulegen.",no_schedules:"Keine Zeitpl\xE4ne gefunden. Lege unter Einstellungen \u2192 Ger\xE4te & Dienste \u2192 Helfer einen \u201EZeitplan\u201C an, oder hier mit \u201E+\u201C.",not_found:"Zeitplan {entity} nicht gefunden.",loading:"L\xE4dt \u2026",new_schedule:"Neuer Zeitplan",new_name:"Name",create:"Anlegen",legend_off:"aus",more:"Mehr"},gn={mode_all:"Mon\u2013Sun",mode_weekdays:"Mon\u2013Fri \xB7 Sat \xB7 Sun",mode_each:"Every day",mode_help_all:"One plan for the whole week.",mode_help_weekdays:"One plan for weekdays, one each for Saturday and Sunday.",mode_help_each:"Each day has its own plan.",mode_overwrite:"{days} will get the plan of {source}. This replaces their own times.",apply:"Apply",cancel:"Cancel",days_short:"Mon,Tue,Wed,Thu,Fri,Sat,Sun",days_long:"Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday",group_all:"Mon\u2013Sun",group_work:"Mon\u2013Fri",paint_hint:"Tap or drag over a free spot to add a block. Tap a block to edit it, drag its handles to change start and end.",readonly_hint:"Only admins can change schedules. You can view the plan.",yaml_hint:"This schedule is defined in YAML. It can only be changed there; the card shows it.",undo:"Undo",templates:"Template",copy:"Copy",copy_help:"Choose the days that should get this plan.",copy_do:"Paste",from:"From",to:"To",value:"Value",delete:"Delete",done:"Done",block:"Block",why_block:"During this time the schedule is \u201Con\u201D{value}. Outside the blocks it is \u201Coff\u201D.",why_value:" and passes on {value}",no_value:"No value",tpl_workday:"Workday",tpl_homeoffice:"Home office",tpl_weekend:"Weekend",tpl_allday:"All day",tpl_empty:"Empty (always off)",tpl_applied:"Template \u201C{name}\u201D applied.",edit:"Edit",save:"Save",saving:"Saving \u2026",discard:"Discard",saved:"Saved.",save_failed:"Saving failed: {error}",unsaved:"Unsaved changes",now_on:"On",now_off:"Off",until:"until {when}",then:"then {value}",never_changes:"never changes",today:"",tomorrow:"tomorrow",empty_plan:"No times yet. Tap \u201CEdit\u201D to add some.",no_schedules:"No schedules found. Add a \u201CSchedule\u201D helper under Settings \u2192 Devices & services \u2192 Helpers, or here with \u201C+\u201D.",not_found:"Schedule {entity} not found.",loading:"Loading \u2026",new_schedule:"New schedule",new_name:"Name",create:"Create",legend_off:"off",more:"More"};function dt(d){return(d??"en").toLowerCase().startsWith("de")?"de":"en"}function ct(d){let i=dt(d)==="de"?fn:gn;return(e,t)=>{let n=i[e]??e;if(t)for(let[s,o]of Object.entries(t))n=n.replaceAll(`{${s}}`,String(o));return n}}var vn={attribute:!0,type:String,converter:de,reflect:!1,hasChanged:ke},bn=(d=vn,i,e)=>{let{kind:t,metadata:n}=e,s=globalThis.litPropertyMetadata.get(n);if(s===void 0&&globalThis.litPropertyMetadata.set(n,s=new Map),t==="setter"&&((d=Object.create(d)).wrapped=!0),s.set(e.name,d),t==="accessor"){let{name:o}=e;return{set(r){let a=i.get.call(this);i.set.call(this,r),this.requestUpdate(o,a,d,!0,r)},init(r){return r!==void 0&&this.C(o,void 0,d,r),r}}}if(t==="setter"){let{name:o}=e;return function(r){let a=this[o];i.call(this,r),this.requestUpdate(o,a,d,!0,r)}}throw Error("Unsupported decorator location: "+t)};function U(d){return(i,e)=>typeof e=="object"?bn(d,i,e):((t,n,s)=>{let o=n.hasOwnProperty(s);return n.constructor.createProperty(s,t),o?Object.getOwnPropertyDescriptor(n,s):void 0})(d,i,e)}function F(d){return U({...d,state:!0,attribute:!1})}var jt=B`
  :host {
    --wp-accent: var(--primary-color, #2f7d8c);
    --wp-fg: var(--primary-text-color, #1b2230);
    --wp-muted: var(--secondary-text-color, #5d6777);
    --wp-line: var(--divider-color, rgba(127, 127, 127, 0.25));
    --wp-off: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    --wp-surface: var(--card-background-color, var(--ha-card-background, #fff));
    --wp-radius: 12px;
    color: var(--wp-fg);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
  }
  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
    border: 0;
    background: none;
    -webkit-tap-highlight-color: transparent;
  }
  button:focus-visible,
  [tabindex]:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--wp-accent);
    outline-offset: 2px;
  }
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .primary {
    background: var(--wp-accent);
    color: var(--text-primary-color, #fff);
    border-radius: 10px;
    padding: 10px 16px;
    font-weight: 600;
  }
  .ghost {
    border: 1px solid var(--wp-line);
    border-radius: 10px;
    padding: 9px 14px;
    font-weight: 500;
  }
  .ghost.active {
    border-color: var(--wp-accent);
    color: var(--wp-accent);
  }
  .danger {
    color: var(--error-color, #db4437);
  }
  .row {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    flex-wrap: wrap;
  }
  .chips {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .chip {
    border: 1px solid var(--wp-line);
    border-radius: 999px;
    padding: 7px 12px;
    font-size: 13px;
    font-weight: 500;
  }
  .chip.on {
    border-color: var(--wp-accent);
    color: var(--wp-accent);
    background: color-mix(in srgb, var(--wp-accent) 12%, transparent);
  }
  .hint,
  .why {
    margin: 0;
    font-size: 12.5px;
    line-height: 1.45;
    color: var(--wp-muted);
  }
`,Re=[jt,B`
    :host {
      display: grid;
      gap: 12px;
      --wp-height: 480px;
    }
    .seg {
      display: flex;
      background: var(--wp-off);
      border-radius: 10px;
      padding: 3px;
    }
    .seg button {
      flex: 1 1 auto;
      white-space: nowrap;
      padding: 8px 6px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      color: var(--wp-muted);
    }
    .seg button.on {
      background: var(--wp-surface);
      color: var(--wp-fg);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
    }
    .confirm {
      display: grid;
      gap: 10px;
      padding: 12px;
      border-radius: var(--wp-radius);
      background: color-mix(in srgb, var(--warning-color, #e3a44b) 14%, transparent);
      font-size: 13.5px;
    }
    .days {
      display: flex;
      gap: 6px;
    }
    .days button {
      flex: 1;
      padding: 8px 0;
      border-radius: 9px;
      border: 1px solid var(--wp-line);
      font-weight: 600;
      font-size: 13px;
    }
    .days button.on {
      border-color: var(--wp-accent);
      color: var(--wp-accent);
      background: color-mix(in srgb, var(--wp-accent) 12%, transparent);
    }
    .timeline {
      display: grid;
      grid-template-columns: 44px 1fr;
      gap: 8px;
      height: var(--wp-height);
      padding-block: 6px;
    }
    .hours {
      position: relative;
    }
    .hours span {
      position: absolute;
      right: 0;
      transform: translateY(-50%);
      font-size: 10.5px;
      font-variant-numeric: tabular-nums;
      color: var(--wp-muted);
    }
    .col {
      position: relative;
      background: var(--wp-off);
      border-radius: var(--wp-radius);
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      cursor: crosshair;
    }
    .grid {
      position: absolute;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--wp-line);
      pointer-events: none;
    }
    .now {
      position: absolute;
      left: -4px;
      right: -4px;
      height: 2px;
      background: var(--wp-fg);
      border-radius: 2px;
      pointer-events: none;
    }
    .block {
      position: absolute;
      left: 6px;
      right: 6px;
      min-height: 6px;
      background: var(--c);
      color: #fff;
      border-radius: 8px;
      padding: 4px 10px;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 6px;
      overflow: visible;
      cursor: grab;
      transition: box-shadow 0.15s;
    }
    .dragging .block {
      transition: none;
    }
    .block.sel {
      box-shadow: 0 0 0 3px var(--wp-fg);
      z-index: 1;
    }
    .val {
      font-weight: 700;
      font-size: 15px;
      line-height: 1.2;
    }
    .time {
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      opacity: 0.92;
      white-space: nowrap;
    }
    .handle {
      position: absolute;
      left: 50%;
      width: 44px;
      height: 22px;
      margin-left: -22px;
      cursor: ns-resize;
      touch-action: none;
    }
    .handle::after {
      content: "";
      position: absolute;
      left: 6px;
      right: 6px;
      top: 8px;
      height: 6px;
      border-radius: 4px;
      background: #fff;
      box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.25);
    }
    .handle.top {
      top: -11px;
    }
    .handle.bottom {
      bottom: -11px;
    }
    .sheet {
      display: grid;
      gap: 12px;
      padding: 14px;
      border-radius: var(--wp-radius);
      border: 1px solid var(--wp-line);
      background: var(--wp-surface);
    }
    .times {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .times label {
      display: grid;
      gap: 4px;
      font-size: 12px;
      color: var(--wp-muted);
    }
    .times input {
      font: inherit;
      font-size: 17px;
      font-variant-numeric: tabular-nums;
      color: var(--wp-fg);
      background: transparent;
      border: 1px solid var(--wp-line);
      border-radius: 10px;
      padding: 8px 10px;
      min-width: 0;
    }
    .stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 1px solid var(--wp-line);
      border-radius: var(--wp-radius);
      padding: 8px 10px;
    }
    .stepper b {
      font-size: 26px;
      font-variant-numeric: tabular-nums;
    }
    .round {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--wp-off);
      font-size: 22px;
      font-weight: 600;
      line-height: 1;
    }
    .tools {
      display: flex;
      gap: 8px;
    }
    .tools button {
      flex: 1;
      padding-inline: 6px;
      white-space: nowrap;
    }
    .toast {
      font-size: 13px;
      color: var(--wp-accent);
      font-weight: 600;
    }
    @media (prefers-reduced-motion: reduce) {
      .block {
        transition: none;
      }
    }
  `],Ps=[jt,B`
    ha-card {
      padding: 14px 14px 12px;
      display: grid;
      gap: 12px;
      overflow: hidden;
    }
    .title {
      font-size: 18px;
      font-weight: 600;
      margin: 0;
    }
    .tabs {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      margin-inline: -14px;
      padding-inline: 14px;
    }
    .tabs::-webkit-scrollbar {
      display: none;
    }
    .tab {
      flex: 0 0 auto;
      padding: 7px 13px;
      border-radius: 999px;
      background: var(--wp-off);
      color: var(--wp-muted);
      font-weight: 600;
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .tab.on {
      background: var(--wp-accent);
      color: var(--text-primary-color, #fff);
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: currentColor;
      opacity: 0.35;
    }
    .dot.lit {
      opacity: 1;
      background: var(--success-color, #43a047);
    }
    .tab.on .dot.lit {
      background: currentColor;
    }
    .status {
      display: grid;
      gap: 2px;
      padding: 10px 12px;
      border-radius: var(--wp-radius);
      background: color-mix(in srgb, var(--wp-accent) 11%, transparent);
    }
    .status small {
      color: var(--wp-muted);
      font-size: 12px;
    }
    .status b {
      font-size: 16px;
    }
    .week {
      display: grid;
      gap: 7px;
    }
    .wrow {
      display: grid;
      grid-template-columns: 28px 1fr;
      align-items: center;
      gap: 8px;
      padding: 0;
      text-align: left;
    }
    .wrow .d {
      font-size: 12px;
      font-weight: 600;
      color: var(--wp-muted);
    }
    .wrow.today .d {
      color: var(--wp-accent);
    }
    .track {
      position: relative;
      height: 22px;
      border-radius: 6px;
      background: var(--wp-off);
      overflow: hidden;
    }
    .bar {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 4px;
      background: var(--c);
    }
    .nowline {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      margin-left: -1px;
      background: var(--wp-fg);
    }
    .scale {
      display: grid;
      grid-template-columns: 28px 1fr;
      gap: 8px;
    }
    .scale div {
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      font-variant-numeric: tabular-nums;
      color: var(--wp-muted);
    }
    .legend {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 11.5px;
      color: var(--wp-muted);
    }
    .legend i {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 3px;
      margin-right: 4px;
      vertical-align: -1px;
    }
    .foot {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
      align-items: center;
      flex-wrap: wrap;
    }
    .foot .grow:empty {
      display: none;
    }
    .foot .grow {
      flex: 1 1 100%;
      font-size: 12.5px;
      color: var(--wp-muted);
    }
    .error {
      color: var(--error-color, #db4437);
      font-size: 13px;
      margin: 0;
    }
    .new {
      display: flex;
      gap: 8px;
    }
    .new input {
      flex: 1;
      min-width: 0;
      font: inherit;
      color: var(--wp-fg);
      background: transparent;
      border: 1px solid var(--wp-line);
      border-radius: 10px;
      padding: 8px 10px;
    }
    .empty {
      margin: 0;
      color: var(--wp-muted);
      font-size: 13.5px;
    }
  `];var Ft=6,He=[[79,134,204],[77,168,156],[222,160,72],[214,106,72]];function Kt(d){if(d===null)return"var(--wp-accent)";let i=Math.max(0,Math.min(1,d))*(He.length-1),e=Math.min(He.length-2,Math.floor(i)),t=i-e,n=He[e].map((s,o)=>Math.round(s+(He[e+1][o]-s)*t));return`rgb(${n[0]}, ${n[1]}, ${n[2]})`}var A=class extends D{constructor(){super(...arguments);this.lang="en";this.snapMinutes=15;this.startDay=0;this._week=I(wn());this._mode="each";this._group=0;this._sel=-1;this._panel="none";this._copyTargets=new Set;this._toast="";this._undo=[];this._t=ct("en");this._used=null}willUpdate(e){e.has("lang")&&(this._t=ct(this.lang)),e.has("week")&&this.week&&(this._week=I(this.week),this._mode="each",this._group=this._groupOfDay(C[this.startDay]??"monday"),this._sel=-1,this._undo=[]),e.has("startDay")&&!e.has("week")&&(this._group=this._groupOfDay(C[this.startDay]??"monday"))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._toastTimer)}undo(){let e=this._undo.pop();return e?(this._week=e,this._sel=-1,this._emit(),!0):!1}get canUndo(){return this._undo.length>0}get _groups(){return re(this._mode)}get _days(){return this._groups[Math.min(this._group,this._groups.length-1)]}get _blocks(){return this._preview??this._week[this._days[0]]}_groupOfDay(e){return Math.max(0,re(this._mode).findIndex(t=>t.includes(e)))}_commit(e,t=this._sel){this._undo.push(I(this._week)),this._undo.length>50&&this._undo.shift(),this._week=tt(this._week,this._days,e),this._sel=t,this._emit()}_emit(){this.dispatchEvent(new CustomEvent("week-changed",{detail:{week:I(this._week)},bubbles:!0,composed:!0}))}_toastMsg(e){this._toast=e,window.clearTimeout(this._toastTimer),this._toastTimer=window.setTimeout(()=>this._toast="",2500)}_defaultData(){let e=this.value;if(!e?.key)return;if(this._lastData&&this._lastData[e.key]!==void 0)return{[e.key]:this._lastData[e.key]};let t=e.default??this.presets?.[0]?.value??It(((e.min??0)+(e.max??100))/2,e.step??1);return{[e.key]:t}}_fmtValue(e){if(e==null||e==="")return"";let t=this.value?.unit?` ${this.value.unit}`:"";if(typeof e=="number"){let n=Ut(this.value?.step??1);return`${e.toLocaleString(this.lang,{minimumFractionDigits:n,maximumFractionDigits:n})}${t}`}return`${String(e)}${t}`}_setMode(e){if(e===this._mode)return;if(Ee(this._week,e).length){this._pendingMode=e;return}this._switchMode(e)}_switchMode(e){let t=this._days[0];Ee(this._week,e).length&&(this._undo.push(I(this._week)),this._week=Pt(this._week,e),this._emit()),this._mode=e,this._group=this._groupOfDay(t),this._pendingMode=void 0,this._sel=-1}_minuteAt(e,t){let n=t.getBoundingClientRect();return Math.max(0,Math.min(n.height,e.clientY-n.top))/n.height*1440}_onDown(e){if(e.button!==0)return;let t=e.currentTarget,n=e.target,s=this._minuteAt(e,t),o=this.snapMinutes,r=this._week[this._days[0]];t.setPointerCapture(e.pointerId),e.preventDefault();let a=n.closest("[data-edge]"),l=n.closest("[data-index]");if(a&&l){let _=Number(l.dataset.index);this._sel=_,this._drag={kind:"resize",index:_,edge:a.dataset.edge,origin:r,y0:e.clientY};return}let u=st(r,s);if(u>=0){this._drag={kind:"move",index:u,grab:s-r[u].from,origin:r,y0:e.clientY,moved:!1};return}let p=oe(Math.floor(s/o)*o,o);this._drag={kind:"paint",start:p,current:p,y0:e.clientY},this._sel=-1}_onMove(e){let t=this._drag;if(!t)return;let n=e.currentTarget,s=this._minuteAt(e,n),o=this.snapMinutes;if(t.kind==="paint"){t.current=oe(s,o);let r=Math.abs(e.clientY-t.y0)>Ft?Te(this._week[this._days[0]],t.start,t.current,o,this._defaultData()):null;this._preview=r?Ae(this._week[this._days[0]],r).blocks:void 0;return}if(t.kind==="move"){if(!t.moved&&Math.abs(e.clientY-t.y0)<=Ft)return;t.moved=!0;let r=t.origin[t.index],a=oe(s-t.grab,o);this._preview=it(t.origin,t.index,a-r.from),this._sel=t.index;return}this._preview=ot(t.origin,t.index,t.edge,oe(s,o),o)}_onUp(e){let t=this._drag;if(!t)return;let n=e.currentTarget;n.hasPointerCapture(e.pointerId)&&n.releasePointerCapture(e.pointerId);let s=this._preview;this._drag=void 0,this._preview=void 0;let o=this._week[this._days[0]];if(t.kind==="paint"){let r;if(s?r=Te(o,t.start,t.current,this.snapMinutes,this._defaultData()):r=Te(o,t.start,t.start+60,this.snapMinutes,this._defaultData()),!r)return;let a=Ae(o,r);this._commit(a.blocks,a.index);return}if(t.kind==="move"&&!t.moved){this._sel=this._sel===t.index?-1:t.index;return}if(s&&!yn(s,o)){let r=t.index;this._commit(s,r)}}_onCancel(){this._drag=void 0,this._preview=void 0}_onKey(e,t){let n=this._week[this._days[0]],s=this.snapMinutes;if(e.key==="Enter"||e.key===" ")this._sel=this._sel===t?-1:t,e.preventDefault();else if(e.key==="ArrowUp"||e.key==="ArrowDown"){let o=e.key==="ArrowUp"?-s:s;this._commit(e.shiftKey?ot(n,t,"to",n[t].to+o,s):it(n,t,o),t),e.preventDefault()}else(e.key==="Delete"||e.key==="Backspace")&&(this._commit(rt(n,t),-1),e.preventDefault())}_setTime(e,t){if(!t)return;let n=this._week[this._days[0]],s=n[this._sel];if(!s)return;let o=oe(Se(t),1);e==="to"&&o===0&&(o=1440);let r={...s,[e]:o};if(r.to-r.from<1)return;let a=Ae(n,r,this._sel);this._commit(a.blocks,a.index)}_setValue(e){let t=this.value;if(!t?.key)return;let n=this._week[this._days[0]],s=n[this._sel];if(!s)return;let o=It(Math.max(t.min??-1/0,Math.min(t.max??1/0,e)),t.step??1),r={...s.data??{},[t.key]:o};this._lastData=r,this._commit(n.map((a,l)=>l===this._sel?{...a,data:r}:a),this._sel)}_stepValue(e){let t=this.value;if(!t?.key)return;let n=this._week[this._days[0]][this._sel],s=typeof n?.data?.[t.key]=="number"?n.data[t.key]:this._defaultData()?.[t.key]??0;this._setValue(s+e*(t.step??1))}_delete(){this._commit(rt(this._week[this._days[0]],this._sel),-1)}_applyTemplate(e){let t=lt.find(n=>n.id===e);t&&(this._commit(Ot(t,this._defaultData()),-1),this._panel="none",this._toastMsg(this._t("tpl_applied",{name:this._t(t.name)})))}_openCopy(){this._copyTargets=new Set,this._panel=this._panel==="copy"?"none":"copy"}_toggleCopy(e){let t=new Set(this._copyTargets);t.has(e)?t.delete(e):t.add(e),this._copyTargets=t}_doCopy(){if(!this._copyTargets.size)return;let e=this._week[this._days[0]];this._undo.push(I(this._week)),this._week=tt(this._week,[...this._copyTargets],e);let t=Ct(this._week),n=["all","weekdays","each"];if(n.indexOf(t)>n.indexOf(this._mode)){let s=this._days[0];this._mode=t,this._group=this._groupOfDay(s)}this._panel="none",this._emit()}_groupLabel(e){let t=this._t("days_short").split(",");return e.length===7?this._t("group_all"):e.length===5?this._t("group_work"):t[C.indexOf(e[0])]}render(){let e=this._t,t=["each","weekdays","all"],n=this._groups,s=this._blocks;this._used=Ht(this._week,this.value?.key);let o=this._week[this._days[0]][this._sel],r=this.now&&this._days.includes(C[this.now.day]);return c`
      <div class="seg" role="tablist" aria-label="${e("mode_each")}">
        ${t.map(a=>c`<button role="tab" aria-selected=${a===this._mode} class=${a===this._mode?"on":""} @click=${()=>this._setMode(a)}>
            ${e(`mode_${a}`)}
          </button>`)}
      </div>
      ${this._pendingMode?c`<div class="confirm" role="alert">
            <span>${this._overwriteText(this._pendingMode)}</span>
            <div class="row">
              <button class="ghost" @click=${()=>this._pendingMode=void 0}>${e("cancel")}</button>
              <button class="primary" @click=${()=>this._switchMode(this._pendingMode)}>${e("apply")}</button>
            </div>
          </div>`:m}
      ${n.length>1?c`<div class="days">
            ${n.map((a,l)=>c`<button class=${l===this._group?"on":""} aria-pressed=${l===this._group} @click=${()=>{this._group=l,this._sel=-1,this._panel="none"}}>${this._groupLabel(a)}</button>`)}
          </div>`:m}

      <div class="timeline">
        <div class="hours" aria-hidden="true">
          ${[0,3,6,9,12,15,18,21,24].map(a=>c`<span style="top:${a/24*100}%">${String(a).padStart(2,"0")}:00</span>`)}
        </div>
        <div
          class="col ${this._drag?"dragging":""}"
          @pointerdown=${this._onDown}
          @pointermove=${this._onMove}
          @pointerup=${this._onUp}
          @pointercancel=${this._onCancel}
          @lostpointercapture=${this._onCancel}
        >
          ${[3,6,9,12,15,18,21].map(a=>c`<i class="grid" style="top:${a/24*100}%"></i>`)}
          ${s.map((a,l)=>this._renderBlock(a,l))}
          ${r?c`<i class="now" style="top:${this.now.minute/1440*100}%"></i>`:m}
        </div>
      </div>

      ${o&&!this._drag?this._renderPanel(o):m}

      <div class="tools">
        <button class="ghost" ?disabled=${!this._undo.length} @click=${()=>this.undo()}>↶ ${e("undo")}</button>
        <button class="ghost ${this._panel==="templates"?"active":""}" @click=${()=>this._panel=this._panel==="templates"?"none":"templates"}>${e("templates")}</button>
        ${this._mode!=="all"?c`<button class="ghost ${this._panel==="copy"?"active":""}" @click=${this._openCopy}>${e("copy")}</button>`:m}
      </div>
      ${this._panel==="templates"?c`<div class="sheet">
            <div class="chips">
              ${lt.map(a=>c`<button class="chip" @click=${()=>this._applyTemplate(a.id)}>${e(a.name)}</button>`)}
            </div>
          </div>`:m}
      ${this._panel==="copy"?this._renderCopy():m}
      ${this._toast?c`<div class="toast" role="status">${this._toast}</div>`:c`<p class="hint">${e("paint_hint")}</p>`}
    `}_overwriteText(e){let t=this._t("days_long").split(","),n=Ee(this._week,e),s=new Set(re(e).filter(o=>o.some(r=>n.includes(r))).map(o=>t[C.indexOf(o[0])]));return this._t("mode_overwrite",{days:n.map(o=>t[C.indexOf(o)]).join(", "),source:[...s].join(", ")})}_renderBlock(e,t){let n=this.value?.key,s=n?e.data?.[n]:void 0,o=Kt(at(s,this.value,this._used)),r=e.from/1440*100,a=(e.to-e.from)/1440*100,l=t===this._sel,u=e.to-e.from>=90,p=this._fmtValue(s);return c`<div
      class="block ${l?"sel":""}"
      data-index=${t}
      tabindex="0"
      role="button"
      aria-label="${te(e.from,!1)}–${te(e.to,!1)} ${p}"
      style="top:${r}%;height:${a}%;--c:${o}"
      @keydown=${_=>this._onKey(_,t)}
    >
      <span class="val">${p||""}</span>
      ${u||l?c`<span class="time">${te(e.from,!1)}–${te(e.to,!1)}</span>`:m}
      ${l?c`<i class="handle top" data-edge="from" aria-hidden="true"></i><i class="handle bottom" data-edge="to" aria-hidden="true"></i>`:m}
    </div>`}_renderPanel(e){let t=this._t,n=this.value,s=n?.key?e.data?.[n.key]:void 0,o=this.presets??[],r=this._fmtValue(s);return c`<div class="sheet" @pointerdown=${a=>a.stopPropagation()}>
      <div class="times">
        <label>${t("from")}<input type="time" step="60" .value=${te(e.from,!1)} @change=${a=>this._setTime("from",a.target.value)} /></label>
        <label>${t("to")}<input type="time" step="60" .value=${e.to===1440?"00:00":te(e.to,!1)} @change=${a=>this._setTime("to",a.target.value)} /></label>
      </div>
      ${n?.key?c`<div class="stepper">
              <button class="round" aria-label="−" @click=${()=>this._stepValue(-1)}>−</button>
              <b style="color:${Kt(at(s,n,this._used))}">${r||"\u2013"}</b>
              <button class="round" aria-label="+" @click=${()=>this._stepValue(1)}>+</button>
            </div>
            ${o.length?c`<div class="chips">
                  ${o.map(a=>c`<button class="chip ${a.value===s?"on":""}" @click=${()=>this._setValue(a.value)}>${a.name} ${this._fmtValue(a.value)}</button>`)}
                </div>`:m}`:m}
      <p class="why">${t("why_block",{value:r?t("why_value",{value:r}):""})}</p>
      <div class="row">
        <button class="ghost danger" @click=${this._delete}>${t("delete")}</button>
        <button class="primary" @click=${()=>this._sel=-1}>${t("done")}</button>
      </div>
    </div>`}_renderCopy(){let e=this._t,t=e("days_short").split(",");return c`<div class="sheet">
      <p class="why">${e("copy_help")}</p>
      <div class="chips">
        ${C.map((n,s)=>this._days.includes(n)?m:c`<button class="chip ${this._copyTargets.has(n)?"on":""}" aria-pressed=${this._copyTargets.has(n)} @click=${()=>this._toggleCopy(n)}>${t[s]}</button>`)}
      </div>
      <div class="row">
        <button class="ghost" @click=${()=>this._panel="none"}>${e("cancel")}</button>
        <button class="primary" ?disabled=${!this._copyTargets.size} @click=${this._doCopy}>${e("copy_do")}</button>
      </div>
    </div>`}};A.styles=Re,R([U({attribute:!1})],A.prototype,"week",2),R([U({attribute:!1})],A.prototype,"value",2),R([U({attribute:!1})],A.prototype,"presets",2),R([U()],A.prototype,"lang",2),R([U({type:Number})],A.prototype,"snapMinutes",2),R([U({type:Number})],A.prototype,"startDay",2),R([U({attribute:!1})],A.prototype,"now",2),R([F()],A.prototype,"_week",2),R([F()],A.prototype,"_mode",2),R([F()],A.prototype,"_group",2),R([F()],A.prototype,"_sel",2),R([F()],A.prototype,"_drag",2),R([F()],A.prototype,"_preview",2),R([F()],A.prototype,"_pendingMode",2),R([F()],A.prototype,"_panel",2),R([F()],A.prototype,"_copyTargets",2),R([F()],A.prototype,"_toast",2);function wn(){return Object.fromEntries(C.map(d=>[d,[]]))}function yn(d,i){return d.length===i.length&&d.every((e,t)=>e.from===i[t].from&&e.to===i[t].to)}function Ut(d){let i=String(d);return i.includes(".")?i.split(".")[1].length:0}function It(d,i){let e=Ut(i);return Number((Math.round(d/i)*i).toFixed(e))}customElements.get("schedule-painter-editor")||customElements.define("schedule-painter-editor",A);var xn={de:{why_block:"In dieser Zeit stellt der Plan die R\xE4ume auf {value}. Au\xDFerhalb der Bl\xF6cke gilt, was unten gew\xE4hlt ist.",why_value:"{value}",tpl_empty:"Leer"},en:{why_block:"During this time the schedule sets the rooms to {value}. Outside the blocks the choice below applies.",why_value:"{value}",tpl_empty:"Empty"}},Oe=class extends A{willUpdate(i){super.willUpdate(i);let e=this;if(e._t.heizzentrale===this.lang)return;let t=e._t,n=xn[dt(this.lang)],s=(o,r)=>{let a=n[o];if(a===void 0)return t(o,r);for(let[l,u]of Object.entries(r??{}))a=a.replaceAll(`{${l}}`,String(u));return a};s.heizzentrale=this.lang,e._t=s}};Oe.styles=[...Re,B`
      :host {
        /* Solid, because card backgrounds of some themes are see-through. */
        --wp-surface: color-mix(
          in srgb,
          var(--primary-text-color) 7%,
          var(--primary-background-color, #fff)
        );
      }
    `];customElements.get("heizzentrale-week-editor")||customElements.define("heizzentrale-week-editor",Oe);var Ne=["day_0","day_1","day_2","day_3","day_4","day_5","day_6"],$n={key:"temperature",unit:"\xB0C",min:5,max:30,step:.5,default:21},kn=new Set(["presence","connectivity","occupancy"]);function pt(){return Math.random().toString(36).slice(2,10)}function De(d,i,e,t){if(d==="on")return i("act_on");if(d==="off")return i("act_off");if(d.startsWith("temperature:"))return`${d.slice(12).replace(".",i("decimal"))} \xB0C`;let n=d.slice(7),s=t?e?.states[t]:void 0;return s&&e?.formatEntityAttributeValue?e.formatEntityAttributeValue(s,"preset_mode",n):n.charAt(0).toUpperCase()+n.slice(1)}function Vt(d,i){let e=[...new Set(d)].sort();if(e.length===7)return i("days_all");let t=[];for(let n of e){let s=t[t.length-1];s&&s[s.length-1]===n-1?s.push(n):t.push([n])}return t.map(n=>n.length>2?`${i(Ne[n[0]])}\u2013${i(Ne[n[n.length-1]])}`:n.map(s=>i(Ne[s])).join(", ")).join(", ")}var ge=class extends D{constructor(){super(...arguments);this.t=e=>e;this._busy=!1}async _save(e){if(!this.hass||!this.plant)return!1;this._busy=!0;try{let t=await this.hass.callWS({type:"heizzentrale/control/save",entry_id:this.plant.entry_id,...e});return this._error=void 0,this.dispatchEvent(new CustomEvent("control-changed",{detail:t})),!0}catch(t){return this._error=`${this.t("save_failed")} ${t?.message??""}`,!1}finally{this._busy=!1}}_presets(){let e=[];for(let t of this.plant?.rooms??[]){let n=t.climate_entity?this.hass?.states[t.climate_entity]?.attributes.preset_modes:void 0;for(let s of Array.isArray(n)?n:[])s!=="none"&&!e.includes(s)&&e.push(s)}return e}_climateWith(e){return this.plant?.rooms.find(t=>t.climate_entity&&this.hass?.states[t.climate_entity]?.attributes.preset_modes?.includes(e))?.climate_entity}_label(e){let t=e.startsWith("preset:")?this._climateWith(e.slice(7)):void 0;return De(e,this.t,this.hass,t)}_actionPicker(e,t,n){let s=this.t,o=e.startsWith("temperature:"),r=this._presets().map(a=>`preset:${a}`);return e.startsWith("preset:")&&!r.includes(e)&&r.push(e),c`
      <select
        aria-label=${s("action")}
        @change=${a=>{let l=a.target.value;t(l==="temperature"?"temperature:20":l)}}
      >
        ${n!==void 0?c`<option value="" ?selected=${e===""}>${n}</option>`:m}
        ${r.map(a=>c`<option value=${a} ?selected=${e===a}>
              ${this._label(a)}
            </option>`)}
        <option value="on" ?selected=${e==="on"}>${s("act_on")}</option>
        <option value="off" ?selected=${e==="off"}>${s("act_off")}</option>
        <option value="temperature" ?selected=${o}>${s("act_temperature")}</option>
      </select>
      ${o?c`<input
            class="short"
            type="number"
            min="5"
            max="30"
            step="0.5"
            aria-label="°C"
            .value=${e.slice(12)}
            @change=${a=>{let l=Number(a.target.value);if(Number.isFinite(l)){let u=Math.round(Math.min(30,Math.max(5,l))*2)/2;t(`temperature:${u}`)}}}
          />`:m}
    `}_targetPicker(e,t){let n=this.t,s=(r,a)=>r.includes(a)?r.filter(l=>l!==a):[...r,a],o=this.plant;return o?c`
      ${o.floors.length?c`<div class="label">${n("floors")}</div>
            <div class="choices">
              ${o.floors.map(r=>c`<button
                    class="choice ${e.floors.includes(r.id)?"on":""}"
                    aria-pressed=${e.floors.includes(r.id)}
                    @click=${()=>t(e.rooms,s(e.floors,r.id))}
                  >
                    ${r.name}
                  </button>`)}
            </div>`:m}
      <div class="label">${n("rooms_single")}</div>
      <div class="choices">
        ${o.rooms.map(r=>{let a=!!r.floor&&e.floors.includes(r.floor),l=e.rooms.includes(r.id);return c`<button
            class="choice ${l?"on":a?"via":""}"
            aria-pressed=${l}
            @click=${()=>t(s(e.rooms,r.id),e.floors)}
          >
            ${r.name}
          </button>`})}
      </div>
    `:m}_targetNames(e){let t=this.plant,n=[...e.floors.map(s=>t?.floors.find(o=>o.id===s)?.name),...e.rooms.map(s=>t?.rooms.find(o=>o.id===s)?.name)].filter(Boolean);return n.length?n.join(", "):this.t("assigned_none")}_renderSchedule(e){let t=this.t,n=[...e.points].sort((s,o)=>Math.min(...s.days)-Math.min(...o.days)||s.time.localeCompare(o.time));return c`
      <li>
        <div class="row-main">
          <span class="row-name">${e.name||t("unnamed")}</span>
          <button
            class="link"
            @click=${()=>{this._seed=void 0,this._schedule=structuredClone(e)}}
          >
            ${t("edit")}
          </button>
        </div>
        ${e.week?c`${Lt(e.week).map(s=>c`<div class="row-detail">
                    ${Vt(s.days,t)}:
                    ${s.blocks.map(o=>`${Ce(o.from)}\u2013${Ce(o.to)} ${this._label(`temperature:${o.data?.temperature}`)}`).join(", ")}
                  </div>`)}
              <div class="row-detail">
                ${t("week_else")} ${this._label(e.base??"off")}
              </div>`:n.length?n.map(s=>c`<div class="row-detail">
                    ${Vt(s.days,t)} ${s.time} · ${this._label(s.action)}
                  </div>`):c`<div class="row-warn">${t("no_points")}</div>`}
        <div class="row-detail">${t("applies_to")} ${this._targetNames(e)}</div>
      </li>
    `}_renderScheduleEditor(e){let t=this.t,n=a=>this._schedule={...e,...a},s=(a,l)=>n({points:e.points.map((u,p)=>p===a?{...u,...l}:u)}),o=this.control?.schedules.some(a=>a.id===e.id),r=async()=>{let a={id:e.id,name:e.name.trim(),rooms:e.rooms,floors:e.floors,...e.week?{points:[],week:e.week,base:e.base??this._defaultBase()}:{points:e.points.filter(p=>p.days.length)}},l=(this.control?.schedules??[]).filter(p=>p.id!==e.id),u=o?(this.control?.schedules??[]).map(p=>p.id===e.id?a:p):[...l,a];await this._save({schedules:u})&&(this._schedule=void 0)};return c`
      <div class="editor">
        <label class="field">
          <span class="label">${t("name")}</span>
          <input
            type="text"
            maxlength="60"
            .value=${e.name}
            placeholder=${t("schedule_placeholder")}
            @input=${a=>n({name:a.target.value})}
          />
        </label>
        ${this._renderKind(e,n)}
        ${e.week?this._renderWeek(e,n):this._renderPoints(e,n,s)}
        <div class="label">${t("applies_to")}</div>
        <p class="hint first">${t("assign_hint")}</p>
        ${this._targetPicker(e,(a,l)=>n({rooms:a,floors:l}))}
        ${this._renderEditorButtons(r,()=>this._schedule=void 0,o?async()=>{let a=(this.control?.schedules??[]).filter(l=>l.id!==e.id);await this._save({schedules:a})&&(this._schedule=void 0)}:void 0)}
      </div>
    `}_defaultBase(){return this._presets().includes("eco")?"preset:eco":"temperature:17"}_renderKind(e,t){let n=this.t,s=e.week?void 0:e.points.length?Bt(e.points):{week:ie(),base:this._defaultBase()};return c`
      <div class="label">${n("kind")}</div>
      <div class="choices">
        <button
          class="choice ${e.week?"on":""}"
          aria-pressed=${!!e.week}
          ?disabled=${!e.week&&!s}
          @click=${()=>{e.week||!s||(this._seed={id:e.id,week:s.week},t({week:s.week,base:s.base,points:[]}))}}
        >
          ${n("kind_week")}
        </button>
        <button
          class="choice ${e.week?"":"on"}"
          aria-pressed=${!e.week}
          @click=${()=>{if(!e.week)return;let o=Wt(e.week,e.base??this._defaultBase());this._seed=void 0,t({week:void 0,base:void 0,points:o})}}
        >
          ${n("kind_points")}
        </button>
      </div>
      ${!e.week&&!s?c`<p class="hint">${n("kind_week_impossible")}</p>`:m}
    `}_quickPicks(e){let t=this.t,n=(this.plant?.rooms??[]).filter(s=>e.rooms.includes(s.id)||!!s.floor&&e.floors.includes(s.floor));for(let s of n.length?n:this.plant?.rooms??[]){let o=s.climate_entity?this.hass?.states[s.climate_entity]:void 0,r=Array.isArray(o?.attributes.preset_modes)?o.attributes.preset_modes:[],a=Object.entries(s.preset_entities??{}).sort((l,u)=>r.indexOf(l[0])-r.indexOf(u[0])).map(([l,u])=>({name:De(`preset:${l}`,t,this.hass,s.climate_entity),value:Number(this.hass?.states[u]?.state)})).filter(l=>Number.isFinite(l.value));if(a.length)return a}return[{name:t("pick_comfort"),value:21},{name:t("pick_eco"),value:19},{name:t("pick_night"),value:17}]}_renderWeek(e,t){let n=this.t;return this._seed?.id!==e.id&&(this._seed={id:e.id,week:e.week}),c`
      <p class="hint first">${n("week_hint")}</p>
      <heizzentrale-week-editor
        .week=${this._seed.week}
        .value=${$n}
        .presets=${this._quickPicks(e)}
        .lang=${this.language??"en"}
        .now=${Rt(this.hass?.config?.time_zone)}
        @week-changed=${s=>t({week:s.detail.week})}
      ></heizzentrale-week-editor>
      <div class="label">${n("week_base")}</div>
      <p class="hint first">${n("week_base_hint")}</p>
      <div class="point-line">
        ${this._actionPicker(e.base??this._defaultBase(),s=>t({base:s}))}
      </div>
    `}_renderPoints(e,t,n){let s=this.t;return c`
        <div class="label">${s("points")}</div>
        <p class="hint first">${s("points_hint")}</p>
        ${e.points.map((o,r)=>c`
            <div class="point">
              <div class="days">
                ${Ne.map((a,l)=>c`<button
                      class="day ${o.days.includes(l)?"on":""}"
                      aria-pressed=${o.days.includes(l)}
                      @click=${()=>n(r,{days:o.days.includes(l)?o.days.filter(u=>u!==l):[...o.days,l].sort()})}
                    >
                      ${s(a)}
                    </button>`)}
              </div>
              <div class="point-line">
                <input
                  type="time"
                  aria-label=${s("time")}
                  .value=${o.time}
                  @change=${a=>n(r,{time:a.target.value||o.time})}
                />
                ${this._actionPicker(o.action,a=>n(r,{action:a}))}
                <button
                  class="icon"
                  aria-label=${s("remove")}
                  @click=${()=>t({points:e.points.filter((a,l)=>l!==r)})}
                >
                  ✕
                </button>
              </div>
            </div>
          `)}
        <button
          class="link"
          @click=${()=>t({points:[...e.points,{days:e.points[e.points.length-1]?.days??[0,1,2,3,4,5,6],time:e.points.length?"22:00":"06:00",action:this._presets().length?`preset:${this._presets()[0]}`:e.points.length?"off":"on"}]})}
        >
          + ${s("add_point")}
        </button>
    `}_renderEditorButtons(e,t,n){let s=this.t;return c`
      ${this._error?c`<div class="row-warn">${this._error}</div>`:m}
      <div class="buttons">
        <button class="wide primary" ?disabled=${this._busy} @click=${e}>${s("save")}</button>
        <button class="wide" @click=${t}>${s("cancel")}</button>
        ${n?c`<button class="wide danger" ?disabled=${this._busy} @click=${n}>
              ${s("delete")}
            </button>`:m}
      </div>
    `}_entityName(e){return this.hass?.states[e]?.attributes.friendly_name??e}_candidates(){return Object.entries(this.hass?.states??{}).filter(([e,t])=>{let n=e.split(".",1)[0];return n==="person"||n==="device_tracker"||n==="input_boolean"?!0:n==="binary_sensor"&&kn.has(t.attributes.device_class)}).map(([e])=>e).sort((e,t)=>this._entityName(e).localeCompare(this._entityName(t)))}_homeZonePicker(e,t){let n=this.t,s=e.entities.some(l=>["person","device_tracker"].includes(l.split(".",1)[0])),o=e.home_zones??[],r=Object.keys(this.hass?.states??{}).filter(l=>l.startsWith("zone.")&&l!=="zone.home").sort((l,u)=>this._entityName(l).localeCompare(this._entityName(u)));if(!s||!r.length&&!o.length)return m;let a=[...r,...o.filter(l=>!r.includes(l))];return c`
      <div class="label">${n("rule_home_zones")}</div>
      <p class="hint first">${n("rule_home_zones_hint")}</p>
      <div class="choices">
        ${a.map(l=>{let u=o.includes(l);return c`<button
            class="choice ${u?"on":""}"
            aria-pressed=${u}
            title=${l}
            @click=${()=>t(u?o.filter(p=>p!==l):[...o,l])}
          >
            ${this._entityName(l)}
          </button>`})}
      </div>
    `}_ruleSentence(e){let t=this.t,n=e.entities.map(s=>this._entityName(s)).join(` ${t("and")} `);return t(e.delay_min>0?"rule_sentence_delay":"rule_sentence",{who:n||"?",minutes:String(e.delay_min),targets:this._targetNames(e),action:this._label(e.action)})}_renderRule(e){let t=this.t,n=this.control?.active_rules.includes(e.id);return c`
      <li>
        <div class="row-main">
          <span class="row-name"
            >${e.name||t("unnamed")}${n?c`<span class="badge">${t("rule_active")}</span>`:m}</span
          >
          <button class="link" @click=${()=>this._rule=structuredClone(e)}>
            ${t("edit")}
          </button>
        </div>
        <div class="row-detail">${this._ruleSentence(e)}</div>
        ${e.entities.length?m:c`<div class="row-warn">${t("no_entities")}</div>`}
      </li>
    `}_renderRuleEditor(e){let t=this.t,n=a=>this._rule={...e,...a},s=this.control?.rules.some(a=>a.id===e.id),o=this._candidates().filter(a=>!e.entities.includes(a)),r=async()=>{let a={...e,name:e.name.trim()},l=this.control?.rules??[],u=s?l.map(p=>p.id===e.id?a:p):[...l,a];await this._save({rules:u})&&(this._rule=void 0)};return c`
      <div class="editor">
        <label class="field">
          <span class="label">${t("name")}</span>
          <input
            type="text"
            maxlength="60"
            .value=${e.name}
            placeholder=${t("rule_placeholder")}
            @input=${a=>n({name:a.target.value})}
          />
        </label>
        <div class="label">${t("rule_who")}</div>
        <p class="hint first">${t("rule_who_hint")}</p>
        <div class="choices">
          ${e.entities.map(a=>c`<button
                class="choice on"
                title=${a}
                @click=${()=>n({entities:e.entities.filter(l=>l!==a)})}
              >
                ${this._entityName(a)} ✕
              </button>`)}
        </div>
        <select
          aria-label=${t("rule_add_entity")}
          @change=${a=>{let l=a.target;l.value&&n({entities:[...e.entities,l.value]}),l.value=""}}
        >
          <option value="">+ ${t("rule_add_entity")}</option>
          ${o.map(a=>c`<option value=${a}>
                ${this._entityName(a)} (${a.split(".",1)[0]})
              </option>`)}
        </select>
        ${this._homeZonePicker(e,a=>n({home_zones:a}))}
        <label class="field inline">
          <span class="label">${t("rule_delay")}</span>
          <input
            class="short"
            type="number"
            min="0"
            max="1440"
            step="1"
            .value=${String(e.delay_min)}
            @change=${a=>{let l=Number(a.target.value);n({delay_min:Number.isFinite(l)?Math.min(1440,Math.max(0,l)):0})}}
          />
          <span class="row-detail">${t("minutes")}</span>
        </label>
        <div class="label">${t("rule_then")}</div>
        <div class="point-line">
          ${this._actionPicker(e.action,a=>n({action:a}))}
        </div>
        <div class="label">${t("applies_to")}</div>
        ${this._targetPicker(e,(a,l)=>n({rooms:a,floors:l}))}
        <p class="hint">${this._ruleSentence(e)} ${t("rule_back")}</p>
        ${this._renderEditorButtons(r,()=>this._rule=void 0,s?async()=>{let a=(this.control?.rules??[]).filter(l=>l.id!==e.id);await this._save({rules:a})&&(this._rule=void 0)}:void 0)}
      </div>
    `}_stoveTemp(e){let t=e.sensor?this.hass?.states[e.sensor]:void 0,n=Number(t?.state);return!t||!Number.isFinite(n)?"":`${Math.round(n)} ${t.attributes.unit_of_measurement??"\xB0C"}`}_renderStove(e){let t=this.t,n=this.control?.burning?.includes(e.id),s=Object.entries(e.actions).map(([o,r])=>{let a=this.plant?.rooms.find(l=>l.id===o);return a?`${a.name} ${this._label(r)}`:""}).filter(Boolean);return c`
      <li>
        <div class="row-main">
          <span class="row-name"
            >${e.name||t("unnamed")}${n?c`<span class="badge hot">${t("stove_burning")}</span>`:m}</span
          >
          <button class="link" @click=${()=>this._stove=structuredClone(e)}>
            ${t("edit")}
          </button>
        </div>
        <div class="row-detail">
          ${t("stove_summary",{degrees:String(e.on_above)})}
          ${this._stoveTemp(e)?`${t("stove_now")} ${this._stoveTemp(e)}.`:""}
        </div>
        ${s.length?c`<div class="row-detail">${t("stove_while")} ${s.join(", ")}</div>`:c`<div class="row-warn">${t("stove_no_rooms")}</div>`}
        ${e.sensor?m:c`<div class="row-warn">${t("stove_no_sensor")}</div>`}
      </li>
    `}_renderStoveEditor(e){let t=this.t,n=l=>this._stove={...e,...l},s=this.control?.stoves??[],o=s.some(l=>l.id===e.id),r=Object.entries(this.hass?.states??{}).filter(([l,u])=>l.startsWith("sensor.")&&u.attributes.device_class==="temperature").map(([l])=>l).sort((l,u)=>this._entityName(l).localeCompare(this._entityName(u)));e.sensor&&!r.includes(e.sensor)&&r.unshift(e.sensor);let a=async()=>{let l={...e,name:e.name.trim()},u=o?s.map(p=>p.id===e.id?l:p):[...s,l];await this._save({stoves:u})&&(this._stove=void 0)};return c`
      <div class="editor">
        <label class="field">
          <span class="label">${t("name")}</span>
          <input
            type="text"
            maxlength="60"
            .value=${e.name}
            placeholder=${t("stove_placeholder")}
            @input=${l=>n({name:l.target.value})}
          />
        </label>
        <div class="label">${t("stove_sensor")}</div>
        <p class="hint first">${t("stove_sensor_hint")}</p>
        <select
          aria-label=${t("stove_sensor")}
          @change=${l=>n({sensor:l.target.value||null})}
        >
          <option value="" ?selected=${!e.sensor}>${t("choose")}</option>
          ${r.map(l=>c`<option value=${l} ?selected=${e.sensor===l}>
                ${this._entityName(l)}
              </option>`)}
        </select>
        <label class="field inline">
          <span class="label">${t("stove_threshold")}</span>
          <input
            class="short"
            type="number"
            min="25"
            max="500"
            step="1"
            .value=${String(e.on_above)}
            @change=${l=>{let u=Number(l.target.value);n({on_above:Number.isFinite(u)?Math.min(500,Math.max(25,u)):40})}}
          />
          <span class="row-detail"
            >°C ${this._stoveTemp(e)?`\xB7 ${t("stove_now")} ${this._stoveTemp(e)}`:""}</span
          >
        </label>
        <label class="field">
          <span class="label">${t("stove_room")}</span>
          <select
            @change=${l=>{let[u,p]=l.target.value.split(":");n({room:u==="room"?p:null,floor:u==="floor"?p:null})}}
          >
            <option value="" ?selected=${!e.room&&!e.floor}>
              ${t("stove_room_none")}
            </option>
            <optgroup label=${t("stove_in_room")}>
              ${this.plant?.rooms.map(l=>c`<option value="room:${l.id}" ?selected=${e.room===l.id}>
                    ${this._roomLabel(l)}
                  </option>`)}
            </optgroup>
            <optgroup label=${t("stove_own_tile")}>
              ${this.plant?.floors.map(l=>c`<option
                    value="floor:${l.id}"
                    ?selected=${!e.room&&e.floor===l.id}
                  >
                    ${l.name}
                  </option>`)}
            </optgroup>
          </select>
        </label>
        <div class="label">${t("stove_actions")}</div>
        <p class="hint first">${t("stove_actions_hint")}</p>
        ${this.plant?.rooms.map(l=>c`
            <div class="room-line">
              <span>${this._roomLabel(l)}</span>
              <span class="point-line">
                ${this._actionPicker(e.actions[l.id]??"",u=>{let p={...e.actions};u?p[l.id]=u:delete p[l.id],n({actions:p})},t("stove_leave"))}
              </span>
            </div>
          `)}
        ${this._renderEditorButtons(a,()=>this._stove=void 0,o?async()=>{let l=s.filter(u=>u.id!==e.id);await this._save({stoves:l})&&(this._stove=void 0)}:void 0)}
      </div>
    `}_roomLabel(e){let t=this.plant?.floors.find(n=>n.id===e.floor);return t?`${e.name} (${t.name})`:e.name}render(){let e=this.t,t=this.control;if(!t||!this.plant)return m;let n=this._presets().includes("away")?"preset:away":"off",s=t.stoves??[],o=t.window??{enabled:!0,delay_min:2};return c`${this._renderMain(t,n,s)}${this._renderFlow(t)}
    ${this._renderTail(t,o)}`}_renderFlow(e){let t=this.t,n=e.flow??{entity:null,min:19,max:22,step:.5,apply:!1},s=()=>({entity:n.entity,min:n.min,max:n.max,step:n.step,apply:n.apply}),o=Object.keys(this.hass?.states??{}).filter(p=>p.startsWith("number.")||p.startsWith("input_number.")).filter(p=>{let _=this.hass.states[p].attributes.unit_of_measurement;return _==="\xB0C"||_==="K"||_==="\xB0F"||p===n.entity}).sort((p,_)=>this._entityName(p).localeCompare(this._entityName(_))),r=n.entity?this.hass?.states[n.entity]?.attributes.unit_of_measurement??"":"",a=p=>p==null?"?":`${p.toLocaleString(this.language||void 0,{maximumFractionDigits:1})} ${r}`.trim(),l=(p,_,b)=>c`
      <label class="field inline">
        <span class="label">${t(`flow_${p}`)}</span>
        <input
          class="short"
          type="number"
          min=${_}
          max=${b}
          step="0.1"
          .value=${String(n[p])}
          @change=${h=>{let v=Number(h.target.value);if(!Number.isFinite(v))return;let w={...s(),[p]:Math.min(b,Math.max(_,v))};w.min>w.max&&(p==="min"?w.max=w.min:w.min=w.max),this._save({flow:w})}}
        />
      </label>
    `,u=n.reason??"unknown";return c`
      <section class="set">
        <h3>${t("set_flow")}</h3>
        <p class="hint first">${t("flow_hint")}</p>
        <div class="label">${t("flow_entity")}</div>
        <select
          aria-label=${t("flow_entity")}
          ?disabled=${this._busy}
          @change=${p=>this._save({flow:{...s(),entity:p.target.value||null,apply:!1}})}
        >
          <option value="" ?selected=${!n.entity}>${t("flow_none")}</option>
          ${o.map(p=>c`<option value=${p} ?selected=${n.entity===p}>
                ${this._entityName(p)}
              </option>`)}
        </select>
        ${n.entity?c`
              ${l("min",-50,100)} ${l("max",-50,100)} ${l("step",.1,5)}
              <div class="status">
                <p>
                  ${t("flow_now",{value:a(n.value)})}
                  ${t(`flow_r_${u}`,{rooms:(n.rooms??[]).join(", "),target:a(n.target)})}
                </p>
                ${(n.history??[]).slice(-3).reverse().map(p=>c`<p class="row-detail">
                        ${new Date(p.time).toLocaleString(this.language||void 0,{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}:
                        ${a(p.from)} → ${a(p.to)}
                      </p>`)}
              </div>
              <div class="choices">
                ${[!1,!0].map(p=>c`<button
                      class="choice ${n.apply===p?"on":""}"
                      aria-pressed=${n.apply===p}
                      ?disabled=${this._busy}
                      @click=${()=>this._save({flow:{...s(),apply:p}})}
                    >
                      ${t(p?"apply_on":"apply_off")}
                    </button>`)}
              </div>
              <p class="hint">${t(n.apply?"flow_apply_on":"flow_apply_off")}</p>
            `:m}
      </section>
    `}_renderMain(e,t,n){let s=this.t;return c`
      <section class="set">
        <h3>${s("set_schedules")}</h3>
        <p class="hint first">${s("schedules_intro")}</p>
        ${e.schedules.length?c`<ul>
              ${e.schedules.map(o=>this._schedule?.id===o.id?c`<li>${this._renderScheduleEditor(this._schedule)}</li>`:this._renderSchedule(o))}
            </ul>`:m}
        ${this._schedule&&!e.schedules.some(o=>o.id===this._schedule.id)?c`<div class="new">${this._renderScheduleEditor(this._schedule)}</div>`:c`<button
              class="wide"
              @click=${()=>{this._error=void 0,this._seed=void 0,this._schedule={id:pt(),name:"",points:[],week:ie(),base:this._defaultBase(),rooms:[],floors:[]}}}
            >
              + ${s("add_schedule")}
            </button>`}
      </section>
      <section class="set">
        <h3>${s("set_absence")}</h3>
        <p class="hint first">${s("absence_intro")}</p>
        ${e.rules.length?c`<ul>
              ${e.rules.map(o=>this._rule?.id===o.id?c`<li>${this._renderRuleEditor(this._rule)}</li>`:this._renderRule(o))}
            </ul>`:m}
        ${this._rule&&!e.rules.some(o=>o.id===this._rule.id)?c`<div class="new">${this._renderRuleEditor(this._rule)}</div>`:c`<button
              class="wide"
              @click=${()=>{this._error=void 0,this._rule={id:pt(),name:"",entities:[],delay_min:10,rooms:[],floors:[],action:t}}}
            >
              + ${s("add_rule")}
            </button>`}
      </section>
      <section class="set">
        <h3>${s("set_stoves")}</h3>
        <p class="hint first">${s("stoves_intro")}</p>
        ${n.length?c`<ul>
              ${n.map(o=>this._stove?.id===o.id?c`<li>${this._renderStoveEditor(this._stove)}</li>`:this._renderStove(o))}
            </ul>`:m}
        ${this._stove&&!n.some(o=>o.id===this._stove.id)?c`<div class="new">${this._renderStoveEditor(this._stove)}</div>`:c`<button
              class="wide"
              @click=${()=>{this._error=void 0,this._stove={id:pt(),name:"",sensor:null,on_above:40,room:null,floor:null,actions:{}}}}
            >
              + ${s("add_stove")}
            </button>`}
      </section>
    `}_renderPreheat(e){let t=this.t,n=e.preheat??{enabled:!1,max_min:120},s={enabled:n.enabled,max_min:n.max_min},o=(this.plant?.rooms??[]).filter(r=>n.rates?.[r.id]!==void 0).map(r=>`${r.name} ${n.rates[r.id].toLocaleString(this.language||void 0,{maximumFractionDigits:1})}`);return c`
      <section class="set">
        <h3>${t("set_preheat")}</h3>
        <div class="choices">
          ${[!1,!0].map(r=>c`<button
                class="choice ${n.enabled===r?"on":""}"
                aria-pressed=${n.enabled===r}
                ?disabled=${this._busy}
                @click=${()=>this._save({preheat:{...s,enabled:r}})}
              >
                ${t(r?"preheat_on":"preheat_off")}
              </button>`)}
        </div>
        ${n.enabled?c`<label class="field inline">
              <span class="label">${t("preheat_max")}</span>
              <input
                class="short"
                type="number"
                min="15"
                max="360"
                step="15"
                .value=${String(n.max_min)}
                @change=${r=>{let a=Number(r.target.value);this._save({preheat:{...s,max_min:Number.isFinite(a)?Math.min(360,Math.max(15,a)):120}})}}
              />
            </label>`:m}
        <p class="hint">${t("preheat_hint")}</p>
        <p class="hint">
          ${o.length?t("preheat_learned",{rooms:o.join(", ")}):t("preheat_learning")}
        </p>
      </section>
    `}_renderTail(e,t){let n=this.t;return c`
      ${this._renderPreheat(e)}
      <section class="set">
        <h3>${n("set_window")}</h3>
        <div class="choices">
          ${[!1,!0].map(s=>c`<button
                class="choice ${t.enabled===s?"on":""}"
                aria-pressed=${t.enabled===s}
                ?disabled=${this._busy}
                @click=${()=>this._save({window:{...t,enabled:s}})}
              >
                ${n(s?"window_on":"window_off")}
              </button>`)}
        </div>
        ${t.enabled?c`<label class="field inline">
              <span class="label">${n("window_delay")}</span>
              <input
                class="short"
                type="number"
                min="0"
                max="60"
                step="1"
                .value=${String(t.delay_min)}
                @change=${s=>{let o=Number(s.target.value);this._save({window:{...t,delay_min:Number.isFinite(o)?Math.min(60,Math.max(0,o)):2}})}}
              />
            </label>`:m}
        <p class="hint">${n("window_hint")}</p>
      </section>
      <section class="set">
        <h3>${n("set_apply")}</h3>
        <div class="choices">
          ${[!1,!0].map(s=>c`<button
                class="choice ${e.enabled===s?"on":""}"
                aria-pressed=${e.enabled===s}
                ?disabled=${this._busy}
                @click=${()=>this._save({enabled:s})}
              >
                ${n(s?"apply_on":"apply_off")}
              </button>`)}
        </div>
        <p class="hint">${n(e.enabled?"apply_on_hint":"apply_off_hint")}</p>
        ${this._error&&!this._schedule&&!this._rule&&!this._stove?c`<div class="row-warn">${this._error}</div>`:m}
      </section>
    `}};ge.properties={hass:{attribute:!1},plant:{attribute:!1},control:{attribute:!1},t:{attribute:!1},language:{attribute:!1},_schedule:{state:!0},_rule:{state:!0},_stove:{state:!0},_error:{state:!0},_busy:{state:!0}},ge.styles=B`
    :host {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    h3 {
      margin: 0 0 8px;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--hz-muted);
    }
    ul {
      list-style: none;
      margin: 10px 0;
      padding: 0;
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 14px;
    }
    li {
      padding: 10px 12px;
    }
    li + li {
      border-top: 1px solid var(--hz-edge);
    }
    .new {
      margin: 10px 0;
      padding: 12px;
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 14px;
    }
    .row-main {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
    }
    .row-name {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-weight: 500;
    }
    .row-detail {
      font-size: 0.8rem;
      line-height: 1.5;
      color: var(--hz-muted);
    }
    .row-warn {
      margin-top: 4px;
      font-size: 0.8rem;
      color: color-mix(in srgb, var(--hz-warn) 75%, var(--primary-text-color));
    }
    .badge {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--hz-cold) 22%, transparent);
    }
    .badge.hot {
      background: color-mix(in srgb, var(--hz-hot) 24%, transparent);
    }
    .room-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 0.9rem;
      padding: 4px 0;
      border-top: 1px solid var(--hz-edge);
    }
    .room-line .point-line {
      flex: 0 1 260px;
    }
    .status p {
      margin: 8px 0;
      font-size: 14px;
      line-height: 1.45;
    }
    .hint {
      margin: 8px 0 0;
      font-size: 0.82rem;
      line-height: 1.4;
      color: var(--hz-muted);
    }
    .hint.first {
      margin: 0 0 8px;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .label {
      margin-top: 6px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .field.inline {
      flex-direction: row;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .field.inline .label {
      margin: 0;
    }
    input,
    select {
      font: inherit;
      font-size: 0.9rem;
      color: var(--primary-text-color);
      background: var(--hz-card);
      border: 1px solid var(--hz-edge);
      border-radius: 10px;
      padding: 8px 10px;
      min-width: 0;
      box-sizing: border-box;
    }
    input[type="text"],
    .editor > select {
      width: 100%;
    }
    input.short {
      width: 84px;
    }
    heizzentrale-week-editor {
      --wp-height: 440px;
      margin: 4px 0 6px;
    }
    .point {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 10px;
      border: 1px solid var(--hz-edge);
      border-radius: 12px;
      background: var(--hz-card);
    }
    .days {
      display: flex;
      gap: 4px;
      flex-wrap: wrap;
    }
    .day {
      font: inherit;
      font-size: 0.78rem;
      min-width: 36px;
      padding: 6px 0;
      color: var(--primary-text-color);
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 8px;
      cursor: pointer;
    }
    .day.on,
    .choice.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .point-line {
      display: flex;
      gap: 6px;
      align-items: center;
      flex-wrap: wrap;
    }
    .point-line select {
      flex: 1 1 90px;
    }
    .icon {
      font: inherit;
      width: 36px;
      height: 36px;
      color: var(--hz-muted);
      background: none;
      border: 0;
      border-radius: 50%;
      cursor: pointer;
    }
    .choices {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .choice {
      font: inherit;
      font-size: 0.85rem;
      color: var(--primary-text-color);
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 999px;
      padding: 7px 14px;
      cursor: pointer;
    }
    .editor .choice:not(.on) {
      background: var(--hz-card);
    }
    .choice.via {
      border-color: var(--primary-color);
      border-style: dashed;
    }
    .wide {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 14px;
      padding: 11px;
      cursor: pointer;
      width: 100%;
    }
    .wide.primary {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 600;
    }
    .wide.danger {
      color: var(--error-color, #db4437);
      background: none;
    }
    .buttons {
      display: flex;
      gap: 8px;
      margin-top: 8px;
      flex-wrap: wrap;
    }
    .buttons .wide {
      flex: 1 1 110px;
      width: auto;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .link {
      font: inherit;
      font-size: 0.85rem;
      background: none;
      border: 0;
      padding: 0;
      color: var(--primary-color);
      cursor: pointer;
      align-self: flex-start;
      flex: none;
    }
    button:focus-visible,
    input:focus-visible,
    select:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
  `;customElements.get("heizzentrale-control")||customElements.define("heizzentrale-control",ge);function Zt(d,i,e){let t=(r,a)=>r.name.localeCompare(a.name,e,{numeric:!0,sensitivity:"base"}),n=new Set(d.map(r=>r.id)),s=d.map(r=>({circuit:r,rooms:i.filter(a=>a.circuit===r.id).sort(t)})),o=i.filter(r=>!r.circuit||!n.has(r.circuit)).sort(t);return o.length&&s.push({rooms:o}),s}var We=["#3b82f6","#14b8a6","#a855f7","#f59e0b","#ec4899","#84cc16","#6366f1","#f97316"];function G(d,i=7){let e=s=>Math.round(s*10)/10,t=`M${e(d[0][0])} ${e(d[0][1])}`;for(let s=1;s<d.length-1;s++){let[o,r]=d[s-1],[a,l]=d[s],[u,p]=d[s+1],_=Math.hypot(a-o,l-r),b=Math.hypot(u-a,p-l),h=Math.min(i,_/2,b/2);if(h<.5){t+=` L${e(a)} ${e(l)}`;continue}t+=` L${e(a-(a-o)/_*h)} ${e(l-(l-r)/_*h)}`,t+=` Q${e(a)} ${e(l)} ${e(a+(u-a)/b*h)} ${e(l+(p-l)/b*h)}`}let n=d[d.length-1];return`${t} L${e(n[0])} ${e(n[1])}`}var Gt=new Set(["on","heat","heating","running","true"]),ve=class extends D{constructor(){super(...arguments);this._config={};this._loading=!1;this._watched=new Set;this._view="house";this._confirmActive=!1;this._edit=!1;this._sensorFilter="";this._pipes=[];this._pipeSignature=""}static getStubConfig(){return{}}static getConfigElement(){return document.createElement("heizzentrale-house-card-editor")}setConfig(e){this._config={...e}}getCardSize(){return 8}getGridOptions(){return{columns:"full",min_columns:6}}set hass(e){let t=this._hass;if(this._hass=e,!this._plants&&!this._loading){this._load();return}if(!t){this.requestUpdate();return}for(let n of this._watched)if(t.states[n]!==e.states[n]){this.requestUpdate(),window.clearTimeout(this._adviceTimer),this._adviceTimer=window.setTimeout(()=>{this._loadControl()},2500);return}t.language!==e.language&&this.requestUpdate()}get hass(){return this._hass}async _load(){if(this._hass){this._loading=!0;try{let e=await this._hass.callWS({type:"heizzentrale/plants"});this._plants=e.plants,this._error=void 0,this._loadControl()}catch(e){this._error=e?.message??String(e),this._plants=[]}finally{this._loading=!1}}}async _loadControl(){let e=this._plant();if(!(!e||!this._hass))try{this._control=await this._hass.callWS({type:"heizzentrale/control/get",entry_id:e.entry_id})}catch{this._control=void 0}}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect(),this._observed=void 0,window.clearTimeout(this._adviceTimer)}updated(){let e=this.renderRoot.querySelector("dialog");e&&!e.open&&e.showModal();let t=this.renderRoot.querySelector(".house")??void 0;t!==this._observed&&(this._resize?.disconnect(),this._observed=t,t&&typeof ResizeObserver<"u"&&(this._resize??=new ResizeObserver(()=>this._measurePipes()),this._resize.observe(t))),this._measurePipes()}_lanes(e){return e.circuits.filter(t=>e.rooms.some(n=>n.circuit===t.id))}_measurePipes(){let e=this.renderRoot.querySelector(".house"),t=this._plant(),n=[];if(e&&t){let o=e.getBoundingClientRect(),r=g=>{let x=g.getBoundingClientRect();return{top:x.top-o.top,bottom:x.bottom-o.top,center:(x.left+x.right)/2-o.left,left:x.left-o.left,right:x.right-o.left}},a=g=>{let x=new Map;for(let E of g){let T=Math.round(E.bottom);x.set(T,[...x.get(T)??[],E])}return[...x.entries()].sort((E,T)=>E[0]-T[0]).map(E=>E[1])},l="var(--hz-hot)",u=(g,x)=>{let E=e.querySelector(`[data-part="${g}:${x}"]`);return E?r(E):void 0},p=g=>g.filter(x=>!!x),_=g=>this._circuitOpen(g)!==!1,b=t.circuits.some(_),h=(g,x,E)=>{if(Math.abs(g.top-x.top)<4&&x.left>=g.right){let T=(g.top+g.bottom)/2;n.push({d:G([[g.right-4,T],[x.left+4,T]]),color:l,active:E})}else{let T=g.bottom+8;n.push({d:G([[g.center,g.bottom-6],[g.center,T],[x.center,T],[x.center,x.top+6]]),color:l,active:E})}},v=(g,x,E)=>{let T=x.map(S=>({circuit:S,at:u("circuit",S.id)})).filter(S=>!!S.at);if(!T.length)return;let j=T.some(S=>_(S.circuit)),K=g.bottom+8+E,V=[g.center],q=g.center;n.push({d:G([[g.center,g.bottom-6],[g.center,K]]),color:l,active:j});let N=()=>{let S=Math.min(...V),L=Math.max(...V);L-S>1&&n.push({d:G([[S,K],[L,K]]),color:l,active:j})};for(let S of a(T.map(L=>({...L,bottom:L.at.bottom})))){let L=S[0].at.top<K;if(!L&&S[0].at.top-K>30){N();let P=S[0].at.top-10+E;n.push({d:G([[q,K],[q,P]]),color:l,active:j}),K=P,V=[q]}for(let P of S){let je=L?P.at.bottom-6:P.at.top+6;V.push(P.at.center),n.push({d:G([[P.at.center,K],[P.at.center,je]]),color:l,active:_(P.circuit)})}q=S[0].at.center}N()},w=p([...t.heat_sources.map(g=>u("source",g.id)),...t.buffers.map(g=>u("buffer",g.id))]);w.slice(1).forEach((g,x)=>h(w[x],g,b));let y=w[w.length-1],$=t.pump_groups??[],f=new Set;$.forEach((g,x)=>{let E=u("pump",g.id);if(!E)return;let T=t.circuits.filter(j=>j.pump_group===g.id);T.forEach(j=>f.add(j.id)),y&&h(y,E,T.some(_)),v(E,T,x*5)});let k=t.circuits.filter(g=>!f.has(g.id));y&&k.length&&v(y,k,$.length*5);let z=this._lanes(t),M=e.querySelector(".walls"),H=e.querySelector(".parts"),Be=M?r(M).left+2:0,Le=H?r(H).top:0;z.forEach((g,x)=>{let E=We[t.circuits.indexOf(g)%We.length],T=this._circuitOpen(g)!==!1,j=Be+9+x*6,K=[...e.querySelectorAll(`[data-circuit="${g.id}"]`)].map(N=>({...r(N),heating:N.classList.contains("heating")})),V;for(let N of a(K)){let S=N[0].bottom+6+x*4;V=Math.min(V??S,S),N.sort((P,je)=>P.center-je.center);let L=N[N.length-1];n.push({d:G([[j,S],[L.center,S],[L.center,L.bottom-6]]),color:E,active:T&&N.some(P=>P.heating)});for(let P of N.slice(0,-1))n.push({d:G([[P.center,S],[P.center,P.bottom-6]]),color:E,active:T&&P.heating})}let q=u("circuit",g.id);if(q&&V!==void 0){let N=Le-7-x*4,S=q.center+(x-(z.length-1)/2)*6;n.push({d:G([[S,q.top+6],[S,N],[j,N],[j,V]]),color:E,active:T})}})}let s=JSON.stringify(n);s!==this._pipeSignature&&(this._pipeSignature=s,this._pipes=n)}_renderPipes(){return c`<svg class="pipes" aria-hidden="true">
      ${this._pipes.map(e=>O`
          <path class="tube ${e.active?"active":""}" d=${e.d} style="stroke:${e.color}"/>
          ${e.active?O`<path class="flow" d=${e.d} style="stroke:${e.color}"/>`:m}`)}
    </svg>`}get _language(){let e=this._plant()?.language;return e==="de"||e==="en"?e:this._hass?.locale?.language??this._hass?.language??"en"}get _t(){return et(this._language)}async _setLanguage(e,t){await this._hass?.callWS({type:"heizzentrale/set_language",entry_id:e.entry_id,language:t}),await this._load()}_state(e){if(e)return this._watched.add(e),this._hass?.states[e]}_number(e){let t=this._state(e);if(!t)return;let n=Number(t.state);return t.state!==""&&Number.isFinite(n)?n:void 0}_format(e,t,n=1){if(e===void 0)return"\u2013";let s=this._language,o=new Intl.NumberFormat(s,{minimumFractionDigits:n,maximumFractionDigits:n}).format(e);return t?`${o} ${t}`:o}_temp(e){let n=this._state(e)?.attributes.unit_of_measurement??"\xB0C";return this._format(this._number(e),n)}_plant(){if(this._plants?.length)return this._plants.find(e=>e.entry_id===this._config.entry_id)??this._plants[0]}_circuitOpen(e){if(!e.valve_entity)return!0;let t=this._state(e.open_entity)?.state;if(t==="on")return!0;if(t==="off")return!1}_windowOpen(e){return(e.window_entities??[]).map(t=>this._state(t)?.state==="on").includes(!0)}_select(e){let t=this._selection&&this._selection.kind===e.kind&&this._selection.id===e.id;this._selection=t?void 0:e,!t&&e.kind==="room"&&this._loadControl()}_key(e,t){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this._select(t))}_isSelected(e,t){let n=this._selection;return!!n&&n.kind===e&&n.id===t}render(){this._watched.clear();let e=this._t;if(!this._plants)return c`<ha-card><div class="note">${e("loading")}</div></ha-card>`;let t=this._plant();if(!t)return c`<ha-card
        ><div class="note">${this._error??e("no_plant")}</div></ha-card
      >`;let n=!t.rooms.length&&!t.circuits.length&&!t.buffers.length&&!t.pump_groups?.length&&!t.heat_sources.length,s=new Map;return t.circuits.forEach((o,r)=>s.set(o.id,We[r%We.length])),c`
      <ha-card>
        ${this._renderHeader(t)}
        ${n&&this._view==="house"?c`<div class="settings">${this._renderSetup(t)}</div>`:m}
        ${this._view==="settings"?this._renderSettings(t,s):c`${n?m:this._renderHouse(t,s)}
            ${this._renderExplanation(t)} ${this._renderRoomDialog(t,s)}
            ${this._renderFloorDialog(t)}
            ${this._renderSensorDialog(t)}`}
      </ha-card>
    `}_renderHeader(e){let t=this._t,n=this._state(e.mode_entity)?.state,s=e.outdoor_entity?c`<span class="chip" title=${t("outdoor")}
          >${t("outdoor")} ${this._temp(e.outdoor_entity)}</span
        >`:m,o=n==="observe"||n==="off"||n==="active"?c`<button
            class="chip mode ${n}"
            @click=${()=>this._select({kind:"mode"})}
          >
            ${t(`mode_${n}`)}
          </button>`:m;return c`
      <div class="header">
        <h2>${this._config.title||e.name}</h2>
        <div class="chips">
          ${s}${o}
          ${this._view==="house"&&e.rooms.length?c`<button
                class="chip ${this._edit?"on":"icon"}"
                aria-label=${t(this._edit?"edit_done":"edit_house")}
                title=${t(this._edit?"edit_done":"edit_house")}
                aria-pressed=${this._edit}
                @click=${()=>{this._selection=void 0,this._edit=!this._edit}}
              >
                ${this._edit?t("edit_done"):Sn}
              </button>`:m}
          <button
            class="chip icon ${this._view==="settings"?"on":""}"
            aria-label=${t(this._view==="settings"?"back":"settings")}
            title=${t(this._view==="settings"?"back":"settings")}
            @click=${()=>{this._selection=void 0,this._view=this._view==="settings"?"house":"settings",this._edit=!1,this._loadControl()}}
          >
            ${this._view==="settings"?En:qt}
          </button>
        </div>
      </div>
    `}_renderHouse(e,t){let n=this._t,s=new Set(e.floors.map(h=>h.id)),o=this._edit,r=o?e.all_floors??e.floors:e.floors,a=h=>(this._control?.stoves??[]).some(v=>!v.room&&v.floor===h),l=(h,v,w="")=>v.length||w&&(o||a(w))?c`
            <section
              class="storey ${this._drag?.moved&&this._drag.overFloor===w?"drop":""}"
              data-floor=${w}
            >
              ${h?o||!v.some(y=>y.climate_entity)?c`<div class="floor-name">${h}</div>`:c`<button
                      class="floor-name"
                      title=${n("floor_actions")}
                      @click=${()=>this._select({kind:"floor",id:w})}
                    >
                      ${h}${zn}
                    </button>`:m}
              <div class="rooms">
                ${v.map(y=>this._renderRoom(e,y,t))}
                ${w?this._renderStoveTiles(w):m}
                ${v.length||!o?m:c`<div class="drop-hint">${n("edit_drop")}</div>`}
              </div>
            </section>
          `:m,u=h=>e.rooms.filter(v=>v.floor===h),p=r.filter(h=>(h.level??0)>=0),_=r.filter(h=>(h.level??0)<0),b=e.rooms.filter(h=>!h.floor||!s.has(h.floor));return c`
      <div class="house" style="--hz-lanes:${this._lanes(e).length}">
        ${o?m:this._renderPipes()}
        ${o?c`<p class="edit-note">${n("edit_note")}</p>`:m}
        <div class="roof">${Tn}</div>
        <div class="walls">
          ${p.map(h=>l(h.name,u(h.id),h.id))}
          ${l(r.length?n("other_rooms"):"",b)}
        </div>
        <div class="ground"></div>
        <div class="walls underground">
          ${_.map(h=>l(h.name,u(h.id),h.id))}
          ${this._renderPlantRoom(e,t)}
        </div>
      </div>
    `}_renderRoom(e,t,n){let s=this._t,o=this._state(t.climate_entity),r=o?.attributes??{},a=!o||o.state==="unavailable"||o.state==="unknown",l=r.hvac_action==="heating",u=this._windowOpen(t),p="\xB0",_=r.current_temperature,b=r.temperature,h=r.preset_mode&&r.preset_mode!=="none"?String(r.preset_mode):void 0,v=e.circuits.find(f=>f.id===t.circuit),w={kind:"room",id:t.id},y=this._drag?.id===t.id&&this._drag.moved?this._drag:void 0,$=this._drag?.moved&&this._drag.overRoom===t.id?this._drag.after?"drop-after":"drop-before":"";return c`
      <div
        class="room ${l?"heating":""} ${a?"off":""}
          ${this._isSelected("room",t.id)?"selected":""}
          ${this._edit?"editing":""} ${y?"dragging":""} ${$}"
        style=${y?`transform:translate(${y.dx}px,${y.dy}px)`:m}
        role="button"
        tabindex="0"
        data-room=${t.id}
        data-circuit=${v?.id??m}
        @click=${()=>!this._edit&&this._select(w)}
        @keydown=${f=>!this._edit&&this._key(f,w)}
        @pointerdown=${f=>this._dragStart(f,t)}
        @pointermove=${f=>this._dragMove(f)}
        @pointerup=${f=>this._dragEnd(f,e)}
        @pointercancel=${()=>this._drag=void 0}
      >
        <div class="room-top">
          <span class="room-name"
            >${v?c`<span class="dot" style="background:${n.get(v.id)}"></span>`:m}${t.name}</span
          >
          <span class="icons">
            ${this._edit?c`<span class="grip" title=${s("edit_grip")}>⠿</span>`:m}
            ${u?c`<span class="badge window" title=${s("window_open")}
                  >${An}</span
                >`:m}
            ${l?c`<span class="badge flame" title=${s("heating")}
                  >${ut}</span
                >`:m}
          </span>
        </div>
        <div class="room-temp">
          ${this._format(typeof _=="number"?_:void 0,"")}<span
            class="unit"
            >${p}</span
          >
        </div>
        <div class="room-bottom">
          <span
            >${s("target")}
            ${o?.state==="off"?"\u2013":this._format(typeof b=="number"?b:void 0,"")}${p}</span
          >
          ${h?c`<span class="preset">${this._presetLabel(o,h)}</span>`:m}
        </div>
        ${(this._control?.stoves??[]).filter(f=>f.room===t.id).map(f=>{let k=this._control?.burning?.includes(f.id);return c`<div class="stove ${k?"burning":""}">
              ${ut}<span class="stove-name">${f.name||s("stove")}</span>
              <span>${this._format(this._number(f.sensor),"\xB0",0)}</span>
            </div>`})}
        ${this._renderExtras(e,`room:${t.id}`)}
        ${this._edit?c`<div class="edit-row">
              <button
                aria-label=${s("edit_left")}
                title=${s("edit_left")}
                @click=${()=>this._nudge(e,t,-1)}
              >
                ◀
              </button>
              <button
                class="grow"
                @click=${()=>this._sensorPlace={place:`room:${t.id}`,name:t.name}}
              >
                + ${s("edit_sensor")}
              </button>
              <button
                aria-label=${s("edit_right")}
                title=${s("edit_right")}
                @click=${()=>this._nudge(e,t,1)}
              >
                ▶
              </button>
            </div>`:m}
      </div>
    `}_renderStoveTiles(e){let t=this._t;return(this._control?.stoves??[]).filter(n=>!n.room&&n.floor===e).map(n=>{let s=!!this._control?.burning?.includes(n.id);return c`<div class="room stove-tile ${s?"heating":""}">
          <div class="room-top">
            <span class="room-name">${n.name||t("stove")}</span>
            <span class="icons"
              >${s?c`<span class="badge flame" title=${t("stove_burning")}>${ut}</span>`:m}</span
            >
          </div>
          <div class="room-temp">
            ${this._format(this._number(n.sensor),"",0)}<span class="unit">°</span>
          </div>
          <div class="room-bottom">
            <span>${t(s?"stove_burning":"stove_out")}</span>
            <span class="preset">${t("stove")}</span>
          </div>
        </div>`})}_renderExtras(e,t){let n=(e.extra_sensors??[]).filter(s=>s.place===t);return n.length?c`<div class="extras">
      ${n.map(s=>{let o=this._state(s.entity),r=this._number(s.entity),a=o?.attributes.unit_of_measurement??"",l=r!==void 0?this._format(r,a,Math.abs(r)>=100?0:1):o?.state??"\u2013";return c`<div class="extra">
          <span class="extra-name"
            >${s.label||o?.attributes.friendly_name||s.entity}</span
          ><span>${l}</span>
        </div>`})}
    </div>`:m}async _saveLayout(e,t){try{let n=await this._hass.callWS({type:"heizzentrale/layout/save",entry_id:e.entry_id,...t});this._plants=n.plants,this._error=void 0}catch(n){this._error=n?.message??String(n)}}_moveRoom(e,t,n,s,o=!1){let r=e.rooms.map(p=>p.id).filter(p=>p!==t),a=s?r.indexOf(s):-1;a>=0?r.splice(a+(o?1:0),0,t):r.push(t);let l={...e.placed_floors??{}};n?l[t]=n:n===""&&delete l[t];let u=new Map(e.rooms.map(p=>[p.id,p]));e.rooms=r.map(p=>{let _=u.get(p);return p===t&&n?{..._,floor:n}:_}),this.requestUpdate(),this._saveLayout(e,{order:r,floors:l})}_nudge(e,t,n){let s=e.rooms.filter(r=>(r.floor??"")===(t.floor??"")),o=s[s.indexOf(t)+n];o&&this._moveRoom(e,t.id,void 0,o.id,n>0)}_dragStart(e,t){!this._edit||e.button!==0||e.target.closest("button")||e.pointerType!=="mouse"&&!e.target.closest(".grip")||(e.currentTarget.setPointerCapture(e.pointerId),this._drag={id:t.id,startX:e.clientX,startY:e.clientY,dx:0,dy:0,moved:!1})}_dragMove(e){let t=this._drag;if(!t)return;let n=e.clientX-t.startX,s=e.clientY-t.startY,o={...t,dx:n,dy:s,moved:t.moved||Math.hypot(n,s)>6};o.overRoom=o.overFloor=void 0;let a=this.renderRoot.elementsFromPoint?.(e.clientX,e.clientY)??[];for(let l of a){let u=l.closest?.(".room[data-room]");if(u&&u.dataset.room!==t.id){let _=u.getBoundingClientRect();o.overRoom=u.dataset.room,o.after=e.clientX>_.left+_.width/2}let p=l.closest?.(".storey[data-floor]");if(p){o.overFloor=p.dataset.floor??"";break}}this._drag=o}_dragEnd(e,t){let n=this._drag;this._drag=void 0,!(!n?.moved||n.overFloor===void 0)&&this._moveRoom(t,n.id,n.overFloor,n.overRoom,n.after)}_renderSensorDialog(e){let t=this._sensorPlace;if(!t)return m;let n=this._t,s=e.extra_sensors??[],o=s.filter(_=>_.place===t.place),r=()=>{this._sensorPlace=void 0,this._sensorFilter=""},a=this._sensorFilter.trim().toLowerCase(),l=_=>String(this._hass?.states[_]?.attributes.friendly_name??_),u=Object.keys(this._hass?.states??{}).filter(_=>_.startsWith("sensor.")).filter(_=>!a||_.toLowerCase().includes(a)||l(_).toLowerCase().includes(a)).sort((_,b)=>l(_).localeCompare(l(b))).slice(0,200),p=()=>{let _=this.renderRoot.querySelector("#extra-entity"),b=this.renderRoot.querySelector("#extra-label");if(!_?.value)return;let h={id:Math.random().toString(36).slice(2,10),entity:_.value,label:b?.value.trim()??"",place:t.place};b&&(b.value=""),this._saveLayout(e,{sensors:[...s,h]})};return c`
      <dialog class="backdrop" aria-label=${n("edit_sensor")} @click=${r} @cancel=${r}>
        <div class="sheet" @click=${_=>_.stopPropagation()}>
          <div class="sheet-head">
            <div>
              <div class="sheet-title">${n("edit_sensor_title",{name:t.name})}</div>
              <div class="sheet-sub">${n("edit_sensor_hint")}</div>
            </div>
            <button class="close" aria-label=${n("close")} @click=${r}>✕</button>
          </div>
          ${o.map(_=>c`<div class="extra-row">
                <span>${_.label||l(_.entity)}</span>
                <button
                  class="close"
                  aria-label=${n("remove")}
                  @click=${()=>this._saveLayout(e,{sensors:s.filter(b=>b.id!==_.id)})}
                >
                  ✕
                </button>
              </div>`)}
          <input
            class="field"
            type="search"
            placeholder=${n("edit_sensor_search")}
            aria-label=${n("edit_sensor_search")}
            .value=${this._sensorFilter}
            @input=${_=>this._sensorFilter=_.target.value}
          />
          <select id="extra-entity" class="field" aria-label=${n("edit_sensor")}>
            ${u.map(_=>c`<option value=${_}>${l(_)}</option>`)}
          </select>
          <input
            id="extra-label"
            class="field"
            type="text"
            maxlength="30"
            placeholder=${n("edit_sensor_label")}
            aria-label=${n("edit_sensor_label")}
          />
          <button class="wide primary" ?disabled=${!u.length} @click=${p}>
            ${n("edit_sensor_add")}
          </button>
        </div>
      </dialog>
    `}_renderPlantRoom(e,t){let n=this._t;if(!e.heat_sources.length&&!e.buffers.length&&!e.circuits.length&&!e.pump_groups?.length)return m;let s=e.circuits.some(o=>this._circuitOpen(o)!==!1);return c`
      <section class="storey plant-room">
        <div class="floor-name">${n("plant_room")}</div>
        <div class="parts">
          ${e.heat_sources.map(o=>this._renderSource(o,s))}
          ${e.buffers.map(o=>this._renderBuffer(o,s))}
          ${(e.pump_groups??[]).map(o=>this._renderPumpGroup(e,o))}
          ${e.circuits.map(o=>this._renderCircuit(o,t.get(o.id)??"gray"))}
        </div>
      </section>
    `}_part(e,t,n,s=""){return c`
      <div
        class="part ${t?"flowing":""} ${s}
          ${this._isSelected(e.kind,e.id)?"selected":""}"
        role="button"
        tabindex="0"
        data-part="${e.kind}:${e.id}"
        @click=${()=>!this._edit&&this._select(e)}
        @keydown=${o=>!this._edit&&this._key(o,e)}
      >
        ${n}
        ${this._plant()?this._renderExtras(this._plant(),`${e.kind}:${e.id}`):m}
        ${this._edit&&e.kind!=="mode"?c`<button
              class="edit-add"
              @click=${o=>{o.stopPropagation(),this._sensorPlace={place:`${e.kind}:${e.id}`,name:o.currentTarget.closest(".part")?.querySelector(".part-name")?.textContent?.trim()??""}}}
            >
              + ${this._t("edit_sensor")}
            </button>`:m}
      </div>
    `}_sourceActive(e){let t=this._state(e.status_entity)?.state?.toLowerCase();return!!t&&Gt.has(t)}_renderSource(e,t){let n=this._t,s=this._sourceActive(e);return this._part({kind:"source",id:e.id},t,c`
        <div class="part-name">${e.name}</div>
        <div class="figure">${Cn(s)}</div>
        <div class="big">
          ${e.temperature_entity?this._temp(e.temperature_entity):e.flow_entity?this._temp(e.flow_entity):"\u2013"}
        </div>
        <div class="sub">
          ${n(s?"running":`kind_${e.kind}`)}
        </div>
      `)}_renderBuffer(e,t){let n=e.sensor_entities.map(s=>this._number(s));return this._part({kind:"buffer",id:e.id},t,c`
        <div class="part-name">${e.name}</div>
        <div class="figure buffer-figure">
          ${Rn(n)}
          <div class="tank-values">
            ${e.sensor_entities.map(s=>c`<span>${this._temp(s)}</span>`)}
          </div>
        </div>
        <div class="sub">
          ${e.volume?`${this._format(e.volume,"l",0)}`:m}
        </div>
      `)}_pumpRunning(e){let t=this._state(e.status_entity)?.state?.toLowerCase();if(!(!t||t==="unavailable"||t==="unknown"))return Gt.has(t)}_renderPumpGroup(e,t){let n=this._t,s=this._pumpRunning(t),o=e.circuits.filter(r=>r.pump_group===t.id).some(r=>this._circuitOpen(r)!==!1);return this._part({kind:"pump",id:t.id},o,c`
        <div class="part-name">${t.name}</div>
        <div class="figure">${Mn(s??o)}</div>
        <div class="big">${t.flow_entity?this._temp(t.flow_entity):"\u2013"}</div>
        ${t.flow_setpoint_entity?c`<div class="target">
              ${n("target_short")} ${this._temp(t.flow_setpoint_entity)}
            </div>`:m}
        ${t.return_entity?c`<div class="pair">
              <span class="hot">${this._temp(t.flow_entity)}</span>
              <span class="cold">${this._temp(t.return_entity)}</span>
            </div>`:m}
        <div class="sub ${s?"status-open":""}">
          ${n(s===void 0?"pump_group":s?"running":"pump_stopped")}
        </div>
        ${this._renderWould(this._control?.advice?.pump_groups[t.id]?.action)}
      `)}_renderCircuit(e,t){let n=this._t,s=this._circuitOpen(e),o=this._number(e.spread_entity),r=s===void 0?"unknown":s?"open":"closed";return this._part({kind:"circuit",id:e.id},s!==!1,c`
        <div class="part-name">
          <span class="dot" style="background:${t}"></span>${e.name}
        </div>
        <div class="figure">${Hn(r)}</div>
        <div class="big">
          ${o===void 0?"\u2013":`\u0394 ${this._format(o,"K")}`}
        </div>
        <div class="pair">
          <span class="hot">${this._temp(e.flow_entity)}</span>
          <span class="cold">${this._temp(e.return_entity)}</span>
        </div>
        <div class="sub status-${r}">${n(r)}</div>
        ${this._renderWould(this._control?.advice?.circuits[e.id]?.action)}
      `,`circuit-${r}`)}_renderWould(e){return!e||this._control?.switching?m:c`<div class="would">${this._t(`would_${e}`)}</div>`}_explain(e,t){let n=this._t,s="",o=[];if(t.kind==="mode"){let r=this._state(e.mode_entity)?.state,a=r==="off"||r==="active"?r:"observe";s=n(`mode_${a}`),o=[n(`x_mode_${a}`)]}else if(t.kind==="circuit"){let r=e.circuits.find(_=>_.id===t.id);if(!r)return;s=r.name,o.push(n("x_what_circuit",{name:r.name,system:n(`system_${r.system_type}`)}));let a=this._number(r.spread_entity);o.push(a===void 0?n("x_no_spread"):n("x_spread",{flow:this._temp(r.flow_entity),ret:this._temp(r.return_entity),spread:this._format(a,"K")}));let l=this._circuitOpen(r);r.valve_entity?l===void 0?o.push(n("x_valve_unknown")):r.valve_entity.startsWith("valve.")?o.push(n(l?"x_open_valve":"x_closed_valve")):o.push(n(`x_${l?"open":"closed"}_${r.valve_type==="no"?"no":"nc"}`)):o.push(n("x_no_valve"));let u=e.rooms.filter(_=>_.circuit===r.id).map(_=>_.name);u.length&&o.push(n("x_rooms_on",{rooms:u.join(", ")}));let p=this._control?.advice?.circuits[r.id];p&&(o.push(n(`x_adv_${p.reason}`,{rooms:p.rooms.join(", ")})),this._control?.switching?this._control.switched?.[r.id]==="close"&&o.push(n(p.action?"x_adv_by_hand":"x_adv_closed")):p.action&&o.push(n(`x_adv_would_${p.action}`)))}else if(t.kind==="room"){let r=e.rooms.find(_=>_.id===t.id);if(!r)return;s=r.name;let a=this._state(r.climate_entity),l=a?.attributes??{},u={name:r.name,current:this._format(l.current_temperature,"\xB0C"),target:this._format(l.temperature,"\xB0C")};!a||a.state==="unavailable"||a.state==="unknown"?o.push(n("x_room_unavailable",u)):a.state==="off"?o.push(n("x_room_off",u)):l.hvac_action==="heating"?o.push(n("x_room_heating",u)):o.push(n("x_room_idle",u)),this._windowOpen(r)&&o.push(n("x_room_window")),l.preset_mode&&l.preset_mode!=="none"&&o.push(n("x_room_preset",{preset:this._presetLabel(a,String(l.preset_mode))}));let p=e.circuits.find(_=>_.id===r.circuit);p&&o.push(n("x_room_circuit",{circuit:p.name}))}else if(t.kind==="pump"){let r=e.pump_groups?.find(p=>p.id===t.id);if(!r)return;s=r.name,o.push(n("x_pump",{name:r.name})),r.flow_entity&&o.push(n("x_pump_flow",{temp:this._temp(r.flow_entity)})),r.flow_setpoint_entity&&o.push(n("x_pump_flow_set",{temp:this._temp(r.flow_setpoint_entity)}));let a=e.circuits.filter(p=>p.pump_group===r.id);if(a.length){let p=a.filter(_=>this._circuitOpen(_)!==!1);o.push(p.length?n("x_pump_needed",{circuits:p.map(_=>_.name).join(", ")}):n("x_pump_idle"))}let l=this._pumpRunning(r);l!==void 0&&o.push(n(l?"x_pump_running":"x_pump_stopped")),o.push(n(r.control_entity?"x_pump_control":"x_pump_no_control")),r.control_off_option&&r.control_on_option&&o.push(n("x_pump_modes",{off:r.control_off_option,on:r.control_on_option}));let u=this._control?.advice?.pump_groups[r.id];u?.reason==="manual"?o.push(n("x_padv_manual")):this._control?.switching?this._control.switched?.[r.id]==="off"?o.push(n(u?.action==="off"?"x_padv_by_hand":"x_padv_off")):u?.action==="on"&&o.push(n("x_padv_hand_off")):u?.action&&o.push(n(`x_padv_would_${u.action}`))}else if(t.kind==="buffer"){let r=e.buffers.find(a=>a.id===t.id);if(!r)return;s=r.name,o.push(n("x_buffer",{name:r.name})),this._number(r.mean_entity)!==void 0&&o.push(n("x_buffer_mean",{mean:this._temp(r.mean_entity)}))}else{let r=e.heat_sources.find(u=>u.id===t.id);if(!r)return;s=r.name;let a=this._state(r.status_entity)?.state;o.push(n("x_source",{name:r.name,status:this._sourceActive(r)?n("running"):a??n("unknown")}));let l=r.temperature_entity??r.flow_entity;l&&o.push(n("x_source_temp",{temp:this._temp(l)}))}return{title:s,lines:o}}_presetLabel(e,t){return e&&this._hass?.formatEntityAttributeValue?this._hass.formatEntityAttributeValue(e,"preset_mode",t):t}_renderExplanation(e){let t=this._selection;if(!t||t.kind==="room"||t.kind==="floor")return m;let n=this._explain(e,t);return n?c`
      <div class="explain" role="status">
        <div class="explain-head">
          <strong>${n.title}</strong>
          <button
            class="close"
            aria-label=${this._t("close")}
            @click=${()=>this._selection=void 0}
          >
            ✕
          </button>
        </div>
        ${n.lines.map(s=>c`<p>${s}</p>`)}
      </div>
    `:m}_call(e,t,n){this._hass?.callService?.(e,t,n)}_setTarget(e,t,n,s){let o=Math.round(Math.min(s,Math.max(n,t))*10)/10;this._pendingTarget={entity:e,value:o},window.clearTimeout(this._targetTimer),this._targetTimer=window.setTimeout(()=>{this._call("climate","set_temperature",{entity_id:e,temperature:o}),this._targetTimer=window.setTimeout(()=>this._pendingTarget=void 0,2500)},700)}_renderRoomDialog(e,t){let n=this._selection;if(!n||n.kind!=="room")return m;let s=e.rooms.find(g=>g.id===n.id);if(!s?.climate_entity)return m;if(this._presetEdit?.room===s.id)return this._renderPresetDialog(s);let o=this._t,r=s.climate_entity,a=this._state(r),l=a?.attributes??{},u=s.preset_entities??{},p=!!a&&a.state!=="unavailable"&&a.state!=="unknown",_=a?.state==="off",b=Number(l.target_temp_step)||.5,h=typeof l.min_temp=="number"?l.min_temp:5,v=typeof l.max_temp=="number"?l.max_temp:30,y=(this._pendingTarget?.entity===r?this._pendingTarget.value:void 0)??(typeof l.temperature=="number"?l.temperature:void 0),$=Array.isArray(l.preset_modes)?l.preset_modes.filter(g=>g!=="none"):[],f=Array.isArray(l.hvac_modes)?l.hvac_modes:[],k=["heat","auto","heat_cool"].find(g=>f.includes(g)),z=e.circuits.find(g=>g.id===s.circuit),M=e.floors.find(g=>g.id===s.floor),H=()=>this._selection=void 0,Be=this._explain(e,n)?.lines??[],Le=[z?`${o("circuit")} ${z.name}`:"",M?.name??""].filter(Boolean).join(" \xB7 ");return c`
      <dialog
        class="backdrop"
        aria-label=${s.name}
        @click=${H}
        @cancel=${H}
      >
        <div
          class="sheet"
          @click=${g=>g.stopPropagation()}
          @keydown=${g=>g.key==="Escape"&&H()}
        >
          <div class="sheet-head">
            <div>
              <div class="sheet-title">${s.name}</div>
              <div class="sheet-sub">
                ${z?c`<span class="dot" style="background:${t.get(z.id)}"></span>`:m}${Le}
              </div>
            </div>
            <button class="close" aria-label=${o("close")} @click=${H}>✕</button>
          </div>
          <div class="sheet-now ${l.hvac_action==="heating"?"heating":""}">
            <span class="now-value"
              >${this._format(typeof l.current_temperature=="number"?l.current_temperature:void 0,"")}°</span
            >
            <span class="now-label"
              >${l.hvac_action==="heating"?o("heating"):o(_?"mode_off":"idle")}</span
            >
          </div>
          <div class="stepper">
            <button
              aria-label="−"
              ?disabled=${!p||_||y===void 0||y<=h}
              @click=${()=>this._setTarget(r,(y??h)-b,h,v)}
            >
              −
            </button>
            <div class="stepper-value">
              <span>${_?"\u2013":`${this._format(y,"")}\xB0`}</span>
              <small>${o("target")}</small>
            </div>
            <button
              aria-label="+"
              ?disabled=${!p||_||y===void 0||y>=v}
              @click=${()=>this._setTarget(r,(y??h)+b,h,v)}
            >
              +
            </button>
          </div>
          ${$.length||Object.keys(u).length?c`<div class="choices">
                ${$.map(g=>{let x=this._number(u[g]);return c`<button
                    class="choice ${l.preset_mode===g?"on":""}"
                    ?disabled=${!p||_}
                    @click=${()=>this._call("climate","set_preset_mode",{entity_id:r,preset_mode:g})}
                  >
                    ${this._presetLabel(a,g)}${x===void 0?m:c` <small>${this._format(x,"")}°</small>`}
                  </button>`})}
                ${Object.keys(u).length?c`<button
                      class="choice gear"
                      title=${o("preset_temps")}
                      aria-label=${o("preset_temps")}
                      @click=${()=>this._presetEdit={room:s.id,values:{}}}
                    >
                      ${qt}
                    </button>`:m}
              </div>`:m}
          ${f.includes("off")&&k?c`<button
                class="wide"
                ?disabled=${!p}
                @click=${()=>this._call("climate","set_hvac_mode",{entity_id:r,hvac_mode:_?k:"off"})}
              >
                ${o(_?"room_turn_on":"room_turn_off")}
              </button>`:m}
          <div class="why">
            <div class="why-title">${o("why")}</div>
            ${Be.map(g=>c`<p>${g}</p>`)}
          </div>
          ${this._renderPlan(s)}
          <button
            class="link"
            @click=${()=>{H(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:r},bubbles:!0,composed:!0}))}}
          >
            ${o("open_thermostat")}
          </button>
        </div>
      </dialog>
    `}_renderFloorDialog(e){let t=this._selection;if(!t||t.kind!=="floor")return m;let n=this._t,s=new Set(e.floors.map(f=>f.id)),o=e.floors.find(f=>f.id===t.id),r=e.rooms.filter(f=>f.climate_entity&&(t.id?f.floor===t.id:!f.floor||!s.has(f.floor)));if(!r.length)return m;let a=()=>this._selection=void 0,l=r.map(f=>{let k=this._state(f.climate_entity),z=k?.attributes??{},M=Array.isArray(z.hvac_modes)?z.hvac_modes:[];return{room:f,entity:f.climate_entity,state:k,a:z,available:!!k&&k.state!=="unavailable"&&k.state!=="unknown",off:k?.state==="off",canOff:M.includes("off"),onMode:["heat","auto","heat_cool"].find(H=>M.includes(H)),presets:(Array.isArray(z.preset_modes)?z.preset_modes:[]).filter(H=>H!=="none")}}),u=l.filter(f=>f.available),p=u.filter(f=>!f.off),_=[...new Set(u.flatMap(f=>f.presets))],b=p.filter(f=>f.canOff),h=u.filter(f=>f.off&&f.onMode),v=f=>{let k=p.filter(z=>z.presets.includes(f)).map(z=>z.entity);k.length&&this._call("climate","set_preset_mode",{entity_id:k,preset_mode:f})},w=()=>{for(let f of new Set(h.map(k=>k.onMode)))this._call("climate","set_hvac_mode",{entity_id:h.filter(k=>k.onMode===f).map(k=>k.entity),hvac_mode:f})},y=o?.name??n("other_rooms"),$=r.length===1?n("one_room"):n("n_rooms",{count:String(r.length)});return c`
      <dialog class="backdrop" aria-label=${y} @click=${a} @cancel=${a}>
        <div
          class="sheet"
          @click=${f=>f.stopPropagation()}
          @keydown=${f=>f.key==="Escape"&&a()}
        >
          <div class="sheet-head">
            <div>
              <div class="sheet-title">${y}</div>
              <div class="sheet-sub">${n("floor_all",{count:$})}</div>
            </div>
            <button class="close" aria-label=${n("close")} @click=${a}>✕</button>
          </div>
          ${_.length?c`<div class="choices">
                ${_.map(f=>{let k=p.filter(M=>M.presets.includes(f)),z=k.length>0&&k.every(M=>M.a.preset_mode===f);return c`<button
                    class="choice ${z?"on":""}"
                    ?disabled=${!k.length}
                    @click=${()=>v(f)}
                  >
                    ${this._presetLabel(k[0]?.state??u[0]?.state,f)}
                  </button>`})}
              </div>`:m}
          <div class="sheet-actions">
            <button class="wide" ?disabled=${!b.length} @click=${()=>this._call("climate","set_hvac_mode",{entity_id:b.map(f=>f.entity),hvac_mode:"off"})}>
              ${n("floor_turn_off")}
            </button>
            <button class="wide" ?disabled=${!h.length} @click=${w}>
              ${n("floor_turn_on")}
            </button>
          </div>
          <div class="floor-list">
            ${l.map(f=>c`<div class="floor-row ${f.a.hvac_action==="heating"?"heating":""}">
                  <span class="floor-room">${f.room.name}</span>
                  <span class="floor-temp"
                    >${this._format(typeof f.a.current_temperature=="number"?f.a.current_temperature:void 0,"")}°</span
                  >
                  <span class="floor-state"
                    >${f.available?f.off?n("mode_off"):f.a.preset_mode&&f.a.preset_mode!=="none"?this._presetLabel(f.state,String(f.a.preset_mode)):typeof f.a.temperature=="number"?`${n("target")} ${this._format(f.a.temperature,"")}\xB0`:"":n("unavailable")}</span
                  >
                </div>`)}
          </div>
          <p class="hint">${n("floor_hint")}</p>
        </div>
      </dialog>
    `}_presetRows(e){let t=e.preset_entities??{},n=this._state(e.climate_entity)?.attributes.preset_modes,s=Array.isArray(n)?n:[];return Object.keys(t).sort((o,r)=>{let[a,l]=[s.indexOf(o),s.indexOf(r)];return(a<0?s.length:a)-(l<0?s.length:l)}).map(o=>({preset:o,entity:t[o]}))}async _savePresets(){let e=this._presetEdit;if(!e||e.saving)return;let t=Object.entries(e.values);if(!t.length){this._presetEdit=void 0;return}this._presetEdit={...e,saving:!0,failed:!1};try{await Promise.all(t.map(([n,s])=>this._hass?.callService?.("number","set_value",{entity_id:n,value:s}))),this._presetEdit=void 0}catch{this._presetEdit={...e,saving:!1,failed:!0}}}_renderPresetDialog(e){let t=this._presetEdit,n=this._t,s=this._state(e.climate_entity),o=()=>{t.saving||(this._presetEdit=void 0)},r=Object.keys(t.values).length>0;return c`
      <dialog
        class="backdrop"
        aria-label=${n("preset_temps")}
        @click=${o}
        @cancel=${a=>{a.preventDefault(),o()}}
      >
        <div class="sheet" @click=${a=>a.stopPropagation()}>
          <div class="sheet-head">
            <div>
              <div class="sheet-title">${n("preset_temps")}</div>
              <div class="sheet-sub">${e.name}</div>
            </div>
            <button class="close" aria-label=${n("close")} @click=${o}>✕</button>
          </div>
          <div class="preset-rows">
            ${this._presetRows(e).map(({preset:a,entity:l})=>{let p=this._state(l)?.attributes??{},_=this._number(l),b=Number(p.step)>0?Number(p.step):.5,h=typeof p.min=="number"?p.min:5,v=typeof p.max=="number"?p.max:35,w=t.values[l]??_,y=this._presetLabel(s,a),$=k=>{let z=Math.round(Math.min(v,Math.max(h,k))*10)/10,M={...t.values,[l]:z};z===_&&delete M[l],this._presetEdit={...t,values:M,failed:!1}},f=w===void 0||t.saving;return c`<div class="preset-row ${l in t.values?"changed":""}">
                <span class="preset-name">${y}</span>
                <button
                  aria-label="${y} −"
                  ?disabled=${f||w<=h}
                  @click=${()=>$(w-b)}
                >
                  −
                </button>
                <span class="preset-value">${this._format(w,"")}°</span>
                <button
                  aria-label="${y} +"
                  ?disabled=${f||w>=v}
                  @click=${()=>$(w+b)}
                >
                  +
                </button>
              </div>`})}
          </div>
          <p class="hint">${n("preset_temps_hint")}</p>
          ${t.failed?c`<p class="hint warn">${n("preset_save_failed")}</p>`:m}
          <div class="sheet-actions">
            <button class="wide" ?disabled=${t.saving} @click=${o}>
              ${n("cancel")}
            </button>
            <button
              class="wide primary"
              ?disabled=${!r||t.saving}
              @click=${()=>this._savePresets()}
            >
              ✓ ${n("save")}
            </button>
          </div>
        </div>
      </dialog>
    `}_renderPlan(e){let t=this._control;if(!t)return m;let n=this._t,s=t.rooms[e.id];if(!s&&!t.schedules.length&&!t.rules.length&&!t.stoves?.length)return m;let o=s?De(s.action,n,this._hass,e.climate_entity):"";return c`
      <div class="why">
        <div class="why-title">${n("plan")}</div>
        ${s?c`<p>
                ${n(`plan_${s.source}`,{name:s.name,action:o})}
              </p>
              ${t.enabled||s.source==="window"&&s.applied?m:c`<p>${n("plan_would")}</p>`}`:c`<p>${n("plan_none")}</p>`}
      </div>
    `}_navigate(e){history.pushState(null,"",e),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))}_renderSetup(e){let t=this._t,n=[{key:"source",done:e.heat_sources.length>0,optional:!1},{key:"buffer",done:e.buffers.length>0,optional:!0},{key:"pump",done:(e.pump_groups?.length??0)>0,optional:!0},{key:"circuits",done:e.circuits.length>0,optional:!1},{key:"rooms",done:e.rooms.length>0,optional:!1}],s=n.filter(o=>!o.done&&!o.optional).length;return c`
      <section class="set setup">
        <h3>${t("setup_title")}</h3>
        <p class="hint first">${t(s?"setup_intro":"setup_done")}</p>
        <ol class="steps">
          ${n.map((o,r)=>c`
              <li class=${o.done?"done":""}>
                <span class="step-mark">${o.done?"\u2713":r+1}</span>
                <div>
                  <div class="row-name">
                    ${t(`setup_${o.key}`)}
                    ${o.optional&&!o.done?c`<span class="row-detail">${t("setup_optional")}</span>`:m}
                  </div>
                  <div class="row-detail">${t(`setup_${o.key}_hint`)}</div>
                </div>
              </li>
            `)}
        </ol>
        <button
          class="wide primary"
          @click=${()=>this._navigate("/config/integrations/integration/heizzentrale")}
        >
          ${t("edit_parts")}
        </button>
        <p class="hint">${t("edit_hint")}</p>
      </section>
    `}async _setMode(e,t){await this._call("select","select_option",{entity_id:e.mode_entity,option:t}),window.setTimeout(()=>{this._loadControl()},800)}_renderSettings(e,t){let n=this._t,s=this._state(e.mode_entity),o=Array.isArray(s?.attributes.options)?s.attributes.options:[],r=(h,v,w,y)=>c`
      <li>
        <div class="row-main">
          <span class="row-name"
            >${y?c`<span class="dot" style="background:${y}"></span>`:m}${h}</span
          >
          <span class="row-detail">${v}</span>
        </div>
        ${w.map($=>c`<div class="row-warn">${$}</div>`)}
      </li>
    `,a=(h,v)=>c`
      <section class="set">
        <h3>${h}</h3>
        ${v.length?c`<ul>${v}</ul>`:c`<p class="hint">${n("none_yet")}</p>`}
      </section>
    `,l=h=>h.filter(Boolean).join(" \xB7 "),u=Zt(e.circuits,e.rooms,this._language),p=(h,v)=>{let w=e.floors.find($=>$.id===h.floor),y=[...v||!e.circuits.length?[]:[n("warn_no_circuit")],...w?[]:[n("warn_no_floor")]];return{warnings:y.length,row:r(h.name,l([w?.name,h.window_entities?.length===1&&n("has_window"),(h.window_entities?.length??0)>1&&n("n_windows",{count:String(h.window_entities.length)})]),y)}},_=u.map(h=>{let v=h.circuit,w=h.rooms.map($=>p($,v)),y=v?[...v.flow_entity&&v.return_entity?[]:[n("warn_no_pipe_sensors")],...h.rooms.length?[]:[n("warn_no_rooms")]]:[];return{group:h,rows:w,own:y,notes:y.length+w.reduce(($,f)=>$+f.warnings,0)}}),b=_.filter(h=>h.notes>0).map(h=>h.group.circuit?.id??"");return c`
      <div class="settings">
        ${this._renderSetup(e)}
        <section class="set">
          <h3>${n("set_mode")}</h3>
          <div class="choices">
            ${o.map(h=>c`<button
                  class="choice ${s?.state===h?"on":""}"
                  @click=${()=>{if(h==="active"&&s?.state!=="active"){this._confirmActive=!0;return}this._confirmActive=!1,this._setMode(e,h)}}
                >
                  ${n(`mode_${h}`)}
                </button>`)}
          </div>
          ${this._confirmActive?c`<div class="confirm">
                <p>${n("mode_confirm")}</p>
                <div class="choices">
                  <button
                    class="choice on"
                    @click=${()=>{this._confirmActive=!1,this._setMode(e,"active")}}
                  >
                    ${n("mode_confirm_yes")}
                  </button>
                  <button class="choice" @click=${()=>this._confirmActive=!1}>
                    ${n("cancel")}
                  </button>
                </div>
              </div>`:m}
          <p class="hint">
            ${n(`x_mode_${s?.state==="off"||s?.state==="active"?s.state:"observe"}`)}
          </p>
        </section>
        <section class="set">
          <h3>${n("set_language")}</h3>
          <div class="choices">
            ${["auto","de","en"].map(h=>c`<button
                  class="choice ${(e.language??"auto")===h?"on":""}"
                  @click=${()=>this._setLanguage(e,h)}
                >
                  ${n(`lang_${h}`)}
                </button>`)}
          </div>
          <p class="hint">${n("set_language_hint")}</p>
        </section>
        ${this._control?c`<heizzentrale-control
              .hass=${this._hass}
              .plant=${e}
              .control=${this._control}
              .t=${n}
              .language=${this._language}
              @control-changed=${h=>this._control=h.detail}
            ></heizzentrale-control>`:m}
        ${a(n("set_sources"),e.heat_sources.map(h=>r(h.name,n(`kind_${h.kind}`),h.temperature_entity||h.flow_entity?[]:[n("warn_no_sensor")])))}
        ${a(n("set_buffers"),e.buffers.map(h=>r(h.name,l([h.volume?this._format(h.volume,"l",0):"",n("n_sensors",{count:String(h.sensor_entities.length)})]),h.sensor_entities.length?[]:[n("warn_no_sensor")])))}
        ${a(n("set_pumps"),(e.pump_groups??[]).map(h=>r(h.name,l([n("n_circuits",{count:String(e.circuits.filter(v=>v.pump_group===h.id).length)}),h.control_entity?n("pump_switchable"):""]),[...h.flow_entity?[]:[n("warn_no_sensor")],...h.control_entity?[]:[n("warn_no_control")]])))}
        <section class="set">
          <h3>${n("set_tree")}</h3>
          ${u.length?c`<div class="tree">
                  ${_.map(({group:h,rows:v,own:w,notes:y})=>{let $=h.circuit,f=h.rooms.length,k=$?.id??"",z=this._openGroups?this._openGroups.has(k):y>0;return c`
                      <details class="group" .open=${z}>
                        <summary
                          @click=${M=>{M.preventDefault();let H=new Set(this._openGroups??b);z?H.delete(k):H.add(k),this._openGroups=H}}
                        >
                          <div class="row-main">
                            <span class="row-name"
                              >${$?c`<span
                                    class="dot"
                                    style="background:${t.get($.id)??"transparent"}"
                                  ></span>`:m}${$?$.name:n("no_circuit")}</span
                            >
                            <span class="row-detail"
                              >${l([$&&n(`system_${$.system_type}`),$&&($.valve_entity?n($.valve_type==="no"?"valve_no":"valve_nc"):n("valve_none")),f===1?n("one_room"):n("n_rooms",{count:String(f)}),y===1&&n("one_note"),y>1&&n("n_notes",{count:String(y)})])}</span
                            >
                          </div>
                          <svg class="chevron" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M9 6l6 6-6 6" />
                          </svg>
                        </summary>
                        ${w.map(M=>c`<div class="row-warn own">${M}</div>`)}
                        ${v.length?c`<ul>
                              ${v.map(M=>M.row)}
                            </ul>`:m}
                      </details>
                    `})}
                </div>
                <p class="hint">${n("tree_hint")}</p>`:c`<p class="hint">${n("none_yet")}</p>`}
        </section>
      </div>
    `}};ve.properties={_plants:{state:!0},_error:{state:!0},_selection:{state:!0},_config:{state:!0},_pipes:{state:!0},_view:{state:!0},_pendingTarget:{state:!0},_presetEdit:{state:!0},_control:{state:!0},_edit:{state:!0},_confirmActive:{state:!0},_openGroups:{state:!0},_drag:{state:!0},_sensorPlace:{state:!0},_sensorFilter:{state:!0}},ve.styles=B`
    :host {
      --hz-hot: var(--heizzentrale-hot-color, #f2643d);
      --hz-cold: var(--heizzentrale-cold-color, #3b9dff);
      --hz-ok: var(--heizzentrale-ok-color, #22b07d);
      --hz-card: var(--ha-card-background, var(--card-background-color, #fff));
      --hz-soft: color-mix(in srgb, var(--primary-text-color) 5%, var(--hz-card));
      --hz-edge: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      --hz-warn: var(--warning-color, #ffa600);
      --hz-tile: var(--secondary-background-color, #f3f3f3);
      --hz-muted: var(--secondary-text-color, #727272);
      display: block;
    }
    ha-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    h2 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 600;
      letter-spacing: -0.01em;
    }
    .chips {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .chip {
      font: inherit;
      font-size: 0.8rem;
      color: var(--primary-text-color);
      background: var(--hz-tile);
      border: 0;
      border-radius: 999px;
      padding: 4px 10px;
    }
    button.chip {
      cursor: pointer;
    }
    .chip.mode.active {
      background: color-mix(in srgb, var(--hz-ok, #2e9e5b) 24%, transparent);
    }
    .confirm {
      border: 1px solid var(--hz-warn);
      border-radius: 10px;
      padding: 10px 12px;
      margin-top: 8px;
    }
    .confirm p {
      margin: 0 0 8px;
    }
    .chip.mode.observe {
      background: color-mix(in srgb, var(--hz-warn) 22%, transparent);
    }
    .note {
      color: var(--hz-muted);
      padding: 8px 0;
    }
    .house {
      --hz-line: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
      --hz-wall: 2px;
      position: relative;
      padding: 0 14px;
    }
    .pipes {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
      overflow: visible;
    }
    .pipes path {
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .tube {
      stroke-width: 3;
      opacity: 0.22;
    }
    .tube.active {
      opacity: 0.4;
    }
    .flow {
      stroke-width: 3;
      stroke-dasharray: 1 11;
      animation: hz-flow 0.9s linear infinite;
    }
    @keyframes hz-flow {
      to {
        stroke-dashoffset: -12;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .flow {
        animation: none;
      }
    }
    .roof {
      margin: 0 -14px;
      height: clamp(56px, 14vw, 132px);
      color: var(--hz-line);
    }
    .roof svg {
      width: 100%;
      height: 100%;
      display: block;
      overflow: visible;
    }
    .walls {
      border-left: var(--hz-wall) solid var(--hz-line);
      border-right: var(--hz-wall) solid var(--hz-line);
    }
    .walls:empty {
      display: none;
    }
    .storey {
      padding: 10px 12px calc(12px + var(--hz-lanes, 0) * 4px)
        calc(16px + var(--hz-lanes, 0) * 6px);
      border-top: var(--hz-wall) solid var(--hz-line);
    }
    .walls:not(.underground) > .storey:first-child {
      border-top: 0;
    }
    .ground {
      margin: 0 -14px;
      height: 3px;
      border-radius: 3px;
      background: linear-gradient(
        90deg,
        transparent,
        var(--hz-ok) 6%,
        var(--hz-ok) 94%,
        transparent
      );
    }
    .underground {
      border-bottom: var(--hz-wall) solid var(--hz-line);
      border-radius: 0 0 14px 14px;
      background: repeating-linear-gradient(
        135deg,
        transparent 0 9px,
        color-mix(in srgb, var(--primary-text-color) 4%, transparent) 9px 10px
      );
    }
    .underground > .storey:first-child {
      border-top: 0;
    }
    .floor-name {
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--hz-muted);
      margin-bottom: 8px;
    }
    button.floor-name {
      font-family: inherit;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: none;
      border: 0;
      padding: 0;
      cursor: pointer;
    }
    button.floor-name svg {
      width: 13px;
      height: 13px;
      opacity: 0.7;
    }
    button.floor-name:hover,
    button.floor-name:focus-visible {
      color: var(--primary-text-color);
    }
    .floor-list {
      display: flex;
      flex-direction: column;
      font-size: 0.88rem;
    }
    .floor-row {
      display: flex;
      align-items: baseline;
      gap: 10px;
      padding: 7px 2px;
      border-top: 1px solid var(--hz-edge);
    }
    .floor-room {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .floor-temp {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }
    .floor-row.heating .floor-temp {
      color: var(--hz-hot);
    }
    .floor-state {
      min-width: 5.5em;
      text-align: right;
      color: var(--hz-muted);
    }
    .rooms,
    .parts {
      display: grid;
      column-gap: 12px;
      row-gap: calc(10px + var(--hz-lanes, 0) * 4px);
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    }
    .room,
    .part {
      position: relative;
      z-index: 1;
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 14px;
      cursor: pointer;
      outline: none;
      transition:
        box-shadow 0.15s ease,
        border-color 0.15s ease,
        transform 0.15s ease;
    }
    .room:active,
    .part:active {
      transform: scale(0.98);
    }
    .room:focus-visible,
    .part:focus-visible,
    .selected {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .room {
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-height: 78px;
    }
    .room.heating {
      border-color: color-mix(in srgb, var(--hz-hot) 55%, transparent);
      background: linear-gradient(
        160deg,
        color-mix(in srgb, var(--hz-hot) 20%, var(--hz-card)),
        color-mix(in srgb, var(--hz-hot) 6%, var(--hz-card))
      );
    }
    .room.off {
      opacity: 0.6;
    }
    .room-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4px;
      min-height: 20px;
    }
    .room-name {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      font-size: 0.85rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .icons {
      display: flex;
      gap: 2px;
      flex: none;
    }
    .badge svg {
      width: 18px;
      height: 18px;
      display: block;
    }
    .flame {
      color: var(--hz-hot);
    }
    .window {
      color: var(--hz-cold);
    }
    .room-temp {
      font-size: 1.7rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      line-height: 1.15;
    }
    .unit {
      font-size: 1rem;
      color: var(--hz-muted);
    }
    .room-bottom > :first-child {
      white-space: nowrap;
    }
    .room-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4px;
      font-size: 0.75rem;
      color: var(--hz-muted);
    }
    .preset {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      border-radius: 999px;
      padding: 1px 6px;
      font-size: 0.7rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .parts {
      margin-top: calc(10px + var(--hz-lanes, 0) * 4px);
      row-gap: 18px;
    }
    .plant-room {
      padding-bottom: 20px;
    }
    .part {
      padding: 12px 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      text-align: center;
    }
    .part-name {
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex: none;
    }
    .figure {
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .figure svg {
      height: 56px;
    }
    .tank-values {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 52px;
      font-size: 0.7rem;
      color: var(--hz-muted);
      text-align: left;
    }
    .big {
      font-size: 1.05rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .part .target {
      font-size: 0.75rem;
      color: var(--hz-muted);
    }
    .pair {
      display: flex;
      gap: 8px;
      font-size: 0.75rem;
    }
    .hot {
      color: var(--hz-hot);
    }
    .cold {
      color: var(--hz-cold);
    }
    .sub {
      font-size: 0.75rem;
      color: var(--hz-muted);
      min-height: 1em;
    }
    .status-open {
      color: var(--hz-ok);
    }
    .status-unknown {
      color: var(--hz-warn);
    }
    @media (max-width: 500px) {
      ha-card {
        padding: 12px;
      }
      .house {
        padding: 0 8px;
      }
      .roof,
      .ground {
        margin: 0 -8px;
      }
      .storey {
        padding-right: 8px;
        padding-left: calc(12px + var(--hz-lanes, 0) * 6px);
      }
      .rooms,
      .parts {
        grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      }
      .room {
        padding: 8px;
      }
    }
    .chip.icon {
      display: inline-flex;
      align-items: center;
      padding: 4px 8px;
    }
    .chip.icon svg {
      width: 16px;
      height: 16px;
    }
    .chip.icon.on {
      background: color-mix(in srgb, var(--primary-color) 22%, transparent);
    }
    .backdrop {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      max-width: none;
      max-height: none;
      margin: 0;
      border: 0;
      box-sizing: border-box;
      color: inherit;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      animation: hz-fade 0.15s ease;
    }
    .backdrop:not([open]) {
      display: none;
    }
    .backdrop::backdrop {
      background: transparent;
    }
    .sheet {
      width: min(380px, 100%);
      max-height: 100%;
      overflow: auto;
      box-sizing: border-box;
      /* Solid on purpose: card backgrounds of some themes are see-through. */
      background: color-mix(
        in srgb,
        var(--primary-text-color) 7%,
        var(--primary-background-color, #fff)
      );
      color: var(--primary-text-color);
      border-radius: 22px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35);
      animation: hz-rise 0.2s ease;
    }
    @keyframes hz-fade {
      from {
        opacity: 0;
      }
    }
    @keyframes hz-rise {
      from {
        transform: translateY(14px);
        opacity: 0;
      }
    }
    @media (max-width: 500px) {
      .backdrop {
        align-items: flex-end;
        padding: 0;
      }
      .sheet {
        width: 100%;
        border-radius: 22px 22px 0 0;
        padding-bottom: calc(18px + env(safe-area-inset-bottom, 0px));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .backdrop,
      .sheet {
        animation: none;
      }
    }
    .sheet-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
    }
    .sheet-title {
      font-size: 1.2rem;
      font-weight: 600;
    }
    .sheet-sub {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      color: var(--hz-muted);
      min-height: 1.1em;
    }
    .sheet-now {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }
    .now-value {
      font-size: 3rem;
      font-weight: 600;
      letter-spacing: -0.03em;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .now-label {
      color: var(--hz-muted);
      font-size: 0.9rem;
    }
    .sheet-now.heating .now-label {
      color: var(--hz-hot);
    }
    .stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 18px;
      padding: 8px;
    }
    .stepper button {
      font: inherit;
      font-size: 1.6rem;
      line-height: 1;
      width: 52px;
      height: 52px;
      border-radius: 14px;
      border: 0;
      cursor: pointer;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }
    .stepper-value {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .stepper-value span {
      font-size: 1.7rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .stepper-value small {
      color: var(--hz-muted);
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .would {
      margin-top: 4px;
      font-size: 0.7rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--hz-warn) 24%, transparent);
    }
    .extras {
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px solid var(--hz-edge);
      font-size: 0.75rem;
      color: var(--hz-muted);
      width: 100%;
    }
    .extra,
    .extra-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .extra-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .extra span:last-child {
      color: var(--primary-text-color);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .edit-note {
      margin: 0 0 10px;
      font-size: 0.85rem;
      color: var(--hz-muted);
    }
    .grip {
      touch-action: none;
      cursor: grab;
      font-size: 1.1rem;
      line-height: 1;
      padding: 4px 6px;
      margin: -4px -4px -4px 0;
      color: var(--hz-muted);
    }
    .room.editing {
      cursor: grab;
      user-select: none;
      border-style: dashed;
    }
    .room.dragging {
      cursor: grabbing;
      pointer-events: none;
      z-index: 5;
      opacity: 0.9;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
    }
    .room.drop-before {
      box-shadow: -4px 0 0 var(--primary-color);
    }
    .room.drop-after {
      box-shadow: 4px 0 0 var(--primary-color);
    }
    .storey.drop {
      background: color-mix(in srgb, var(--primary-color) 9%, transparent);
    }
    .drop-hint {
      font-size: 0.8rem;
      color: var(--hz-muted);
      border: 1px dashed var(--hz-edge);
      border-radius: 14px;
      padding: 18px 14px;
    }
    .edit-row {
      display: flex;
      gap: 4px;
      margin-top: 8px;
    }
    .edit-row button,
    .edit-add {
      font: inherit;
      font-size: 0.72rem;
      color: var(--primary-text-color);
      background: var(--hz-card);
      border: 1px solid var(--hz-edge);
      border-radius: 8px;
      padding: 5px 7px;
      cursor: pointer;
      white-space: nowrap;
    }
    .edit-row {
      flex-wrap: wrap;
    }
    .edit-row button {
      flex: 1;
    }
    .edit-row .grow {
      flex: 1 0 100%;
      order: 2;
    }
    .edit-add {
      margin-top: 8px;
    }
    .sheet .field {
      font: inherit;
      font-size: 0.9rem;
      color: var(--primary-text-color);
      background: var(--hz-card);
      border: 1px solid var(--hz-edge);
      border-radius: 10px;
      padding: 9px 10px;
      width: 100%;
      box-sizing: border-box;
    }
    .chip.on {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
    }
    .stove-tile {
      cursor: default;
    }
    .stove {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-top: 6px;
      padding-top: 6px;
      border-top: 1px solid var(--hz-edge);
      font-size: 0.75rem;
      color: var(--hz-muted);
    }
    .stove svg {
      width: 13px;
      height: 13px;
      flex: none;
      opacity: 0.5;
    }
    .stove.burning {
      color: var(--hz-hot);
      font-weight: 600;
    }
    .stove.burning svg {
      opacity: 1;
    }
    .stove-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .choices {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .choice {
      font: inherit;
      font-size: 0.85rem;
      color: var(--primary-text-color);
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 999px;
      padding: 7px 14px;
      cursor: pointer;
    }
    .choice small {
      font-size: inherit;
      opacity: 0.65;
      font-variant-numeric: tabular-nums;
    }
    .choice.gear {
      display: inline-flex;
      align-items: center;
      padding: 7px 9px;
      color: var(--hz-muted);
    }
    .choice.gear svg {
      width: 16px;
      height: 16px;
    }
    .preset-rows {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .preset-row {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 16px;
      padding: 6px 6px 6px 14px;
    }
    .preset-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .preset-value {
      min-width: 3.6em;
      text-align: center;
      font-size: 1.2rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .preset-row.changed .preset-value {
      color: var(--primary-color);
    }
    .preset-row button {
      font: inherit;
      font-size: 1.4rem;
      line-height: 1;
      width: 44px;
      height: 44px;
      border-radius: 12px;
      border: 0;
      cursor: pointer;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }
    .sheet-actions {
      display: flex;
      gap: 8px;
    }
    .sheet > .hint {
      margin: 0;
    }
    .sheet > .hint.warn {
      color: var(--error-color, #db4437);
    }
    .choice.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .wide {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 14px;
      padding: 11px;
      cursor: pointer;
      width: 100%;
    }
    .wide.primary {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-weight: 600;
    }
    .why {
      font-size: 0.88rem;
      line-height: 1.45;
    }
    .why p {
      margin: 4px 0 0;
    }
    .why-title {
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--hz-muted);
    }
    .link {
      font: inherit;
      font-size: 0.85rem;
      background: none;
      border: 0;
      padding: 0;
      color: var(--primary-color);
      cursor: pointer;
      align-self: flex-start;
    }
    .settings {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .set h3 {
      margin: 0 0 8px;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--hz-muted);
    }
    .set ul {
      list-style: none;
      margin: 0;
      padding: 0;
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 14px;
    }
    .set li {
      padding: 10px 12px;
    }
    .set li + li {
      border-top: 1px solid var(--hz-edge);
    }
    .tree {
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
      border-radius: 14px;
      overflow: hidden;
    }
    .group + .group {
      border-top: 1px solid var(--hz-edge);
    }
    .group summary {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      cursor: pointer;
      list-style: none;
    }
    .group summary::-webkit-details-marker {
      display: none;
    }
    .group summary:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .group summary .row-main {
      flex: 1;
      min-width: 0;
    }
    .chevron {
      width: 18px;
      height: 18px;
      flex: none;
      fill: none;
      stroke: var(--hz-muted);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: transform 0.15s ease;
    }
    .group[open] .chevron {
      transform: rotate(90deg);
    }
    .row-warn.own {
      margin: -4px 12px 10px;
    }
    .group ul {
      background: none;
      border: 0;
      border-top: 1px solid var(--hz-edge);
      border-radius: 0;
      padding-left: 14px;
    }
    @media (prefers-reduced-motion: reduce) {
      .chevron {
        transition: none;
      }
    }
    .row-main {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      flex-wrap: wrap;
    }
    .row-name {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 500;
    }
    .row-detail {
      font-size: 0.8rem;
      color: var(--hz-muted);
    }
    .row-warn {
      margin-top: 4px;
      font-size: 0.8rem;
      color: color-mix(in srgb, var(--hz-warn) 75%, var(--primary-text-color));
    }
    .steps {
      list-style: none;
      margin: 10px 0 12px;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .steps li {
      display: flex;
      gap: 10px;
      align-items: flex-start;
    }
    .steps .row-name {
      gap: 8px;
      flex-wrap: wrap;
    }
    .step-mark {
      flex: none;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 600;
      background: var(--hz-soft);
      border: 1px solid var(--hz-edge);
    }
    .done .step-mark {
      background: var(--hz-ok);
      border-color: var(--hz-ok);
      color: #fff;
    }
    .hint.first {
      margin-top: 0;
    }
    .hint {
      margin: 8px 0 0;
      font-size: 0.82rem;
      line-height: 1.4;
      color: var(--hz-muted);
    }
    .explain {
      background: var(--hz-tile);
      border-radius: 14px;
      padding: 12px 14px;
      font-size: 0.9rem;
      line-height: 1.45;
    }
    .explain p {
      margin: 6px 0 0;
    }
    .explain-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .close {
      font: inherit;
      background: none;
      border: 0;
      color: var(--hz-muted);
      cursor: pointer;
      padding: 4px 8px;
    }
  `;var ut=O`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 3.5-1.5 5-2.5 7C8.4 11 9 12.5 9 12.5S7 12 6.6 9.8C4.9 11.600 4 13.700 4 15.500 4 19.100 7.600 22 12 22s8-2.900 8-6.500C20 10.500 14.500 8 12 2z"/></svg>`,qt=O`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.800 2.800l-.1-.1a1.700 1.700 0 0 0-1.800-.3 1.700 1.700 0 0 0-1 1.500V21a2 2 0 1 1-4 0v-.1a1.700 1.700 0 0 0-1.100-1.500 1.700 1.700 0 0 0-1.800.3l-.1.1a2 2 0 1 1-2.800-2.800l.1-.1a1.700 1.700 0 0 0 .3-1.800 1.700 1.700 0 0 0-1.500-1H3a2 2 0 1 1 0-4h.1a1.700 1.700 0 0 0 1.500-1.100 1.700 1.700 0 0 0-.3-1.800l-.1-.1a2 2 0 1 1 2.800-2.800l.1.1a1.700 1.700 0 0 0 1.800.3h.1a1.700 1.700 0 0 0 1-1.500V3a2 2 0 1 1 4 0v.1a1.700 1.700 0 0 0 1 1.500 1.700 1.700 0 0 0 1.800-.3l.1-.1a2 2 0 1 1 2.800 2.800l-.1.1a1.700 1.700 0 0 0-.3 1.800v.1a1.700 1.700 0 0 0 1.500 1H21a2 2 0 1 1 0 4h-.1a1.700 1.700 0 0 0-1.500 1z"/></svg>`,zn=O`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>`,Sn=O`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.500 6.500l4 4"/></svg>`,En=O`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.500"/><path d="M5.500 10v10h13V10"/></svg>`,An=O`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16"/></svg>`,Tn=O`<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
    <path vector-effect="non-scaling-stroke" d="M0 20 L50 1 L100 20 Z"/>
    <path vector-effect="non-scaling-stroke" d="M72 9.360 V3 H78 V11.620"/>
  </g>
</svg>`;function Mn(d){let i=d?"var(--hz-ok)":"currentColor",e=d?"1":"0.4";return O`<svg viewBox="0 0 56 56" aria-hidden="true">
    <path d="M4 28 H14 M42 28 H52" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity="0.4"/>
    <circle cx="28" cy="28" r="14" fill="none" stroke=${i} stroke-width="2.5" opacity=${e}/>
    <path d="M22 19.500 L38 28 L22 36.500 Z" fill=${d?i:"none"} stroke=${i} stroke-width="2.5" stroke-linejoin="round" opacity=${e}/>
  </svg>`}function Cn(d){return O`<svg viewBox="0 0 44 56" aria-hidden="true">
    <rect x="4" y="3" width="36" height="50" rx="5" fill="none" stroke="currentColor" stroke-width="2" opacity="0.55"/>
    <rect x="11" y="9" width="22" height="7" rx="2" fill="currentColor" opacity="0.25"/>
    <path transform="translate(10 22)" d="M12 2c1 3.5-1.500 5-2.500 7C8.400 11 9 12.500 9 12.500S7 12 6.600 9.800C4.900 11.600 4 13.700 4 15.500 4 19.100 7.600 22 12 22s8-2.900 8-6.500C20 10.500 14.500 8 12 2z"
      fill=${d?"var(--hz-hot)":"currentColor"} opacity=${d?"1":"0.25"}/>
  </svg>`}function Pn(d){return d===void 0?"var(--divider-color, #ccc)":`color-mix(in srgb, var(--hz-hot) ${(Math.max(0,Math.min(1,(d-25)/50))*100).toFixed(0)}%, var(--hz-cold))`}function Rn(d){let i=d.length?d:[void 0],e=44/i.length;return O`<svg viewBox="0 0 32 56" aria-hidden="true">
    <defs><clipPath id="hz-tank"><rect x="4" y="6" width="24" height="44" rx="9"/></clipPath></defs>
    <g clip-path="url(#hz-tank)">
      ${i.map((t,n)=>O`<rect x="4" y=${6+n*e} width="24" height=${e+.5} fill=${Pn(t)}/>`)}
    </g>
    <rect x="4" y="6" width="24" height="44" rx="9" fill="none" stroke="currentColor" stroke-width="2" opacity="0.55"/>
  </svg>`}function Hn(d){let i=d==="open"?"var(--hz-ok)":d==="unknown"?"var(--hz-warn)":"currentColor",e=d==="closed"?"0.35":"1";return O`<svg viewBox="0 0 56 56" aria-hidden="true">
    <path d="M6 22 L28 34 L6 46 Z M50 22 L28 34 L50 46 Z" fill=${d==="open"?i:"none"}
      stroke=${i} stroke-width="2.5" stroke-linejoin="round" opacity=${e}/>
    <path d="M28 34 V16 M19 16 H37" stroke=${i} stroke-width="2.5" stroke-linecap="round" opacity=${e}/>
    ${d==="closed"?O`<path d="M14 48 L42 20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`:m}
  </svg>`}var be=class extends D{constructor(){super(...arguments);this.narrow=!1}set hass(e){this._hass=e;let t=this.renderRoot?.querySelector("heizzentrale-house-card");t&&(t.hass=e);let n=this.renderRoot?.querySelector("ha-menu-button");n&&(n.hass=e)}firstUpdated(){this.renderRoot.querySelector("heizzentrale-house-card").setConfig({}),this._hass&&(this.hass=this._hass)}render(){return c`
      <div class="bar">
        <ha-menu-button .narrow=${this.narrow}></ha-menu-button>
      </div>
      <main><heizzentrale-house-card></heizzentrale-house-card></main>
    `}};be.properties={narrow:{type:Boolean,reflect:!0}},be.styles=B`
    :host {
      display: block;
      min-height: 100vh;
      box-sizing: border-box;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
    }
    .bar {
      height: 0;
      position: relative;
      z-index: 2;
    }
    ha-menu-button {
      position: absolute;
      top: 4px;
      left: 4px;
    }
    main {
      max-width: 1100px;
      margin: 0 auto;
      padding: 16px;
    }
    :host([narrow]) main {
      padding: 52px 8px 8px;
    }
  `;var we=class extends D{constructor(){super(...arguments);this._config={}}setConfig(e){this._config={...e}}set hass(e){this._hass=e,this._plants||(this._plants=[],e.callWS({type:"heizzentrale/plants"}).then(t=>this._plants=t.plants).catch(()=>{}))}_change(e,t){let n={...this._config};t?n[e]=t:delete n[e],this._config=n,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:n},bubbles:!0,composed:!0}))}render(){let e=et(this._hass?.locale?.language??this._hass?.language);return c`
      <label>
        ${e("editor_plant")}
        <select
          @change=${t=>this._change("entry_id",t.target.value)}
        >
          <option value="" ?selected=${!this._config.entry_id}>
            ${e("editor_first")}
          </option>
          ${(this._plants??[]).map(t=>c`<option
                value=${t.entry_id}
                ?selected=${t.entry_id===this._config.entry_id}
              >
                ${t.name}
              </option>`)}
        </select>
      </label>
      <label>
        ${e("editor_title")}
        <input
          type="text"
          .value=${this._config.title??""}
          @input=${t=>this._change("title",t.target.value)}
        />
      </label>
    `}};we.properties={_config:{state:!0},_plants:{state:!0}},we.styles=B`
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    select,
    input {
      font: inherit;
      padding: 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
  `;customElements.get("heizzentrale-house-card")||(customElements.define("heizzentrale-house-card",ve),customElements.define("heizzentrale-house-card-editor",we),customElements.define("heizzentrale-panel",be),(window.customCards??=[]).push({type:"heizzentrale-house-card",name:"Heizzentrale",description:"House view: rooms per floor, heat source, buffer and circuits.",preview:!1}));
