/* PRACTICE notes. Each section is a sidebar dropdown; each {id, t, h} block is a page. */
HUB.sections("practice", [
{ic:"🎯",name:"Quizzes",pages:[
  {id:"quiz-sql",t:"SQL Quiz",qz:[{q:"Which join keeps all rows from the left table?",o:["INNER JOIN","LEFT JOIN","CROSS JOIN"],a:1,e:"LEFT JOIN keeps unmatched left rows."},{q:"Which clause filters groups after aggregation?",o:["WHERE","HAVING","ORDER BY"],a:1,e:"HAVING filters aggregated groups."}]},
  {id:"quiz-snowflake",t:"Snowflake Quiz",qz:[{q:"Which layer runs your queries?",o:["Storage","Virtual warehouse","Cloud services"],a:1,e:"Virtual warehouses are the compute layer."}]}]}
]);
