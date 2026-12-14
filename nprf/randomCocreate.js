// Historical Rotating Content Tool by Amesbury Web / Randy Hoyt; rewritten for safe DOM rendering.
// The two 2018 blog examples use fictional sample URLs, not student data.
"use strict";(()=>{const items=[
  {
    "kind": "image",
    "url": "https://cdmonline.ie/cocreate/wp-content/uploads/sites/8/2020/07/people-1.png",
    "alt": "People",
    "link": "https://cdmonline.ie/cocreate/wp-content/uploads/sites/8/2020/07/people-1.png"
  },
  {
    "kind": "image",
    "url": "https://cdmonline.ie/cocreate/wp-content/uploads/sites/8/2020/07/planet-1.png",
    "alt": "Planet",
    "link": "https://cdmonline.ie/cocreate/wp-content/uploads/sites/8/2020/07/planet-1.png"
  },
  {
    "kind": "image",
    "url": "https://cdmonline.ie/cocreate/wp-content/uploads/sites/8/2020/07/partnership-1.png",
    "alt": "Partner",
    "link": "https://cdmonline.ie/cocreate/wp-content/uploads/sites/8/2020/07/partnership-1.png"
  }
];const item=items[Math.floor(Math.random()*items.length)];const script=document.currentScript;if(!script||!script.parentNode)return;let node;if(item.kind==="text"){node=document.createTextNode(item.text);}else if(item.kind==="link"){node=document.createElement("a");node.href=item.url;node.textContent=item.text;}else{const img=document.createElement("img");img.src=item.url;img.alt=item.alt;img.referrerPolicy="no-referrer";if(item.width)img.width=item.width;if(item.height)img.height=item.height;if(item.link){node=document.createElement("a");node.href=item.link;node.append(img);const label=document.createElement("span");label.textContent=" "+item.alt;node.append(label);}else node=img;}script.parentNode.insertBefore(node,script);})();
