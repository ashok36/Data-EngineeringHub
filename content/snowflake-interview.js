/* SNOWFLAKE: INTERVIEW QUESTIONS   (this is content/snowflake-interview.js)

   HOW TO ADD QUESTIONS (page "Normal Interview Questions")
   - Short question:  copy one qa('Question', 'Answer') line and paste it under the heading you want.
   - Full walkthrough question (like Q1): copy the whole qa('Q1. ...', `...`) block, paste it below the last one,
     and change the question and the text. Use <h3 class="qh">Heading</h3> for the parts inside the answer.
   - Scenario questions go on the page "Scenario-Based Interview Questions" the same way.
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

  /* ---------- PAGE: Normal Interview Questions (click a question to open its answer) ---------- */
  {id:"iq-normal", t:"Normal Interview Questions", h:`
    <style>h3.qh{font:700 18px var(--serif);margin:26px 0 8px;padding-left:10px;border-left:4px solid var(--acc)}</style>
    <p>Click a question to see the full answer.</p>

    <h2 class="s">Performance and troubleshooting</h2>
    ${qa('Q1. A Snowflake query is running very slowly. How do you troubleshoot it?', `    ${note('<b>Very important interview question.</b> Learn it in order: problem, Query Profile, pruning, SQL, answer, follow-ups.')}

    <h3 class="qh">1. Understand the problem</h3>
    <p>Suppose you have a CUSTOMER table containing 100 million records.</p>
    ${code(`
SELECT *
FROM CUSTOMER
WHERE CUSTOMER_CITY = 'Hyderabad';
    `)}
    <p>The query takes several minutes to execute. The interviewer asks: <b>How will you troubleshoot it?</b></p>
    ${note('Your first response should be: <i>"I will first analyze the Snowflake Query Profile to identify the actual bottleneck instead of immediately increasing the warehouse size."</i>')}

    <h3 class="qh">2. Understand Query Profile</h3>
    <figure style="margin:12px 0"><img src="@@IMG_QP@@" alt="Snowflake Query Profile showing the most expensive nodes, profile overview and statistics" style="max-width:100%;height:auto;border:1px solid var(--line);border-radius:8px"><figcaption><small>Example Query Profile: the node graph on the left, the most expensive nodes, profile overview and statistics on the right.</small></figcaption></figure>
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

    <h3 class="qh">3. Understand micro-partition pruning</h3>
    <p>Snowflake automatically divides table data into micro-partitions.</p>
    <div style="border:1px solid var(--line);border-radius:12px;padding:16px 18px;background:var(--panel)">
      <p style="margin:0 0 8px"><b>Without effective pruning</b></p>
      ${pruneBars(false)}
      <p style="margin:6px 0 18px"><small>Many partitions need to be scanned.</small></p>
      <p style="margin:0 0 8px"><b>With effective pruning</b></p>
      ${pruneBars(true)}
      <p style="margin:6px 0 0"><small>Only relevant partitions are scanned. Illustration, not actual partition counts.</small></p>
    </div>

    <h3 class="qh">4. Practical SQL</h3>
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

    <h3 class="qh">5. Interview-ready answer</h3>
    <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
      <p>"I would first analyze the Query Profile to identify the expensive execution step. I would check bytes scanned, partition pruning, joins, data movement and spilling. Based on the findings, I would optimize filters, joins and column selection, and consider clustering if it improves pruning. Finally, I would compare execution time and credit consumption."</p>
    </details>

    <h3 class="qh">Memory shortcut: S-P-J-S-C</h3>
    <p>Click each letter.</p>
    ${steps([
      ['S · Scan bytes',        'How much data did the query read?'],
      ['P · Partition pruning', 'Partitions scanned versus total. Is pruning effective?'],
      ['J · Join operations',   'Check for row explosion and expensive data movement.'],
      ['S · Spilling',          'Data moved to storage means memory pressure.'],
      ['C · Clustering',        'Consider a clustering key only if it improves pruning.']
    ])}
    ${note('<b>Remember:</b> Profile first → Optimize second → Scale last.')}

    <h3 class="qh">6. Possible follow-up questions</h3>
    <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
    ${qa('What are micro-partitions?', `Snowflake automatically divides table data into contiguous storage units called micro-partitions (roughly 50 to 500 MB of uncompressed data each). They are stored in a columnar format, and Snowflake keeps metadata for each one, such as the minimum and maximum values of every column.`)}
    ${qa('What is partition pruning?', `Using that metadata, Snowflake skips the micro-partitions that cannot contain rows matching the query filter, so only the relevant partitions are read.`)}
    ${qa('What is the difference between local and remote spilling?', `When a query needs more memory than the warehouse has, intermediate data is first spilled to local disk (faster). If that is not enough, it is spilled to remote cloud storage, which is much slower. Remote spilling is a strong sign the warehouse is too small or the query needs to be simplified.`)}
    ${qa('What is a clustering key?', `One or more columns or expressions you define on a large table so that rows with similar values are stored together in the same micro-partitions. This improves pruning for queries that filter on those columns.`)}
    ${qa('When should you avoid clustering?', `On small tables, on tables that change very frequently (reclustering cost can outweigh the benefit), when queries do not filter on the key, or when pruning is already effective.`)}

  
    `)}
    ${qa("Q2. Accidentally deleted a production table. How do you recover it?", `
      ${note(`<b>Topic:</b> Time Travel, UNDROP and Fail-safe`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose somebody executes:</p>
      ${code(`
DROP TABLE CUSTOMER;
`)}
      <p>Now your production CUSTOMER table is missing. How do you recover it? Snowflake provides Time Travel and Fail-safe capabilities.</p>
      <h3 class="qh">2. Understand the recovery workflow</h3>
      ${flow(["Table dropped", "Time Travel period|UNDROP / AT / BEFORE", "Fail-safe (7 days)|Snowflake Support only", "Purged"], 1)}
      <p>There are two primary methods:</p><ul><li><b>UNDROP:</b> recover a dropped object within its retention period.</li><li><b>Time Travel:</b> access or restore historical table data.</li></ul>
      <h3 class="qh">3. Method 1 – UNDROP</h3>
      ${tabset({
        "Table": `<p>Recover a dropped table:</p>` + code(`
UNDROP TABLE CUSTOMER;
`),
        "Schema": `<p>Recover a dropped schema:</p>` + code(`
UNDROP SCHEMA SALES;
`),
        "Database": `<p>Recover a dropped database:</p>` + code(`
UNDROP DATABASE PRODUCTION_DB;
`),
        "If the name is taken": `<p>If a table named CUSTOMER already exists, UNDROP fails. Rename the existing one first:</p>` + code(`
ALTER TABLE CUSTOMER RENAME TO CUSTOMER_NEW;
UNDROP TABLE CUSTOMER;
`) + note(`<b>Added note:</b> UNDROP and Time Travel only work inside the retention period (1 day by default, up to 90 days on Enterprise and above).`)
      })}
      <h3 class="qh">4. Method 2 – Time Travel</h3>
      <p>Suppose a user accidentally deleted customer records. You can access historical data:</p>
      ${tabset({
        "Query history": code(`
SELECT *
FROM CUSTOMER
AT (
    OFFSET => -3600
);
`) + note(`This accesses the table as it existed approximately one hour earlier. The offset is in seconds.`),
        "Create a restored copy": `<p>Create a restored copy:</p>` + code(`
CREATE TABLE CUSTOMER_RESTORE AS
SELECT *
FROM CUSTOMER
AT (
    OFFSET => -3600
);
`) + note(`<b>Added note:</b> validate the copy, then insert only the missing rows or swap the tables. To go back to just before a bad statement, use BEFORE (STATEMENT =&gt; '&lt;query_id&gt;').`)
      })}
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"If a production table is accidentally dropped, I would first check whether it is within the Time Travel retention period and use UNDROP TABLE to recover it. If records were deleted or modified, I would use AT or BEFORE to access historical data and restore the required records. I would validate the restored data before applying it to production. If Time Travel has expired, I would investigate Fail-safe recovery through Snowflake Support, if eligible."</p>
      </details>
      <h3 class="qh">Memory shortcut: D-H-V</h3>
      <p>Click each letter.</p>
      ${steps([
        ["D · Dropped object?", "UNDROP."],
        ["H · Historical data?", "Time Travel."],
        ["V · Validate", "Validate the recovery before applying it to production."]
      ])}
      ${note(`<b>Remember:</b> UNDROP for dropped objects; Time Travel for historical data.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is the difference between Time Travel and Fail-safe?", `Time Travel lets you query, clone or restore data yourself during the retention period. Fail-safe is an extra 7 days after that, and only Snowflake Support can recover data from it.`)}
      ${qa("How long is data retained?", `Time Travel is 1 day by default, and up to 90 days on Enterprise edition and above for permanent tables. Fail-safe adds 7 days for permanent tables. Transient and temporary tables have no Fail-safe.`)}
      ${qa("Can you recover a dropped database?", `Yes, with UNDROP DATABASE, within the retention period.`)}
      ${qa("Can you recover data after the retention period?", `Only through Fail-safe by contacting Snowflake Support, for eligible tables. Do not rely on it as your backup plan.`)}
    `)}
    ${qa("Q3. How do you create a production-like test environment without copying all the data?", `
      ${note(`<b>Topic:</b> Zero-Copy Cloning`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose your production database contains:</p><ul><li>500 tables</li><li>2 TB of data</li><li>Millions of customer records</li></ul><p>You want a development environment with the same initial data without physically copying everything. Solution: <b>Zero-Copy Cloning</b>.</p>
      <h3 class="qh">2. Understand the architecture</h3>
      ${flow(["Production tables", "Shared micro-partitions|no data copied", "Clone (DEV)", "Clone changes|stored separately"], 1)}
      <p>Initially, the production and cloned databases share existing micro-partitions. When you modify the clone, the changed data is stored separately. This is called <b>copy-on-write</b> behavior.</p>
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "Database": `<p>Clone an entire database:</p>` + code(`
CREATE DATABASE DEV_DB
CLONE PROD_DB;
`),
        "Schema": `<p>Clone a schema:</p>` + code(`
CREATE SCHEMA DEV_SCHEMA
CLONE PROD_DB.PUBLIC;
`),
        "Table": `<p>Clone a table:</p>` + code(`
CREATE TABLE DEV_CUSTOMER
CLONE PROD_DB.PUBLIC.CUSTOMER;
`),
        "Historical": `<p>Clone historical data:</p>` + code(`
CREATE TABLE DEV_CUSTOMER
CLONE PROD_DB.PUBLIC.CUSTOMER
AT (OFFSET => -3600);
`) + note(`<b>Added note:</b> the point in time must still be inside the Time Travel retention period. A clone contains the real production data, so mask or remove sensitive columns before developers use it.`)
      })}
      <h3 class="qh">4. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would use Snowflake Zero-Copy Cloning to create a production-like test environment. It initially shares the underlying micro-partitions instead of physically duplicating all the data. When changes are made to the clone, Snowflake stores the modified data separately. This reduces initial storage requirements and allows quick environment creation. I would also apply masking policies and RBAC to protect sensitive production data."</p>
      </details>
      <h3 class="qh">Memory shortcut: SHARE → CHANGE → SEPARATE</h3>
      <p>Click each letter.</p>
      ${steps([
        ["SHARE", "The clone initially shares the production micro-partitions."],
        ["CHANGE", "Changes are made to the clone."],
        ["SEPARATE", "Only the changed data is stored separately."]
      ])}
      ${note(`<b>Remember:</b> Clone = Fast environment + Initially shared storage.`)}
      <h3 class="qh">5. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("Does cloning copy all the data physically?", `No. At first the clone only references the same micro-partitions, so it is created quickly and adds almost no storage.`)}
      ${qa("What happens when we update the cloned table?", `Only the changed data is written as new micro-partitions for the clone. Production is not affected, and the clone does not change production.`)}
      ${qa("Can we clone a database at a historical timestamp?", `Yes, with AT or BEFORE, as long as the time is within the Time Travel retention period.`)}
      ${qa("What is the difference between cloning and CTAS?", `CTAS runs a query and physically writes a new copy of the data, so it takes time and storage. A clone is a metadata operation that shares storage until the data changes.`)}
    `)}
    ${qa("Q4. How do you implement incremental data processing in Snowflake?", `
      ${note(`<b>Topic:</b> Streams – CDC`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose an insurance company has a POLICY table with 10 million records. Every day, only 5,000 records are inserted, updated or deleted. Do you want to process all 10 million records every day? No. You want to process only the changed records. This is called <b>Change Data Capture (CDC)</b>.</p>
      <h3 class="qh">2. Understand the workflow</h3>
      ${flow(["POLICY table|source", "Stream|tracks changes", "Process changed rows", "Target table"], 1)}
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "1. Source table": `<p>Create a source table:</p>` + code(`
CREATE TABLE POLICY (
    POLICY_ID INT,
    CUSTOMER_NAME VARCHAR,
    PREMIUM DECIMAL(10,2)
);
`),
        "2. Initial records": `<p>Insert initial records:</p>` + code(`
INSERT INTO POLICY
VALUES
(101, 'Rahul', 15000),
(102, 'Ravi', 20000);
`),
        "3. Create the stream": `<p>Create a Stream:</p>` + code(`
CREATE STREAM POLICY_STREAM
ON TABLE POLICY;
`) + note(`<b>Added note:</b> a stream only tracks changes made after it is created, so the two rows inserted above do not appear in it.`),
        "4. New data": `<p>Insert new data:</p>` + code(`
INSERT INTO POLICY
VALUES (103, 'Ashok', 25000);
`),
        "5. Read changes": `<p>Read the changes:</p>` + code(`
SELECT *
FROM POLICY_STREAM;
`) + note(`<b>Added note:</b> only row 103 appears, with METADATA$ACTION = INSERT and METADATA$ISUPDATE = FALSE. Selecting from a stream does not consume it. The stream offset moves forward only when the stream is used in a committed DML statement such as INSERT or MERGE.`)
      })}
      <h3 class="qh">4. Important Stream metadata</h3>
      <table><tr><th>Metadata</th><th>Purpose</th></tr><tr><td>METADATA$ACTION</td><td>INSERT or DELETE</td></tr><tr><td>METADATA$ISUPDATE</td><td>Identifies update-related records</td></tr><tr><td>METADATA$ROW_ID</td><td>Identifies the tracked row</td></tr></table>
      ${note(`An update can appear as a DELETE and INSERT pair.`)}
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"Snowflake Streams provide Change Data Capture functionality. They track changes made to a source table, including inserts, updates and deletes. Instead of repeatedly processing the complete source table, I consume only the changed records from the Stream. I generally combine Streams with Tasks and MERGE to build automated incremental pipelines."</p>
      </details>
      <h3 class="qh">Memory shortcut: Stream = See Changes</h3>
      <p>Click each letter.</p>
      ${steps([
        ["Table changes", "Inserts, updates and deletes happen on the source table."],
        ["Stream tracks changes", "The stream records what changed."],
        ["Process changed records", "Consume only the changed rows."]
      ])}
      ${note(`<b>Remember:</b> A Stream shows only what changed.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is CDC?", `Change Data Capture means capturing and processing only the data that changed, instead of reloading everything.`)}
      ${qa("What is a Stream offset?", `The point in the table's change history the stream has read up to. It moves forward only when the stream is consumed in a committed DML statement.`)}
      ${qa("What is a standard Stream?", `A standard stream tracks inserts, updates and deletes. An append-only stream tracks inserts only.`)}
      ${qa("What happens when a Stream becomes stale?", `Its offset has fallen outside the table's data retention period, so unread changes can no longer be read and the stream has to be recreated.`)}
      ${qa("How are updates represented in a Stream?", `As a DELETE row plus an INSERT row, with METADATA$ISUPDATE set to TRUE.`)}
    `)}
    ${qa("Q5. How do you automate incremental data pipelines?", `
      ${note(`<b>Topic:</b> Streams + Tasks + MERGE`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose new policy records arrive continuously. You want Snowflake to:</p><ol><li>Identify changed records.</li><li>Execute processing automatically.</li><li>Insert new records.</li><li>Update existing records.</li></ol><p>Solution: <b>Streams + Tasks + MERGE</b>.</p>
      <h3 class="qh">2. Understand the architecture</h3>
      ${flow(["Source table", "Stream|captures changes", "Task|triggers", "MERGE|applies", "Target table"], 2)}
      <table><tr><th>Component</th><th>Responsibility</th></tr><tr><td>Stream</td><td>Captures changes</td></tr><tr><td>Task</td><td>Automates execution</td></tr><tr><td>MERGE</td><td>Inserts and updates records</td></tr></table>
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "1. Target table": `<p>Create the target table:</p>` + code(`
CREATE TABLE POLICY_TARGET (
    POLICY_ID INT,
    CUSTOMER_NAME VARCHAR,
    PREMIUM DECIMAL(10,2)
);
`),
        "2. Stream": `<p>Create a Stream:</p>` + code(`
CREATE STREAM POLICY_STREAM
ON TABLE POLICY;
`) + note(`<b>Added note:</b> if you already ran Q4 in the same schema, POLICY_STREAM exists. Skip this step or use CREATE STREAM IF NOT EXISTS.`),
        "3. Task": `<p>Create a Task:</p>` + code(`
CREATE TASK POLICY_LOAD_TASK
WAREHOUSE = COMPUTE_WH
SCHEDULE = '1 MINUTE'
WHEN SYSTEM$STREAM_HAS_DATA('POLICY_STREAM')
AS
MERGE INTO POLICY_TARGET T
USING (
    SELECT
        POLICY_ID,
        CUSTOMER_NAME,
        PREMIUM
    FROM POLICY_STREAM
    WHERE METADATA$ACTION = 'INSERT'
      AND METADATA$ISUPDATE = FALSE
) S
ON T.POLICY_ID = S.POLICY_ID

WHEN MATCHED THEN UPDATE SET
    T.CUSTOMER_NAME = S.CUSTOMER_NAME,
    T.PREMIUM = S.PREMIUM

WHEN NOT MATCHED THEN INSERT (
    POLICY_ID, CUSTOMER_NAME, PREMIUM
)
VALUES (
    S.POLICY_ID, S.CUSTOMER_NAME, S.PREMIUM
);
`) + note(`<b>Added note:</b> the filter METADATA$ISUPDATE = FALSE leaves out the INSERT half of every update, so changes to existing source rows will not reach POLICY_TARGET, only new rows will. To include updates, also take the INSERT rows where METADATA$ISUPDATE = TRUE.`),
        "4. Start the Task": `<p>Start the Task:</p>` + code(`
ALTER TASK POLICY_LOAD_TASK RESUME;
`) + note(`<b>Added note:</b> tasks are created suspended, so RESUME is required.`)
      })}
      ${note(`This is a simplified insert/update example. A production pipeline must explicitly handle deletes, update pairs, duplicate source keys and ordering.`)}
      <h3 class="qh">4. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would automate incremental processing using Streams and Tasks. A Stream captures changes from the source table, and a Task automatically executes the processing logic when changes are available. Inside the Task, I use MERGE to insert new records and update existing records. This avoids full-table processing and reduces unnecessary compute consumption."</p>
      </details>
      <h3 class="qh">Memory shortcut: S-T-M</h3>
      <p>Click each letter.</p>
      ${steps([
        ["S · Stream captures", "The stream records the changes."],
        ["T · Task triggers", "The task runs when the stream has data."],
        ["M · MERGE applies", "MERGE inserts and updates the target."]
      ])}
      ${note(`<b>Remember:</b> Stream sees, Task triggers, MERGE applies.`)}
      <h3 class="qh">5. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is the difference between Streams and Tasks?", `A Stream tracks changes in a table. A Task runs SQL on a schedule or when a condition is met.`)}
      ${qa("Can Tasks run without a warehouse?", `Yes. Serverless tasks use Snowflake-managed compute, so you do not specify a warehouse.`)}
      ${qa("What is a triggered Task?", `A task that runs when new data arrives (for example when a stream has data) instead of on a fixed schedule. Check the current Snowflake documentation for exact syntax and availability.`)}
      ${qa("How do you handle deletes in MERGE?", `Read the DELETE rows from the stream and add a WHEN MATCHED AND METADATA$ACTION = 'DELETE' THEN DELETE branch. Remove the INSERT-only filter from the source query.`)}
      ${qa("How do you monitor Task failures?", `Use the TASK_HISTORY information in Snowsight or ACCOUNT_USAGE, and set up error notifications for the task.`)}
    `)}
    ${qa("Q6. Too many users are running queries simultaneously. How do you handle it?", `
      ${note(`<b>Topic:</b> Virtual Warehouses + Multi-cluster Warehouses`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose your company has:</p><ul><li>10 data engineers running ETL jobs.</li><li>20 analysts running SQL queries.</li><li>5 Power BI dashboards refreshing.</li><li>Several users running ad-hoc queries.</li></ul><p>Everyone is using the same Virtual Warehouse, so queries wait in the queue and performance is affected.</p>
      <h3 class="qh">2. Understand the architecture</h3>
      ${stack(["ETL_WH · BI_WH · ADHOC_WH · DEV_WH|Separate virtual warehouses (compute)", "Shared storage|One copy of the data, nothing is copied"], 0)}
      <p>The solution is to separate workloads.</p><table><tr><th>Warehouse</th><th>Purpose</th></tr><tr><td>ETL_WH</td><td>Data loading and transformation</td></tr><tr><td>BI_WH</td><td>Power BI and dashboards</td></tr><tr><td>ADHOC_WH</td><td>Analyst queries</td></tr><tr><td>DEV_WH</td><td>Development and testing</td></tr></table>
      <h3 class="qh">3. What is a Multi-cluster Warehouse?</h3>
      <p>A multi-cluster warehouse automatically adds compute clusters to handle increased query concurrency. Two concepts to remember:</p><ul><li><b>Scale up:</b> increase warehouse size to provide more compute resources for queries.</li><li><b>Scale out:</b> add more clusters to handle concurrent queries.</li></ul>
      ${note(`<b>Added note:</b> multi-cluster warehouses need Enterprise edition or above.`)}
      <h3 class="qh">4. Practical SQL</h3>
      ${tabset({
        "ETL warehouse": `<p>Create an ETL warehouse:</p>` + code(`
CREATE WAREHOUSE ETL_WH
WAREHOUSE_SIZE = 'MEDIUM'
AUTO_SUSPEND = 60
AUTO_RESUME = TRUE;
`),
        "BI warehouse": `<p>Create a BI warehouse:</p>` + code(`
CREATE WAREHOUSE BI_WH
WAREHOUSE_SIZE = 'SMALL'
AUTO_SUSPEND = 60
AUTO_RESUME = TRUE;
`),
        "Multi-cluster": `<p>Configure multi-cluster scaling:</p>` + code(`
ALTER WAREHOUSE BI_WH SET
MIN_CLUSTER_COUNT = 1
MAX_CLUSTER_COUNT = 3
SCALING_POLICY = 'STANDARD';
`),
        "Monitor queuing": `<p>Added: check for queuing, which your answer says to monitor:</p>` + code(`
SELECT
    WAREHOUSE_NAME,
    AVG(AVG_RUNNING) AS AVG_RUNNING,
    AVG(AVG_QUEUED_LOAD) AS AVG_QUEUED_LOAD
FROM SNOWFLAKE.ACCOUNT_USAGE.WAREHOUSE_LOAD_HISTORY
WHERE START_TIME >= DATEADD('DAY', -7, CURRENT_TIMESTAMP())
GROUP BY WAREHOUSE_NAME
ORDER BY AVG_QUEUED_LOAD DESC;
`) + note(`A warehouse with a high AVG_QUEUED_LOAD is a candidate for splitting workloads or scaling out.`)
      })}
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would separate workloads using dedicated Virtual Warehouses, such as ETL_WH, BI_WH and ADHOC_WH. This prevents different workloads from competing for the same compute resources. If concurrency is still high, I would configure a multi-cluster warehouse to scale out automatically. I would monitor query queuing, warehouse load and credit consumption."</p>
      </details>
      <h3 class="qh">Memory shortcut: I-S-M</h3>
      <p>Click each letter.</p>
      ${steps([
        ["I · Isolate workloads", "Give each workload its own warehouse."],
        ["S · Scale out", "Use a multi-cluster warehouse for concurrency."],
        ["M · Monitor usage", "Watch queuing, load and credits."]
      ])}
      ${note(`<b>Remember:</b> Separate warehouses isolate workloads; multi-cluster handles concurrency.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is the difference between scaling up and scaling out?", `Scaling up uses a bigger warehouse, which helps one heavy query. Scaling out adds clusters, which helps many concurrent queries.`)}
      ${qa("Does a multi-cluster warehouse improve one query's performance?", `No. Each query runs on a single cluster. Multi-cluster only reduces queuing for concurrent queries.`)}
      ${qa("What are Standard and Economy scaling policies?", `Standard starts extra clusters quickly to avoid queuing. Economy waits until there is enough load to keep a new cluster busy, which saves credits but may allow some queuing.`)}
      ${qa("What is warehouse queuing?", `Queries wait in a queue when the warehouse has no free capacity to run them.`)}
      ${qa("How does auto-suspend work?", `An idle warehouse suspends after the set time, so it stops using credits, and auto-resume starts it again on the next query.`)}
    `)}
    ${qa("Q7. Snowflake costs are increasing rapidly. How do you control them?", `
      ${note(`<b>Topic:</b> Snowflake Cost Optimization`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose your Snowflake monthly bill was previously $500, but now it is $1,500. You need to identify where the additional cost is coming from. Snowflake cost broadly involves three areas: 1. Compute, 2. Storage, 3. Data transfer. Cloud Services consumption is also relevant, subject to Snowflake's billing rules and adjustments.</p>
      <h3 class="qh">2. Understand the cost architecture</h3>
      ${flow(["Compute|right-size, auto-suspend", "Storage|retention, cleanup", "Data transfer|limit movement", "Governance|monitors, budgets"], 0)}
      <table><tr><th>Cost area</th><th>Examples</th><th>Optimization</th></tr><tr><td>Compute</td><td>Virtual Warehouses, serverless services</td><td>Right-sizing and workload tuning</td></tr><tr><td>Storage</td><td>Tables, Time Travel, stages</td><td>Retention and storage cleanup</td></tr><tr><td>Data transfer</td><td>Cross-region or cloud movement</td><td>Minimize unnecessary movement</td></tr><tr><td>Cloud Services</td><td>Metadata and other cloud services</td><td>Monitor applicable consumption</td></tr></table>
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "Top warehouses": `<p>Find warehouses consuming the most credits:</p>` + code(`
SELECT
    WAREHOUSE_NAME,
    SUM(CREDITS_USED) AS TOTAL_CREDITS
FROM SNOWFLAKE.ACCOUNT_USAGE.WAREHOUSE_METERING_HISTORY
WHERE START_TIME >=
      DATEADD('DAY', -7, CURRENT_TIMESTAMP())
GROUP BY WAREHOUSE_NAME
ORDER BY TOTAL_CREDITS DESC;
`) + note(`<b>Added note:</b> ACCOUNT_USAGE views can lag by some hours, so the newest spend may not appear yet.`),
        "Resource Monitor": `<p>Create a Resource Monitor:</p>` + code(`
CREATE RESOURCE MONITOR DEV_MONITOR
WITH CREDIT_QUOTA = 100
FREQUENCY = MONTHLY
TRIGGERS
    ON 80 PERCENT DO NOTIFY
    ON 100 PERCENT DO SUSPEND;
`) + note(`Resource Monitors help control supported Virtual Warehouse credit usage. For broader cost visibility and alerts, use Snowflake Budgets. <b>Added note:</b> SUSPEND lets running queries finish, while SUSPEND_IMMEDIATE cancels them. Creating a monitor needs the ACCOUNTADMIN role.`),
        "Attach to a warehouse": `<p>Added: the monitor only takes effect once it is assigned:</p>` + code(`
ALTER WAREHOUSE DEV_WH SET RESOURCE_MONITOR = DEV_MONITOR;
`),
        "Biggest tables": `<p>Added: find the tables using the most storage, including Time Travel and Fail-safe:</p>` + code(`
SELECT
    TABLE_CATALOG,
    TABLE_SCHEMA,
    TABLE_NAME,
    ROUND(ACTIVE_BYTES / POWER(1024, 3), 2) AS ACTIVE_GB,
    ROUND(TIME_TRAVEL_BYTES / POWER(1024, 3), 2) AS TIME_TRAVEL_GB,
    ROUND(FAILSAFE_BYTES / POWER(1024, 3), 2) AS FAILSAFE_GB
FROM SNOWFLAKE.ACCOUNT_USAGE.TABLE_STORAGE_METRICS
ORDER BY ACTIVE_BYTES DESC
LIMIT 10;
`)
      })}
      <h3 class="qh">4. Practical cost optimization checklist</h3>
      <ul><li>Configure AUTO_SUSPEND and AUTO_RESUME.</li><li>Use appropriately sized warehouses.</li><li>Avoid unnecessary warehouse execution.</li><li>Optimize expensive queries.</li><li>Monitor storage growth.</li><li>Review Time Travel retention settings.</li><li>Configure Resource Monitors and Budgets.</li></ul>
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would first identify whether the cost increase comes from compute, storage or data transfer. For compute, I would analyze warehouse credit consumption and expensive queries, then right-size warehouses and configure auto-suspend. I would also review storage retention and data movement. Finally, I would implement Resource Monitors and Budgets to improve cost governance."</p>
      </details>
      <h3 class="qh">Memory shortcut: C-S-T-G</h3>
      <p>Click each letter.</p>
      ${steps([
        ["C · Compute", "Warehouses and serverless services."],
        ["S · Storage", "Tables, Time Travel and stages."],
        ["T · Transfer", "Cross-region or cross-cloud data movement."],
        ["G · Governance", "Resource Monitors and Budgets."]
      ])}
      ${note(`<b>Remember:</b> Identify the cost driver first, then optimize it.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is a Resource Monitor?", `An object that sets a credit quota for warehouses and triggers actions, such as notifying or suspending, at set usage thresholds.`)}
      ${qa("What is the difference between a Resource Monitor and a Budget?", `A Resource Monitor can suspend warehouses when credits run out. A Budget tracks spending, shows broader cost visibility and sends alerts, but does not suspend anything. Check the current docs for details.`)}
      ${qa("How do you identify the most expensive warehouse?", `Sum CREDITS_USED by warehouse from WAREHOUSE_METERING_HISTORY for a recent period, as in the query above.`)}
      ${qa("How do you reduce Snowflake storage costs?", `Shorten Time Travel retention where it is not needed, drop unused tables and old clones, and use transient tables for data that can be rebuilt.`)}
      ${qa("What is AUTO_SUSPEND?", `A warehouse setting that stops an idle warehouse after a set time, so it stops using credits.`)}
    `)}
    ${qa("Q8. How do you load millions of files into Snowflake automatically?", `
      ${note(`<b>Topic:</b> Snowpipe vs COPY INTO`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose an insurance company generates thousands of customer and policy files every day. These files arrive in AWS S3 or Azure Blob Storage. You want Snowflake to load them automatically without running COPY INTO manually every time. Two approaches:</p><ul><li><b>Snowpipe</b> – continuous ingestion.</li><li><b>COPY INTO</b> – bulk or batch ingestion.</li></ul>
      <h3 class="qh">2. Understand the architecture</h3>
      ${flow(["Files in S3 / Blob", "Event notification", "Snowpipe|serverless load", "COPY INTO the table", "CUSTOMER_RAW"], 2)}
      <h3 class="qh">3. Difference between Snowpipe and COPY INTO</h3>
      <table><tr><th>Feature</th><th>Snowpipe</th><th>COPY INTO</th></tr><tr><td>Loading</td><td>Continuous</td><td>Bulk / batch</td></tr><tr><td>Trigger</td><td>File notifications or supported automation</td><td>SQL execution</td></tr><tr><td>Usage</td><td>New incoming files</td><td>Historical files</td></tr><tr><td>Automation</td><td>Automatic ingestion</td><td>Explicit execution</td></tr><tr><td>Example</td><td>Daily incoming files</td><td>Initial migration</td></tr></table>
      <h3 class="qh">4. Practical SQL</h3>
      ${tabset({
        "1. External stage": `<p>Create an external stage:</p>` + code(`
CREATE STAGE CUSTOMER_STAGE
URL = 's3://my-company-bucket/customer/'
STORAGE_INTEGRATION = MY_S3_INTEGRATION;
`),
        "2. Bulk load": `<p>Bulk load:</p>` + code(`
COPY INTO CUSTOMER_RAW
FROM @CUSTOMER_STAGE
FILE_FORMAT = (
    TYPE = CSV
    FIELD_OPTIONALLY_ENCLOSED_BY = '"'
)
ON_ERROR = 'CONTINUE';
`) + note(`<b>Added note:</b> ON_ERROR = CONTINUE skips bad rows, so check the load results afterwards. COPY INTO remembers loaded files (64 days), so the same file is not loaded twice.`),
        "3. Snowpipe": `<p>Create Snowpipe:</p>` + code(`
CREATE PIPE CUSTOMER_PIPE
AUTO_INGEST = TRUE
AS
COPY INTO CUSTOMER_RAW
FROM @CUSTOMER_STAGE
FILE_FORMAT = (
    TYPE = CSV
    FIELD_OPTIONALLY_ENCLOSED_BY = '"'
);
`) + note(`<b>Note:</b> AUTO_INGEST requires the appropriate cloud notification configuration and integration. <b>Added note:</b> run SHOW PIPES to get the notification channel to point your S3 event notification (or Azure Event Grid) at. Files already in the stage before the pipe existed are not loaded automatically. Load them with COPY INTO or ALTER PIPE ... REFRESH.`),
        "4. Pipe status": `<p>Check Snowpipe status:</p>` + code(`
SELECT SYSTEM$PIPE_STATUS(
    'CUSTOMER_PIPE'
);
`),
        "5. Load history": `<p>Added: check for failed loads in the last 24 hours:</p>` + code(`
SELECT *
FROM TABLE(INFORMATION_SCHEMA.COPY_HISTORY(
    TABLE_NAME => 'CUSTOMER_RAW',
    START_TIME => DATEADD('HOUR', -24, CURRENT_TIMESTAMP())
));
`) + note(`<b>Added note:</b> very small files add overhead, so aim for larger files (roughly 100 to 250 MB compressed is the common guidance).`)
      })}
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"For continuously arriving files, I would use Snowpipe with an external stage and cloud event notifications. Snowpipe automatically loads new files when notifications arrive. For historical data migration or bulk loading, I would use COPY INTO. I would monitor pipe status, load history and rejected records, and avoid excessive small files."</p>
      </details>
      <h3 class="qh">Memory shortcut: C-B</h3>
      <p>Click each letter.</p>
      ${steps([
        ["C · Continuous", "Continuous = Snowpipe."],
        ["B · Bulk", "Bulk = COPY INTO."]
      ])}
      ${note(`<b>Remember:</b> Snowpipe for continuous ingestion; COPY INTO for bulk loading.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is an external stage?", `A stage that points to cloud storage outside Snowflake, such as an S3 bucket or an Azure container.`)}
      ${qa("What is AUTO_INGEST?", `A pipe setting that loads files automatically when cloud storage event notifications arrive.`)}
      ${qa("Does Snowpipe use a Virtual Warehouse?", `No. Snowpipe is serverless, and Snowflake manages the compute and bills it separately.`)}
      ${qa("How do you monitor failed file loads?", `Use COPY_HISTORY, SYSTEM$PIPE_STATUS and the pipe load history views.`)}
      ${qa("What is the difference between Snowpipe and Snowpipe Streaming?", `Snowpipe loads files that are staged first. Snowpipe Streaming writes rows directly through an API without staging files, which gives lower latency.`)}
    `)}
    ${qa("Q9. How do you process semi-structured JSON data in Snowflake?", `
      ${note(`<b>Topic:</b> VARIANT + FLATTEN`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose an API sends the following JSON:</p>
      ${code(`
{
  "customer_id": 101,
  "name": "Anita",
  "policies": [
    {
      "policy_id": "P100",
      "premium": 15000
    },
    {
      "policy_id": "P200",
      "premium": 22000
    }
  ]
}
`)}
      <p>This data is nested and has multiple policies for one customer. How do you store and transform it? Solution: <b>VARIANT and FLATTEN</b>.</p>
      <h3 class="qh">2. Understand the architecture</h3>
      ${flow(["JSON payload", "VARIANT raw table", "FLATTEN|expand arrays", "Relational rows"], 2)}
      <table><tr><th>Function</th><th>Purpose</th></tr><tr><td>VARIANT</td><td>Stores semi-structured data</td></tr><tr><td>PARSE_JSON</td><td>Converts JSON text into VARIANT</td></tr><tr><td>Colon notation</td><td>Accesses JSON attributes</td></tr><tr><td>FLATTEN</td><td>Expands arrays or objects into rows</td></tr></table>
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "1. Raw table": `<p>Create a raw table:</p>` + code(`
CREATE TABLE CUSTOMER_JSON_RAW (
    LOAD_ID NUMBER,
    PAYLOAD VARIANT
);
`) + note(`<b>Added note:</b> keeping the raw layer in VARIANT means new JSON fields do not break the table (schema evolution).`),
        "2. Insert JSON": `<p>Insert JSON:</p>` + code(`
INSERT INTO CUSTOMER_JSON_RAW
SELECT
    1,
    PARSE_JSON('{
        "customer_id": 101,
        "name": "Anita",
        "policies": [
            {"policy_id": "P100", "premium": 15000},
            {"policy_id": "P200", "premium": 22000}
        ]
    }');
`),
        "3. Read fields": `<p>Read JSON fields:</p>` + code(`
SELECT
    PAYLOAD:customer_id::NUMBER AS CUSTOMER_ID,
    PAYLOAD:name::STRING AS CUSTOMER_NAME
FROM CUSTOMER_JSON_RAW;
`) + note(`<b>Added note:</b> without a cast, a string value keeps its quotation marks, so cast with ::STRING. JSON key names are case-sensitive.`),
        "4. Flatten": `<p>Expand nested policies:</p>` + code(`
SELECT
    PAYLOAD:customer_id::NUMBER AS CUSTOMER_ID,
    F.VALUE:policy_id::STRING AS POLICY_ID,
    F.VALUE:premium::NUMBER AS PREMIUM
FROM CUSTOMER_JSON_RAW,
LATERAL FLATTEN(
    INPUT => PAYLOAD:policies
) F;
`) + note(`The FLATTEN operation returns two policy rows for the sample JSON document.`)
      })}
      <p><b>Added: the result of the FLATTEN query</b></p><table><tr><th>CUSTOMER_ID</th><th>POLICY_ID</th><th>PREMIUM</th></tr><tr><td>101</td><td>P100</td><td>15000</td></tr><tr><td>101</td><td>P200</td><td>22000</td></tr></table>
      <h3 class="qh">4. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would store incoming JSON data in a VARIANT column in the raw layer. I can access nested attributes using colon notation and cast them into the required SQL data types. If the JSON contains arrays, I use LATERAL FLATTEN to expand them into individual rows. Then I validate and transform the data into relational tables."</p>
      </details>
      <h3 class="qh">Memory shortcut: S-A-E</h3>
      <p>Click each letter.</p>
      ${steps([
        ["S · Store", "Store using VARIANT."],
        ["A · Access", "Access using path notation."],
        ["E · Expand", "Expand using FLATTEN."]
      ])}
      ${note(`<b>Remember:</b> VARIANT stores, colon accesses, FLATTEN expands.`)}
      <h3 class="qh">5. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is the difference between VARIANT, OBJECT and ARRAY?", `VARIANT can hold any semi-structured value. OBJECT is a set of key-value pairs, and ARRAY is an ordered list of values.`)}
      ${qa("What is LATERAL FLATTEN?", `It expands an array or object into one row per element, joined back to its parent row.`)}
      ${qa("How do you handle schema evolution?", `Keep the raw data in VARIANT so new fields do not break the load, and add the new fields to the relational layer when needed. Snowflake also supports table schema evolution when loading files.`)}
      ${qa("Can Snowflake directly query JSON files?", `Yes. You can query staged JSON files directly, or load them into a VARIANT column first.`)}
      ${qa("What is the difference between PARSE_JSON and TRY_PARSE_JSON?", `PARSE_JSON raises an error on invalid JSON. TRY_PARSE_JSON returns NULL instead.`)}
    `)}
    ${qa("Q10. How do you mask sensitive data based on user roles?", `
      ${note(`<b>Topic:</b> Dynamic Data Masking`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose a CUSTOMER table contains:</p><table><tr><th>Customer ID</th><th>Name</th><th>Email</th></tr><tr><td>101</td><td>Anita</td><td>anita@gmail.com</td></tr><tr><td>102</td><td>Rahul</td><td>rahul@gmail.com</td></tr></table><p>Your company has two types of users:</p><ul><li><b>PII_FULL_ACCESS:</b> authorized users who can see complete email addresses.</li><li><b>ANALYST_ROLE:</b> analysts who should see masked email addresses.</li></ul><p>How do you implement this? Solution: <b>Dynamic Data Masking</b>.</p>
      <h3 class="qh">2. Understand the architecture</h3>
      ${flow(["User queries EMAIL", "Masking policy|checks the role", "PII_FULL_ACCESS|sees the full value", "Other roles|see a masked value"], 1)}
      <p>The masking policy evaluates the role context when a user queries the sensitive column.</p>
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "1. Create the policy": `<p>Create a masking policy:</p>` + code(`
CREATE OR REPLACE MASKING POLICY EMAIL_MASK
AS (VAL STRING)
RETURNS STRING ->
CASE
    WHEN IS_ROLE_IN_SESSION('PII_FULL_ACCESS')
        THEN VAL
    ELSE REGEXP_REPLACE(
        VAL,
        '(^.).*(@.*$)',
        '\\\\1****\\\\2'
    )
END;
`) + note(`<b>Added note:</b> IS_ROLE_IN_SESSION also counts roles inherited through the role hierarchy, while CURRENT_ROLE() matches only the exact active role. Dynamic masking needs Enterprise edition or above.`),
        "2. Apply it": `<p>Apply the policy:</p>` + code(`
ALTER TABLE CUSTOMER
MODIFY COLUMN EMAIL
SET MASKING POLICY EMAIL_MASK;
`),
        "3. Query": `<p>Now query the table:</p>` + code(`
SELECT
    CUSTOMER_ID,
    NAME,
    EMAIL
FROM CUSTOMER;
`) + note(`The email value returned depends on the user's authorized role context.`),
        "4. Test the roles": `<p>Added: test the policy with different roles:</p>` + code(`
USE ROLE ANALYST_ROLE;
SELECT CUSTOMER_ID, NAME, EMAIL FROM CUSTOMER;

USE ROLE PII_FULL_ACCESS;
SELECT CUSTOMER_ID, NAME, EMAIL FROM CUSTOMER;
`),
        "5. Check policies": `<p>Added: see where a policy is applied:</p>` + code(`
SELECT *
FROM TABLE(INFORMATION_SCHEMA.POLICY_REFERENCES(
    POLICY_NAME => 'MY_DB.MY_SCHEMA.EMAIL_MASK'
));
`)
      })}
      <p><b>Added: what each role sees</b></p><table><tr><th>Role</th><th>EMAIL returned for Anita</th></tr><tr><td>PII_FULL_ACCESS</td><td>anita@gmail.com</td></tr><tr><td>ANALYST_ROLE</td><td>a****@gmail.com</td></tr></table>
      <h3 class="qh">4. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would implement Dynamic Data Masking on sensitive columns such as email and phone number. The masking policy checks the active role context and returns the original value only to authorized users; other users see masked values. I would combine this with RBAC and least-privilege access. Finally, I would test the policy using different roles."</p>
      </details>
      <h3 class="qh">Memory shortcut: R-M-V</h3>
      <p>Click each letter.</p>
      ${steps([
        ["R · Role check", "The policy checks the role context."],
        ["M · Mask sensitive data", "Unauthorized roles see masked values."],
        ["V · Verify access", "Test the policy with different roles."]
      ])}
      ${note(`<b>Remember:</b> Masking controls what users see; RBAC controls what users can access.`)}
      <h3 class="qh">5. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is Dynamic Data Masking?", `A column-level policy that masks the column value at query time, depending on who runs the query.`)}
      ${qa("Does masking change the actual stored data?", `No. The data stays unchanged in storage, and only the query result is masked.`)}
      ${qa("What is the difference between masking and row access policies?", `A masking policy changes or hides column values. A row access policy decides which rows a user can see at all.`)}
      ${qa("How does role hierarchy affect masking?", `IS_ROLE_IN_SESSION returns true for roles inherited through the active role's hierarchy. CURRENT_ROLE() matches only the exact active role.`)}
      ${qa("What is the difference between masking and encryption?", `Encryption protects data at rest and in transit. Masking controls what authorized query users see. Masking does not replace encryption.`)}
    `)}
    ${qa("Q11. An ETL job failed halfway through. How do you restart without creating duplicates?", `
      ${note(`<b>Topic:</b> Medallion Architecture + MERGE`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose you have a pipeline:</p><ul><li>1 million records received.</li><li>600,000 records processed successfully.</li><li>The ETL job failed.</li><li>You restart the pipeline.</li></ul><p>How do you prevent the first 600,000 records from being inserted again? The solution involves <b>idempotent processing, deduplication and MERGE</b>.</p>
      ${note(`<b>Added note:</b> a single INSERT or MERGE statement in Snowflake is atomic: it either commits fully or not at all. A "halfway" failure usually means a multi-step job where earlier steps already committed. That is why the whole job must be safe to run again.`)}
      <h3 class="qh">2. Understand the Medallion architecture</h3>
      ${flow(["Source files", "Bronze|raw data", "Silver|clean + deduplicate", "Gold|MERGE on business key", "Reports"], 3)}
      <p><small>Added: diagram drawn by Claude to replace the image link.</small></p>
      <table><tr><th>Layer</th><th>Purpose</th><th>Example</th></tr><tr><td>Bronze</td><td>Raw data</td><td>Original customer files</td></tr><tr><td>Silver</td><td>Cleaned data</td><td>Validated and deduplicated records</td></tr><tr><td>Gold</td><td>Business-ready data</td><td>Customer and policy reporting</td></tr></table>
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "1. MERGE into Gold": `<p>Suppose SILVER_POLICY contains records that need to be loaded into GOLD_POLICY.</p>` + code(`
MERGE INTO GOLD_POLICY T
USING (
    SELECT
        POLICY_ID,
        CUSTOMER_ID,
        PREMIUM,
        UPDATED_AT
    FROM SILVER_POLICY
    QUALIFY ROW_NUMBER() OVER (
        PARTITION BY POLICY_ID
        ORDER BY UPDATED_AT DESC
    ) = 1
) S

ON T.POLICY_ID = S.POLICY_ID

WHEN MATCHED
AND S.UPDATED_AT >= T.UPDATED_AT
THEN UPDATE SET
    T.CUSTOMER_ID = S.CUSTOMER_ID,
    T.PREMIUM = S.PREMIUM,
    T.UPDATED_AT = S.UPDATED_AT

WHEN NOT MATCHED THEN
INSERT (
    POLICY_ID,
    CUSTOMER_ID,
    PREMIUM,
    UPDATED_AT
)
VALUES (
    S.POLICY_ID,
    S.CUSTOMER_ID,
    S.PREMIUM,
    S.UPDATED_AT
);
`) + note(`<b>Added note:</b> this is safe to rerun because a key already in Gold is updated, not inserted again, and running the same MERGE twice leaves the same final result. The condition S.UPDATED_AT &gt;= T.UPDATED_AT also stops an old replayed row from overwriting a newer Gold row.`) + note(`<b>Added note:</b> the QUALIFY step is required. If two source rows match one target row, Snowflake can raise a nondeterministic merge error. Also add a second ORDER BY column (such as an ingestion timestamp or batch ID) so that rows with the same UPDATED_AT always pick the same winner. A NULL UPDATED_AT makes the comparison false, so that row is never updated. Clean NULLs in Silver first.`),
        "2. Audit table": `<p>Added: your list of things to maintain, as a table:</p>` + code(`
CREATE TABLE IF NOT EXISTS ETL_BATCH_AUDIT (
    BATCH_ID STRING,
    FILE_NAME STRING,
    STATUS STRING,
    SOURCE_ROWS NUMBER,
    TARGET_ROWS NUMBER,
    ERROR_DETAILS STRING,
    RETRY_COUNT NUMBER DEFAULT 0,
    STARTED_AT TIMESTAMP_NTZ,
    ENDED_AT TIMESTAMP_NTZ
);
`) + note(`<b>Added note:</b> STATUS can be RUNNING, SUCCESS or FAILED. This is the processing status and retry status from your list.`),
        "3. Track the batch": `<p>Added: how the audit table is used around the load:</p>` + code(`
-- 1. Start or restart the batch (a batch already marked SUCCESS is not touched)
MERGE INTO ETL_BATCH_AUDIT A
USING (SELECT 'B001' AS BATCH_ID, 'policy_file_01.csv' AS FILE_NAME) S
ON A.BATCH_ID = S.BATCH_ID
WHEN MATCHED AND A.STATUS != 'SUCCESS' THEN UPDATE SET
    A.STATUS = 'RUNNING',
    A.RETRY_COUNT = A.RETRY_COUNT + 1,
    A.STARTED_AT = CURRENT_TIMESTAMP()
WHEN NOT MATCHED THEN INSERT (BATCH_ID, FILE_NAME, STATUS, RETRY_COUNT, STARTED_AT)
VALUES (S.BATCH_ID, S.FILE_NAME, 'RUNNING', 0, CURRENT_TIMESTAMP());

-- 2. Run the Gold MERGE from the first tab

-- 3. On success
UPDATE ETL_BATCH_AUDIT
SET STATUS = 'SUCCESS', ENDED_AT = CURRENT_TIMESTAMP()
WHERE BATCH_ID = 'B001';

-- 4. On failure (from the error handler)
UPDATE ETL_BATCH_AUDIT
SET STATUS = 'FAILED', ERROR_DETAILS = 'error message here', ENDED_AT = CURRENT_TIMESTAMP()
WHERE BATCH_ID = 'B001';
`) + note(`<b>Added note:</b> also store SOURCE_ROWS and TARGET_ROWS. Inside a stored procedure (Snowflake Scripting), SQLROWCOUNT gives the rows affected by the last MERGE. Before starting, the pipeline checks the status and skips a batch that is already SUCCESS. Because the Gold MERGE is idempotent, a rerun is still safe even if the status was never updated.`),
        "4. Verify after restart": `<p>Added: confirm that the restart created no duplicates:</p>` + code(`
SELECT POLICY_ID, COUNT(*) AS DUPLICATE_COUNT
FROM GOLD_POLICY
GROUP BY POLICY_ID
HAVING COUNT(*) > 1;
`) + note(`<b>Added note:</b> this query should return no rows. Also compare the row counts in the audit table with the source and target tables.`)
      })}
      <h3 class="qh">4. What is idempotency?</h3>
      <p>This is an important interview concept.</p>
      ${note(`<b>Idempotency</b> means: Running the same processing operation multiple times should produce the same final result without creating duplicate records or unwanted changes.`)}
      <p>For production pipelines, maintain:</p><ul><li>Batch ID.</li><li>File name.</li><li>Processing status.</li><li>Source and target row counts.</li><li>Error details.</li><li>Retry status.</li></ul>
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would design the pipeline using Bronze, Silver and Gold layers. Bronze retains raw data, Silver validates and deduplicates records, and Gold uses MERGE with a business key to insert or update records. I would maintain batch status and row counts in an audit table. This makes the pipeline restartable and idempotent, preventing duplicate records during retries."</p>
      </details>
      <h3 class="qh">Memory shortcut: R-C-B</h3>
      <p>Click each letter.</p>
      ${steps([
        ["R · Raw (Bronze)", "Added: keep the original data as it arrived."],
        ["C · Clean (Silver)", "Added: validate and deduplicate the records."],
        ["B · Business-ready (Gold)", "Added: load with MERGE so reports see one row per key."]
      ])}
      ${note(`<b>Remember:</b> Bronze → Silver → Gold; retry safely using keys + deduplication + MERGE.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is idempotency?", `Added: Running the same operation more than once gives the same final result, with no duplicates or unwanted changes. For example, running the Gold MERGE twice leaves GOLD_POLICY exactly as it was after the first run.`)}
      ${qa("Why do we use MERGE?", `Added: MERGE inserts new keys and updates existing keys in one atomic statement. A plain INSERT would add the same rows again on every retry, but MERGE matches on the business key, so a retry only updates rows that already exist.`)}
      ${qa("How do you handle duplicate records?", `Added: Deduplicate in Silver by the business key, keeping the latest row with ROW_NUMBER() and QUALIFY, and add a tie-breaker column. Deduplicate the MERGE source as well, because several source rows matching one target row can cause a merge error. Log the rejected duplicates in an exception table.`)}
      ${qa("How do you implement audit logging?", `Added: Keep an audit table with batch ID, file name, status, source and target row counts, error details and retry count. Write RUNNING when a batch starts and SUCCESS or FAILED when it ends. On restart, skip batches that are already SUCCESS and alert on FAILED ones.`)}
      ${qa("How do you recover a failed Stream-based pipeline?", `Added: A stream offset moves forward only when the DML that reads it commits. If the task or MERGE failed, the changes are still in the stream, so fix the cause and rerun. Using MERGE makes the rerun safe. If the stream has gone stale (outside the data retention period), recreate it and reconcile or reload the table, then check TASK_HISTORY to find why the task failed.`)}
    `)}

    ${qa("Q12. A JOIN between two very large tables is running slowly. How do you optimize it?", `
      ${note(`<b>Topic:</b> Query Profile + Join Optimization`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose you have:</p><ul><li>POLICY table – 100 million records.</li><li>CLAIMS table – 200 million records.</li></ul><p>You execute:</p>
      ${code(`
SELECT *
FROM POLICY P
JOIN CLAIMS C
    ON P.POLICY_ID = C.POLICY_ID;
`)}
      <p>The query takes a long time.</p>
      <p>How do you optimize it?</p>
      <h3 class="qh">2. Understand the workflow</h3>
      ${flow(["Slow JOIN query", "Query Profile|find the JOIN node", "Check the areas below", "Fix keys, filters, columns", "Compare time|before and after"], 1)}
      <p><small>Added: diagram drawn by Claude.</small></p>
      <p>Check these important areas:</p>
      <table><tr><th>Area</th><th>What to investigate</th></tr><tr><td>Join cardinality</td><td>Are too many rows generated?</td></tr><tr><td>Join keys</td><td>Are correct keys being used?</td></tr><tr><td>Data movement</td><td>Is redistribution expensive?</td></tr><tr><td>Data skew</td><td>Are some keys disproportionately common?</td></tr><tr><td>Spilling</td><td>Is intermediate data exceeding memory?</td></tr><tr><td>Filtering</td><td>Can unnecessary records be eliminated early?</td></tr></table>
      <h3 class="qh">3. Practical SQL</h3>
      ${tabset({
        "1. Filter first": `<p>Instead of joining all records, filter first:</p>` + code(`
WITH RECENT_POLICY AS (
    SELECT
        POLICY_ID,
        CUSTOMER_ID
    FROM POLICY
    WHERE EFFECTIVE_DATE >=
          DATEADD('YEAR', -1, CURRENT_DATE())
),

RECENT_CLAIMS AS (
    SELECT
        POLICY_ID,
        CLAIM_AMOUNT
    FROM CLAIMS
    WHERE CLAIM_DATE >=
          DATEADD('YEAR', -1, CURRENT_DATE())
)

SELECT
    P.CUSTOMER_ID,
    COUNT(*) AS CLAIM_COUNT,
    SUM(C.CLAIM_AMOUNT) AS TOTAL_CLAIMS

FROM RECENT_POLICY P

JOIN RECENT_CLAIMS C
    ON P.POLICY_ID = C.POLICY_ID

GROUP BY P.CUSTOMER_ID;
`) + `<p>This reduces the input data before joining.</p>` + note(`<b>Added note:</b> this query answers a different question from the first one. It only counts last year's claims on policies that became effective in the last year, so a recent claim on an older policy is dropped. Check that this matches the business need. If it does not, filter only CLAIMS by CLAIM_DATE and keep all policies.`) + note(`<b>Added note:</b> Snowflake can often push simple filters down by itself, so confirm in Query Profile that the filter is applied at the table scan and that most micro-partitions are skipped. Choosing only the needed columns also reduces the data moved by the JOIN.`),
        "2. Check key skew": `<p>Added: find the join keys that appear most often in CLAIMS:</p>` + code(`
SELECT
    POLICY_ID,
    COUNT(*) AS CLAIM_ROWS
FROM CLAIMS
GROUP BY POLICY_ID
ORDER BY CLAIM_ROWS DESC
LIMIT 20;
`) + note(`<b>Added note:</b> a few very large counts point to data skew. Repeat the check on POLICY. If the same key repeats on both sides, the JOIN is many-to-many and the output can be much larger than the inputs.`),
        "3. Check spilling": `<p>Added: find recent queries that spilled data and see how well they pruned partitions:</p>` + code(`
SELECT
    QUERY_ID,
    TOTAL_ELAPSED_TIME,
    BYTES_SCANNED,
    PARTITIONS_SCANNED,
    PARTITIONS_TOTAL,
    BYTES_SPILLED_TO_LOCAL_STORAGE,
    BYTES_SPILLED_TO_REMOTE_STORAGE
FROM SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY
WHERE START_TIME >= DATEADD('DAY', -1, CURRENT_TIMESTAMP())
ORDER BY BYTES_SPILLED_TO_REMOTE_STORAGE DESC
LIMIT 10;
`) + note(`<b>Added note:</b> ACCOUNT_USAGE views can lag, so the newest queries may not appear yet.`)
      })}
      <h3 class="qh">4. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would first inspect the JOIN operator in Query Profile and compare input and output row counts to identify row explosion. I would validate join keys, filter unnecessary records early and select only required columns. I would also investigate data skew, redistribution and spilling. Finally, I would compare query performance after optimization."</p>
      </details>
      <h3 class="qh">Memory shortcut: K-F-R-S</h3>
      <p>Click each letter.</p>
      ${steps([
        ["K · Keys", "Added: check that the join keys are correct and not duplicated."],
        ["F · Filters", "Added: filter early and select only the columns you need."],
        ["R · Rows", "Added: compare input and output rows at the JOIN node to spot row explosion."],
        ["S · Spilling", "Added: look for data spilled to local or remote storage."]
      ])}
      ${note(`<b>Remember:</b> Check join logic before increasing warehouse size.`)}
      <h3 class="qh">5. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is a many-to-many JOIN?", `Added: Both tables have several rows for the same join key, so every matching pair is returned. A key with 3 rows on each side returns 9 rows, so the result can be far bigger than either input.`)}
      ${qa("What causes row explosion?", `Added: The JOIN returns far more rows than it reads. Common causes are duplicate keys on both sides, a missing or wrong join condition (a cartesian product), and joining on a column that is not unique. Query Profile can flag an exploding join, and the JOIN node shows output rows much larger than input rows.`)}
      ${qa("What is data skew?", `Added: A few key values are far more common than the rest, for example a default or NULL key, so a large share of the rows share the same key. Check the key distribution with GROUP BY and COUNT, then filter or handle those keys separately.`)}
      ${qa("Does clustering always improve JOIN performance?", `Added: No. Clustering helps when queries filter on the clustering key, because Snowflake can skip micro-partitions. It does not make every JOIN faster, it has a maintenance cost, and it is not worth it on small tables or when pruning is already effective.`)}
      ${qa("How do you identify spilling in Query Profile?", `Added: Open the expensive node, such as the Join or Aggregate, and check its statistics for bytes spilled to local storage and to remote storage. Remote spilling is the more serious sign. You can also compare the spill columns in QUERY_HISTORY.`)}
    `)}
    ${qa("Q13. How do you prevent duplicate file ingestion in Snowflake?", `
      ${note(`<b>Topic:</b> Load Metadata + File Tracking`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose your source system sends:</p>
      ${code(`
customer_01.csv
customer_02.csv
customer_03.csv
customer_01.csv
`)}
      <p>The same file is delivered twice.</p>
      <p>You don't want to process customer_01.csv again.</p>
      <p>How do you prevent duplicate ingestion?</p>
      <h3 class="qh">2. Understand the architecture</h3>
      ${flow(["File arrives", "Check audit table|already processed?", "Load file|if new, COPY INTO", "Validate records", "Mark processed|audit table"], 1)}
      <p><small>Added: diagram drawn by Claude to replace the image link.</small></p>
      <p>The workflow:</p>
      <ol><li>File arrives.</li><li>Check whether it was previously processed.</li><li>If already processed, skip it.</li><li>Otherwise, load the file.</li><li>Validate the records.</li><li>Mark the file as successfully processed.</li></ol>
      <h3 class="qh">3. Important concept: Snowflake Load Metadata</h3>
      <p>Snowflake maintains file-loading metadata for COPY INTO and Snowpipe to help prevent repeated loading of recently loaded files.</p>
      <p>However, this metadata has retention and scope limitations.</p>
      <p>For robust production-level control, maintain your own ingestion audit table.</p>
      ${note(`<b>Added note:</b> for COPY INTO, the load metadata is kept per target table and records the file name, file size, ETag, rows parsed, last load time and errors. It expires after 64 days. Snowpipe keeps its own metadata per pipe, and its load history is kept for 14 days. Snowpipe also does not reload a file with the same name even if the file was modified. Avoid loading the same files with both COPY INTO and Snowpipe.`)}
      <h3 class="qh">4. Practical SQL</h3>
      ${tabset({
        "1. Audit table": `<p>Create an audit table:</p>` + code(`
CREATE TABLE FILE_INGEST_AUDIT (
    FILE_NAME STRING,
    FILE_CHECKSUM STRING,
    LOAD_STATUS STRING,
    LOADED_AT TIMESTAMP_NTZ
);
`),
        "2. Check the file": `<p>Check whether the file was processed:</p>` + code(`
SELECT *
FROM FILE_INGEST_AUDIT
WHERE FILE_CHECKSUM = 'example_checksum'
AND LOAD_STATUS = 'SUCCESS';
`) + note(`<b>Added note:</b> 'example_checksum' is a placeholder. You can take a checksum for a staged file from the md5 column of LIST @stage_name, or from METADATA$FILE_CONTENT_KEY when you query staged files. For external cloud storage this value can be the cloud provider's ETag, which is not always a plain MD5, so use the same source every time.`),
        "3. Load the file": `<p>Load the file:</p>` + code(`
COPY INTO CUSTOMER_RAW
FROM @CUSTOMER_STAGE
FILE_FORMAT = (TYPE = CSV)
ON_ERROR = 'ABORT_STATEMENT';
`) + note(`<b>Added note:</b> as written, this loads every file in the stage that Snowflake has not already loaded into CUSTOMER_RAW. To load only the file you checked, name it, for example FILES = ('customer_01.csv'), or use PATTERN.`),
        "4. Record the file": `<p>After successful validation, record the file:</p>` + code(`
INSERT INTO FILE_INGEST_AUDIT
VALUES (
    'customers_20261220.csv',
    'example_checksum',
    'SUCCESS',
    CURRENT_TIMESTAMP()
);
`) + note(`<b>Added note:</b> naming the columns, as in INSERT INTO FILE_INGEST_AUDIT (FILE_NAME, FILE_CHECKSUM, LOAD_STATUS, LOADED_AT), is safer, because the VALUES list then does not depend on the column order of the table.`),
        "5. Load history": `<p>Added: see which files Snowflake loaded into the table in the last 7 days:</p>` + code(`
SELECT
    FILE_NAME,
    LAST_LOAD_TIME,
    STATUS,
    ROW_COUNT,
    ROW_PARSED
FROM TABLE(INFORMATION_SCHEMA.COPY_HISTORY(
    TABLE_NAME => 'CUSTOMER_RAW',
    START_TIME => DATEADD('DAY', -7, CURRENT_TIMESTAMP())
));
`)
      })}
      <p>In a production implementation, coordinate file claims, loading and audit updates so concurrent processes cannot process the same file unintentionally.</p>
      ${note(`<b>Added note:</b> Snowflake sets a load status on the files named in a COPY statement, so two parallel COPY statements do not load the same file into the same table. Your own audit table has no such protection. One common idea is to insert a CLAIMED row for the file first and let only the process that inserted it continue. Test this under concurrent runs before relying on it.`)}
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"I would use Snowflake's file load metadata as the first protection against duplicate file loading. For stronger control, I would maintain an ingestion audit table containing file name, checksum, processing status and load timestamp. Before processing, I would check whether the file was already successfully loaded. I would also deduplicate records using business keys because different files can contain the same business data."</p>
      </details>
      <h3 class="qh">Memory shortcut: C-L-V-M</h3>
      <p>Click each letter.</p>
      ${steps([
        ["C · Check file", "Added: look the file up in the audit table first."],
        ["L · Load file", "Added: load it only if it is new."],
        ["V · Validate records", "Added: check the loaded rows before you trust them."],
        ["M · Mark processed", "Added: record the file as SUCCESS in the audit table."]
      ])}
      ${note(`<b>Remember:</b> File-level deduplication + Row-level deduplication.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("How does Snowflake identify previously loaded files?", `Added: For each target table it keeps load metadata: the file name, file size, ETag, rows parsed, last load time and any errors. When COPY INTO runs, files already recorded in that metadata are skipped.`)}
      ${qa("How long does Snowflake retain load metadata?", `Added: For COPY INTO the load metadata expires after 64 days, and Snowpipe load history is kept for 14 days. If a staged file's LAST_MODIFIED date is older than 64 days and Snowflake cannot tell whether it was loaded, COPY skips it unless you set LOAD_UNCERTAIN_FILES or FORCE.`)}
      ${qa("What happens if a file is reloaded using FORCE = TRUE?", `Added: FORCE = TRUE loads all files and ignores the load metadata, so files that were already loaded are loaded again and their rows are duplicated in the table. Snowflake does not remove the duplicate rows for you.`)}
      ${qa("Can two different files contain duplicate records?", `Added: Yes. For example, a correction file can repeat rows from an earlier file. File-level checks do not catch this, so also deduplicate rows by business key, for example with QUALIFY ROW_NUMBER() or MERGE.`)}
      ${qa("Why should we maintain a checksum?", `Added: A file name can be reused for different content, and the same content can arrive under a different name. A checksum identifies the content, so you can detect a re-delivered identical file and also a changed file with the same name.`)}
    `)}
    ${qa("Q14. What are Apache Iceberg Tables in Snowflake?", `
      ${note(`<b>Topic:</b> Advanced Snowflake / Lakehouse`)}
      <h3 class="qh">1. Understand the problem</h3>
      <p>Suppose an organization stores large amounts of data in AWS S3 or Azure storage.</p>
      <p>The organization wants to access the same data using different processing engines, such as:</p><ul><li>Snowflake</li><li>Apache Spark</li><li>Other compatible query engines</li></ul>
      <p>They don't want to depend entirely on one proprietary table format.</p>
      <p>Solution: Apache Iceberg.</p>
      <h3 class="qh">2. Understand Apache Iceberg architecture</h3>
      ${stack(["Snowflake · Spark · other engines|Query engines", "Catalog|Tracks table metadata and location", "Metadata · manifests · snapshots|Describe table structure and state", "Data files (Parquet)|Stored in S3 or Azure storage"], 2)}
      <p><small>Added: diagram drawn by Claude to replace the image link.</small></p>
      <p>Apache Iceberg is an open table format.</p>
      <p>It organizes table data using:</p>
      <table><tr><th>Component</th><th>Purpose</th></tr><tr><td>Data files</td><td>Store actual records, commonly Parquet</td></tr><tr><td>Metadata files</td><td>Describe table structure and state</td></tr><tr><td>Manifest files</td><td>Track data files</td></tr><tr><td>Snapshots</td><td>Represent table states over time</td></tr><tr><td>Catalog</td><td>Tracks table metadata and location</td></tr></table>
      <h3 class="qh">3. How Snowflake works with Iceberg</h3>
      <p>Snowflake supports Iceberg tables with supported storage and catalog configurations.</p>
      <p>Two important concepts:</p><ul><li><b>External Volume:</b> Provides access to cloud storage.</li><li><b>Catalog Integration:</b> Connects Snowflake to the relevant catalog, where applicable.</li></ul>
      <p>There are different management models, including Snowflake-managed and externally managed Iceberg tables. Their configuration and supported operations differ.</p>
      ${note(`<b>Added note:</b> Snowflake-managed tables use CATALOG = 'SNOWFLAKE', and Snowflake can read and write them. Newer Snowflake releases also let a Snowflake-managed table use Snowflake-provided storage with EXTERNAL_VOLUME = 'SNOWFLAKE_MANAGED', so no external volume object is needed. This area changes often, so check the current documentation.`)}
      <h3 class="qh">4. Practical SQL</h3>
      ${tabset({
        "1. Create the table": `<p>Illustrative Snowflake-managed Iceberg table:</p>` + code(`
CREATE ICEBERG TABLE CUSTOMER_ICEBERG
EXTERNAL_VOLUME = 'MY_EXTERNAL_VOLUME'
CATALOG = 'SNOWFLAKE'
BASE_LOCATION = 'customer_iceberg/';
`) + note(`<b>Added note:</b> the CREATE ICEBERG TABLE syntax for a Snowflake-managed table expects column definitions, or a CTAS or clone source. As written, this example has none, so it will not run as it is. A corrected version that matches the columns used in the next tab:`) + code(`
CREATE ICEBERG TABLE CUSTOMER_ICEBERG (
    CUSTOMER_ID INT,
    CUSTOMER_NAME STRING
)
EXTERNAL_VOLUME = 'MY_EXTERNAL_VOLUME'
CATALOG = 'SNOWFLAKE'
BASE_LOCATION = 'customer_iceberg/';
`),
        "2. Query it": `<p>Query it:</p>` + code(`
SELECT
    CUSTOMER_ID,
    CUSTOMER_NAME
FROM CUSTOMER_ICEBERG
LIMIT 10;
`),
        "3. Inspect Iceberg files": `<p>Inspect Iceberg files:</p>` + code(`
SELECT *
FROM TABLE(
    INFORMATION_SCHEMA.ICEBERG_TABLE_FILES(
        TABLE_NAME => 'CUSTOMER_ICEBERG'
    )
);
`) + note(`<b>Added note:</b> the documentation describes ICEBERG_TABLE_FILES for externally managed Iceberg tables. CUSTOMER_ICEBERG above is Snowflake-managed (CATALOG = 'SNOWFLAKE'), so this call may not work for it. For a Snowflake-managed table, this returns the location of the root metadata file. It needs a role with OWNERSHIP on the table:`) + code(`
SELECT SYSTEM$GET_ICEBERG_TABLE_INFORMATION('CUSTOMER_ICEBERG');
`),
        "4. External volume": `<p>Added: an illustrative external volume for S3 (the names, bucket and role are placeholders):</p>` + code(`
CREATE EXTERNAL VOLUME MY_EXTERNAL_VOLUME
    STORAGE_LOCATIONS = (
        (
            NAME = 'my-s3-location'
            STORAGE_PROVIDER = 'S3'
            STORAGE_BASE_URL = 's3://my-company-bucket/iceberg/'
            STORAGE_AWS_ROLE_ARN = 'arn:aws:iam::123456789012:role/my-snowflake-role'
        )
    );
`) + note(`<b>Added note:</b> after creating it, run DESC EXTERNAL VOLUME MY_EXTERNAL_VOLUME and use the AWS values it returns to finish the trust relationship on the IAM role. For Azure or GCS, the storage settings differ.`)
      })}
      <p>The external volume and other prerequisites must already be configured. Exact syntax and capabilities depend on the selected Iceberg table type and catalog.</p>
      <h3 class="qh">5. Interview-ready answer</h3>
      <details class="q tip"><summary>💡 Click to reveal the answer you can say in the interview</summary>
        <p>"Apache Iceberg is an open table format that tracks data files using metadata, manifests and snapshots. Snowflake supports Iceberg tables, allowing organizations to query lakehouse data while maintaining interoperability with other engines. I would explain the role of the catalog and external volume, and clarify whether Snowflake or an external catalog manages the table."</p>
      </details>
      <h3 class="qh">Memory shortcut: D-M-S-C</h3>
      <p>Click each letter.</p>
      ${steps([
        ["D · Data files", "Added: the actual records, commonly Parquet."],
        ["M · Metadata", "Added: describes the table structure and state."],
        ["S · Snapshots", "Added: the table state at a point in time."],
        ["C · Catalog", "Added: tracks the table and where its metadata is."]
      ])}
      ${note(`<b>Remember:</b> Iceberg = Open Format + Data Files + Metadata + Snapshots.`)}
      <h3 class="qh">6. Possible follow-up questions</h3>
      <p>Click a question to check your answer. These short answers were added to your notes, so compare them with your own.</p>
      ${qa("What is the difference between Iceberg tables and native Snowflake tables?", `Added: A native table stores data in Snowflake's own internal format, fully managed by Snowflake. An Iceberg table uses the open Iceberg format with Parquet data files, so other engines can read the same data. Some features and operations differ between the two, so check the current documentation.`)}
      ${qa("What is an external volume?", `Added: A Snowflake object that holds the cloud storage location, such as an S3 bucket path, and the identity Snowflake uses to access it. Iceberg tables use it to read and write their data and metadata files.`)}
      ${qa("What is a catalog?", `Added: The component that tracks Iceberg tables and the location of each table's current metadata file. It can be Snowflake itself or an external catalog, connected to Snowflake through a catalog integration.`)}
      ${qa("What are Iceberg snapshots?", `Added: A snapshot is the state of the table at a point in time, meaning the set of data files that made up the table after a commit. Every change creates a new snapshot, which gives consistent reads and lets you look at earlier table states.`)}
      ${qa("What is the difference between Snowflake-managed and externally managed Iceberg tables?", `Added: With a Snowflake-managed table, Snowflake is the catalog and can read and write the table. With an externally managed table, another catalog owns the metadata, and Snowflake needs a catalog integration and a refresh to see new snapshots. Supported operations differ, so check the current documentation.`)}
    `)}

    <!-- ADD NEW FULL-ANSWER QUESTIONS ABOVE THIS LINE (copy the whole qa( ... ) block of Q1) -->

    <!-- QUESTIONS-END MARKER, do not remove. snowflake-interview-2.js inserts Q11 and later questions above this text: <h2 class="s">Snowflake basics</h2> -->

    <h2 class="s">Shortcuts / Hints</h2>
    <style>
      table.rev td:first-child{width:3em;text-align:center}
      table.rev.hide-sol td:nth-child(3){filter:blur(7px);transition:filter .15s}
      table.rev.hide-sol td:nth-child(3):hover{filter:none}
    </style>
    <p>Use this table for quick revision before your interview.</p>
    <p><label><input type="checkbox" onchange="this.closest('p').nextElementSibling.classList.toggle('hide-sol',this.checked)"> Hide the solutions to test yourself (hover over a blurred answer to peek, untick to show all)</label></p>
    <table class="rev">
      <tr><th>Q</th><th>Interview scenario</th><th>Solution to remember</th></tr>
      <tr><td>1</td><td>Query running slowly</td><td>Query Profile, pruning, clustering</td></tr>
      <tr><td>2</td><td>Accidentally deleted data</td><td>Time Travel, UNDROP</td></tr>
      <tr><td>3</td><td>Create test environment</td><td>Zero-Copy Cloning</td></tr>
      <tr><td>4</td><td>Incremental processing</td><td>Streams</td></tr>
      <tr><td>5</td><td>Automate incremental pipeline</td><td>Streams + Tasks + MERGE</td></tr>
      <tr><td>6</td><td>Too many concurrent users</td><td>Separate WH + Multi-cluster</td></tr>
      <tr><td>7</td><td>Snowflake cost increasing</td><td>Compute + Storage + Transfer</td></tr>
      <tr><td>8</td><td>Automatically load files</td><td>Snowpipe / COPY INTO</td></tr>
      <tr><td>9</td><td>Semi-structured JSON</td><td>VARIANT + FLATTEN</td></tr>
      <tr><td>10</td><td>Mask sensitive data</td><td>Masking Policies + RBAC</td></tr>
      <tr><td>11</td><td>ETL failed halfway</td><td>Bronze → Silver → Gold + MERGE</td></tr>
      <tr><td>12</td><td>Large JOIN running slowly</td><td>Query Profile + Join optimization</td></tr>
      <tr><td>13</td><td>Duplicate file ingestion</td><td>Load Metadata + Audit Table</td></tr>
      <tr><td>14</td><td>Apache Iceberg</td><td>Open Format + Metadata + Snapshots</td></tr>
      <!-- ADD NEW SHORTCUT ROWS ABOVE THIS LINE: <tr><td>15</td><td>Scenario</td><td>Solution</td></tr> -->
    </table>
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

/* ---- IMAGES (embedded in this file; you do not need to edit anything below) ---- */
(function(){
  var IMG={"@@IMG_QP@@":"data:image/jpeg;base64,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/FgXoCDtQvP/AFXnw/4FfrfB+LAvQEHahBkREQEREA7l516ur4B6I/XCj/CnXoo7l516ur4B6I/XCj/CnQej0REBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQQ6oiGuhqXGzMpiceQkgg/Zb9qkubnBNyLjuKr2Nc0tc0EEWII3qOKKJoysdMxo3BsrgB8wvsQcocKxSCjlpIqVsprsNp6R8mdoEDmBzXF1zcts64AvtB3XustdhFfXRnCXwuhgbPUTCsD22LZWyAAC+YOBlsdlrNO3bZdKaJlv7Wfzp9awYZT66ijkknnLze51pHdSMhz1XheMYrH2cbsLljhgp2vjcx7szZWve9t7jKA0ZcwvtOwbFuaFj6bAosPfTxwzuaYQxjrh28F/LYjsjfbt27VsOJM52fzrvWskNLDC8vYzs3b3OcXOP7TtQZW7lVEQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQUcARYqwwsJvYLIiDFqGciahnIsqIMWoZyJqGciyogxahnImoZyLKiDFqGciahnIsqIMWoZyJqGciyogxahnImoZyLKiDFqGciahnIsqIMWoZyJqGciyogxahnImoZyLKiDFqGciahnIsqIMWoZyJqGciyogxahnImoZyLKiDFqGciahnIsqIMWoZyJqGciyogxahnImoZyLKiDFqGciahnIsqIMWoZyJqGciyogxiBnIFe1obuCqiDzt1Xnw/4FfrfB+LAvQEHahef+q8+H/Ar9b4PxYF6Ag7UIMiIiAiIgHcvOvV1fAPRH64Uf4U69FHcvOvV1fAPRH64Uf4U6D0eiIgIiICIiAiIgIiICIiAiIgIiICIiAiEgLC+qp2us6VgPylBmRYOOU3Px9IJxym5+PpBBnRYOOU3Px9IJxym5+PpBBnRYOOU3Px9IJxym5+PpBBnRYOOU3Px9IJxym5+PpBBnRYOOU3Px9IJxym5+PpBBnRYOOU3Px9IJxym5+PpBBnO4qHg392xft+8rKaumIP5ePpBQsEqYGYVA18rA4N2gu+VBtEWDjlNz8fSCccpufj6QQZ0WDjlNz8fSCccpufj6QQZ0WDjlNz8fSCccpufj6QQZ0WDjlNz8fSCccpufj6QQZ0WDjlNz8fSCccpufj6QQZ0WDjlNz8fSCccpufj6QQZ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"};
  COURSES.forEach(function(c){c.sections.forEach(function(sec){sec.pages.forEach(function(p){
    if(p.h){for(var k in IMG){p.h=p.h.split(k).join(IMG[k])}}
  })})});
})();
