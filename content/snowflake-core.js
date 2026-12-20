/* SNOWFLAKE: CORE NOTES
   Generated from your OneNote exports. Each page is {id, t, h}. To change a page, edit its text between the backticks.
   For big additions, send the new notes to Claude and ask for a regenerated version of this file. */
HUB.section("snowflake", {ic:"📘",name:"Foundations",pages:[  {id:"sf-what-is-snowflake", t:"What is Snowflake?", h:`
<h2 class="s">Visual overview</h2>
${stack(["Cloud Services|Authentication · optimizer · metadata", "Query Processing|Virtual warehouses (compute)", "Storage|Micro-partitions in cloud object storage"],null)}

<p>Snowflake is a cloud-native, fully managed DATA PLATFORM delivered as Software-as-a-Service (SaaS). It was purpose-built for the cloud from the ground up — it is NOT a port of an on-prem database. Snowflake supports data warehousing, data lakes, data engineering, data science, data application development, and secure data sharing.</p>
<h2 class="s">Why it matters</h2>
<ul><li>No infrastructure to manage: no tuning, no indexing, no vacuuming.</li><li>True separation of storage and compute, so each scales independently.</li><li>Near-zero maintenance: Snowflake handles patches, upgrades and backups.</li><li>Multi-cloud: runs natively on AWS, Microsoft Azure and Google Cloud.</li><li>Pay only for what you use (storage and compute are billed separately).</li></ul>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"Snowflake is a cloud-native, SaaS data platform with a unique multi-cluster shared-data architecture that separates storage, compute, and cloud services into three independent layers." </p></details>
<h2 class="s">Common pitfalls</h2>
<ul><li>Snowflake is NOT open source.</li><li>Snowflake is NOT a database you install on your own servers.</li><li>Snowflake does NOT use traditional row-based storage.</li><li>You do NOT choose the underlying hardware; Snowflake manages it.</li></ul>
`},
  {id:"sf-snowflake-editions", t:"Snowflake Editions", h:`
<h2 class="s">Visual overview</h2>
${flow(["Standard|Core features", "Enterprise|Multi-cluster · 90-day TT", "Business Critical|Tri-Secret Secure", "VPS|Virtual Private Snowflake"],null)}

<p>Snowflake offers four editions, each adding features on top of the previous</p>
<h2 class="s">The four editions</h2>
<div class="tabs">
<div class="tl"><button>Standard</button><button>Enterprise</button><button>Business Critical</button><button>Virtual Private Snowflake (VPS)</button></div>
<div class="tp">
<ul><li>Full SQL data warehouse</li><li>Time Travel: up to 1 day</li><li>No multi-cluster warehouses (auto-scaling)</li><li>Basic security (always encrypted)</li><li>Good for: small teams, dev/test environments</li></ul></div>
<div class="tp">
<ul><li>Everything in Standard PLUS:</li><li>Time Travel: up to 90 days</li><li>Multi-cluster warehouses (auto-scale for concurrency)</li><li>Materialized views</li><li>Column-level security</li><li>Search optimization service</li><li>Dynamic data masking</li><li>Good for: most production workloads</li></ul></div>
<div class="tp">
<ul><li>Everything in Enterprise PLUS:</li><li>HIPAA, PCI-DSS, SOC 1/2, FedRAMP compliance</li><li>Customer-managed encryption keys (Tri-Secret Secure)</li><li>AWS PrivateLink / Azure Private Link / GCP Private Service Connect</li><li>Database failover and replication</li><li>Good for: healthcare, finance, government</li></ul></div>
<div class="tp">
<ul><li>Everything in Business Critical PLUS:</li><li>Completely isolated Snowflake environment</li><li>Dedicated metadata store and virtual servers</li><li>Highest level of security</li><li>Good for: financial institutions, government agencies</li></ul></div></div>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ol>
<li>"Which edition supports multi-cluster warehouses?" Answer: Enterprise and above (NOT Standard).</li>
<li>"Which edition supports 90-day Time Travel?" Answer: Enterprise and above.</li>
<li>"Which edition supports Tri-Secret Secure?" Answer: Business Critical and above.</li>
</ol></details>
<pre><code>-- Check your current Snowflake edition
SELECT CURRENT_VERSION();
SELECT SYSTEM$GET_SNOWFLAKE_EDITION();  -- Returns edition name

-- Account-level information
SELECT CURRENT_ACCOUNT();
SELECT CURRENT_REGION();
SELECT CURRENT_ORGANIZATION_NAME();</code></pre>
`},
  {id:"sf-traditional-vs-cloud-datawarehouse", t:"Traditional Vs Cloud Datawarehouse", h:`
<p>Comparison of traditional on-premises data warehouses versus Snowflake's cloud-native approach:</p>
<table>
<thead>
<tr>
<th>TRADITIONAL (On-Prem / Legacy)</th>
<th>SNOWFLAKE (Cloud-Native)</th>
</tr>
</thead>
<tbody>
<tr>
<td>Fixed hardware provisioned upfront</td>
<td>Elastic, pay-as-you-go</td>
</tr>
<tr>
<td>Storage and compute tightly coupled</td>
<td>Storage and compute fully separated</td>
</tr>
<tr>
<td>Scaling requires downtime / procurement</td>
<td>Scale up/down in seconds, no downtime</td>
</tr>
<tr>
<td>Manual tuning (indexes, partitions, vacuum, statistics updates)</td>
<td>Automatic optimization (micro-partitions, auto-clustering, pruning)</td>
</tr>
<tr>
<td>Concurrency limited by shared resources</td>
<td>Independent warehouses = no contention</td>
</tr>
<tr>
<td>Maintenance windows required</td>
<td>Zero-downtime upgrades by Snowflake</td>
</tr>
<tr>
<td>Licensing: large upfront cost</td>
<td>Pay per second of compute + storage</td>
</tr>
<tr>
<td>Examples: Teradata, Oracle, Netezza, IBM Db2 Warehouse</td>
<td>Examples: Snowflake, BigQuery, Redshift Serverless, Synapse Serverless</td>
</tr>
</tbody>
</table>
`}]});

