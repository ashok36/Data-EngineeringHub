/* SNOWFLAKE: INTERVIEW QUESTIONS   (replace content/snowflake-interview.js with this file)

   HOW TO ADD THINGS
   - Quick question:  copy one  ${qa('Question', 'Answer')}  line into the page "Normal Interview Questions".
   - Full deep-dive question (like Q1):  copy the whole {id: "iq-q1-slow-query", ...} block, paste it after
     the last page block (keep the comma), give it a NEW id (letters, digits, hyphens) and a new title,
     then replace the text. Also add a link to it on the "Normal Interview Questions" page.
   - Do not use backticks inside your text. Code goes inside code(`...`) and needs no escaping. */

/* Small drawing helper for the pruning picture (uses svg() from helpers.js). 'all' lights every square. */
function partitionGrid(hit){
  var o='', c=10, s=26, g=6;
  for (var i=0;i<40;i++){
    var on = hit==='all' || hit.indexOf(i)>-1;
    o += '<rect class="bx'+(on?' hl':'')+'" x="'+((i%c)*(s+g))+'" y="'+(Math.floor(i/c)*(s+g))+'" width="'+s+'" height="'+s+'" rx="4"/>';
  }
  return svg(c*(s+g)-g, 4*(s+g)-g, o);
}

HUB.section("snowflake", {ic:"❓", name:"Interview Questions", pages:[

  /* ---------- PAGE: Basic Interview Questions (index + quick questions) ---------- */
  {id:"iq-normal", t:"Normal Interview Questions", h:`
    <p>Definitions and concepts you are expected to explain.</p>

    <h2 class="s">Deep-dive questions</h2>
    <ul>
      <li><a href="#iq-q1-slow-query">Q1. A Snowflake query is running very slowly. How do you troubleshoot it?</a></li>
      <!-- ADD LINKS TO NEW DEEP-DIVE QUESTIONS ABOVE THIS LINE -->
    </ul>

    <h2 class="s">Snowflake basics</h2>
    ${qa('What is a micro-partition?', 'Snowflake automatically stores table data in compressed, columnar units called micro-partitions, and keeps metadata about each one so queries can skip partitions they do not need.')}
    ${qa('Time Travel vs Fail-safe?', 'Time Travel lets you query or restore data within the retention period, and you can use it yourself. Fail-safe is a further 7-day period for Snowflake-assisted recovery only.')}
    ${qa('What is a stream?', 'A stream tracks changes (inserts, updates, deletes) on a table so you can process only the new changes.')}

    <!-- ADD NEW QUICK QUESTIONS ABOVE THIS LINE -->
  `},

  /* ---------- PAGE: Q1 deep dive ---------- */
  {id:"iq-q1-slow-query", t:"Q1. Slow Query Troubleshooting", h:`
    ${note('<b>Very important interview question.</b> Learn it in order: problem, Query Profile, pruning, SQL, answer, follow-ups.')}

    <h2 class="s">The question</h2>
    <p><b>Q1.</b> A Snowflake query is running very slowly. How do you troubleshoot it?</p>

    <h2 class="s">1. Understand the problem</h2>
    <p>Suppose you have a customer table with 100 million records.</p>
    ${code(`
SELECT *
FROM CUSTOMER
WHERE CUSTOMER_CITY = 'Hyderabad';
    `)}
    <p>The query takes several minutes. The interviewer asks: <b>How will you troubleshoot it?</b></p>
    ${note('Your first answer should be: <i>"I will not immediately increase the warehouse size. First, I will analyze the Query Profile to identify the actual bottleneck."</i>')}

    <h2 class="s">2. Understand Query Profile</h2>
    <p>Query Profile helps identify where the query is spending time and resources.</p>
    <table>
      <tr><th>Metric</th><th>What it means</th><th>What to check</th></tr>
      <tr><td>Bytes scanned</td><td>Amount of data read</td><td>Is excessive data being scanned?</td></tr>
      <tr><td>Partitions scanned</td><td>Micro-partitions accessed</td><td>Are too many partitions scanned?</td></tr>
      <tr><td>Partitions pruned</td><td>Partitions skipped</td><td>Is pruning effective?</td></tr>
      <tr><td>Join operations</td><td>How tables are joined</td><td>Is the join causing an explosion in records?</td></tr>
      <tr><td>Data movement</td><td>Data exchanged between processing nodes</td><td>Is there expensive redistribution?</td></tr>
      <tr><td>Spilling</td><td>Data moved from memory to storage</td><td>Is the warehouse under-sized for the workload?</td></tr>
      <tr><td>Expensive operations</td><td>Costly scans, joins, sorts, aggregations</td><td>Which operation dominates execution time?</td></tr>
    </table>

    <h2 class="s">3. Understand micro-partition pruning</h2>
    <p>Imagine a table has 1,000 micro-partitions. You need only 10 partitions for your query. The goal is to reduce unnecessary data scanning.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div><p><b>Without effective pruning</b></p>${partitionGrid('all')}<p>Many partitions need to be scanned.</p></div>
      <div><p><b>With effective pruning</b></p>${partitionGrid([7,22])}<p>Only relevant partitions are accessed.</p></div>
    </div>
    <p><small>Illustration, not to scale. Filled squares are the partitions the query has to read.</small></p>

    <h2 class="s">4. Practical SQL example</h2>
    ${tabset({
      '1. Find the query': '<p>First, identify the query ID:</p>' + code(`
SELECT
    QUERY_ID,
    QUERY_TEXT,
    EXECUTION_TIME,
    BYTES_SCANNED,
    PARTITIONS_SCANNED,
    PARTITIONS_TOTAL
FROM SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY
WHERE QUERY_TYPE = 'SELECT'
ORDER BY START_TIME DESC
LIMIT 10;
      `),
      '2. Check clustering': '<p>Then examine the clustering information:</p>' + code(`
SELECT SYSTEM$CLUSTERING_INFORMATION(
    'MY_DATABASE.MY_SCHEMA.CUSTOMER',
    '(CUSTOMER_CITY)'
);
      `),
      '3. Add a clustering key': '<p>If clustering is justified by the workload, you can define a clustering key:</p>' + code(`
ALTER TABLE CUSTOMER
CLUSTER BY (CUSTOMER_CITY);
      `) + note('<b>Note:</b> clustering has maintenance and credit costs. Do not apply it to every table. Consider table size, query patterns, natural clustering and pruning effectiveness.')
    })}

    <h2 class="s">5. Interview-ready answer</h2>
    <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
      <p>"I would start by opening the Snowflake Query Profile and identifying the most expensive execution step. I would examine bytes scanned, partitions scanned versus total partitions, partition pruning, join operations, data redistribution and local or remote spilling.</p>
      <p>If excessive scanning is the issue, I would review the filters, avoid unnecessary SELECT *, and check whether the table's micro-partition organization supports the query pattern. If appropriate, I would consider clustering keys.</p>
      <p>If joins are expensive, I would check join conditions, data volume, cardinality and unnecessary data movement. If spilling occurs, I would evaluate warehouse sizing and query complexity.</p>
      <p>Finally, I would compare execution time and resource consumption before and after optimization."</p>
    </details>

    <h2 class="s">Memory shortcut: S-P-J-S-C</h2>
    <p>Click each letter.</p>
    ${steps([
      ['S · Scan bytes',        'How much data did the query read? Is excessive data being scanned?'],
      ['P · Partition pruning', 'Partitions scanned versus total. Is pruning effective?'],
      ['J · Join operations',   'Check join conditions, cardinality and unnecessary data movement.'],
      ['S · Spilling',          'Local or remote spilling means the warehouse may be under-sized or the query too heavy.'],
      ['C · Clustering',        'Consider a clustering key only if the workload justifies the cost.']
    ])}
    ${note('<b>Remember:</b> Profile first, optimize second, scale last.')}

    <h2 class="s">6. Possible interviewer follow-up questions</h2>
    <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
    ${qa('What are micro-partitions in Snowflake?', `Snowflake automatically divides table data into contiguous storage units called micro-partitions (roughly 50 to 500 MB of uncompressed data each). They are stored in a columnar format, and Snowflake keeps metadata for each one, such as the minimum and maximum values of every column.`)}
    ${qa('What is partition pruning?', `Using that metadata, Snowflake skips the micro-partitions that cannot contain rows matching the query filter, so only the relevant partitions are read.`)}
    ${qa('What is the difference between local and remote spilling?', `When a query needs more memory than the warehouse has, intermediate data is first spilled to local disk (faster). If that is not enough, it is spilled to remote cloud storage, which is much slower. Remote spilling is a strong sign the warehouse is too small or the query needs to be simplified.`)}
    ${qa('What is a clustering key?', `One or more columns or expressions you define on a large table so that rows with similar values are stored together in the same micro-partitions. This improves pruning for queries that filter on those columns.`)}
    ${qa('Does Snowflake automatically cluster tables?', `Data is naturally ordered by how it was loaded. If you define a clustering key, Snowflake's Automatic Clustering service maintains the clustering in the background, and it uses credits. Without a clustering key, there is no automatic reclustering.`)}
    ${qa('When should you avoid clustering?', `On small tables, on tables that change very frequently (reclustering cost can outweigh the benefit), when queries do not filter on the key, or when pruning is already effective.`)}

    <!-- ADD NEW FOLLOW-UP QUESTIONS ABOVE THIS LINE -->
  `},

  /* ---------- PAGE: Scenario-Based Interview Questions ---------- */
  {id:"iq-scenario", t:"Scenario-Based Interview Questions", h:`
    <p>Format: the situation, how you would investigate, and how you would fix it.</p>

    <h2 class="s">Data loading</h2>
    ${qa('Scenario: the nightly load inserted duplicate rows. What do you do?',
      '<p><b>Find them:</b></p>' + code(`
SELECT ORDER_ID, COUNT(*) AS C
FROM RAW.ORDERS
GROUP BY ORDER_ID
HAVING C > 1;
      `) + '<p><b>Fix:</b> keep the latest row per key with QUALIFY ROW_NUMBER(), and make the load repeatable with MERGE. If data was damaged, Time Travel can restore the earlier state of the table.</p>')}

    <h2 class="s">Cost</h2>
    ${qa('Scenario: warehouse credits spiked this month. How do you investigate?', 'Check WAREHOUSE_METERING_HISTORY and QUERY_HISTORY in SNOWFLAKE.ACCOUNT_USAGE to find which warehouse and which queries used the credits. Then right-size the warehouse, set a short AUTO_SUSPEND, and add a resource monitor.')}

    <!-- ADD NEW SCENARIO QUESTIONS ABOVE THIS LINE -->
  `}

]});
