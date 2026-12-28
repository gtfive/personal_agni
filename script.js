// Paste your Supabase project URL and anon/publishable key below.
// Never use the Supabase service_role key in browser code.
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";
const SOCIAL_LINKS = { Facebook:"", Instagram:"", YouTube:"", LinkedIn:"", GitHub:"" };

document.querySelector("#year").textContent = new Date().getFullYear();
const nav = document.querySelector("#nav");
document.querySelector("#menuBtn").addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const socialBox=document.querySelector("#socials");
Object.entries(SOCIAL_LINKS).filter(([,url])=>/^https:\/\//i.test(url)).forEach(([name,url])=>{const a=document.createElement("a");a.href=url;a.textContent=name;a.target="_blank";a.rel="noopener noreferrer";socialBox.append(a)});
if(!socialBox.children.length){const hint=document.createElement("span");hint.className="muted";hint.textContent="Social links will appear here when configured.";socialBox.append(hint)}
const grid=document.querySelector("#projectGrid");
const configured=SUPABASE_URL.startsWith("https://")&&!SUPABASE_URL.includes("YOUR_")&&SUPABASE_ANON_KEY.length>20&&!SUPABASE_ANON_KEY.includes("YOUR_");
if(configured){
  import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm").then(async({createClient})=>{
    const db=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
    const {data,error}=await db.from("projects").select("id,title,description,image_url,project_url").eq("is_published",true).order("created_at",{ascending:false});
    if(error)throw error;grid.replaceChildren();
    if(!data.length){grid.textContent="No projects published yet."}
    data.forEach(p=>{const card=document.createElement("article");card.className="project";if(p.image_url){const img=document.createElement("img");img.src=p.image_url;img.alt=p.title;card.append(img)}const body=document.createElement("div");body.className="project-body";const h=document.createElement("h3");h.textContent=p.title;const d=document.createElement("p");d.textContent=p.description;body.append(h,d);if(p.project_url){const a=document.createElement("a");a.href=p.project_url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="View project ↗";body.append(a)}card.append(body);grid.append(card)})
  }).catch(err=>{console.error(err);grid.textContent="Unable to load projects. Check Supabase configuration."});
}