HUB.section("snowflake", {ic:"🏗️",name:"Architecture",pages:[  {id:"sf-layer-1-cloud-service-layer", t:"Layer-1: Cloud Service Layer", h:`
<h2 class="s">Visual overview</h2>
${stack(["Cloud Services|Authentication · optimizer · metadata", "Query Processing|Virtual warehouses (compute)", "Storage|Micro-partitions in cloud object storage"],0)}

<p>The "brain" of Snowflake. It coordinates all activities across the platform. This layer runs 24/7 and is shared across all Snowflake accounts in a region.</p>
<p><strong>COST:</strong> Generally FREE — only charged if cloud services usage exceeds 10% of daily warehouse compute. This is rare.</p>
<p><strong>Meta Data Store:</strong> It means, this metadata enables PRUNING — Snowflake skips micro-partitions that cannot contain relevant data, dramatically reducing scan volume.</p>
<ul>
<li>Row count, byte size, min/max values per column per micro-partition</li>
<li>Clustering depth information</li>
<li>Number of distinct values per column</li>
<li>NULL count per column</li>
</ul>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>The Cloud Services Layer handles ALL coordination tasks: authentication, query optimization, metadata management, and result caching. It runs continuously and is shared across the Snowflake deployment.</p>
<ul>
<li>Is there a cost for the Cloud Services Layer?" Answer: Only if it exceeds 10% of daily compute credits.</li>
<li>Where is the result cache stored?" Answer: In the Cloud Services Layer (NOT the warehouse).</li>
</ul></details>
<pre><code>-- Queries that hit the RESULT CACHE (Cloud Services Layer, no warehouse needed):
-- Run this query twice — second execution uses cached result
SELECT COUNT(*) FROM SNOWFLAKE_SAMPLE_DATA.TPCH_SF1.LINEITEM;

-- Check if result came from cache
SELECT * FROM TABLE(INFORMATION_SCHEMA.QUERY_HISTORY_BY_SESSION())
ORDER BY START_TIME DESC
LIMIT 5;
-- Look at BYTES_SCANNED: if 0 on second run, result was cached</code></pre>
`},
  {id:"sf-layer-2-query-processing-layer-virtual-warehouse", t:"Layer-2: Query Processing Layer (Virtual Warehouse)", h:`
<h2 class="s">Visual overview</h2>
${stack(["Cloud Services|Authentication · optimizer · metadata", "Query Processing|Virtual warehouses (compute)", "Storage|Micro-partitions in cloud object storage"],1)}

<p>Virtual Warehouses are independent compute clusters that execute queries. Each warehouse is an MPP (Massively Parallel Processing) cluster of compute nodes provisioned from the cloud provider.</p>
<table>
<thead>
<tr>
<th>Size</th>
<th>Nodes</th>
<th>Credits/Hour</th>
<th>Use Case</th>
</tr>
</thead>
<tbody>
<tr>
<td>X-Small</td>
<td>1</td>
<td>1</td>
<td>Light queries, dev/test</td>
</tr>
<tr>
<td>Small</td>
<td>2</td>
<td>2</td>
<td>Small team, simple queries</td>
</tr>
<tr>
<td>Medium</td>
<td>4</td>
<td>4</td>
<td>Medium workloads</td>
</tr>
<tr>
<td>Large</td>
<td>8</td>
<td>8</td>
<td>Complex queries</td>
</tr>
<tr>
<td>X-Large</td>
<td>16</td>
<td>16</td>
<td>Heavy ETL</td>
</tr>
<tr>
<td>2X-Large</td>
<td>32</td>
<td>32</td>
<td>Very large workloads</td>
</tr>
<tr>
<td>3X-Large</td>
<td>64</td>
<td>64</td>
<td>Massive processing</td>
</tr>
<tr>
<td>4X-Large</td>
<td>128</td>
<td>128</td>
<td>Extreme workloads</td>
</tr>
<tr>
<td>5X-Large</td>
<td>256</td>
<td>256</td>
<td>Rare, very large</td>
</tr>
<tr>
<td>6X-Large</td>
<td>512</td>
<td>512</td>
<td>Maximum scale-up</td>
</tr>
</tbody>
</table>
<p><strong>IMPORTANT:</strong> Each size DOUBLES the previous — both nodes AND credits.</p>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"Virtual warehouses provide compute resources. They are independent MPP clusters that can be started, stopped, and resized independently."</p>
<ul>
<li>How do you handle more concurrent users? Answer: Multi-cluster warehouse (scale OUT), NOT bigger warehouse.</li>
<li>How do you handle complex/slow queries? Answer: Increase warehouse SIZE (scale UP).</li>
<li>What happens to the local cache when a warehouse suspends? Answer: It is LOST (local SSD cache is ephemeral).</li>
</ul></details>
<pre><code>-- Create a basic warehouse
CREATE WAREHOUSE IF NOT EXISTS LEARNING_WH
    WITH
    WAREHOUSE_SIZE = &#x27;X-SMALL&#x27;
    AUTO_SUSPEND = 300          -- 5 minutes (in seconds)
    AUTO_RESUME = TRUE
    INITIALLY_SUSPENDED = TRUE  -- Don&#x27;t start it immediately
    COMMENT = &#x27;Warehouse for learning exercises&#x27;;

-- Create an ETL warehouse (larger, different settings)
CREATE WAREHOUSE IF NOT EXISTS ETL_WH
    WITH
    WAREHOUSE_SIZE = &#x27;LARGE&#x27;
    AUTO_SUSPEND = 60           -- 1 minute (short because ETL is bursty)
    AUTO_RESUME = TRUE
    INITIALLY_SUSPENDED = TRUE
    MIN_CLUSTER_COUNT = 1
    MAX_CLUSTER_COUNT = 1       -- Single cluster for ETL
    COMMENT = &#x27;Dedicated warehouse for ETL/data loading&#x27;;

-- Create a multi-cluster warehouse for BI (Enterprise Edition+)
CREATE WAREHOUSE IF NOT EXISTS BI_WH
    WITH
    WAREHOUSE_SIZE = &#x27;MEDIUM&#x27;
    AUTO_SUSPEND = 300
    AUTO_RESUME = TRUE
    INITIALLY_SUSPENDED = TRUE
    MIN_CLUSTER_COUNT = 1       -- Start with 1 cluster
    MAX_CLUSTER_COUNT = 5       -- Scale out to 5 clusters
    SCALING_POLICY = &#x27;STANDARD&#x27; -- or &#x27;ECONOMY&#x27;
    COMMENT = &#x27;Multi-cluster warehouse for BI users&#x27;;

-- Use a specific warehouse
USE WAREHOUSE LEARNING_WH;

-- Resize a warehouse (takes effect immediately, no downtime)
ALTER WAREHOUSE LEARNING_WH SET WAREHOUSE_SIZE = &#x27;SMALL&#x27;;

-- Suspend a warehouse manually
ALTER WAREHOUSE LEARNING_WH SUSPEND;

-- Resume a warehouse manually
ALTER WAREHOUSE LEARNING_WH RESUME;

-- Change auto-suspend timeout
ALTER WAREHOUSE LEARNING_WH SET AUTO_SUSPEND = 120;  -- 2 minutes

-- Show all warehouses
SHOW WAREHOUSES;

-- Show details of a specific warehouse
SHOW WAREHOUSES LIKE &#x27;LEARNING%&#x27;;

-- Describe warehouse properties
DESCRIBE WAREHOUSE LEARNING_WH;

-- Drop a warehouse
-- DROP WAREHOUSE IF EXISTS ETL_WH;

-- Monitor warehouse usage (credits consumed)
SELECT
    WAREHOUSE_NAME,
    START_TIME,
    END_TIME,
    CREDITS_USED,
    CREDITS_USED_COMPUTE,
    CREDITS_USED_CLOUD_SERVICES
FROM SNOWFLAKE.ACCOUNT_USAGE.WAREHOUSE_METERING_HISTORY
WHERE START_TIME &gt;= DATEADD(&#x27;day&#x27;, -7, CURRENT_TIMESTAMP())
ORDER BY START_TIME DESC;</code></pre>
`},
  {id:"sf-layer-3-storage-layer", t:"Layer-3: Storage Layer", h:`
<h2 class="s">Visual overview</h2>
${stack(["Cloud Services|Authentication · optimizer · metadata", "Query Processing|Virtual warehouses (compute)", "Storage|Micro-partitions in cloud object storage"],2)}

<p>Snowflake stores ALL data in a centralized storage layer using the cloud provider's blob/object storage (S3 on AWS, Azure Blob on Azure, GCS on GCP). Data is stored in a proprietary, optimized, compressed, columnar format called MICRO-PARTITIONS.</p>
<h2 class="s">Why it matters</h2>
<ul>
<li>Storage is CHEAP (pay only for compressed data stored)</li>
<li>Storage is SEPARATE from compute (key differentiator)</li>
<li>Snowflake manages all storage — no manual file management</li>
<li>Data is always encrypted (AES-256) at rest and in transit</li>
</ul>
<p><strong>PRUNING:</strong> Using the metadata (min/max values per partition), Snowflake can SKIP entire micro-partitions that cannot contain matching rows. Example: <code>WHERE sale_date = '2024-01-15'</code> — if a partition's max(sale_date) = '2023-12-31', skip it entirely. This is why Snowflake often does NOT need indexes.     </p>
<ul>
<li><strong>Cost:</strong> 
<ul>
<li>Billed per TB per month (compressed data)</li>
<li>On-demand: ~$23-40/TB/month (varies by region and cloud)]</li>
<li>Capacity: pre-purchase at a discount</li>
<li>Time Travel data and Fail-safe data also incur storage costs</li>
</ul>
</li>
</ul>
<pre><code>-- Check storage usage for your account
SELECT * FROM SNOWFLAKE.ACCOUNT_USAGE.STORAGE_USAGE
ORDER BY USAGE_DATE DESC
LIMIT 10;

-- Check table storage metrics (requires a database context)
-- USE DATABASE MY_DB;
-- SELECT * FROM SNOWFLAKE.ACCOUNT_USAGE.TABLE_STORAGE_METRICS
-- WHERE TABLE_NAME = &#x27;MY_TABLE&#x27;
-- ORDER BY ACTIVE_BYTES DESC;

-- See how micro-partition pruning works
-- First, create a sample table
CREATE DATABASE IF NOT EXISTS LEARNING_DB;
CREATE SCHEMA IF NOT EXISTS LEARNING_DB.ARCH_DEMO;
USE SCHEMA LEARNING_DB.ARCH_DEMO;

CREATE OR REPLACE TABLE sales_demo (
    sale_id       INT AUTOINCREMENT,
    sale_date     DATE,
    product_name  VARCHAR(100),
    quantity      INT,
    amount        DECIMAL(10,2),
    region        VARCHAR(50)
);

-- Insert sample data
INSERT INTO sales_demo (sale_date, product_name, quantity, amount, region)
SELECT
    DATEADD(&#x27;day&#x27;, -UNIFORM(0, 365, RANDOM()), CURRENT_DATE()),
    CASE UNIFORM(1,5,RANDOM())
        WHEN 1 THEN &#x27;Widget A&#x27;
        WHEN 2 THEN &#x27;Widget B&#x27;
        WHEN 3 THEN &#x27;Gadget X&#x27;
        WHEN 4 THEN &#x27;Gadget Y&#x27;
        ELSE &#x27;Component Z&#x27;
    END,
    UNIFORM(1, 100, RANDOM()),
    ROUND(UNIFORM(10, 1000, RANDOM())::DECIMAL(10,2), 2),
    CASE UNIFORM(1,4,RANDOM())
        WHEN 1 THEN &#x27;North&#x27;
        WHEN 2 THEN &#x27;South&#x27;
        WHEN 3 THEN &#x27;East&#x27;
        ELSE &#x27;West&#x27;
    END
FROM TABLE(GENERATOR(ROWCOUNT =&gt; 100000));

-- Check clustering information (shows micro-partition efficiency)
SELECT SYSTEM$CLUSTERING_INFORMATION(&#x27;sales_demo&#x27;, &#x27;(sale_date)&#x27;);

-- Query with pruning — observe partitions scanned vs total
-- Run this, then check QUERY_HISTORY for PARTITIONS_SCANNED vs PARTITIONS_TOTAL
SELECT * FROM sales_demo WHERE sale_date = CURRENT_DATE();

-- View query profile to see pruning
SELECT
    QUERY_ID,
    QUERY_TEXT,
    PARTITIONS_SCANNED,
    PARTITIONS_TOTAL,
    BYTES_SCANNED,
    ROWS_PRODUCED,
    TOTAL_ELAPSED_TIME
FROM TABLE(INFORMATION_SCHEMA.QUERY_HISTORY())
WHERE QUERY_TEXT ILIKE &#x27;%sales_demo%&#x27;
ORDER BY START_TIME DESC
LIMIT 5;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"Data in Snowflake is stored in micro-partitions — immutable, compressed, columnar units of 50-500 MB (uncompressed). Snowflake uses micro-partition metadata to prune irrelevant partitions during query execution."</p>
<ul>
<li>"What is the size of a micro-partition?" Answer: 50-500 MB of uncompressed data.</li>
<li>"Are micro-partitions mutable or immutable?" Answer: IMMUTABLE. Updates create new micro-partitions.</li>
<li>"Does Snowflake require manual indexing?" Answer: NO. It uses automatic micro-partition pruning.</li>
</ul></details>
`},
  {id:"sf-architecture-summary-tips", t:"Architecture Summary- Tips", h:`
<h2 class="s">Three Layers</h2>
<ul>
<li>Cloud Services: Brain (metadata, optimization, auth, caching)</li>
<li>Query Processing: Muscle (virtual warehouses, MPP compute)</li>
<li>Storage: Memory (micro-partitions, columnar, immutable)</li>
</ul>
<h2 class="s">Key Differentiators</h2>
<ul>
<li>Separation of storage and compute</li>
<li>Zero-copy cloning</li>
<li>Time Travel + Fail-safe</li>
<li>Secure Data Sharing</li>
<li>Multi-cluster warehouses (auto-scaling)</li>
<li>Semi-structured data support (VARIANT)</li>
<li>Near-zero maintenance</li>
</ul>
<h2 class="s">Warehouse Sizing (Credits/hr)</h2>
<p><code>XS=1, S=2, M=4, L=8, XL=16, 2XL=32, 3XL=64, 4XL=128, 5XL=256, 6XL=512</code></p>
<h2 class="s">Caching** **Layers</h2>
<ul>
<li>Result Cache (Cloud Services, 24h, persists after suspend)</li>
<li>Local Disk Cache (Warehouse SSD, lost on suspend)</li>
<li>Remote Storage (S3/Blob/GCS, always available</li>
</ul>
<h2 class="s">Time Travel \\+ Fail Safe</h2>
<p>Active → Time Travel (0-90 days) → Fail-safe (7 days) → Purged</p>
<p>1. Permanent tables: up to 90 days TT + 7 days FS</p>
<p>2. Transient tables: up to 1 day TT + 0 days FS</p>
<p>3. Temporary tables: up to 1 day TT + 0 days FS (session-scoped)</p>
<p><strong>Editions:</strong> Standard &lt; Enterprise &lt; Business Critical &lt; VPS</p>
<p>1. Multi-cluster WH: Enterprise+</p>
<p>2. 90-day Time Travel: Enterprise+</p>
<p>3. Tri-Secret Secure: Business Critical+</p>
`}]});

