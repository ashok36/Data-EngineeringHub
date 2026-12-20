/* SNOWFLAKE: CORTEX AI NOTES
   Generated from your OneNote exports. Each page is {id, t, h}. To change a page, edit its text between the backticks.
   For big additions, send the new notes to Claude and ask for a regenerated version of this file. */
HUB.section("snowflake", {ic:"🤖",name:"Cortex AI: Foundations",pages:[  {id:"cx-ai-ml-and-generative-ai", t:"AI, ML and Generative AI", h:`
<h2 class="s">What is Artificial Intelligence (AI)?</h2>
<p>AI is the ability of computer systems to perform tasks that normally require human intelligence: understanding customer questions, identifying fraud patterns, analyzing claims, recognizing objects in images, predicting outcomes and generating summaries.</p>
<p>P&amp;C example: an insurer receives 10,000 claims. AI can identify the claim category, analyze complaints, summarize claim descriptions, extract information from documents and find similar historical claims.</p>
<h2 class="s">What is Machine Learning (ML)?</h2>
<p>ML is a subset of AI where systems learn patterns from historical data and use them to predict or classify.</p>
<table>
<thead>
<tr>
<th>Claim amount</th>
<th>Claim type</th>
<th>Previous claims</th>
<th>Outcome</th>
</tr>
</thead>
<tbody>
<tr>
<td>₹50,000</td>
<td>Vehicle accident</td>
<td>0</td>
<td>Approved</td>
</tr>
<tr>
<td>₹5,00,000</td>
<td>Property damage</td>
<td>3</td>
<td>Investigated</td>
</tr>
<tr>
<td>₹25,000</td>
<td>Vehicle accident</td>
<td>1</td>
<td>Approved</td>
</tr>
</tbody>
</table>
<ul>
<li>Fraud detection, risk assessment, claim severity prediction, churn prediction, premium risk modelling.</li>
</ul>
<h2 class="s">What is Generative AI?</h2>
<p>Generative AI creates new content from instructions and context: text, summaries, SQL queries, reports, answers, code and structured information.</p>
<p>Input: "A heavy storm damaged the roof of their residential property. Water entered the building and damaged furniture."</p>
<p>Output: "Property damage caused by a storm resulted in roof damage and interior water damage. Further assessment of the repair estimate and policy coverage is required." This is a generated summary, not a verified claim decision.</p>
<p>Important: ML often predicts a value or category, whereas Generative AI creates new content.</p>
`},
  {id:"cx-llms-prompts-and-tokens", t:"LLMs, Prompts and Tokens", h:`
<h2 class="s">Visual overview</h2>
${flow(["Role", "Task", "Context", "Output", "Restrictions"],null)}

<h2 class="s">What is an LLM?</h2>
<p>A Large Language Model is trained on large amounts of text and other data to understand and generate human language. Model families include OpenAI GPT, Anthropic Claude, Google Gemini and Meta Llama. In Snowflake, Cortex gives access to supported models through managed services and SQL functions.</p>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"An LLM is a Large Language Model trained on large datasets to understand and generate human language. In Snowflake, Cortex lets us use supported LLMs for text generation, summarization, classification and information extraction without managing the model infrastructure ourselves."</p></details>
<h2 class="s">What is a prompt?</h2>
<p>A prompt is the instruction or input given to an LLM.</p>
<pre><code>You are an insurance claims analyst.

Analyze the following claim description.

Identify:
1. Claim type
2. Incident summary
3. Possible damage
4. Additional information required

Claim:
The customer reported vehicle damage
following a road accident.</code></pre>
<h2 class="s">Prompt engineering</h2>
<p>Designing clear instructions to get useful, relevant and consistent responses. A good prompt specifies Role, Task, Context, Output and Restrictions.</p>
<pre><code>Role: Insurance Claims Analyst
Task: Summarize the insurance claim.
Context: Use only the information provided.
Output: Return three sections:
  1. Incident Summary
  2. Reported Damage
  3. Required Follow-up
Restriction: Do not make claim approval decisions.</code></pre>
<h2 class="s">What are tokens?</h2>
<p>Tokens are the units of text an LLM processes: a whole word, part of a word, a punctuation mark or a combination of characters. "Insurance claim processing" is split into several tokens.</p>
<ul>
<li>AI consumption can depend on input and output tokens.</li>
<li>Models have context-window limits.</li>
<li>Longer prompts can increase cost.</li>
<li>Large documents may need chunking.</li>
</ul>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>Why should a Data Engineer understand tokens? To design efficient prompts, control AI consumption and avoid processing unnecessary text.</p></details>
`},
  {id:"cx-what-is-snowflake-cortex-ai", t:"What is Snowflake Cortex AI?", h:`
<h2 class="s">Visual overview</h2>
${flow(["AI Functions|individual tasks", "Cortex Search|find information", "Cortex Analyst|questions to SQL", "Document AI|extract from files", "Cortex Agents|coordinate tools"],null)}

<p>Snowflake Cortex AI is Snowflake's managed AI platform. You build AI-powered applications and data workflows with SQL, Python and managed services, using data that already lives in Snowflake instead of exporting it to a separate AI infrastructure.</p>
<h2 class="s">Why companies use it (P&amp;C example)</h2>
<p>The insurer stores policies, customers, claim transactions, claim descriptions, documents and customer communications. It wants to:</p>
<ol>
<li>Understand customer feedback.</li>
<li>Summarize claim descriptions.</li>
<li>Search policy documents.</li>
<li>Ask questions about claim analytics.</li>
<li>Extract information from insurance PDFs.</li>
<li>Build an AI assistant for insurance operations.</li>
</ol>
<h2 class="s">Cortex AI feature map</h2>
<table>
<thead>
<tr>
<th>Feature</th>
<th>Main responsibility</th>
</tr>
</thead>
<tbody>
<tr>
<td>AI Functions</td>
<td>Perform individual AI tasks</td>
</tr>
<tr>
<td>Cortex Search</td>
<td>Find relevant information</td>
</tr>
<tr>
<td>Cortex Analyst</td>
<td>Convert business questions into SQL</td>
</tr>
<tr>
<td>Document AI</td>
<td>Understand and extract document information</td>
</tr>
<tr>
<td>Cortex Agents</td>
<td>Coordinate tools and workflows</td>
</tr>
</tbody>
</table>
<p>All of them sit on the Snowflake data platform: tables, views, documents, semantic views and stages.</p>
`}]});

