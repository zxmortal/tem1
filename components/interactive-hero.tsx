'use client';

import Image from 'next/image';
import Link from 'next/link';
import {KeyboardEvent, PointerEvent, useRef} from 'react';

const objects=[
  {id:'xx',src:'/images/hero-objects/xx.png',alt:'Decorative amber candle',className:'hero-object-one',size:360},
  {id:'xy',src:'/images/hero-objects/xy.png',alt:'Decorative lit candle',className:'hero-object-two',size:310},
  {id:'yx',src:'/images/hero-objects/yx.png',alt:'Decorative floral arrangement',className:'hero-object-three',size:260},
];
type DragState={pointerId:number;startX:number;startY:number;left:number;top:number}|null;

export function InteractiveHero(){
  const stageRef=useRef<HTMLDivElement>(null);const dragRef=useRef<DragState>(null);
  function keepInside(element:HTMLElement,left:number,top:number){const stage=stageRef.current;if(!stage)return {left,top};return {left:Math.max(0,Math.min(left,stage.clientWidth-element.offsetWidth)),top:Math.max(0,Math.min(top,stage.clientHeight-element.offsetHeight))};}
  function startDrag(event:PointerEvent<HTMLDivElement>){const element=event.currentTarget;dragRef.current={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,left:element.offsetLeft,top:element.offsetTop};element.setPointerCapture(event.pointerId);element.dataset.dragging='true';element.style.zIndex='30';}
  function moveDrag(event:PointerEvent<HTMLDivElement>){const drag=dragRef.current;if(!drag||drag.pointerId!==event.pointerId)return;const element=event.currentTarget;const next=keepInside(element,drag.left+event.clientX-drag.startX,drag.top+event.clientY-drag.startY);element.style.left=`${next.left}px`;element.style.top=`${next.top}px`;}
  function endDrag(event:PointerEvent<HTMLDivElement>){if(dragRef.current?.pointerId!==event.pointerId)return;dragRef.current=null;event.currentTarget.dataset.dragging='false';event.currentTarget.style.zIndex='5';}
  function moveWithKeyboard(event:KeyboardEvent<HTMLDivElement>){const directions:Record<string,[number,number]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};const direction=directions[event.key];if(!direction)return;event.preventDefault();const element=event.currentTarget;const amount=event.shiftKey?20:8;const next=keepInside(element,element.offsetLeft+direction[0]*amount,element.offsetTop+direction[1]*amount);element.style.left=`${next.left}px`;element.style.top=`${next.top}px`;}
  return <section className="container py-5" aria-labelledby="interactive-hero-title"><div ref={stageRef} className="interactive-hero relative isolate min-h-[620px] overflow-hidden rounded-[2rem] shadow-soft md:min-h-[660px]">
    <div className="relative z-20 max-w-[650px] px-6 pb-12 pt-14 sm:px-10 md:px-14 md:pt-24 lg:px-20"><p className="text-xs font-semibold uppercase tracking-[.24em] text-[#e4b783]">An interactive scent study</p><h1 id="interactive-hero-title" className="mt-4 max-w-[620px] font-serif text-5xl leading-[.96] text-[#fff7ed] sm:text-6xl lg:text-7xl">Set the room in motion.</h1><p className="mt-6 max-w-lg text-base leading-7 text-[#ead8c7] sm:text-lg">Arrange candlelight, flowers, fragrance, and glow to shape your own quiet composition.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/shop?category=Candles" className="btn bg-[#efc596] text-[#21150f] hover:bg-white">Shop Candles</Link><Link href="/scent-finder" className="btn border border-white/40 bg-white/10 text-white hover:bg-white/20">Find Your Scent</Link></div><p className="mt-5 text-xs text-[#cdb6a4]">Drag the floating objects, or focus one and use the arrow keys.</p></div>
    {objects.map(object=><div key={object.id} className={`movable-hero-object ${object.className}`} role="group" tabIndex={0} aria-label={`Move ${object.alt}. Use arrow keys or drag.`} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onKeyDown={moveWithKeyboard}><div className="hero-object-float"><Image src={object.src} alt={object.alt} width={object.size} height={object.size} draggable={false} className="hero-object-image"/></div></div>)}
  </div></section>;
}