HUB.section("snowflake", {ic:"⚡",name:"Performance &amp; Cost",pages:[  {id:"sf-caching-in-snowflake-3-levels", t:"Caching In Snowflake (3 Levels)", h:`
<h2 class="s">Visual overview</h2>
${stack(["1 · Query result cache|Cloud Services · 24 hours, no warehouse needed", "2 · Local disk cache|Warehouse SSD · lost on suspend", "3 · Remote storage|Cloud object storage, source of truth"],null)}

<p>1.  <strong>QUERY RESULT CACHE (Cloud Services Layer):</strong></p>
<ul>
<li>Stores the RESULT of a query for 24 hours</li>
<li>If the same query is run again (exact match), returns cached result</li>
<li>No warehouse needed — result served from Cloud Services</li>
<li>Invalidated when underlying data changes</li>
<li>Persists even if warehouse is suspended</li>
<li><strong>LOCAL DISK CACHE / WAREHOUSE CACHE (Query Processing Layer):</strong>
<ul>
<li>Each compute node caches micro-partition data on local SSD</li>
<li>If the same micro-partitions are needed, reads from SSD (faster)</li>
<li>LOST when warehouse is suspended</li>
<li>Shared across queries on the same warehouse</li>
</ul>
</li>
<li><strong>REMOTE DISK / CLOUD STORAGE (Storage Layer):</strong>
<ul>
<li>The "source of truth" — cloud object storage</li>
<li>Slowest but always available</li>
<li>Data is read from here when not in local cache</li>
</ul>
</li>
</ul>
<p><strong>Query Execution Path:</strong> Query submitted → Check Result Cache (24h, Cloud Services) → if hit, return immediately → Check Local Disk Cache (warehouse SSD) → if hit, read from local disk → Read from Remote Storage (S3/Blob/GCS) → cache locally for next time</p>
<pre><code>-- Demonstrate result caching
-- Run this query twice and compare execution times
USE WAREHOUSE LEARNING_WH;
SELECT region, COUNT(*), SUM(amount)
FROM LEARNING_DB.ARCH_DEMO.sales_demo
GROUP BY region;

-- Second run (should return instantly from result cache)
SELECT region, COUNT(*), SUM(amount)
FROM LEARNING_DB.ARCH_DEMO.sales_demo
GROUP BY region;

-- To BYPASS result cache (useful for benchmarking):
ALTER SESSION SET USE_CACHED_RESULT = FALSE;

SELECT region, COUNT(*), SUM(amount)
FROM LEARNING_DB.ARCH_DEMO.sales_demo
GROUP BY region;

-- Re-enable result cache
ALTER SESSION SET USE_CACHED_RESULT = TRUE;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"What are the three caching layers in Snowflake?" Answer: (1) Query Result Cache, (2) Local Disk Cache, (3) Remote Storage.</li>
<li>"Which cache persists after warehouse suspension?" Answer: Only the Query Result Cache (Cloud Services Layer).</li>
</ul></details>
`},
  {id:"sf-resource-monitors", t:"Resource Monitors", h:`
<p>Resource monitors track credit usage by warehouses and can send alerts or suspend warehouses when thresholds are reached.</p>
<h2 class="s">Why it matters</h2>
<ul>
<li>Prevent runaway costs from forgotten warehouses or bad queries</li>
<li>Set budgets at the account or warehouse level</li>
<li>Get notified before you hit limits</li>
</ul>
<pre><code>-- Create a resource monitor (requires ACCOUNTADMIN)
-- USE ROLE ACCOUNTADMIN;

-- CREATE RESOURCE MONITOR learning_monitor
--     WITH
--     CREDIT_QUOTA = 100         -- 100 credits per month
--     FREQUENCY = MONTHLY
--     START_TIMESTAMP = IMMEDIATELY
--     TRIGGERS
--         ON 75 PERCENT DO NOTIFY          -- Alert at 75%
--         ON 90 PERCENT DO SUSPEND         -- Suspend at 90%
--         ON 100 PERCENT DO SUSPEND_IMMEDIATE;  -- Kill all at 100%

-- Assign resource monitor to a warehouse
-- ALTER WAREHOUSE LEARNING_WH SET RESOURCE_MONITOR = learning_monitor;

-- Assign resource monitor to entire account
-- ALTER ACCOUNT SET RESOURCE_MONITOR = learning_monitor;

-- Show resource monitors
-- SHOW RESOURCE MONITORS;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Who can create resource monitors?" Answer: Only ACCOUNTADMIN role.</li>
<li>"Can a resource monitor span multiple warehouses?" Answer: YES. One monitor can track multiple warehouses.</li>
</ul></details>
`},
  {id:"sf-useful-account-session-queries", t:"Useful Account &amp; Session Queries", h:`
<pre><code>-- Check all parameters and their values
SHOW PARAMETERS IN ACCOUNT;
SHOW PARAMETERS IN SESSION;

-- Check query history
SELECT *
FROM TABLE(INFORMATION_SCHEMA.QUERY_HISTORY(
    DATEADD(&#x27;hours&#x27;, -1, CURRENT_TIMESTAMP()),
    CURRENT_TIMESTAMP()
))
ORDER BY START_TIME DESC
LIMIT 20;

-- Check warehouse load and credit consumption
SELECT *
FROM TABLE(INFORMATION_SCHEMA.WAREHOUSE_LOAD_HISTORY(
    DATE_RANGE_START =&gt; DATEADD(&#x27;hour&#x27;, -6, CURRENT_TIMESTAMP())
))
ORDER BY START_TIME DESC;

-- Check login history (security auditing)
SELECT * FROM SNOWFLAKE.ACCOUNT_USAGE.LOGIN_HISTORY
ORDER BY EVENT_TIMESTAMP DESC
LIMIT 20;

-- Account-level storage usage
SELECT * FROM SNOWFLAKE.ACCOUNT_USAGE.STORAGE_USAGE
ORDER BY USAGE_DATE DESC
LIMIT 10;</code></pre>
`}]});

