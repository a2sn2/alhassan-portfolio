/** Owner-authorized deterministic derivatives. Approved originals are never overwritten. */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
const manifest=JSON.parse(await fs.readFile('docs/brand-assets/manifest.json','utf8'));
const ids=['ahd','jaib','schools','sanaa','stc','cyber','aiapproach','elite','intern','nastatee','github','water'];
const output='public/brands/transparent';
await fs.mkdir(output,{recursive:true});
const records=[];
for(const id of ids){
 const original=manifest.assets.find(a=>a.id===id),source=await fs.readFile(original.file);
 if(sha(source)!==original.sha256)throw Error('Original source changed: '+id);
 const crop=original.displayViewport;
 let png;
 if(crop){const [, ,w,h]=crop.viewBox.split(' ').map(Number),mime=original.file.endsWith('.jpg')?'image/jpeg':'image/png';const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${crop.viewBox}"><image href="data:${mime};base64,${source.toString('base64')}" width="${crop.width}" height="${crop.height}" transform="${crop.transform||''}"/></svg>`);png=await sharp(svg).png().toBuffer();}
 else png=await sharp(source).png().toBuffer();
 let {data,info}=await sharp(png).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 let removal='white matte; original colored interiors retained; anti-aliased edge unmatting';
 if(id==='water'){
  let x0=info.width,y0=info.height,x1=0,y1=0;
  for(let p=0;p<data.length;p+=4){if(data[p+3]>0&&Math.max(data[p],data[p+1],data[p+2])-Math.min(data[p],data[p+1],data[p+2])>35){const x=p/4%info.width,y=Math.floor(p/4/info.width);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}}
  const pad=4,left=Math.max(0,x0-pad),top=Math.max(0,y0-pad);png=await sharp(png).extract({left,top,width:Math.min(info.width-left,x1-x0+1+2*pad),height:Math.min(info.height-top,y1-y0+1+2*pad)}).png().toBuffer();({data,info}=await sharp(png).ensureAlpha().raw().toBuffer({resolveWithObject:true}));removal='Existing transparent colored water pictogram isolated from accompanying white wordmark';
 } else if(id==='cyber'){
  const background=await sharp(data,{raw:info}).median(15).raw().toBuffer();
  for(let p=0;p<data.length;p+=4){const contrast=Math.max(background[p]-data[p],background[p+1]-data[p+1],background[p+2]-data[p+2]);data[p+3]=Math.round(255*Math.max(0,Math.min(1,(contrast-3)/12)));}
  const seen=new Uint8Array(info.width*info.height),keep=new Uint8Array(seen.length);
  for(let i=0;i<seen.length;i++){if(seen[i]||data[i*4+3]<80)continue;const component=[],queue=[i];seen[i]=1;for(let n=0;n<queue.length;n++){const q=queue[n];component.push(q);const x=q%info.width,y=Math.floor(q/info.width);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy,z=yy*info.width+xx;if(xx>=0&&yy>=0&&xx<info.width&&yy<info.height&&!seen[z]&&data[z*4+3]>=80){seen[z]=1;queue.push(z);}}}if(component.length>=8)for(const q of component)keep[q]=1;}
  for(let i=0;i<keep.length;i++){if(keep[i])continue;let near=false;const x=i%info.width,y=Math.floor(i/info.width);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<info.width&&yy<info.height&&keep[yy*info.width+xx])near=true;}if(!near)data[i*4+3]=0;}
  removal='Locally estimated blue photographic matte (median 15); original shield/brain RGB retained';
 }else if(id==='intern'){
  const bg=[data[0],data[1],data[2]];
  for(let p=0;p<data.length;p+=4){const distance=Math.max(...bg.map((c,k)=>Math.abs(data[p+k]-c)));if(distance<16)data[p+3]=0;else if(distance<40)data[p+3]=Math.round((distance-16)/24*255);}
  removal='Dark navy certificate canvas removed; pink brand disk and white human pictogram retained';
 }else{
  const originalPixels=Buffer.from(data),background=new Uint8Array(info.width*info.height);
  for(let i=0;i<background.length;i++){const p=i*4,min=Math.min(...data.subarray(p,p+3)),max=Math.max(...data.subarray(p,p+3));if(min>=245&&max-min<=5){background[i]=1;data[p+3]=0;}}
  for(let i=0;i<background.length;i++){if(background[i])continue;const x=i%info.width,y=Math.floor(i/info.width),p=i*4,obs=[...originalPixels.subarray(p,p+3)],d=255-Math.min(...obs);let near=false;
   for(let dy=-2;dy<=2&&!near;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<info.width&&yy<info.height&&background[yy*info.width+xx]){near=true;break;}}
   if(!near)continue;let best=null,score=Infinity;
   for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=info.width||yy>=info.height)continue;const q=(yy*info.width+xx)*4,fg=[...originalPixels.subarray(q,q+3)];if(255-Math.min(...fg)<Math.max(75,d+12))continue;const v=fg.map(c=>255-c),z=obs.map(c=>255-c),alpha=z.reduce((n,c,k)=>n+c*v[k],0)/v.reduce((n,c)=>n+c*c,0);if(alpha<=0||alpha>=1)continue;const error=z.reduce((n,c,k)=>n+(c-alpha*v[k])**2,0);const rank=dx*dx+dy*dy+error*.2;if(rank<score){score=rank;best={fg,alpha};}}
   if(best){const a=best.alpha;for(let k=0;k<3;k++)data[p+k]=Math.max(0,Math.min(255,Math.round((obs[k]-255*(1-a))/a)));data[p+3]=Math.round(originalPixels[p+3]*a);}else if(d<45)data[p+3]=0;
  }
 }
 const result=await sharp(data,{raw:{width:info.width,height:info.height,channels:4}}).png().toBuffer();
 const file=path.join(output,id+'.png').replaceAll('\\','/');await fs.writeFile(file,result);
 records.push({id,file,source:original.file,sourceSHA256:sha(source),sha256:sha(result),width:info.width,height:info.height,method:removal,bytes:result.length});
}
await fs.writeFile('docs/brand-assets/transparent-derivatives.json',JSON.stringify({authorization:'Owner explicitly selected programmatic background removal with original source preservation.',originalManifest:'docs/brand-assets/manifest.json',assets:records},null,2)+'\n');
console.log(JSON.stringify(records.map(r=>({id:r.id,width:r.width,height:r.height,bytes:r.bytes})),null,2));
