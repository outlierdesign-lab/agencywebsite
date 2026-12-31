// Enable only after Unsplash has approved this application's intended use.
// Set an approved public Access Key here. Never add the secret key.
// For production, a controlled server proxy can preserve limits and abuse controls.
const ACCESS_KEY='';
export const configured=Boolean(ACCESS_KEY);
const headers=()=>({Authorization:'Client-ID '+ACCESS_KEY,'Accept-Version':'v1'});
export async function searchUnsplash(query){
 if(!configured)return [];
 const response=await fetch('https://api.unsplash.com/search/photos?per_page=18&query='+encodeURIComponent(query),{headers:headers()});
 if(!response.ok)throw new Error('Search unavailable');
 const data=await response.json();
 return data.results.map(p=>({id:p.id,type:'unsplash',src:p.urls.regular,label:p.alt_description||'Unsplash photo',author:p.user.name,authorUrl:p.user.links.html+'?utm_source=vision_board&utm_medium=referral',downloadLocation:p.links.download_location}));
}
export async function trackSelection(p){if(configured&&p.downloadLocation){const r=await fetch(p.downloadLocation,{headers:headers()});if(!r.ok)throw Error('Tracking failed')}}
