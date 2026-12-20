/* SNOWFLAKE: INTERVIEW QUESTIONS   (replace content/snowflake-interview.js with this file)

   HOW TO ADD THINGS
   - Quick question:  copy one  ${qa('Question', 'Answer')}  line into the page "Normal Interview Questions".
   - Full deep-dive question (like Q1):  copy the whole {id: "iq-q1-slow-query", ...} block, paste it after
     the last page block (keep the comma), give it a NEW id (letters, digits, hyphens) and a new title,
     then replace the text. Also add a link to it on the "Normal Interview Questions" page.
   - Do not use backticks inside your text. Code goes inside code(`...`) and needs no escaping. */

/* Small drawing helper for section 3 (pure HTML bars, no extra files needed).
   pruneBars(false) = all bars orange (everything scanned); pruneBars(true) = only 2 green bars scanned. */
function pruneBars(good){
  var o='<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">';
  for (var i=0;i<20;i++){
    var c = good ? (i<2 ? '#1ea04f' : 'var(--line)') : '#dd7a5c';
    o += '<div style="height:14px;border-radius:4px;background:'+c+'"></div>';
  }
  return o+'</div>';
}

HUB.section("snowflake", {ic:"❓", name:"Interview Questions", pages:[

  /* ---------- PAGE: Normal Interview Questions (index + quick questions) ---------- */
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
    <p>Suppose you have a CUSTOMER table containing 100 million records.</p>
    ${code(`
SELECT *
FROM CUSTOMER
WHERE CUSTOMER_CITY = 'Hyderabad';
    `)}
    <p>The query takes several minutes to execute. The interviewer asks: <b>How will you troubleshoot it?</b></p>
    ${note('Your first response should be: <i>"I will first analyze the Snowflake Query Profile to identify the actual bottleneck instead of immediately increasing the warehouse size."</i>')}

    <h2 class="s">2. Understand Query Profile</h2>
    <!-- To add your Query Profile screenshot: upload it to the repository folder assets/images/ (for example query-profile.png), then put this line here:
         <img src="assets/images/query-profile.png" alt="Query Profile" style="max-width:100%;border-radius:8px"> -->
    <table>
      <tr><th>Metric</th><th>What it means</th><th>What to investigate</th></tr>
      <tr><td>Bytes scanned</td><td>Amount of data read</td><td>Excessive scanning</td></tr>
      <tr><td>Partitions scanned</td><td>Partitions accessed</td><td>Too many partitions</td></tr>
      <tr><td>Partitions pruned</td><td>Partitions skipped</td><td>Pruning effectiveness</td></tr>
      <tr><td>Join operations</td><td>Tables being joined</td><td>Row explosion</td></tr>
      <tr><td>Data movement</td><td>Data exchanged between processing nodes</td><td>Expensive redistribution</td></tr>
      <tr><td>Spilling</td><td>Data moved to storage</td><td>Memory pressure</td></tr>
      <tr><td>Expensive operations</td><td>Costly execution steps</td><td>Main bottleneck</td></tr>
    </table>

    <h2 class="s">3. Understand micro-partition pruning</h2>
    <p>Snowflake automatically divides table data into micro-partitions.</p>
    <div style="border:1px solid var(--line);border-radius:12px;padding:16px 18px;background:var(--panel)">
      <p style="margin:0 0 8px"><b>Without effective pruning</b></p>
      ${pruneBars(false)}
      <p style="margin:6px 0 18px"><small>Many partitions need to be scanned.</small></p>
      <p style="margin:0 0 8px"><b>With effective pruning</b></p>
      ${pruneBars(true)}
      <p style="margin:6px 0 0"><small>Only relevant partitions are scanned. Illustration, not actual partition counts.</small></p>
    </div>

    <h2 class="s">4. Practical SQL</h2>
    ${tabset({
      '1. Check query performance': '<p>Check recent query performance:</p>' + code(`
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
      '2. Check clustering': '<p>Check clustering information:</p>' + code(`
SELECT SYSTEM$CLUSTERING_INFORMATION(
    'MY_DATABASE.MY_SCHEMA.CUSTOMER',
    '(CUSTOMER_CITY)'
);
      `),
      '3. Define a clustering key': '<p>If justified by the workload, define a clustering key:</p>' + code(`
ALTER TABLE CUSTOMER
CLUSTER BY (CUSTOMER_CITY);
      `) + note('Clustering has a cost, so do not apply it to every table.')
    })}

    <h2 class="s">5. Interview-ready answer</h2>
    <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
      <p>"I would first analyze the Query Profile to identify the expensive execution step. I would check bytes scanned, partition pruning, joins, data movement and spilling. Based on the findings, I would optimize filters, joins and column selection, and consider clustering if it improves pruning. Finally, I would compare execution time and credit consumption."</p>
    </details>

    <h2 class="s">Memory shortcut: S-P-J-S-C</h2>
    <p>Click each letter.</p>
    ${steps([
      ['S · Scan bytes',        'How much data did the query read?'],
      ['P · Partition pruning', 'Partitions scanned versus total. Is pruning effective?'],
      ['J · Join operations',   'Check for row explosion and expensive data movement.'],
      ['S · Spilling',          'Data moved to storage means memory pressure.'],
      ['C · Clustering',        'Consider a clustering key only if it improves pruning.']
    ])}
    ${note('<b>Remember:</b> Profile first → Optimize second → Scale last.')}

    <h2 class="s">6. Possible follow-up questions</h2>
    <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
    ${qa('What are micro-partitions?', `Snowflake automatically divides table data into contiguous storage units called micro-partitions (roughly 50 to 500 MB of uncompressed data each). They are stored in a columnar format, and Snowflake keeps metadata for each one, such as the minimum and maximum values of every column.`)}
    ${qa('What is partition pruning?', `Using that metadata, Snowflake skips the micro-partitions that cannot contain rows matching the query filter, so only the relevant partitions are read.`)}
    ${qa('What is the difference between local and remote spilling?', `When a query needs more memory than the warehouse has, intermediate data is first spilled to local disk (faster). If that is not enough, it is spilled to remote cloud storage, which is much slower. Remote spilling is a strong sign the warehouse is too small or the query needs to be simplified.`)}
    ${qa('What is a clustering key?', `One or more columns or expressions you define on a large table so that rows with similar values are stored together in the same micro-partitions. This improves pruning for queries that filter on those columns.`)}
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
