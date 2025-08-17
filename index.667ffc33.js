document.querySelectorAll("form input").forEach(function(e){e.name&&(e.placeholder=e.name.charAt(0).toUpperCase()+e.name.slice(1));var t=document.createElement("label");t.classList.add("field-label"),e.id||(e.id="input-"+Math.random()),t.setAttribute("for",e.id),t.textContent=e.name,e.parentNode.appendChild(t)});
//# sourceMappingURL=index.667ffc33.js.map
