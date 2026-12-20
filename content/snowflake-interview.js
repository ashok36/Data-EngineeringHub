/* SNOWFLAKE: INTERVIEW QUESTIONS
   Add a question: copy one ${qa('...','...')} line and paste it under the heading you want.
   qa('Question', 'Answer text')  or with code:  qa('Question', '<p>Explanation</p>' + code(`SELECT 1;`))
   Add a heading with <h2 class="s">Heading</h2>. Do not use backticks inside the text (except around code). */
HUB.section("snowflake", {ic:"❓", name:"Interview Questions", pages:[

  {id:"iq-normal", t:"Normal Interview Questions", h:`
    <p>Definitions and concepts you are expected to explain.</p>

    <h2 class="s">Snowflake basics</h2>
    ${qa('What is a micro-partition?', 'Snowflake automatically stores table data in compressed, columnar units called micro-partitions, and keeps metadata about each one so queries can skip partitions they do not need.')}
    ${qa('Time Travel vs Fail-safe?', 'Time Travel lets you query or restore data within the retention period, and you can use it yourself. Fail-safe is a further 7-day period for Snowflake-assisted recovery only.')}
    ${qa('What is a stream?', 'A stream tracks changes (inserts, updates, deletes) on a table so you can process only the new changes.')}

    <!-- ADD NEW NORMAL QUESTIONS ABOVE THIS LINE -->
  `},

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
