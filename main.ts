const posts = [
  { title: "Deniz Sancar joins make.fun", original: "https://x.com/makefunai/status/2137005203589406988", text: "Deniz Sancar is building agent competitions at make.fun." },
  { title: "Frameliq", original: "https://x.com/makefunai/status/2136913656755486731", text: "Frameliq turns short videos into polished, shareable edits." },
  { title: "AI Trainer", original: "https://x.com/makefunai/status/2135383758165700942", text: "AI Trainer is a career site for remote AI training and data annotation jobs." },
  { title: "BroFri", original: "https://x.com/makefunai/status/2135148716474855455", text: "BroFri makes friendship and social plans easier to organize." },
];
export function setup() { return {}; }
export function renderPage() {
  const cards = posts.map((p) => `<article><h2>${p.title}</h2><p>${p.text}</p><a href="${p.original}">Original @makefunai post</a></article>`).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Boost make.fun on X — Dec 28</title><style>body{font-family:system-ui;margin:0;background:#0b1020;color:#f5f7ff}main{max-width:860px;margin:auto;padding:48px 20px}article{background:#171e36;border:1px solid #2b3763;border-radius:16px;padding:20px;margin:16px 0}a{color:#8ab4ff}</style></head><body><main><h1>Boost make.fun's newest posts on X</h1><p>Four quote posts by @xxx1vl0 boosting @makefunai, Dec 28.</p>${cards}</main></body></html>`;
}
