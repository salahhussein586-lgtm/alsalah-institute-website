const t={tiktok:"TikTok Bio",ig:"Instagram Bio",instagram:"Instagram Bio",fb:"Facebook",facebook:"Facebook",yt:"YouTube",youtube:"YouTube",wa:"WhatsApp"};try{const s=new URLSearchParams(location.search),e=s.get("src"),o=s.get("code");e&&sessionStorage.setItem("als_src",t[e.toLowerCase()]||e.slice(0,40)),o&&sessionStorage.setItem("als_code",o.slice(0,20))}catch{}function a(){try{const s=sessionStorage.getItem("als_src"),e=sessionStorage.getItem("als_code");return(s?`
[Source: ${s}]`:"")+(e?`
[Referral: ${e}]`:"")}catch{return""}}export{a as s};