HUB.section("snowflake", {ic:"🛡️",name:"Protection, Sharing &amp; Governance",pages:[  {id:"sf-zero-copy-cloning", t:"Zero-Copy Cloning", h:`
<h2 class="s">Visual overview</h2>
${flow(["Source table", "Shared micro-partitions|no data copied", "Clone|instant"],null)}

<p>Cloning creates an INSTANT copy of a database, schema, or table WITHOUT physically copying the underlying data. The clone shares the same micro-partitions as the source until modifications are made.</p>
<h2 class="s">Why it matters</h2>
<ul>
<li>Clone a 10 TB production database in SECONDS (not hours)</li>
<li>No additional storage cost (until cloned data is modified)</li>
<li>Perfect for: dev/test environments, what-if analysis, backups</li>
</ul>
<pre><code>-- Clone a table (instant, regardless of table size)
CREATE TABLE LEARNING_DB.ARCH_DEMO.sales_demo_clone
    CLONE LEARNING_DB.ARCH_DEMO.sales_demo;

-- Verify clone has the same data
SELECT COUNT(*) FROM LEARNING_DB.ARCH_DEMO.sales_demo;           -- Original
SELECT COUNT(*) FROM LEARNING_DB.ARCH_DEMO.sales_demo_clone;     -- Clone (same count)

-- Modify the clone — does NOT affect the original
DELETE FROM LEARNING_DB.ARCH_DEMO.sales_demo_clone WHERE region = &#x27;North&#x27;;

-- Verify original is untouched
SELECT region, COUNT(*) FROM LEARNING_DB.ARCH_DEMO.sales_demo GROUP BY region;
SELECT region, COUNT(*) FROM LEARNING_DB.ARCH_DEMO.sales_demo_clone GROUP BY region;

-- Clone an entire database (all schemas and objects inside)
CREATE DATABASE LEARNING_DB_DEV CLONE LEARNING_DB;

-- Clone an entire schema
CREATE SCHEMA LEARNING_DB.ARCH_DEMO_TEST CLONE LEARNING_DB.ARCH_DEMO;

-- Clone with Time Travel — clone table as it was 30 minutes ago
CREATE TABLE LEARNING_DB.ARCH_DEMO.sales_30min_ago
    CLONE LEARNING_DB.ARCH_DEMO.sales_demo
    AT (OFFSET =&gt; -60*30);  -- 30 minutes ago in seconds

-- Clone as of a specific timestamp
-- CREATE TABLE sales_at_time
--     CLONE sales_demo
--     AT (TIMESTAMP =&gt; &#x27;2024-01-15 10:00:00&#x27;::TIMESTAMP);

-- Clean up clones
DROP TABLE IF EXISTS LEARNING_DB.ARCH_DEMO.sales_demo_clone;
DROP DATABASE IF EXISTS LEARNING_DB_DEV;
DROP SCHEMA IF EXISTS LEARNING_DB.ARCH_DEMO_TEST;
DROP TABLE IF EXISTS LEARNING_DB.ARCH_DEMO.sales_30min_ago;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Does zero-copy cloning double storage costs?" Answer: NO. Storage is shared until data diverges. Only modified micro-partitions consume additional storage.</li>
<li>"Can you clone a clone?" Answer: YES. You can clone a clone</li>
</ul></details>
`},
  {id:"sf-time-travel", t:"Time Travel", h:`
<h2 class="s">Visual overview</h2>
${flow(["Current data", "Time Travel|0-90 days", "Fail-safe|7 days", "Purged"],1)}

<p>Time Travel allows you to access historical data that has been changed or deleted. You can query data as it existed at any point within the retention period.</p>
<h2 class="s">Why it matters</h2>
<ul>
<li>Accidentally deleted rows? Recover them instantly.</li>
<li>Need to see data as of last Tuesday? Query it directly.</li>
<li>Want to undo a bad UPDATE? Restore from before the change.</li>
<li>No need for manual backup/restore processes.</li>
</ul>
<pre><code>-- Set Time Travel retention on a table
ALTER TABLE LEARNING_DB.ARCH_DEMO.sales_demo
    SET DATA_RETENTION_TIME_IN_DAYS = 7;

-- Query data as of 5 minutes ago
SELECT COUNT(*) FROM LEARNING_DB.ARCH_DEMO.sales_demo
    AT (OFFSET =&gt; -60*5);

-- Query data at a specific timestamp
-- SELECT * FROM sales_demo
--     AT (TIMESTAMP =&gt; &#x27;2024-06-15 14:30:00&#x27;::TIMESTAMP_LTZ);

-- Query data before a specific statement ran
-- First, get a query ID
SELECT LAST_QUERY_ID();

-- Then use it:
-- SELECT * FROM sales_demo
--     BEFORE (STATEMENT =&gt; &#x27;01b2c3d4-0000-0000-0000-000000000000&#x27;);

-- UNDROP — restore a dropped table
CREATE OR REPLACE TABLE LEARNING_DB.ARCH_DEMO.temp_table (id INT, name VARCHAR);
INSERT INTO LEARNING_DB.ARCH_DEMO.temp_table VALUES (1, &#x27;test&#x27;);
DROP TABLE LEARNING_DB.ARCH_DEMO.temp_table;

-- Restore it!
UNDROP TABLE LEARNING_DB.ARCH_DEMO.temp_table;
SELECT * FROM LEARNING_DB.ARCH_DEMO.temp_table;  -- Data is back!

-- UNDROP works for databases and schemas too
-- DROP DATABASE my_db;
-- UNDROP DATABASE my_db;
-- DROP SCHEMA my_schema;
-- UNDROP SCHEMA my_schema;

-- Clean up
DROP TABLE IF EXISTS LEARNING_DB.ARCH_DEMO.temp_table;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"What is the maximum Time Travel retention?" Answer: 90 days (Enterprise Edition+ for permanent tables).</li>
<li>"Does Time Travel work on temporary tables?" Answer: Yes, but only up to 1 day (and only within the session).</li>
<li>"Is there a storage cost for Time Travel?" Answer: YES. Old micro-partitions are retained and billed.</li>
</ul></details>
`},
  {id:"sf-fail-safe", t:"Fail-Safe", h:`
<h2 class="s">Visual overview</h2>
${flow(["Current data", "Time Travel|0-90 days", "Fail-safe|7 days", "Purged"],2)}

<p>Fail-safe is a 7-day period AFTER Time Travel expires, during which Snowflake can recover data in case of a catastrophic failure. It is NOT user-accessible — only Snowflake support can recover data.</p>
<h2 class="s">Timeline</h2>
<p>Data Changed → [Time Travel: 0-90 days] → [Fail-safe: 7 days] → Data Purged</p>
<p>Example (Enterprise, 90-day retention):</p>
<p>1. Day 0: Data deleted</p>
<p>2. Day 1-90: User can recover via Time Travel (self-service)</p>
<p>3. Day 91-97: Only Snowflake support can recover (fail-safe)</p>
<p>4. Day 98+: Data is permanently gone</p>
<pre><code>-- Check fail-safe storage for the account
SELECT * FROM SNOWFLAKE.ACCOUNT_USAGE.TABLE_STORAGE_METRICS
WHERE TABLE_CATALOG = &#x27;LEARNING_DB&#x27;
  AND FAILSAFE_BYTES &gt; 0
ORDER BY FAILSAFE_BYTES DESC
LIMIT 10;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Can users access fail-safe data?" Answer: NO. Only Snowflake support can access fail-safe data.</li>
<li>"Do transient tables have fail-safe?" Answer: NO. Transient and temporary tables have NO fail-safe.</li>
<li>"What is total data lifecycle?" Answer: Active → Time Travel (0-90 days) → Fail-safe (7 days) → Purged.</li>
</ul></details>
`},
  {id:"sf-data-sharing", t:"Data Sharing", h:`
<h2 class="s">Visual overview</h2>
${flow(["Provider account", "Share|no data copied", "Consumer account"],null)}

<p>Snowflake Secure Data Sharing allows you to share live data with other Snowflake accounts WITHOUT copying the data. The consumer reads directly from the provider's micro-partitions.</p>
<h2 class="s">Why it matters</h2>
<ul>
<li>No ETL needed to share data between organizations</li>
<li>No data movement or copying — always up-to-date</li>
<li>Provider controls what is shared (table, view, or UDF level)</li>
<li>Consumer pays only for compute (queries), NOT storage</li>
<li>Works across clouds/regions via replication</li>
</ul>
<pre><code>-- Create a share (Provider side)
-- CREATE SHARE my_share;

-- Grant usage on database and schema to the share
-- GRANT USAGE ON DATABASE my_db TO SHARE my_share;
-- GRANT USAGE ON SCHEMA my_db.public TO SHARE my_share;
-- GRANT SELECT ON TABLE my_db.public.my_table TO SHARE my_share;

-- Add consumer account to the share
-- ALTER SHARE my_share ADD ACCOUNTS = consumer_account_id;

-- Consumer side: create a database from the share
-- CREATE DATABASE shared_db FROM SHARE provider_account.my_share;

-- Show all shares (provider)
SHOW SHARES;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Does data sharing copy data?" Answer: NO. It creates read-only access to the provider's data.</li>
<li>"Who pays for storage in data sharing?" Answer: The PROVIDER (data stays in provider's storage).</li>
<li>"Who pays for compute in data sharing?" Answer: The CONSUMER (they use their own warehouse).</li>
</ul></details>
`},
  {id:"sf-tags-masking-row-access-policies", t:"Tags, Masking, Row Access Policies", h:`
<p><strong>Tags:</strong> Key-value metadata labels applied to Snowflake objects. Used for data classification, governance, cost attribution. Can be applied to accounts, databases, schemas, tables, columns, warehouses. Tag-based masking: auto-apply masking policies based on tags.</p>
<p><strong>Dynamic Data Masking (</strong>Enterprise +<strong>):</strong> Column-level security that masks data based on user's role. Masking policy defines what different roles see. Applied to columns — transparent to applications. Example: analysts see masked SSN (***-**-1234), admins see full SSN</p>
<p><strong>Row Access Policies (</strong>Enterprise +<strong>):</strong> Row-level security that filters rows based on user's role/attributes. Policy determines which rows a user can see. Applied to tables — transparent to applications. Example: sales reps see only their region's data.</p>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- Create a tag
CREATE OR REPLACE TAG pii_tag
    ALLOWED_VALUES &#x27;name&#x27;, &#x27;email&#x27;, &#x27;phone&#x27;, &#x27;ssn&#x27;, &#x27;address&#x27;
    COMMENT = &#x27;Tag for PII classification&#x27;;

-- Apply tag to a column
ALTER TABLE customers MODIFY COLUMN email SET TAG pii_tag = &#x27;email&#x27;;
ALTER TABLE customers MODIFY COLUMN first_name SET TAG pii_tag = &#x27;name&#x27;;

-- Create a masking policy
CREATE OR REPLACE MASKING POLICY email_mask AS (val STRING)
    RETURNS STRING -&gt;
    CASE
        WHEN CURRENT_ROLE() IN (&#x27;SYSADMIN&#x27;, &#x27;DATA_ADMIN&#x27;) THEN val
        ELSE REGEXP_REPLACE(val, &#x27;.+@&#x27;, &#x27;@&#x27;)
    END;

-- Apply masking policy to a column
-- ALTER TABLE customers MODIFY COLUMN email
--     SET MASKING POLICY email_mask;

-- Create a row access policy
CREATE OR REPLACE ROW ACCESS POLICY region_policy AS (region_val VARCHAR)
    RETURNS BOOLEAN -&gt;
    CASE
        WHEN CURRENT_ROLE() = &#x27;SYSADMIN&#x27; THEN TRUE          -- Admins see all
        WHEN CURRENT_ROLE() = &#x27;SALES_EAST&#x27; AND region_val = &#x27;East&#x27; THEN TRUE
        WHEN CURRENT_ROLE() = &#x27;SALES_WEST&#x27; AND region_val = &#x27;West&#x27; THEN TRUE
        ELSE FALSE
    END;

-- Apply row access policy
-- ALTER TABLE customers ADD ROW ACCESS POLICY region_policy ON (state);

-- Show tags
SHOW TAGS;

-- Show masking policies
SHOW MASKING POLICIES;

-- Show row access policies
SHOW ROW ACCESS POLICIES;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"What is dynamic data masking?" Answer: A column-level security feature that conditionally masks data based on the querying user's role.</li>
<li>"What is the difference between masking and row access?" Answer: Masking hides COLUMN values; row access hides entire ROWS.</li>
</ul></details>
`}]});