HUB.section("snowflake", {ic:"✨",name:"Cortex AI Functions",pages:[  {id:"cx-ai-complete", t:"AI_COMPLETE", h:`
<p>High interview priority. AI_COMPLETE is a generative function that uses a selected LLM to produce a response from a prompt. It is the most flexible Cortex AI function.</p>
<pre><code>SELECT
    CLAIM_ID,
    AI_COMPLETE(
        &#x27;supported-model-name&#x27;,
        &#x27;Summarize this insurance claim: &#x27; ||
        CLAIM_DESCRIPTION
    ) AS CLAIM_SUMMARY
FROM CLAIM;</code></pre>
<p>Replace the model placeholder with a model available to your account.</p>
<h2 class="s">Common use cases</h2>
<ul>
<li>Generate claim summaries and customer response drafts.</li>
<li>Explain policy coverage in simpler language.</li>
<li>Summarize insurance reports and generate incident descriptions.</li>
<li>Transform unstructured text into structured output.</li>
</ul>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>Q: AI_COMPLETE vs AI_SENTIMENT? AI_COMPLETE is a general-purpose generative function that produces text from a prompt. AI_SENTIMENT is specialized for identifying sentiment. AI_COMPLETE can generate a claim investigation summary; AI_SENTIMENT tells whether feedback is positive or negative.</p></details>
`},
  {id:"cx-ai-sentiment", t:"AI_SENTIMENT", h:`
<p>Analyzes the emotional tone of a text.</p>
<table>
<thead>
<tr>
<th>Customer feedback</th>
<th>Expected interpretation</th>
</tr>
</thead>
<tbody>
<tr>
<td>The claim was processed quickly.</td>
<td>Positive</td>
</tr>
<tr>
<td>The claim was rejected without explanation.</td>
<td>Negative</td>
</tr>
<tr>
<td>I am waiting for the investigation.</td>
<td>Neutral</td>
</tr>
<tr>
<td>The service was good but settlement was delayed.</td>
<td>Mixed</td>
</tr>
</tbody>
</table>
<pre><code>SELECT
    CLAIM_ID,
    CUSTOMER_FEEDBACK,
    AI_SENTIMENT(CUSTOMER_FEEDBACK)
        AS CUSTOMER_SENTIMENT
FROM CLAIM;</code></pre>
<h2 class="s">Aspect-based sentiment</h2>
<p>Analyze specific subjects in the feedback to see whether customers are unhappy with settlement, service or communication.</p>
<pre><code>SELECT
    CLAIM_ID,
    AI_SENTIMENT(
        CUSTOMER_FEEDBACK,
        [
            &#x27;Claim Settlement&#x27;,
            &#x27;Customer Service&#x27;,
            &#x27;Communication&#x27;
        ]
    ) AS ASPECT_SENTIMENT
FROM CLAIM;</code></pre>
<p>Important: sentiment analysis identifies the tone of the language. It does not determine whether a claim is valid.</p>
`},
  {id:"cx-ai-classify", t:"AI_CLASSIFY", h:`
<p>AI_CLASSIFY categorizes text or supported multimodal inputs into categories you provide.</p>
<p>Categories: Vehicle Accident, Fire Damage, Property Damage, Vehicle Theft, Liability Claim.</p>
<pre><code>SELECT
    CLAIM_ID,
    CLAIM_DESCRIPTION,

    AI_CLASSIFY(
        CLAIM_DESCRIPTION,
        [
            {&#x27;label&#x27;: &#x27;Vehicle Accident&#x27;},
            {&#x27;label&#x27;: &#x27;Fire Damage&#x27;},
            {&#x27;label&#x27;: &#x27;Property Damage&#x27;},
            {&#x27;label&#x27;: &#x27;Vehicle Theft&#x27;},
            {&#x27;label&#x27;: &#x27;Liability Claim&#x27;}
        ]
    ) AS AI_CLAIM_CATEGORY

FROM CLAIM;</code></pre>
<p>The exact input syntax and output structure should be checked against the current function documentation.</p>
<h2 class="s">Real-world use cases</h2>
<ul>
<li>Categorize incoming claims and customer complaints.</li>
<li>Identify document types and route claims to departments.</li>
<li>Classify support tickets by business category.</li>
</ul>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>Why AI_CLASSIFY instead of CASE statements? CASE works when the conditions are known and predictable. AI_CLASSIFY helps when the category depends on the meaning of free-form text, where customers describe the same incident in different ways.</p></details>
`},
  {id:"cx-ai-summarize-ai-summarize-agg-and-ai-agg", t:"AI_SUMMARIZE, AI_SUMMARIZE_AGG and AI_AGG", h:`
<p>AI_SUMMARIZE produces a concise summary of longer content, for example a 1,500-word incident description.</p>
<pre><code>SELECT
    CLAIM_ID,
    AI_SUMMARIZE(CLAIM_DESCRIPTION)
        AS CLAIM_SUMMARY
FROM CLAIM;</code></pre>
<p>Use cases: claim investigation, complaint, document, legal case and policy summaries.</p>
<h2 class="s">AI_SUMMARIZE vs AI_SUMMARIZE_AGG vs AI_AGG</h2>
<table>
<thead>
<tr>
<th>Function</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td>AI_SUMMARIZE</td>
<td>Summarizes individual content</td>
</tr>
<tr>
<td>AI_SUMMARIZE_AGG</td>
<td>Produces a summary across multiple rows</td>
</tr>
<tr>
<td>AI_AGG</td>
<td>Generates insights across a text column based on a custom prompt</td>
</tr>
</tbody>
</table>
<p>Example requirement: "Summarize all customer complaints received during the previous month." That is an aggregation-level task. With 5,000 complaints a month you want themes and insights, not 5,000 separate summaries. Check the current function names and syntax in the documentation.</p>
`},
  {id:"cx-ai-filter", t:"AI_FILTER", h:`
<p>AI_FILTER checks whether a text or supported input satisfies a natural-language condition and returns a Boolean.</p>
<pre><code>SELECT
    CLAIM_ID,
    CUSTOMER_FEEDBACK
FROM CLAIM
WHERE AI_FILTER(
    CUSTOMER_FEEDBACK,
    &#x27;The customer is dissatisfied with claim settlement&#x27;
);</code></pre>
<p>Conceptual SQL. Use cases: complaints about claim rejection, text about delayed settlements, filtering documents by content. Useful when simple keyword matching is not enough.</p>
`},
  {id:"cx-ai-extract", t:"AI_EXTRACT", h:`
<p>AI_EXTRACT pulls specific information from text or supported files and returns structured output.</p>
<p>Input: "On 15 November 2026, a fire occurred at the insured warehouse in Hyderabad. The estimated damage is ₹8,00,000."</p>
<p>Extract: incident date, incident type, location, estimated damage amount.</p>
<h2 class="s">Use cases</h2>
<ul>
<li>Claim numbers, policy numbers, incident dates.</li>
<li>Insured property details, invoice amounts, customer information from documents.</li>
</ul>
<p>AI_EXTRACT vs AI_COMPLETE: AI_EXTRACT is designed for structured extraction. AI_COMPLETE is general-purpose and can also be prompted to extract.</p>
`},
  {id:"cx-ai-translate", t:"AI_TRANSLATE", h:`
<p>AI_TRANSLATE translates text between supported languages. An insurer receiving complaints in English, Hindi, Telugu, Tamil and Kannada can bring them into one language for analysis.</p>
<pre><code>SELECT
    CLAIM_ID,
    AI_TRANSLATE(
        CUSTOMER_FEEDBACK,
        &#x27;auto&#x27;,
        &#x27;en&#x27;
    ) AS TRANSLATED_FEEDBACK
FROM CLAIM;</code></pre>
<ul>
<li>auto: detect the source language automatically.</li>
<li>en: the target language.</li>
</ul>
<p>Use cases: multilingual customer support, claim description translation, centralized complaint analytics, international operations.</p>
`},
  {id:"cx-ai-embed-and-ai-similarity", t:"AI_EMBED and AI_SIMILARITY", h:`
<h2 class="s">Visual overview</h2>
${flow(["Claim text", "AI_EMBED|vector", "AI_SIMILARITY|compare", "Similar claims"],1)}

<p>Very important for advanced interviews: the foundation of Cortex Search and RAG.</p>
<h2 class="s">What is an embedding?</h2>
<p>A numerical vector that represents the semantic meaning of content. Conceptually (illustrative numbers, not real output):</p>
<pre><code>[0.12, 0.45, -0.32, 0.78, ...]</code></pre>
<p>Computers can compare these vectors to find semantically similar content. Example: "Vehicle damaged in road accident" and "Car collision caused damage to the front bumper" are similar even with different words. "Customer reported water leakage in the house" is not.</p>
<pre><code>SELECT
    CLAIM_ID,
    AI_EMBED(
        &#x27;supported-embedding-model&#x27;,
        CLAIM_DESCRIPTION
    ) AS CLAIM_VECTOR
FROM CLAIM;</code></pre>
<p>Select the model from the supported embedding models.</p>
<h2 class="s">AI_SIMILARITY</h2>
<p>Compares two inputs by semantic similarity. "Vehicle collision caused damage." vs "Car accident damaged the automobile." is similar; vs "Customer paid the insurance premium." is not. Use cases: similar claims, duplicate claim descriptions, comparing complaints, matching policy descriptions.</p>
<p>Remember: AI_EMBED converts content into vectors, AI_SIMILARITY compares content semantically, and Cortex Search uses vector and keyword retrieval.</p>
`},
  {id:"cx-ai-parse-document-and-other-ai-functions", t:"AI_PARSE_DOCUMENT and other AI functions", h:`
<p>AI_PARSE_DOCUMENT parses documents stored in Snowflake stages. It can extract text, document structure, layout, tables and other content, and images where the selected mode supports it. Typical P&amp;C documents: claim forms, policy PDFs, damage reports, inspection reports and invoices.</p>
<h2 class="s">Other AI functions worth knowing</h2>
<table>
<thead>
<tr>
<th>Function</th>
<th>Purpose</th>
<th>P&amp;C application</th>
</tr>
</thead>
<tbody>
<tr>
<td>AI_REDACT</td>
<td>Redacts sensitive information</td>
<td>Mask customer PII in text</td>
</tr>
<tr>
<td>AI_TRANSCRIBE</td>
<td>Converts audio/video speech to text</td>
<td>Transcribe customer calls</td>
</tr>
<tr>
<td>AI_MULTI_EMBED</td>
<td>Creates multimodal embeddings</td>
<td>Search across text and supported media</td>
</tr>
<tr>
<td>AI_COUNT_TOKENS</td>
<td>Counts tokens</td>
<td>Estimate prompt size</td>
</tr>
<tr>
<td>TO_FILE</td>
<td>Creates a file reference for AI processing</td>
<td>Reference documents stored in stages</td>
</tr>
</tbody>
</table>
<p>Some capabilities have regional or preview limitations. Check availability before designing a production implementation.</p>
`}]});

