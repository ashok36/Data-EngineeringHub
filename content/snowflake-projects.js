/* SNOWFLAKE: PROJECT USE-CASES
   Add a project by copying the whole {id: ..., t: ..., h: `...`} block below and pasting it after the last block (keep the comma).
   Use a new, unique id (letters, digits and hyphens only). Do not use backticks inside your text. */
HUB.section("snowflake", {ic:"🧪", name:"Project Use-cases", pages:[

  {id:"proj-sample", t:"Sample: Orders pipeline", h:`
    ${note('<b>Sample page.</b> Copy this block for each new project, then replace the text and code.')}

    <h2 class="s">Goal</h2>
    <p>Load daily order files into Snowflake and publish a clean sales table for reporting.</p>

    <h2 class="s">Architecture</h2>
    <p>Click each stage.</p>
    ${steps([
      ['Source',    'Order files land in cloud storage every night.'],
      ['Load',      'Snowpipe or COPY INTO loads the files into the RAW table.'],
      ['Transform', 'Clean and deduplicate into the STAGING table.'],
      ['Serve',     'Curated sales table for Power BI.']
    ])}

    <h2 class="s">Code</h2>
    ${tabset({
      Load: code(`
COPY INTO RAW.ORDERS
FROM @orders_stage
FILE_FORMAT = (TYPE = CSV SKIP_HEADER = 1);
      `),
      Transform: code(`
CREATE OR REPLACE TABLE STAGING.ORDERS AS
SELECT *
FROM RAW.ORDERS
QUALIFY ROW_NUMBER() OVER (PARTITION BY ORDER_ID ORDER BY LOAD_TS DESC) = 1;
      `)
    })}

    <h2 class="s">Lessons learned</h2>
    <ul><li>Write what went wrong and how you fixed it.</li></ul>
  `},

  /* ===== ADD NEW PROJECT PAGES BELOW THIS LINE ===== */

]});