HUB.section("snowflake", {ic:"🗂️",name:"Objects",pages:[  {id:"sf-snowflake-object-hierarchy", t:"Snowflake Object Hierarchy", h:`
<h2 class="s">Visual overview</h2>
${flow(["Organization", "Account", "Database", "Schema", "Tables · Views · Stages"],null)}

<pre><code>Organization (top level)
    └── Account (one per deployment)
        └── Database
            └── Schema
                ├── Table (permanent, transient, temporary, external)
                ├── View (regular, secure, materialized)
                ├── Stage (internal, external)
                ├── File Format
                ├── Sequence
                ├── Stream (CDC)
                ├── Task (scheduled SQL)
                ├── Pipe (continuous loading)
                ├── UDF (User-Defined Function)
                ├── Stored Procedure
                ├── Tag
                └── Policy (masking, row access)
        ├── Warehouse (account-level, NOT in a database)
        ├── Role (account-level)
        ├── User (account-level)
        ├── Share (account-level)
        ├── Resource Monitor (account-level)
        ├── Network Policy (account-level)
        └── Integration (account-level)
-------------------------------------------------------------------------------------------

 Organization
      └── Account
          ├── Database                        (container)
          │   └── Schema                      (container)
          │       ├── Table                   (data storage)
          │       ├── View                    (virtual table)
          │       ├── Materialized View       (cached view)
          │       ├── Stage                   (file landing zone)
          │       ├── File Format             (parsing rules)
          │       ├── Sequence                (number generator)
          │       ├── Stream                  (change data capture)
          │       ├── Task                    (scheduled execution)
          │       ├── Pipe                    (continuous loading)
          │       ├── UDF                     (user-defined function)
          │       ├── Stored Procedure        (procedural logic)
          │       ├── Tag                     (metadata label)
          │       └── Policy                  (masking, row access)
          ├── Warehouse                       (compute — account level)
          ├── User                            (identity — account level)
          ├── Role                            (permissions — account level)
          ├── Share                           (data sharing — account level)
          ├── Resource Monitor                (cost control — account level)
          ├── Network Policy                  (IP allowlist — account level)
          └── Integration                     (external — account level)        </code></pre>
<pre><code>-- Show the hierarchy
SHOW DATABASES;
SHOW SCHEMAS IN DATABASE LEARNING_DB;
SHOW TABLES IN SCHEMA LEARNING_DB.ARCH_DEMO;

-- Context functions — know where you are
SELECT
    CURRENT_ACCOUNT()       AS account,
    CURRENT_REGION()        AS region,
    CURRENT_DATABASE()      AS database,
    CURRENT_SCHEMA()        AS schema,
    CURRENT_WAREHOUSE()     AS warehouse,
    CURRENT_ROLE()          AS role,
    CURRENT_USER()          AS user,
    CURRENT_SESSION()       AS session_id,
    CURRENT_TIMESTAMP()     AS current_ts;

-- Set context
USE DATABASE LEARNING_DB;
USE SCHEMA ARCH_DEMO;
USE WAREHOUSE LEARNING_WH;
USE ROLE SYSADMIN;</code></pre>
<p><strong>Fully Qualified Name:</strong> <code>database_name.schema_name.object_name</code></p>
<p>Example: <code>LEARNING_DB.ARCH_DEMO.sales_demo</code></p>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"At what level does a warehouse exist?" Answer: ACCOUNT level. Warehouses are NOT inside databases.</li>
<li>"What is a fully qualified table name?" Answer: database.schema.table (e.g., MY_DB.PUBLIC.MY_TABLE).</li>
</ul></details>
`},
  {id:"sf-databases", t:"Databases", h:`
<p>A database is a top-level container in Snowflake that holds schemas, which in turn hold tables, views, and other objects.</p>
<h2 class="s">Types of Databases</h2>
<ol>
<li><strong>PERMANENT (default)</strong> — Full-Time Travel (up to 90 days, Enterprise+), Full Fail-safe (7 days), Highest data protection. Use for: production data.</li>
<li><strong>TRANSIENT</strong> — Time Travel: 0 or 1 day only, NO Fail-safe, Lower storage cost (no fail-safe overhead). Use for: staging data, intermediate ETL, non-critical data.</li>
<li><strong>TEMPORARY</strong> — Exists only for the duration of the session, Time Travel: 0 or 1 day, NO Fail-safe, Not visible to other sessions, Dropped automatically when session ends.</li>
</ol>
<pre><code>-- Create a permanent database (default)
CREATE DATABASE IF NOT EXISTS LEARNING_DB
    COMMENT = &#x27;Main database for Snowflake learning exercises&#x27;;

-- Create a transient database
CREATE TRANSIENT DATABASE IF NOT EXISTS STAGING_DB
    DATA_RETENTION_TIME_IN_DAYS = 1
    COMMENT = &#x27;Transient database for staging/ETL data&#x27;;

-- Create a temporary database (session-scoped)
-- CREATE TEMPORARY DATABASE TEMP_DB;

-- Show all databases
SHOW DATABASES;

-- Show databases with a filter
SHOW DATABASES LIKE &#x27;LEARN%&#x27;;

-- Describe a database
DESCRIBE DATABASE LEARNING_DB;

-- Alter a database
ALTER DATABASE LEARNING_DB SET
    DATA_RETENTION_TIME_IN_DAYS = 7
    COMMENT = &#x27;Updated: Main learning database&#x27;;

-- Rename a database
-- ALTER DATABASE old_name RENAME TO new_name;

-- Set context to a database
USE DATABASE LEARNING_DB;

-- Show all schemas in the database
SHOW SCHEMAS;

-- Drop a database (can be recovered with UNDROP within Time Travel)
-- DROP DATABASE IF EXISTS STAGING_DB;
-- UNDROP DATABASE STAGING_DB;

-- Database from a share (consumer side)
-- CREATE DATABASE shared_data FROM SHARE provider_acct.share_name;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>Every database automatically gets a <code>PUBLIC</code> schema and an <code>INFORMATION_SCHEMA</code> (read-only system views). All objects inside a transient database are transient. Databases can be cloned, replicated, and shared.</p>
<ul>
<li>"What schemas exist in a new database by default?" Answer: <code>PUBLIC</code> and <code>INFORMATION_SCHEMA</code>.</li>
<li>"Can you create a permanent table in a transient database?" Answer: NO. All objects in a transient database are transient.</li>
</ul></details>
`},
  {id:"sf-schemas", t:"Schemas", h:`
<p>A schema is a logical container within a database that holds tables, views, stages, and other objects. It provides a namespace for organizing and securing objects.</p>
<h2 class="s">Types of Schemas</h2>
<ol>
<li><strong>PERMANENT (default)</strong> — full-Time Travel + Fail-safe</li>
<li><strong>TRANSIENT</strong> — Time Travel 0-1 day, no Fail-safe</li>
<li><strong>TEMPORARY</strong> — session-scoped, no Fail-safe</li>
<li><strong>MANAGED ACCESS</strong> — only the schema OWNER can grant privileges on objects in the schema (not individual object owners)</li>
</ol>
<h2 class="s">Default Schemas</h2>
<ul>
<li><code>PUBLIC</code> — created automatically in every new database</li>
<li><code>INFORMATION_SCHEMA</code> — read-only system views (tables, columns, etc.)</li>
</ul>
<pre><code>USE DATABASE LEARNING_DB;

-- Create a permanent schema
CREATE SCHEMA IF NOT EXISTS RAW_DATA
    COMMENT = &#x27;Raw/landing data from source systems&#x27;;

-- Create a transient schema
CREATE TRANSIENT SCHEMA IF NOT EXISTS STAGING
    DATA_RETENTION_TIME_IN_DAYS = 0
    COMMENT = &#x27;Transient schema for intermediate processing&#x27;;

-- Create a managed access schema
CREATE SCHEMA IF NOT EXISTS SECURE_DATA
    WITH MANAGED ACCESS
    COMMENT = &#x27;Managed access: only schema owner grants privileges&#x27;;

-- Create a schema with options
CREATE SCHEMA IF NOT EXISTS ANALYTICS
    DATA_RETENTION_TIME_IN_DAYS = 30
    DEFAULT_DDL_COLLATION = &#x27;en-ci&#x27;    -- case-insensitive collation
    COMMENT = &#x27;Analytics and reporting layer&#x27;;

-- Show schemas
SHOW SCHEMAS IN DATABASE LEARNING_DB;

-- Alter schema
ALTER SCHEMA RAW_DATA SET
    DATA_RETENTION_TIME_IN_DAYS = 3;

-- Set context
USE SCHEMA LEARNING_DB.RAW_DATA;

-- INFORMATION_SCHEMA — read-only views about your objects
SELECT TABLE_NAME, TABLE_TYPE, ROW_COUNT, BYTES
FROM LEARNING_DB.INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = &#x27;RAW_DATA&#x27;;

SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE
FROM LEARNING_DB.INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = &#x27;RAW_DATA&#x27;;

-- All available INFORMATION_SCHEMA views
SELECT * FROM LEARNING_DB.INFORMATION_SCHEMA.INFORMATION_SCHEMA_CATALOG_NAME;

-- Drop and undrop
-- DROP SCHEMA IF EXISTS STAGING;
-- UNDROP SCHEMA STAGING;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>In a regular schema, the OWNER of a table can grant SELECT to others. In a managed access schema, ONLY the schema owner (or ACCOUNTADMIN) can grant privileges. This provides centralized access control.</p>
<ul>
<li>"What is a managed access schema?" Answer: A schema where only the schema owner can manage privileges on objects, preventing individual object owners from granting access.</li>
</ul></details>
`},
  {id:"sf-tables", t:"Tables", h:`
<p>Tables store structured and semi-structured data in Snowflake. There are five types, each with different persistence and recovery.</p>
<h2 class="s">Types of** **Tables</h2>
<ol>
<li><strong>PERMANENT (default)</strong> — Full Time Travel (up to 90 days Enterprise+), Fail-safe: 7 days, Persists until explicitly dropped. Use for: production, important data.</li>
<li><strong>TRANSIENT</strong> — Time Travel: 0 or 1 day, NO Fail-safe, persists until explicitly dropped, Lower storage cost. Use for: staging, ETL intermediate, replaceable data.</li>
<li><strong>TEMPORARY</strong> — Time Travel: 0 or 1 day, NO Fail-safe, Exists ONLY within the session that created it, Not visible to other users/sessions, Dropped automatically when session ends. Use for: session-specific calculations, temp results.</li>
<li><strong>EXTERNAL</strong> — Points to data stored OUTSIDE Snowflake (e.g., S3 files), Read-only (cannot INSERT/UPDATE/DELETE), No Time Travel, no Fail-safe, no clustering. Use for: querying data lake files without loading.</li>
<li><strong>HYBRID (Unistore)</strong> — Combines transactional (row-based) and analytical (columnar), Supports fast single-row lookups AND analytical queries. Use for: serving layer, application backend. Relatively new feature.</li>
</ol>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- PERMANENT TABLE (default)
CREATE OR REPLACE TABLE customers (
    customer_id     INT AUTOINCREMENT START 1 INCREMENT 1,
    first_name      VARCHAR(50) NOT NULL,
    last_name       VARCHAR(50) NOT NULL,
    email           VARCHAR(100),
    phone           VARCHAR(20),
    city            VARCHAR(50),
    state           VARCHAR(2),
    created_at      TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP(),
    is_active       BOOLEAN DEFAULT TRUE,
    metadata        VARIANT,          -- Semi-structured data column
    CONSTRAINT pk_customer PRIMARY KEY (customer_id)
);

-- TRANSIENT TABLE
CREATE OR REPLACE TRANSIENT TABLE staging_customers (
    raw_data    VARIANT,
    loaded_at   TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP(),
    source_file VARCHAR(500)
);

-- TEMPORARY TABLE (only visible in this session)
CREATE OR REPLACE TEMPORARY TABLE temp_customer_ids (
    customer_id INT
);

-- EXTERNAL TABLE (pointing to S3/Azure/GCS)
-- CREATE OR REPLACE EXTERNAL TABLE ext_events
--     WITH LOCATION = @my_external_stage/events/
--     FILE_FORMAT = (TYPE = &#x27;PARQUET&#x27;)
--     AUTO_REFRESH = TRUE;

-- Create table with clustering key (Enterprise+)
CREATE OR REPLACE TABLE orders (
    order_id        INT AUTOINCREMENT,
    customer_id     INT,
    order_date      DATE,
    status          VARCHAR(20) DEFAULT &#x27;PENDING&#x27;,
    total_amount    DECIMAL(12,2),
    items           VARIANT,
    CONSTRAINT pk_order PRIMARY KEY (order_id),
    CONSTRAINT fk_customer FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
)
CLUSTER BY (order_date);    -- Automatic re-clustering on this column

-- Create table with multiple options
CREATE OR REPLACE TABLE products (
    product_id      INT AUTOINCREMENT,
    product_name    VARCHAR(200) NOT NULL,
    category        VARCHAR(100),
    price           DECIMAL(10,2),
    weight_kg       FLOAT,
    attributes      VARIANT,
    created_at      TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP()
)
DATA_RETENTION_TIME_IN_DAYS = 30
CHANGE_TRACKING = TRUE          -- Required for streams
COMMENT = &#x27;Product catalog&#x27;;

-- Insert sample data
INSERT INTO customers (first_name, last_name, email, city, state)
VALUES
    (&#x27;John&#x27;, &#x27;Doe&#x27;, &#x27;john@example.com&#x27;, &#x27;New York&#x27;, &#x27;NY&#x27;),
    (&#x27;Jane&#x27;, &#x27;Smith&#x27;, &#x27;jane@example.com&#x27;, &#x27;Los Angeles&#x27;, &#x27;CA&#x27;),
    (&#x27;Bob&#x27;, &#x27;Wilson&#x27;, &#x27;bob@example.com&#x27;, &#x27;Chicago&#x27;, &#x27;IL&#x27;),
    (&#x27;Alice&#x27;, &#x27;Brown&#x27;, &#x27;alice@example.com&#x27;, &#x27;Houston&#x27;, &#x27;TX&#x27;);

-- Create Table As Select (CTAS) — very common pattern
CREATE OR REPLACE TABLE active_customers AS
SELECT customer_id, first_name, last_name, email
FROM customers
WHERE is_active = TRUE;

-- Create Table Like (structure only, no data)
CREATE OR REPLACE TABLE customers_backup LIKE customers;

-- Create Table Clone (instant copy with data)
CREATE OR REPLACE TABLE customers_clone CLONE customers;

-- Show tables
SHOW TABLES IN SCHEMA LEARNING_DB.RAW_DATA;
SHOW TABLES LIKE &#x27;customer%&#x27;;

-- Describe table structure
DESCRIBE TABLE customers;
-- or
DESC TABLE customers;

-- Show table DDL (very useful!)
SELECT GET_DDL(&#x27;TABLE&#x27;, &#x27;customers&#x27;);

-- Alter table operations
ALTER TABLE customers ADD COLUMN loyalty_points INT DEFAULT 0;
ALTER TABLE customers DROP COLUMN loyalty_points;
ALTER TABLE customers RENAME COLUMN phone TO phone_number;
ALTER TABLE customers ALTER COLUMN email SET NOT NULL;

-- Show table properties
SHOW TABLES LIKE &#x27;customers&#x27;;
-- Look at: kind, is_transient, retention_time, change_tracking</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Which table types have fail-safe?" Answer: ONLY permanent tables.</li>
<li>"Can you access a temporary table from another session?" Answer: NO. Temporary tables are session-scoped.</li>
</ul></details>
`},
  {id:"sf-views", t:"Views", h:`
<p>Views are used for selecting the required fields and limiting data instead of scanning the entire tables, Also for securing the data based on their roles and responsibilities (Limiting to see only the specified domain/department view). </p>
<h2 class="s">Types of** **Views</h2>
<ol>
<li><strong>Regular</strong> — A saved SQL query (virtual table). No data stored — query runs fresh each time. View definition is visible to users with access. Use for: simplifying complex queries, logical layer.</li>
<li><strong>Secure</strong> — Same as regular view but with extra security. View definition is HIDDEN from users (even with SHOW VIEWS). Query optimizer restrictions prevent data leakage. Bypasses certain optimizations (may be slightly slower). Required for views used in Secure Data Sharing. Use for: sharing data, row-level security, hiding logic.</li>
<li><strong>Materialized (Enterprise +)</strong> — Results are physically stored and auto-maintained. Snowflake automatically refreshes when base table changes. Faster queries (reads pre-computed results). Costs: storage + background maintenance credits. Cannot contain JOINs, UDFs, HAVING, ORDER BY, LIMIT. Use for: frequently run aggregations on large tables.</li>
</ol>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- Regular view
CREATE OR REPLACE VIEW vw_active_customers AS
SELECT customer_id, first_name, last_name, email, city, state
FROM customers
WHERE is_active = TRUE;

-- Query the view (runs the underlying query each time)
SELECT * FROM vw_active_customers;

-- Secure view (definition hidden, safe for sharing)
CREATE OR REPLACE SECURE VIEW vw_customer_summary AS
SELECT
    state,
    COUNT(*) AS customer_count,
    COUNT(email) AS with_email
FROM customers
WHERE is_active = TRUE
GROUP BY state;

-- Materialized view (Enterprise+, auto-maintained)
-- CREATE OR REPLACE MATERIALIZED VIEW mv_state_summary AS
-- SELECT
--     state,
--     COUNT(*) AS customer_count
-- FROM customers
-- GROUP BY state;

-- Show views
SHOW VIEWS IN SCHEMA LEARNING_DB.RAW_DATA;

-- View DDL
SELECT GET_DDL(&#x27;VIEW&#x27;, &#x27;vw_active_customers&#x27;);

-- Check if a view is secure
SHOW VIEWS LIKE &#x27;vw_customer_summary&#x27;;
-- Look at: is_secure column</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Which view type must be used for Secure Data Sharing?" Answer: SECURE VIEW.</li>
<li>"Can a materialized view have JOINs?" Answer: NO. Materialized views in Snowflake cannot contain JOINs.</li>
<li>"Who maintains materialized views?" Answer: Snowflake (automatic background refresh).</li>
</ul></details>
`},
  {id:"sf-file-formats", t:"File Formats", h:`
<p>A file format defines how data files are parsed when loading or unloading data. It specifies the file type, delimiter, compression, encoding, and other parsing options.</p>
<h2 class="s">Supported Formats</h2>
<ol>
<li>CSV (default) — delimited text files</li>
<li>JSON — semi-structured JSON data</li>
<li>AVRO — Apache Avro binary format</li>
<li>PARQUET — Apache Parquet columnar format</li>
<li>ORC — Apache ORC columnar format</li>
<li>XML — XML documents</li>
</ol>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- CSV file format
CREATE OR REPLACE FILE FORMAT csv_format
    TYPE = &#x27;CSV&#x27;
    FIELD_DELIMITER = &#x27;,&#x27;
    RECORD_DELIMITER = &#x27;\\n&#x27;
    SKIP_HEADER = 1
    FIELD_OPTIONALLY_ENCLOSED_BY = &#x27;&quot;&#x27;
    NULL_IF = (&#x27;NULL&#x27;, &#x27;null&#x27;, &#x27;&#x27;)
    EMPTY_FIELD_AS_NULL = TRUE
    TRIM_SPACE = TRUE
    ERROR_ON_COLUMN_COUNT_MISMATCH = FALSE
    COMPRESSION = &#x27;AUTO&#x27;
    COMMENT = &#x27;Standard CSV format with header&#x27;;

-- TSV (tab-separated) file format
CREATE OR REPLACE FILE FORMAT tsv_format
    TYPE = &#x27;CSV&#x27;
    FIELD_DELIMITER = &#x27;\\t&#x27;
    SKIP_HEADER = 1
    COMMENT = &#x27;Tab-separated values&#x27;;

-- Pipe-delimited file format
CREATE OR REPLACE FILE FORMAT pipe_format
    TYPE = &#x27;CSV&#x27;
    FIELD_DELIMITER = &#x27;|&#x27;
    SKIP_HEADER = 0
    COMMENT = &#x27;Pipe-delimited format (no header)&#x27;;

-- JSON file format
CREATE OR REPLACE FILE FORMAT json_format
    TYPE = &#x27;JSON&#x27;
    STRIP_OUTER_ARRAY = TRUE      -- If JSON is wrapped in an array
    STRIP_NULL_VALUES = FALSE
    ALLOW_DUPLICATE = FALSE
    COMMENT = &#x27;JSON format for semi-structured data&#x27;;

-- Parquet file format
CREATE OR REPLACE FILE FORMAT parquet_format
    TYPE = &#x27;PARQUET&#x27;
    COMPRESSION = &#x27;SNAPPY&#x27;
    COMMENT = &#x27;Parquet columnar format&#x27;;

-- Avro file format
CREATE OR REPLACE FILE FORMAT avro_format
    TYPE = &#x27;AVRO&#x27;
    COMPRESSION = &#x27;AUTO&#x27;
    COMMENT = &#x27;Avro binary format&#x27;;

-- ORC file format
CREATE OR REPLACE FILE FORMAT orc_format
    TYPE = &#x27;ORC&#x27;
    COMMENT = &#x27;ORC columnar format&#x27;;

-- Show file formats
SHOW FILE FORMATS IN SCHEMA LEARNING_DB.RAW_DATA;

-- Describe a file format
DESCRIBE FILE FORMAT csv_format;

-- Get DDL for a file format
SELECT GET_DDL(&#x27;FILE_FORMAT&#x27;, &#x27;csv_format&#x27;);</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>Reasons to create file format objects: reuse across multiple COPY INTO commands, named reference instead of repeating options, self-documenting — the name describes the format, can be versioned with cloning.</p>
<ul>
<li>"What is the default file format type?" Answer: CSV.</li>
<li>"Can Snowflake load Parquet files?" Answer: YES. Snowflake natively supports Parquet, Avro, ORC, JSON, XML.</li>
</ul></details>
`}]});

