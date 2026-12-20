/* SQL notes. Each section is a sidebar dropdown; each {id, t, h} block is a page. */
HUB.sections("sql", [
{ic:"📘",name:"Basics",pages:[
  {id:"sql-intro",t:"SQL Intro",h:`<p>SQL is the standard language for storing, manipulating and retrieving data in relational databases.</p><div class="note"><b>Tip:</b> write queries in layers (CTEs) so every step is easy to test.</div><h2 class="s">Why it matters</h2><p>Every pipeline, test and report you build as a data engineer rests on SQL.</p><details class="q"><summary>Quick check: what does SELECT do?</summary><p>It chooses which columns to return from a table or query.</p></details>`},
  {id:"sql-select",t:"SQL Select",h:`<h2 class="s">Basic query</h2><pre><code>SELECT order_id, customer_id, amount
FROM orders
WHERE status = 'CONFIRMED'
ORDER BY amount DESC
LIMIT 10;</code></pre><h2 class="s">Filtering</h2><p>Use <code class="i">WHERE</code> for rows and <code class="i">HAVING</code> for grouped results.</p>`}]},
 {ic:"🔗",name:"Joins",pages:[
  {id:"sql-joins",t:"Joins",h:`<h2 class="s">Pick a join</h2><div class="tabs"><div class="tl"><button>Inner</button><button>Left</button></div><div class="tp"><p>Only rows that match in both tables.</p><pre><code>SELECT o.order_id, c.name
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id;</code></pre></div><div class="tp"><p>All left rows, NULL where no match. Good for finding orphans.</p><pre><code>SELECT o.order_id
FROM orders o
LEFT JOIN payments p ON p.order_id = o.order_id
WHERE p.order_id IS NULL;</code></pre></div></div>`}]},
 {ic:"🚀",name:"Advanced",pages:[
  {id:"sql-window",t:"Window Functions",h:`<h2 class="s">Latest row per key</h2><pre><code>SELECT *
FROM orders
QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1;</code></pre>`}]}
]);
