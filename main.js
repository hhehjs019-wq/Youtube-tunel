import { YOUTUBE_API_KEY } from "./config.js";

function log(msg){ document.getElementById("log").textContent += msg + "\n"; }

async function fetchStats(videoId){
  const url = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${videoId}&key=${YOUTUBE_API_KEY}`;
  const r = await fetch(url);
  const j = await r.json();
  return j.items[0].statistics;
}

function store(data){
  let old = JSON.parse(localStorage.getItem("stats") || "[]");
  old.push({ time: Date.now(), ...data });
  localStorage.setItem("stats", JSON.stringify(old));
}

export async function startTracking(){
  const videoId = document.getElementById("videoId").value.trim();
  if(!videoId){ alert("Enter Video ID"); return; }

  async function tick(){
    const s = await fetchStats(videoId);
    log(JSON.stringify(s));
    store(s);
  }

  tick();
  setInterval(tick, 5*60*1000);
}

window.startTracking = startTracking;