HUB.section("snowflake", {ic:"🔎",name:"Cortex: Search, RAG &amp; Analyst",pages:[  {id:"cx-vector-embeddings-and-semantic-search", t:"Vector Embeddings and Semantic Search", h:`
<h2 class="s">Visual overview</h2>
${flow(["Policy document", "Extract and chunk", "Embed and index", "Searchable knowledge base"],1)}

<h2 class="s">What is vectorization?</h2>
<p>Converting content into numerical representations that AI systems can process and compare. This SQL may miss relevant claims because descriptions use different words:</p>
<pre><code>SELECT *
FROM CLAIM
WHERE CLAIM_DESCRIPTION LIKE &#x27;%vehicle%&#x27;;</code></pre>
<p>A semantic system can identify similar meaning.</p>
<h2 class="s">Cosine similarity</h2>
<p>A method to measure how similar two vectors are, based on the angle between them: cos(θ) = (A · B) / (‖A‖ ‖B‖). A higher score generally means more similar direction. An investigator can compare a new claim's embedding with existing ones to retrieve similar historical claims.</p>
<h2 class="s">Semantic search</h2>
<p>Finds information by meaning, not only by exact keywords. A user asks "Does the policy cover damage caused by heavy rainfall?" and the policy says "Protection is provided for physical damage caused by specified weather-related events." Semantic search can still match them.</p>
<table>
<thead>
<tr>
<th>Keyword search</th>
<th>Semantic search</th>
</tr>
</thead>
<tbody>
<tr>
<td>Matches words</td>
<td>Matches meaning</td>
</tr>
<tr>
<td>Exact terms matter</td>
<td>Related expressions can match</td>
</tr>
<tr>
<td>Usually simpler</td>
<td>Uses embeddings and retrieval models</td>
</tr>
<tr>
<td>Can miss synonyms</td>
<td>Finds conceptually related content</td>
</tr>
</tbody>
</table>
<h2 class="s">Chunking</h2>
<p>Dividing a large document into smaller pieces. A 100-page policy as one block can exceed context limits, hide relevant content and give less precise results. Split it into coverage details, exclusions, premium conditions and claim procedures, then embed and index.</p>
<p>Snowflake provides SPLIT_TEXT_RECURSIVE_CHARACTER to split text. Cortex Search documentation suggests chunks of about 512 tokens or fewer as a starting point; the best size depends on the content.</p>
`},
  {id:"cx-cortex-search", t:"Cortex Search", h:`
<h2 class="s">Visual overview</h2>
${flow(["Insurance documents", "Chunking", "Cortex Search service|hybrid retrieval", "Relevant policy sections"],2)}

<p>Cortex Search is a managed search service with low-latency search across text data in Snowflake. It supports hybrid search: vector search, keyword search and semantic reranking. That makes it useful for enterprise search and RAG.</p>
<p>Example: 50,000 policy documents. A customer asks "Does my insurance cover accidental damage to household electronics?" and the system retrieves the relevant policy sections.</p>
<h2 class="s">What is hybrid search?</h2>
<ul>
<li>Keyword matching finds exact terms.</li>
<li>Semantic/vector search finds related content.</li>
</ul>
<p>For "car accident", keyword search finds those words, while semantic search also finds "vehicle collision" or "automobile crash".</p>
<h2 class="s">Cortex Search Service</h2>
<p>The managed service you create on a Snowflake query or source dataset to make selected text searchable. It maintains a search index and updates it as the source data changes.</p>
<h2 class="s">P&amp;C use cases</h2>
<ul>
<li>Search policy coverage, exclusions and limitations.</li>
<li>Search historical claim descriptions and insurance procedures.</li>
<li>Search customer support knowledge articles.</li>
</ul>
`},
  {id:"cx-retrieval-augmented-generation-rag", t:"Retrieval-Augmented Generation (RAG)", h:`
<h2 class="s">Visual overview</h2>
${flow(["User question", "Cortex Search|retrieve", "Retrieved context", "AI_COMPLETE|generate", "Answer + source"],1)}

<p>Very important interview topic. RAG combines information retrieval with generative AI: relevant external information is given to the LLM before it answers.</p>
<p>An LLM has general knowledge but may not know your policies, claim procedures, business rules, customer-specific data or latest documents. RAG retrieves that company information and supplies it as context.</p>
<h2 class="s">P&amp;C example</h2>
<p>A customer asks: "Does my home insurance cover water damage caused by a burst pipe?"</p>
<ol>
<li>Receive the question.</li>
<li>Search relevant policy documents.</li>
<li>Retrieve the water-damage coverage section.</li>
<li>Pass the retrieved content to the LLM.</li>
<li>Generate an answer grounded in that content.</li>
<li>Provide a reference to the supporting document.</li>
</ol>
<h2 class="s">Components of RAG</h2>
<table>
<thead>
<tr>
<th>Component</th>
<th>Responsibility</th>
</tr>
</thead>
<tbody>
<tr>
<td>Document ingestion</td>
<td>Load documents</td>
</tr>
<tr>
<td>Parsing</td>
<td>Extract document content</td>
</tr>
<tr>
<td>Chunking</td>
<td>Split large documents</td>
</tr>
<tr>
<td>Embeddings</td>
<td>Convert content into vectors</td>
</tr>
<tr>
<td>Vector/search index</td>
<td>Make content searchable</td>
</tr>
<tr>
<td>Retrieval</td>
<td>Find relevant chunks</td>
</tr>
<tr>
<td>Prompt construction</td>
<td>Provide retrieved context</td>
</tr>
<tr>
<td>LLM</td>
<td>Generate the response</td>
</tr>
</tbody>
</table>
<h2 class="s">RAG vs fine-tuning</h2>
<table>
<thead>
<tr>
<th>RAG</th>
<th>Fine-tuning</th>
</tr>
</thead>
<tbody>
<tr>
<td>Retrieves external knowledge at query time</td>
<td>Further trains/adapts a model</td>
</tr>
<tr>
<td>Useful for frequently changing information</td>
<td>Useful for adapting model behavior</td>
</tr>
<tr>
<td>Can provide document references</td>
<td>Does not inherently provide source citations</td>
</tr>
<tr>
<td>Update the knowledge base to update knowledge</td>
<td>Requires a model training/update workflow</td>
</tr>
</tbody>
</table>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"RAG combines information retrieval with LLM generation. In Snowflake, I can use Cortex Search to retrieve relevant insurance policy documents and pass the retrieved information to an LLM through AI_COMPLETE. This helps generate context-aware answers based on company information."</p></details>
`},
  {id:"cx-cortex-analyst", t:"Cortex Analyst", h:`
<h2 class="s">Visual overview</h2>
${flow(["Business question", "Cortex Analyst", "Semantic model|tables · metrics", "Generated SQL", "Query results"],1)}

<p>Cortex Analyst lets business users query structured data in natural language. It converts business questions into SQL using semantic information about the data.</p>
<p>Tables: POLICY_HOLDER, POLICY, CLAIM. A manager asks "Show me the total claims by policy type." Normally that needs joins and aggregation; Cortex Analyst understands the business terms through the semantic model and generates the SQL.</p>
<h2 class="s">What is a semantic model?</h2>
<p>It gives business meaning to the data.</p>
<table>
<thead>
<tr>
<th>Technical name</th>
<th>Business meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td>CLAIM_AMOUNT</td>
<td>Claim requested amount</td>
</tr>
<tr>
<td>APPROVED_AMOUNT</td>
<td>Approved claim amount</td>
</tr>
<tr>
<td>CLAIM_STATUS</td>
<td>Claim processing status</td>
</tr>
<tr>
<td>POLICY_TYPE</td>
<td>Insurance product category</td>
</tr>
<tr>
<td>POLICY_ID</td>
<td>Unique policy identifier</td>
</tr>
</tbody>
</table>
<p>It tells Cortex Analyst which tables exist, how they relate, which columns are dimensions, which calculations are metrics and what business terms mean.</p>
<h2 class="s">Dimensions and metrics</h2>
<ul>
<li>Dimensions group or filter data: policy type, claim status, state, claim date, customer type.</li>
<li>Metrics are numerical measurements: total claims, total/approved/average claim amount, total premium.</li>
</ul>
<h2 class="s">Verified queries</h2>
<p>The Verified Query Repository (VQR) holds trusted example questions with their SQL, which improves consistency and accuracy. Business question: "Show total claims by claim status."</p>
<pre><code>SELECT
    CLAIM_STATUS,
    COUNT(*) AS TOTAL_CLAIMS,
    SUM(CLAIM_AMOUNT) AS TOTAL_CLAIM_AMOUNT
FROM CLAIM
GROUP BY CLAIM_STATUS;</code></pre>
<h2 class="s">Cortex Analyst vs Cortex Search</h2>
<table>
<thead>
<tr>
<th>Cortex Analyst</th>
<th>Cortex Search</th>
</tr>
</thead>
<tbody>
<tr>
<td>Structured data</td>
<td>Unstructured text</td>
</tr>
<tr>
<td>Uses semantic models/views</td>
<td>Uses searchable text sources</td>
</tr>
<tr>
<td>Generates SQL</td>
<td>Retrieves relevant content</td>
</tr>
<tr>
<td>Revenue, counts, trends</td>
<td>Policies, PDFs, descriptions</td>
</tr>
<tr>
<td>Answers analytical questions</td>
<td>Answers information-retrieval questions</td>
</tr>
</tbody>
</table>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"How would you let insurance managers query data without writing SQL?" I would use Cortex Analyst with a well-designed semantic view: the relevant fact and dimension tables, relationships, business metrics and descriptions. Users ask in natural language and Cortex Analyst generates SQL from the semantic definition.</p></details>
`}]});