HUB.section("snowflake", {ic:"🔄",name:"Loading &amp; Pipelines",pages:[  {id:"sf-stages", t:"Stages", h:`
<h2 class="s">Visual overview</h2>
${flow(["Local file", "Stage|@~  @%table  @name", "COPY INTO", "Table"],null)}

<p>A stage is a pointer to a location where data files are stored, either inside Snowflake (internal) or in cloud storage (external). Stages are used for loading (<code>COPY INTO</code>) and unloading data.</p>
<h2 class="s">Types of** **Stages</h2>
<p><strong>1.</strong> <strong>Internal Stages (</strong>Data stored inside Snowflake), </p>
<p><strong>2. EXTERNAL STAGES</strong> (data stored in cloud storage) — Points to S3 bucket, Azure container, or GCS bucket. Requires storage integration or direct credentials. Data stays in your cloud storage (not copied into Snowflake). Use for: loading from data lakes, external data sources.</p>
<ol>
<li><strong>USER STAGE (</strong><code>@~</code><strong>)</strong> — Every user has one automatically. Cannot be altered or dropped. Referenced as <code>@~</code> in SQL. Use for: ad-hoc personal file uploads.</li>
<li><strong>TABLE STAGE (</strong><code>@%table_name</code><strong>)</strong> — Every table has one automatically. Cannot be altered or dropped. Referenced as <code>@%table_name</code>. Files can only be loaded into that specific table. Use for: table-specific data loading.</li>
<li><strong>NAMED INTERNAL STAGE (</strong><code>@stage_name</code><strong>)</strong> — Explicitly created by user. Can be shared across tables. Most flexible option. Use for: organized data loading pipelines.</li>
</ol>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- List files in your user stage
LIST @~;

-- List files in a table stage
LIST @%customers;

-- Create a named internal stage
CREATE OR REPLACE STAGE my_internal_stage
    COMMENT = &#x27;Named internal stage for data loading&#x27;;

-- Create named stage with specific properties
CREATE OR REPLACE STAGE csv_stage
    FILE_FORMAT = (TYPE = &#x27;CSV&#x27; FIELD_DELIMITER = &#x27;,&#x27; SKIP_HEADER = 1)
    COMMENT = &#x27;Stage for CSV files&#x27;;

-- Create an external stage (S3 example)
-- CREATE OR REPLACE STAGE my_s3_stage
--     URL = &#x27;s3://my-bucket/data/&#x27;
--     STORAGE_INTEGRATION = my_s3_integration
--     FILE_FORMAT = (TYPE = &#x27;PARQUET&#x27;);

-- Create an external stage (Azure example)
-- CREATE OR REPLACE STAGE my_azure_stage
--     URL = &#x27;azure://myaccount.blob.core.windows.net/mycontainer/data/&#x27;
--     STORAGE_INTEGRATION = my_azure_integration;

-- Create an external stage (GCS example)
-- CREATE OR REPLACE STAGE my_gcs_stage
--     URL = &#x27;gcs://my-bucket/data/&#x27;
--     STORAGE_INTEGRATION = my_gcs_integration;

-- Show stages
SHOW STAGES;

-- Describe a stage
DESCRIBE STAGE my_internal_stage;

-- List files in a named stage
LIST @my_internal_stage;

-- Upload a file (PUT command — works in SnowSQL CLI, not in web UI)
-- PUT file://C:/data/customers.csv @my_internal_stage AUTO_COMPRESS=TRUE;

-- Download a file (GET command — works in SnowSQL CLI)
-- GET @my_internal_stage/customers.csv.gz file://C:/downloads/;

-- Remove files from a stage
-- REMOVE @my_internal_stage/customers.csv.gz;

-- Drop a stage
-- DROP STAGE IF EXISTS my_internal_stage;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"What is the symbol for a user stage?" Answer: <code>@~</code> (tilde)</li>
<li>"What is the symbol for a table stage?" Answer: <code>@%table_name</code> (percent + table name).</li>
<li>"Can you share a user stage with another user?" Answer: NO. User stages are private to each user.</li>
</ul></details>
`},
  {id:"sf-pipe-continuous-data-loading-snowpipe", t:"Pipe (Continuous Data Loading/ Snowpipe)", h:`
<h2 class="s">Visual overview</h2>
${flow(["Files land in cloud storage", "Event notification", "Snowpipe queue", "COPY INTO loads", "Table"],null)}

<p>A pipe defines the COPY INTO command used by Snow-pipe for continuous, event-driven data loading. When new files arrive in a stage, Snow-pipe automatically loads them within minutes.</p>
<p>Why it matters: near-real-time data ingestion (files loaded within minutes), serverless: no warehouse to manage, event-driven: triggered by cloud notifications (S3, Azure, GCS), pay-per-file: efficient for continuous trickle of files.</p>
<h2 class="s">How it works Internally</h2>
<ol>
<li>Files arrive in cloud storage (S3/Azure/GCS)</li>
<li>Cloud event notification triggers Snowpipe</li>
<li>Snowpipe queues the files</li>
<li>Snowflake-managed compute loads files using the defined COPY INTO</li>
<li>Files are tracked to prevent duplicate loading</li>
</ol>
<h2 class="s">Auto Ingest Setup</h2>
<p><strong>1.</strong> <strong>AWS:</strong> S3 event notification → SQS queue → Snowpipe</p>
<p><strong>2.</strong> <strong>Azure:</strong> Event Grid notification → Storage Queue → Snowpipe</p>
<p><strong>3. GCP:</strong> Pub/Sub notification → Snowpipe. </p>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- Create a pipe for auto-ingest from S3
-- CREATE OR REPLACE PIPE my_pipe
--     AUTO_INGEST = TRUE
--     COMMENT = &#x27;Auto-ingest pipe for customer data from S3&#x27;
-- AS
--     COPY INTO customers
--     FROM @my_s3_stage/customers/
--     FILE_FORMAT = (FORMAT_NAME = &#x27;csv_format&#x27;)
--     ON_ERROR = &#x27;CONTINUE&#x27;;

-- Show pipes
SHOW PIPES;

-- Check pipe status
-- SELECT SYSTEM$PIPE_STATUS(&#x27;my_pipe&#x27;);

-- Manually refresh a pipe (trigger loading of existing files)
-- ALTER PIPE my_pipe REFRESH;

-- View pipe load history
-- SELECT * FROM TABLE(INFORMATION_SCHEMA.COPY_HISTORY(
--     TABLE_NAME =&gt; &#x27;customers&#x27;,
--     START_TIME =&gt; DATEADD(&#x27;hour&#x27;, -24, CURRENT_TIMESTAMP())
-- ));</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Does Snowpipe use a virtual warehouse?" Answer: NO. Snowpipe uses Snowflake-managed (serverless) compute.</li>
<li>"How is Snowpipe billed?" Answer: Per-file overhead (compute per file loaded).</li>
<li>"What triggers Snowpipe auto-ingest?" Answer: Cloud storage event notifications (S3 SQS, Azure Event Grid, GCS Pub/Sub).</li>
</ul></details>
`},
  {id:"sf-streams-cdc", t:"Streams (CDC)", h:`
<h2 class="s">Visual overview</h2>
${flow(["Source table", "Stream|tracks changes (CDC)", "Task|scheduled SQL", "Target table"],1)}

<p>A stream records data changes (INSERT, UPDATE, DELETE) made to a table. It captures the "delta" between two points in time, enabling incremental data processing.</p>
<p>Why it matters: process only CHANGED data (not full table scans), build incremental ETL pipelines, replicate changes to downstream systems, combine with Tasks for automated pipelines.</p>
<h2 class="s">Types of** **Streams</h2>
<ol>
<li><strong>Standard</strong> <strong>(default)</strong> — tracks all DML changes (INSERT, UPDATE, DELETE)</li>
<li><strong>Append Only</strong> — tracks only INSERTs (ignores UPDATE/DELETE)</li>
</ol>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- Ensure change tracking is enabled
ALTER TABLE customers SET CHANGE_TRACKING = TRUE;

-- Create a standard stream on a table
CREATE OR REPLACE STREAM customers_stream
    ON TABLE customers
    COMMENT = &#x27;Tracks all changes to customers table&#x27;;

-- Create an append-only stream
CREATE OR REPLACE STREAM customers_append_stream
    ON TABLE customers
    APPEND_ONLY = TRUE
    COMMENT = &#x27;Tracks only inserts to customers table&#x27;;

-- Make some changes
INSERT INTO customers (first_name, last_name, email, city, state)
VALUES (&#x27;Charlie&#x27;, &#x27;Davis&#x27;, &#x27;charlie@example.com&#x27;, &#x27;Miami&#x27;, &#x27;FL&#x27;);

UPDATE customers SET city = &#x27;San Francisco&#x27; WHERE first_name = &#x27;Jane&#x27;;

-- Query the stream — see the changes
SELECT * FROM customers_stream;
-- You will see:
-- INSERT for Charlie (METADATA$ACTION = &#x27;INSERT&#x27;, METADATA$ISUPDATE = FALSE)
-- DELETE for Jane&#x27;s old row (METADATA$ACTION = &#x27;DELETE&#x27;, METADATA$ISUPDATE = TRUE)
-- INSERT for Jane&#x27;s new row (METADATA$ACTION = &#x27;INSERT&#x27;, METADATA$ISUPDATE = TRUE)

-- Check if stream has data
SELECT SYSTEM$STREAM_HAS_DATA(&#x27;customers_stream&#x27;);

-- Consume the stream (offset advances after this DML)
CREATE OR REPLACE TABLE customers_changes AS
SELECT * FROM customers_stream;

-- Now the stream is empty (offset has advanced)
SELECT * FROM customers_stream;  -- Returns 0 rows

-- Show streams
SHOW STREAMS;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"How does an UPDATE appear in a stream?" Answer: As a DELETE (old values) + INSERT (new values), both with <code>METADATA$ISUPDATE = TRUE</code>.</li>
<li>"What happens to the stream offset after consumption?" Answer: It advances to the current position (changes are "consumed").</li>
<li>"Does a stream store the changed data?" Answer: NO. It stores an offset and uses Time Travel to reconstruct changes.</li>
</ul>
<p><strong>Common pitfalls</strong>: table must have <code>CHANGE_TRACKING = TRUE</code>; if changes exceed Time Travel retention, stream becomes stale; a stale stream cannot be read (must be recreated).</p></details>
`},
  {id:"sf-tasks-scheduling", t:"Tasks (Scheduling)", h:`
<h2 class="s">Visual overview</h2>
${flow(["Source table", "Stream|tracks changes (CDC)", "Task|scheduled SQL", "Target table"],2)}

<p>A task is a Snowflake object that executes a SQL statement on a schedule (like a cron job). Tasks can be chained into DAGs (directed acyclic graphs) for multi-step pipelines.</p>
<p>Why it matters: schedule ETL without external tools (no Airflow needed for simple pipelines), combine with Streams for event-driven incremental processing, build task trees (parent → child dependencies), serverless tasks: no warehouse needed (Snowflake-managed compute).</p>
<p>Tasks can run on a SCHEDULE (cron or interval) or be triggered by a parent task. Can use a user-managed warehouse or serverless compute. <code>WHEN</code> clause: conditionally execute (e.g., only when stream has data). Tasks are created in a SUSPENDED state — must be explicitly RESUMED. Root task: top of the DAG, has the schedule. Child tasks: triggered by parent completion.</p>
<h2 class="s">Types of** **Streams</h2>
<p><strong>1. CRON:</strong> <code>USING CRON '0 9 * * *' 'America/New_York'</code> (daily at 9 AM ET)</p>
<p><strong>2. INTERVAL:</strong>  <code>SCHEDULE = '5 MINUTE'</code> (every 5 minutes) </p>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- Create a simple scheduled task
CREATE OR REPLACE TASK daily_cleanup_task
    WAREHOUSE = LEARNING_WH
    SCHEDULE = &#x27;USING CRON 0 2 * * * America/New_York&#x27;  -- Daily at 2 AM ET
    COMMENT = &#x27;Daily cleanup of staging data&#x27;
AS
    DELETE FROM staging_customers WHERE loaded_at &lt; DATEADD(&#x27;day&#x27;, -7, CURRENT_TIMESTAMP());

-- Create a task with a stream trigger (process only when data exists)
CREATE OR REPLACE TASK process_customer_changes
    WAREHOUSE = LEARNING_WH
    SCHEDULE = &#x27;5 MINUTE&#x27;
    WHEN SYSTEM$STREAM_HAS_DATA(&#x27;customers_stream&#x27;)
AS
    INSERT INTO customers_changes
    SELECT * FROM customers_stream;

-- Create a serverless task (no warehouse, Snowflake-managed compute)
-- CREATE OR REPLACE TASK serverless_task
--     USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE = &#x27;XSMALL&#x27;
--     SCHEDULE = &#x27;10 MINUTE&#x27;
-- AS
--     CALL my_procedure();

-- Task DAG (parent → child)
-- CREATE OR REPLACE TASK child_task
--     WAREHOUSE = LEARNING_WH
--     AFTER process_customer_changes    -- Triggered after parent completes
-- AS
--     INSERT INTO audit_log VALUES (CURRENT_TIMESTAMP(), &#x27;Changes processed&#x27;);

-- Resume a task (required to start it!)
-- ALTER TASK process_customer_changes RESUME;

-- Suspend a task
-- ALTER TASK process_customer_changes SUSPEND;

-- Show tasks
SHOW TASKS;

-- View task execution history
-- SELECT * FROM TABLE(INFORMATION_SCHEMA.TASK_HISTORY())
-- ORDER BY SCHEDULED_TIME DESC LIMIT 20;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Are tasks created in a running state?" Answer: NO. Tasks are created SUSPENDED and must be ALTERED to RESUME.</li>
<li>"Can a task run without a warehouse?" Answer: YES. Serverless tasks use Snowflake-managed compute.</li>
</ul></details>
`},
  {id:"sf-sequences", t:"Sequences", h:`
<p>A sequence generates unique, incrementing numbers. It is an alternative to AUTOINCREMENT/IDENTITY for generating surrogate keys.</p>
<p>Reasons to use sequences: generate IDs across multiple tables (shared sequence), more control than AUTOINCREMENT (set start, increment, order), can be used in INSERT statements, DEFAULT values, etc.</p>
<p>Sequences are NOT gap-free — they may skip numbers. Each warehouse may pre-allocate a range (for performance). Use <code>ORDER</code> keyword to guarantee ordering (slower). Use <code>NOORDER</code> (default) for better performance but possible gaps.</p>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- Create a sequence
CREATE OR REPLACE SEQUENCE order_seq
    START = 1000
    INCREMENT = 1
    COMMENT = &#x27;Sequence for order IDs&#x27;;

-- Use sequence to get next value
SELECT order_seq.NEXTVAL;  -- Returns 1000
SELECT order_seq.NEXTVAL;  -- Returns 1001

-- Use sequence in INSERT
CREATE OR REPLACE TABLE order_headers (
    order_id    INT DEFAULT order_seq.NEXTVAL,
    customer_id INT,
    order_date  DATE DEFAULT CURRENT_DATE()
);

INSERT INTO order_headers (customer_id) VALUES (1), (2), (3);
SELECT * FROM order_headers;

-- Alternative: AUTOINCREMENT (simpler but less flexible)
CREATE OR REPLACE TABLE auto_demo (
    id   INT AUTOINCREMENT START 1 INCREMENT 1,
    name VARCHAR(50)
);

-- Alternative: IDENTITY (same as AUTOINCREMENT)
CREATE OR REPLACE TABLE identity_demo (
    id   INT IDENTITY(1,1),
    name VARCHAR(50)
);

-- Show sequences
SHOW SEQUENCES IN SCHEMA LEARNING_DB.RAW_DATA;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Are Snowflake sequences gap-free?" Answer: NO. Sequences can have gaps due to caching and concurrency.</li>
</ul></details>
`},
  {id:"sf-udfs-and-store-procs", t:"UDFs and Store Procs", h:`
<p><strong>UDF:</strong> Returns a value (scalar or tabular). Can be used in SELECT, WHERE, etc. Languages: SQL, JavaScript, Python, Java, Scala. Cannot perform DML (INSERT, UPDATE, DELETE). Types: Scalar UDF (one value), UDTF (returns table).</p>
<p><strong>Stored Procedure:</strong>  Executes procedural logic. CAN perform DML, DDL, and administrative operations. Called with CALL statement. Languages: SQL (Snowflake Scripting), JavaScript, Python, Java, Scala. Can run with caller's rights or owner's rights.</p>
<p><strong>Key Difference:</strong> returns data (like a function in math). Stored Procedure = performs actions (like a script).</p>
<pre><code>USE SCHEMA LEARNING_DB.RAW_DATA;

-- Scalar UDF (SQL)
CREATE OR REPLACE FUNCTION calculate_discount(price FLOAT, discount_pct FLOAT)
    RETURNS FLOAT
    LANGUAGE SQL
AS
$$
    price * (1 - discount_pct / 100)
$$;

-- Use the UDF
SELECT calculate_discount(100, 15);  -- Returns 85.0

-- Scalar UDF (JavaScript)
CREATE OR REPLACE FUNCTION mask_email(email VARCHAR)
    RETURNS VARCHAR
    LANGUAGE JAVASCRIPT
AS
$$
    if (!EMAIL) return null;
    var parts = EMAIL.split(&#x27;@&#x27;);
    var masked = parts[0].substring(0, 2) + &#x27;***@&#x27; + parts[1];
    return masked;
$$;

SELECT mask_email(&#x27;john.doe@example.com&#x27;);  -- Returns &#x27;jo***@example.com&#x27;

-- Table Function (UDTF) — returns multiple rows
CREATE OR REPLACE FUNCTION generate_date_range(start_date DATE, end_date DATE)
    RETURNS TABLE (date_val DATE)
    LANGUAGE SQL
AS
$$
    SELECT DATEADD(&#x27;day&#x27;, SEQ4(), start_date) AS date_val
    FROM TABLE(GENERATOR(ROWCOUNT =&gt; DATEDIFF(&#x27;day&#x27;, start_date, end_date) + 1))
$$;

-- Use UDTF
SELECT * FROM TABLE(generate_date_range(&#x27;2024-01-01&#x27;, &#x27;2024-01-10&#x27;));

-- Stored Procedure (SQL Scripting)
CREATE OR REPLACE PROCEDURE cleanup_old_data(days_to_keep INT)
    RETURNS VARCHAR
    LANGUAGE SQL
    EXECUTE AS CALLER    -- or OWNER
AS
$$
DECLARE
    rows_deleted INT;
BEGIN
    DELETE FROM staging_customers
    WHERE loaded_at &lt; DATEADD(&#x27;day&#x27;, -:days_to_keep, CURRENT_TIMESTAMP());

    rows_deleted := SQLROWCOUNT;
    RETURN &#x27;Deleted &#x27; || rows_deleted || &#x27; rows&#x27;;
END;
$$;

-- Call stored procedure
CALL cleanup_old_data(30);

-- Stored Procedure (JavaScript)
CREATE OR REPLACE PROCEDURE log_message(msg VARCHAR)
    RETURNS VARCHAR
    LANGUAGE JAVASCRIPT
    EXECUTE AS CALLER
AS
$$
    var sql = \`INSERT INTO audit_log (message, log_time)
               VALUES (&#x27;\${MSG}&#x27;, CURRENT_TIMESTAMP())\`;
    try {
        snowflake.execute({sqlText: sql});
        return &#x27;Logged: &#x27; + MSG;
    } catch (err) {
        return &#x27;Error: &#x27; + err.message;
    }
$$;</code></pre>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<ul>
<li>"Can a UDF perform INSERT/UPDATE/DELETE?" Answer: NO. Only stored procedures can perform DML.</li>
<li>"Can a UDF be used in a SELECT statement?" Answer: YES. Stored procedures cannot (they use CALL).</li>
</ul></details>
`}]});
