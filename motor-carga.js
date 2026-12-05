/* The Godot loader sees a normal WASM response; the repository stores two
   smaller payloads so GitHub's browser uploader can accept every file. */
(()=>{
 'use strict';
 const root=new URL('.',document.baseURI);
 const fetchOriginal=window.fetch.bind(window);
 const logical=new URL('index.wasm',root).href;
 window.fetch=(input,init)=>{
  let url;
  try {url=new URL(input instanceof Request?input.url:input,root).href;} catch(_){return fetchOriginal(input,init);}
  if(url!==logical)return fetchOriginal(input,init);
  const signal=init?.signal ?? (input instanceof Request?input.signal:undefined);
  const stream=new ReadableStream({
   async start(controller){
    try{
     for(let i=1;i<=2;i++){
      const response=await fetchOriginal(new URL('motor-'+i+'.bin',root),{signal});
      if(!response.ok||!response.body)throw Error('No se pudo cargar el archivo del motor '+i);
      const reader=response.body.getReader();
      try{
       for(;;){const {done,value}=await reader.read();if(done)break;controller.enqueue(value);}
      } finally {reader.releaseLock();}
     }
     controller.close();
    }catch(error){controller.error(error);}
   }
  });
  return Promise.resolve(new Response(stream,{headers:{'Content-Type':'application/wasm','Content-Length':'39514754'}}));
 };
})();