HUB.section("snowflake", {ic:"🧠",name:"Cortex: Documents, Agents &amp; Pipelines",pages:[  {id:"cx-document-ai", t:"Document AI", h:`
<h2 class="s">Visual overview</h2>
${flow(["Stage + PDF", "AI_PARSE_DOCUMENT", "AI_EXTRACT", "Validate", "Snowflake table"],2)}

<p>Document AI processes documents and extracts meaningful information. Insurers handle claim forms, policies, inspection reports, repair estimates, property damage reports, invoices and legal documents. Snowflake's document-processing AI functions automate extraction.</p>
<table>
<thead>
<tr>
<th>Function</th>
<th>Responsibility</th>
</tr>
</thead>
<tbody>
<tr>
<td>AI_PARSE_DOCUMENT</td>
<td>Parses document content and layout</td>
</tr>
<tr>
<td>AI_EXTRACT</td>
<td>Extracts requested structured information</td>
</tr>
<tr>
<td>AI_CLASSIFY</td>
<td>Classifies documents into categories</td>
</tr>
<tr>
<td>AI_COMPLETE</td>
<td>Generates answers or transforms extracted content</td>
</tr>
</tbody>
</table>
<h2 class="s">Practical example</h2>
<p>A synthetic Property Damage Claim Form: Policy Number POL-10025, Customer Rahul Sharma, Incident Date 15 November 2026, Incident Type Fire Damage, Location Hyderabad, Estimated Damage ₹8,00,000, plus a description of a warehouse fire. Expected output:</p>
<table>
<thead>
<tr>
<th>Column</th>
<th>Extracted value</th>
</tr>
</thead>
<tbody>
<tr>
<td>Policy number</td>
<td>POL-10025</td>
</tr>
<tr>
<td>Customer</td>
<td>Rahul Sharma</td>
</tr>
<tr>
<td>Incident date</td>
<td>15-Nov-2026</td>
</tr>
<tr>
<td>Incident type</td>
<td>Fire Damage</td>
</tr>
<tr>
<td>Location</td>
<td>Hyderabad</td>
</tr>
<tr>
<td>Estimated damage</td>
<td>800000</td>
</tr>
</tbody>
</table>
<h2 class="s">Implementation steps</h2>
<ol>
<li>Create a Snowflake internal stage.</li>
<li>Upload the PDF.</li>
<li>Reference the file with the appropriate file-reference mechanism.</li>
<li>Parse the document.</li>
<li>Extract the requested fields.</li>
<li>Validate the extracted values.</li>
<li>Load them into a structured table.</li>
<li>Make the data available to analytics.</li>
</ol>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"Document AI automates processing of unstructured insurance documents. I use AI_PARSE_DOCUMENT to parse PDFs and keep content and layout, then AI_EXTRACT for policy numbers, incident dates and claim amounts. The extracted data is validated and stored in Snowflake tables."</p></details>
`},
  {id:"cx-cortex-agents", t:"Cortex Agents", h:`
<h2 class="s">Visual overview</h2>
${flow(["User question", "Agent|plans and picks tools", "Analyst · Search · Code", "Combined answer"],1)}

<p>Advanced interview priority. Cortex Agents are an orchestration layer that uses multiple tools to solve complex requests. An agent decides which capabilities to use.</p>
<p>Scenario: a manager asks "Why have our property insurance claims increased, and what are customers complaining about?" The agent can:</p>
<ol>
<li>Use Cortex Analyst for property claim trends.</li>
<li>Use Cortex Search to retrieve complaints and claim documents.</li>
<li>Use code execution for extra calculations.</li>
<li>Combine the results.</li>
<li>Generate a final explanation.</li>
</ol>
<h2 class="s">Tools available to Cortex Agents</h2>
<table>
<thead>
<tr>
<th>Tool</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td>Cortex Analyst</td>
<td>Structured data querying</td>
</tr>
<tr>
<td>Cortex Search</td>
<td>Unstructured information retrieval</td>
</tr>
<tr>
<td>Code execution</td>
<td>Python-based calculations</td>
</tr>
<tr>
<td>Custom tools</td>
<td>Call stored procedures and UDFs</td>
</tr>
<tr>
<td>MCP connectors</td>
<td>Connect external tools and services</td>
</tr>
<tr>
<td>Web search</td>
<td>Retrieve current public information when enabled</td>
</tr>
<tr>
<td>Data to Chart</td>
<td>Create visualizations from results</td>
</tr>
</tbody>
</table>
<p>Availability and supported tools can change, so check the current documentation.</p>
<h2 class="s">Cortex Agent vs Cortex Analyst</h2>
<table>
<thead>
<tr>
<th>Cortex Analyst</th>
<th>Cortex Agent</th>
</tr>
</thead>
<tbody>
<tr>
<td>Structured data questions</td>
<td>Multi-step requests</td>
</tr>
<tr>
<td>Uses semantic views</td>
<td>Can use multiple tools</td>
</tr>
<tr>
<td>Generates SQL</td>
<td>Orchestrates tool calls</td>
</tr>
<tr>
<td>More specialized</td>
<td>Broader capabilities</td>
</tr>
</tbody>
</table>
<h2 class="s">How to create a Cortex Agent (high level)</h2>
<ol>
<li>Prepare structured and unstructured datasets.</li>
<li>Create a semantic view for Cortex Analyst.</li>
<li>Create a Cortex Search service.</li>
<li>Define the agent and its instructions.</li>
<li>Add the Analyst and Search tools.</li>
<li>Configure resources and permissions.</li>
<li>Test the agent.</li>
<li>Integrate it into an application.</li>
<li>Monitor and evaluate its responses.</li>
</ol>
`},
  {id:"cx-ai-powered-data-engineering-pipeline", t:"AI-powered Data Engineering Pipeline", h:`
<h2 class="s">Visual overview</h2>
${flow(["Source systems", "Ingestion|ADF · Snowpipe", "Bronze", "Silver", "AI layer|classify · extract", "Gold"],4)}

<p>AI becomes an additional processing layer in the ETL/ELT pipeline. Traditional: Source systems, ingestion, Bronze, Silver, Gold, Power BI. AI-powered: an AI processing layer sits between Silver and Gold, using AI_SENTIMENT (feedback), AI_CLASSIFY (claim categories), AI_EXTRACT (documents) and AI_COMPLETE (text generation). Gold then feeds Power BI, Cortex Analyst and Cortex Agents.</p>
<h2 class="s">Example of an AI-enriched table</h2>
<table>
<thead>
<tr>
<th>CLAIM_ID</th>
<th>CLAIM_DESCRIPTION</th>
</tr>
</thead>
<tbody>
<tr>
<td>3001</td>
<td>Vehicle damaged in accident</td>
</tr>
<tr>
<td>3002</td>
<td>Water leakage damaged property</td>
</tr>
</tbody>
</table>
<p>After AI processing:</p>
<table>
<thead>
<tr>
<th>CLAIM_ID</th>
<th>AI_CATEGORY</th>
<th>AI_SUMMARY</th>
</tr>
</thead>
<tbody>
<tr>
<td>3001</td>
<td>Vehicle Accident</td>
<td>Vehicle damage caused by collision</td>
</tr>
<tr>
<td>3002</td>
<td>Property Damage</td>
<td>Water leakage caused property damage</td>
</tr>
</tbody>
</table>
<h2 class="s">Data engineering considerations</h2>
<ol>
<li>Don't reprocess unchanged records.</li>
<li>Use incremental processing where appropriate.</li>
<li>Store AI results separately from raw data.</li>
<li>Capture processing status and errors.</li>
<li>Track model and prompt versions.</li>
<li>Validate AI-generated outputs.</li>
<li>Monitor token consumption and cost.</li>
<li>Keep human approval for sensitive business decisions.</li>
</ol>
`}]});

