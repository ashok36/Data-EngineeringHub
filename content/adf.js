/* ADF notes. Each section is a sidebar dropdown; each {id, t, h} block is a page. */
HUB.sections("adf", [
{ic:"🧩",name:"Pipelines",pages:[
  {id:"adf-overview",t:"Overview",h:`<h2 class="s">Core pieces</h2><p>Pipelines, activities, datasets, linked services and triggers.</p>`},
  {id:"adf-copy",t:"Copy Activity",h:`<h2 class="s">Moving data</h2><p>Set the linked service and dataset, then map columns.</p><div class="note">Use parameters so one pipeline loads many tables.</div>`}]}
]);