HUB.section("snowflake", {ic:"🎯",name:"Cortex: Security &amp; Interview Prep",pages:[  {id:"cx-ai-security-governance-and-cost", t:"AI Security, Governance and Cost", h:`
<h2 class="s">How is AI data secured?</h2>
<p>Insurers hold sensitive data: names, addresses, policy numbers, claim details, financial and personal identification details.</p>
<table>
<thead>
<tr>
<th>Snowflake feature</th>
<th>Purpose</th>
</tr>
</thead>
<tbody>
<tr>
<td>RBAC</td>
<td>Role-based access control</td>
</tr>
<tr>
<td>Row Access Policies</td>
<td>Control which rows users can access</td>
</tr>
<tr>
<td>Masking Policies</td>
<td>Protect sensitive columns</td>
</tr>
<tr>
<td>Tags</td>
<td>Classify sensitive data</td>
</tr>
<tr>
<td>Secure Views</td>
<td>Provide controlled access</td>
</tr>
<tr>
<td>Audit Logs</td>
<td>Monitor activities</td>
</tr>
<tr>
<td>Database Roles</td>
<td>Grant access to Cortex capabilities</td>
</tr>
</tbody>
</table>
<p>A claims analyst may see claim descriptions and status but should not automatically see every customer's personal information. Enforce this with roles and data policies.</p>
<h2 class="s">Cortex AI permissions</h2>
<p>For the current AI Functions interface Snowflake documents the account-level USE AI FUNCTIONS privilege and the SNOWFLAKE.CORTEX_USER or SNOWFLAKE.AI_FUNCTIONS_USER database role, depending on the access configuration. Other Cortex services have additional requirements.</p>
<h2 class="s">Controlling Cortex AI costs</h2>
<p>Cost depends on the AI function, model, input and output tokens, number of records, model-specific rates and other service and compute usage.</p>
<ol>
<li>Process only necessary records.</li>
<li>Use incremental pipelines.</li>
<li>Avoid repeating AI on unchanged records.</li>
<li>Choose models according to the task.</li>
<li>Reduce unnecessary prompt length.</li>
<li>Monitor AI consumption.</li>
<li>Use Resource Monitors for warehouse consumption, and monitor AI service consumption separately.</li>
<li>Test with small datasets first.</li>
</ol>
<details class="q tip"><summary>💡 Interview tip: click to reveal</summary>
<p>"I would optimize AI consumption with incremental processing, no repeated analysis of unchanged records, shorter prompts, suitable models and monitoring. I would also persist AI outputs and processing metadata so the pipeline knows which records need reprocessing."</p></details>
`},
  {id:"cx-important-differences-to-memorize", t:"Important Differences to Memorize", h:`
<table>
<thead>
<tr>
<th>Concepts</th>
<th>Main difference</th>
</tr>
</thead>
<tbody>
<tr>
<td>AI vs ML</td>
<td>AI is broader; ML learns patterns from data</td>
</tr>
<tr>
<td>ML vs Generative AI</td>
<td>ML often predicts; Generative AI creates content</td>
</tr>
<tr>
<td>AI_COMPLETE vs AI_SENTIMENT</td>
<td>Text generation vs sentiment analysis</td>
</tr>
<tr>
<td>AI_CLASSIFY vs AI_FILTER</td>
<td>Assign categories vs Boolean filtering</td>
</tr>
<tr>
<td>AI_EXTRACT vs AI_PARSE_DOCUMENT</td>
<td>Structured extraction vs document parsing</td>
</tr>
<tr>
<td>AI_EMBED vs AI_SIMILARITY</td>
<td>Create vectors vs compare inputs</td>
</tr>
<tr>
<td>Cortex Search vs Cortex Analyst</td>
<td>Unstructured retrieval vs structured SQL generation</td>
</tr>
<tr>
<td>Cortex Analyst vs Cortex Agents</td>
<td>Specialized data querying vs multi-tool orchestration</td>
</tr>
<tr>
<td>RAG vs Fine-tuning</td>
<td>Retrieve knowledge at runtime vs adapt model behavior</td>
</tr>
<tr>
<td>Keyword vs Semantic Search</td>
<td>Match words vs match meaning</td>
</tr>
<tr>
<td>Prompt vs Embedding</td>
<td>Text instruction vs numerical representation</td>
</tr>
<tr>
<td>Chunking vs Embedding</td>
<td>Split content vs represent content numerically</td>
</tr>
</tbody>
</table>
`},
  {id:"cx-cortex-interview-questions", t:"Cortex Interview Questions", h:`
<h2 class="s">20 questions</h2>
<p>Select a question to reveal its answer.</p>
<details class="q"><summary>1. What is Snowflake Cortex AI?</summary>
<p>A managed Snowflake AI platform that provides access to LLMs and AI capabilities for building AI-powered data workflows and applications.</p></details>
<details class="q"><summary>2. What is an LLM?</summary>
<p>A Large Language Model trained on large amounts of data to understand and generate language.</p></details>
<details class="q"><summary>3. What is Generative AI?</summary>
<p>AI that generates new content such as text, summaries, responses and code.</p></details>
<details class="q"><summary>4. What is AI_COMPLETE?</summary>
<p>A general-purpose Cortex function that generates text using a selected LLM and a supplied prompt.</p></details>
<details class="q"><summary>5. What is AI_SENTIMENT?</summary>
<p>A function that identifies sentiment in text, including aspect-based sentiment analysis.</p></details>
<details class="q"><summary>6. What is AI_CLASSIFY?</summary>
<p>A function that classifies text or supported media into user-defined categories.</p></details>
<details class="q"><summary>7. What is AI_EXTRACT?</summary>
<p>A function for extracting requested structured information from text or supported files.</p></details>
<details class="q"><summary>8. What are embeddings?</summary>
<p>Numerical vector representations of content that capture semantic information.</p></details>
<details class="q"><summary>9. What is semantic search?</summary>
<p>Search that retrieves information based on meaning rather than exact keyword matching alone.</p></details>
<details class="q"><summary>10. What is Cortex Search?</summary>
<p>A managed hybrid search service for retrieving relevant information from Snowflake data.</p></details>
<details class="q"><summary>11. What is RAG?</summary>
<p>Retrieval-Augmented Generation combines document retrieval with LLM generation to provide contextual answers.</p></details>
<details class="q"><summary>12. What is chunking?</summary>
<p>Dividing large documents into smaller sections for efficient retrieval and processing.</p></details>
<details class="q"><summary>13. What is Cortex Analyst?</summary>
<p>A service that converts natural-language questions into SQL using semantic information.</p></details>
<details class="q"><summary>14. What is a semantic model?</summary>
<p>A business-oriented definition of tables, relationships, dimensions, metrics and terminology.</p></details>
<details class="q"><summary>15. What is Document AI?</summary>
<p>A collection of document-processing capabilities for parsing documents and extracting structured information.</p></details>
<details class="q"><summary>16. What is Cortex Agents?</summary>
<p>An agentic orchestration service that coordinates tools such as Analyst, Search and code execution.</p></details>
<details class="q"><summary>17. How does Cortex Search differ from Cortex Analyst?</summary>
<p>Search retrieves relevant unstructured content, while Analyst generates SQL against structured data.</p></details>
<details class="q"><summary>18. How would you implement RAG for insurance policies?</summary>
<p>Parse policy documents, chunk the content, create a search service, retrieve relevant sections and pass them as context to an LLM.</p></details>
<details class="q"><summary>19. How do you control AI processing costs?</summary>
<p>Use incremental processing, reduce prompt size, select suitable models, persist results and monitor consumption.</p></details>
<details class="q"><summary>20. How would you use AI in an insurance claims pipeline?</summary>
<p>Use AI_CLASSIFY for claim categorization, AI_SENTIMENT for customer feedback, AI_SUMMARIZE for claim summaries and AI_EXTRACT for document information extraction.</p></details>
`}]});
