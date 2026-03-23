const express = require("express");
const neo4j   = require("neo4j-driver");
const path    = require("path");

const app  = express();
const PORT = 3000;

app.use(express.json());

const driver = neo4j.driver(
  "bolt://localhost:7687",
  neo4j.auth.basic("neo4j", "376Skanda@4207")
);

// ── PWA headers ─────────────────────────────────────────────────
app.use((req, res, next) => {
  if (req.path === "/service-worker.js") {
    res.setHeader("Service-Worker-Allowed", "/");
    res.setHeader("Cache-Control", "no-cache");
  }
  next();
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/.well-known/appspecific/com.chrome.devtools.json", (req, res) => res.json({}));

// ── SKILL INFERENCE MAP ──────────────────────────────────────────
const SKILL_INFERENCE_MAP = {
  "React":         ["JavaScript","Web Development","HTML","CSS"],
  "ReactJS":       ["JavaScript","Web Development","HTML","CSS"],
  "React.js":      ["JavaScript","Web Development","HTML","CSS"],
  "Vue":           ["JavaScript","Web Development","HTML","CSS"],
  "Vue.js":        ["JavaScript","Web Development","HTML","CSS"],
  "Angular":       ["JavaScript","TypeScript","Web Development","HTML","CSS"],
  "Next.js":       ["JavaScript","React","Web Development","HTML","CSS"],
  "Nuxt.js":       ["JavaScript","Vue.js","Web Development"],
  "Svelte":        ["JavaScript","Web Development","HTML","CSS"],
  "TypeScript":    ["JavaScript"],
  "Node.js":       ["JavaScript","Backend Development"],
  "Express":       ["Node.js","JavaScript","Backend Development"],
  "Express.js":    ["Node.js","JavaScript","Backend Development"],
  "Tailwind CSS":  ["CSS","Web Development"],
  "Bootstrap":     ["CSS","HTML","Web Development"],
  "SASS":          ["CSS","Web Development"],
  "Django":        ["Python","Backend Development","Web Development"],
  "Flask":         ["Python","Backend Development","Web Development"],
  "FastAPI":       ["Python","Backend Development","Web Development"],
  "Pandas":        ["Python","Data Analysis"],
  "NumPy":         ["Python","Data Analysis"],
  "Scikit-learn":  ["Python","Machine Learning","Data Analysis"],
  "TensorFlow":    ["Python","Machine Learning","Deep Learning"],
  "PyTorch":       ["Python","Machine Learning","Deep Learning"],
  "Keras":         ["Python","Machine Learning","Deep Learning","TensorFlow"],
  "Machine Learning": ["Data Analysis","Statistics"],
  "Deep Learning":    ["Machine Learning","Neural Networks"],
  "NLP":              ["Machine Learning","Python"],
  "Computer Vision":  ["Machine Learning","Python","Deep Learning"],
  "LLMs":             ["NLP","Machine Learning","Python"],
  "MongoDB":       ["NoSQL","Database Management"],
  "PostgreSQL":    ["SQL","Database Management"],
  "MySQL":         ["SQL","Database Management"],
  "SQLite":        ["SQL","Database Management"],
  "Redis":         ["Database Management","Caching"],
  "Neo4j":         ["Graph Databases","Database Management","Cypher"],
  "Firebase":      ["NoSQL","Database Management","Cloud"],
  "Docker":        ["DevOps","Linux"],
  "Kubernetes":    ["Docker","DevOps","Cloud"],
  "AWS":           ["Cloud","DevOps"],
  "GCP":           ["Cloud","DevOps"],
  "Azure":         ["Cloud","DevOps"],
  "CI/CD":         ["DevOps","Git"],
  "Terraform":     ["DevOps","Cloud"],
  "Spring Boot":   ["Java","Backend Development"],
  "Spring":        ["Java","Backend Development"],
  "Hibernate":     ["Java","SQL"],
  "React Native":  ["JavaScript","React","Mobile Development"],
  "Flutter":       ["Dart","Mobile Development"],
  "Swift":         ["iOS Development","Mobile Development"],
  "Kotlin":        ["Android Development","Mobile Development","Java"],
  "GitHub":        ["Git","Version Control"],
  "GitLab":        ["Git","Version Control"],
  "Rust":          ["Systems Programming"],
  "C++":           ["C","Systems Programming"],
  "C":             ["Systems Programming"],
  "GraphQL":       ["API Development","Web Development"],
  "REST API":      ["API Development","Web Development"],
};

function inferSkills(directSkills) {
  const directSet   = new Set(directSkills.map(s => s.trim()));
  const inferredSet = new Set();
  directSkills.forEach(skill => {
    (SKILL_INFERENCE_MAP[skill.trim()] || []).forEach(imp => {
      if (!directSet.has(imp)) inferredSet.add(imp);
    });
  });
  return { direct: [...directSet], inferred: [...inferredSet] };
}

// ── CAREER ROLES ─────────────────────────────────────────────────
const CAREER_ROLES = [
  {
    title:"Frontend Developer", emoji:"🎨",
    description:"Builds user interfaces and interactive web experiences.",
    required:["HTML","CSS","JavaScript"],
    bonus:["React","Vue","TypeScript","Tailwind CSS","Web Development"],
    courses:{
      "HTML":       {name:"HTML Full Course",   url:"https://www.youtube.com/watch?v=pQN-pnXPaVg"},
      "CSS":        {name:"CSS Full Course",    url:"https://www.youtube.com/watch?v=1Rs2ND1ryYc"},
      "JavaScript": {name:"JavaScript Course", url:"https://www.youtube.com/watch?v=W6NZfCO5SIk"},
      "React":      {name:"React Full Course", url:"https://www.youtube.com/watch?v=bMknfKXIFA8"},
      "TypeScript": {name:"TypeScript Course", url:"https://www.youtube.com/watch?v=BCg4U1FzODs"},
    }
  },
  {
    title:"Backend Developer", emoji:"⚙️",
    description:"Designs and maintains server-side logic and APIs.",
    required:["Backend Development","Database Management"],
    bonus:["Node.js","Python","Java","SQL","REST API","Docker"],
    courses:{
      "Backend Development": {name:"Backend Dev Roadmap", url:"https://www.youtube.com/watch?v=XBu54nfzxAQ"},
      "Database Management": {name:"Database Design",     url:"https://www.youtube.com/watch?v=ztHopE5Wnpc"},
      "Node.js": {name:"Node.js Course", url:"https://www.youtube.com/watch?v=Oe421EPjeBE"},
      "Python":  {name:"Python Course",  url:"https://www.youtube.com/watch?v=_uQrJ0TkZlc"},
      "SQL":     {name:"SQL Course",     url:"https://www.youtube.com/watch?v=HXV3zeQKqGY"},
    }
  },
  {
    title:"Full Stack Developer", emoji:"🔥",
    description:"Handles both frontend and backend development end-to-end.",
    required:["HTML","CSS","JavaScript","Backend Development","Database Management"],
    bonus:["React","Node.js","SQL","Docker","Git"],
    courses:{
      "HTML":       {name:"HTML Course",    url:"https://www.youtube.com/watch?v=pQN-pnXPaVg"},
      "CSS":        {name:"CSS Course",     url:"https://www.youtube.com/watch?v=1Rs2ND1ryYc"},
      "JavaScript": {name:"JS Course",     url:"https://www.youtube.com/watch?v=W6NZfCO5SIk"},
      "Backend Development": {name:"Backend Roadmap", url:"https://www.youtube.com/watch?v=XBu54nfzxAQ"},
      "Database Management": {name:"DB Design",       url:"https://www.youtube.com/watch?v=ztHopE5Wnpc"},
    }
  },
  {
    title:"Data Scientist", emoji:"📊",
    description:"Extracts insights from data using statistical and ML techniques.",
    required:["Python","Data Analysis","Statistics","Machine Learning"],
    bonus:["Pandas","NumPy","Scikit-learn","TensorFlow","SQL"],
    courses:{
      "Python":           {name:"Python for Data Science", url:"https://www.coursera.org/learn/python-for-applied-data-science-ai"},
      "Data Analysis":    {name:"Data Analysis Course",    url:"https://www.freecodecamp.org/learn/data-analysis-with-python/"},
      "Statistics":       {name:"Statistics Course",       url:"https://www.youtube.com/watch?v=xxpc-HPKN28"},
      "Machine Learning": {name:"ML by Andrew Ng",         url:"https://www.coursera.org/learn/machine-learning"},
    }
  },
  {
    title:"Machine Learning Engineer", emoji:"🤖",
    description:"Builds and deploys machine learning models at scale.",
    required:["Python","Machine Learning","Deep Learning"],
    bonus:["TensorFlow","PyTorch","Data Analysis","Docker","Cloud"],
    courses:{
      "Python":           {name:"Python Course",        url:"https://www.youtube.com/watch?v=_uQrJ0TkZlc"},
      "Machine Learning": {name:"ML by Andrew Ng",      url:"https://www.coursera.org/learn/machine-learning"},
      "Deep Learning":    {name:"Deep Learning Course", url:"https://www.coursera.org/specializations/deep-learning"},
      "TensorFlow":       {name:"TensorFlow Course",    url:"https://www.youtube.com/watch?v=tPYj3fFJGjk"},
    }
  },
  {
    title:"DevOps Engineer", emoji:"🚀",
    description:"Manages CI/CD pipelines, infrastructure, and cloud deployments.",
    required:["DevOps","Linux","Git"],
    bonus:["Docker","Kubernetes","AWS","CI/CD","Terraform","Cloud"],
    courses:{
      "DevOps":     {name:"DevOps Course",     url:"https://www.youtube.com/watch?v=j5Zsa_eOXeY"},
      "Linux":      {name:"Linux Course",      url:"https://www.youtube.com/watch?v=sWbUDq4S6Y8"},
      "Git":        {name:"Git Course",        url:"https://www.youtube.com/watch?v=RGOj5yH7evk"},
      "Docker":     {name:"Docker Course",     url:"https://www.youtube.com/watch?v=fqMOX6JJhGo"},
      "Kubernetes": {name:"Kubernetes Course", url:"https://www.youtube.com/watch?v=X48VuDVv0do"},
    }
  },
  {
    title:"Cloud Architect", emoji:"☁️",
    description:"Designs scalable and resilient cloud infrastructure solutions.",
    required:["Cloud","DevOps"],
    bonus:["AWS","Azure","GCP","Kubernetes","Terraform","Docker"],
    courses:{
      "Cloud":     {name:"Cloud Computing Course", url:"https://www.youtube.com/watch?v=M988_fsOSWo"},
      "DevOps":    {name:"DevOps Course",          url:"https://www.youtube.com/watch?v=j5Zsa_eOXeY"},
      "AWS":       {name:"AWS Course",             url:"https://www.youtube.com/watch?v=k1RI5locZE4"},
      "Terraform": {name:"Terraform Course",       url:"https://www.youtube.com/watch?v=SLB_c_ayRMo"},
    }
  },
  {
    title:"Mobile Developer", emoji:"📱",
    description:"Builds native or cross-platform mobile applications.",
    required:["Mobile Development"],
    bonus:["React Native","Flutter","Swift","Kotlin","JavaScript","Dart"],
    courses:{
      "Mobile Development": {name:"Mobile Dev Roadmap",  url:"https://www.youtube.com/watch?v=0-S5a0eXPoc"},
      "React Native":       {name:"React Native Course", url:"https://www.youtube.com/watch?v=0-S5a0eXPoc"},
      "Flutter":            {name:"Flutter Course",      url:"https://www.youtube.com/watch?v=VPvVD8t02U8"},
      "Swift":              {name:"Swift Course",        url:"https://www.youtube.com/watch?v=comQ1-x2a1Q"},
      "Kotlin":             {name:"Kotlin Course",       url:"https://www.youtube.com/watch?v=F9UC9DY-vIU"},
    }
  },
  {
    title:"Database Administrator", emoji:"🗄️",
    description:"Manages, optimises, and secures databases for applications.",
    required:["Database Management","SQL"],
    bonus:["PostgreSQL","MySQL","MongoDB","Redis","NoSQL"],
    courses:{
      "Database Management": {name:"DB Design Course",  url:"https://www.youtube.com/watch?v=ztHopE5Wnpc"},
      "SQL":        {name:"SQL Course",        url:"https://www.youtube.com/watch?v=HXV3zeQKqGY"},
      "PostgreSQL": {name:"PostgreSQL Course", url:"https://www.youtube.com/watch?v=qw--VYLpxG4"},
      "MongoDB":    {name:"MongoDB Course",    url:"https://www.youtube.com/watch?v=ExcRbA7fy_A"},
    }
  },
  {
    title:"Graph Database Engineer", emoji:"🕸️",
    description:"Designs and manages graph data models and Cypher-based queries.",
    required:["Graph Databases","Database Management","Cypher"],
    bonus:["Neo4j","Python","Backend Development","Data Analysis"],
    courses:{
      "Graph Databases": {name:"Graph DB Fundamentals", url:"https://graphacademy.neo4j.com/courses/neo4j-fundamentals/"},
      "Cypher":          {name:"Cypher Course",         url:"https://graphacademy.neo4j.com/courses/cypher-fundamentals/"},
      "Neo4j":           {name:"Neo4j Course",          url:"https://graphacademy.neo4j.com/"},
    }
  },
  {
    title:"Java Developer", emoji:"☕",
    description:"Builds enterprise-grade applications using the Java ecosystem.",
    required:["Java","Backend Development"],
    bonus:["Spring Boot","Hibernate","SQL","Docker"],
    courses:{
      "Java":        {name:"Java Course",        url:"https://www.youtube.com/watch?v=eIrMbAQSU34"},
      "Spring Boot": {name:"Spring Boot Course", url:"https://www.youtube.com/watch?v=9SGDpanrc8U"},
      "Hibernate":   {name:"Hibernate Course",   url:"https://www.youtube.com/watch?v=JR7-EdxDSf0"},
    }
  },
  {
    title:"Cybersecurity Engineer", emoji:"🔐",
    description:"Protects systems and networks from security threats.",
    required:["Linux","Networking"],
    bonus:["Python","DevOps","Cloud","Git","Systems Programming"],
    courses:{
      "Linux":      {name:"Linux Course",         url:"https://www.youtube.com/watch?v=sWbUDq4S6Y8"},
      "Networking": {name:"Networking Course",    url:"https://www.youtube.com/watch?v=qiQR5rTSshw"},
      "Python":     {name:"Python for Security",  url:"https://www.udemy.com/course/python-and-ethical-hacking-from-scratch/"},
    }
  },
];

function analyzeCareer(allSkills) {
  const skillSet = new Set(allSkills.map(s => s.toLowerCase().trim()));
  const results = CAREER_ROLES.map(role => {
    const matchedRequired = role.required.filter(s => skillSet.has(s.toLowerCase()));
    const matchedBonus    = role.bonus.filter(s => skillSet.has(s.toLowerCase()));
    const missingRequired = role.required.filter(s => !skillSet.has(s.toLowerCase()));
    const requiredScore   = role.required.length > 0 ? (matchedRequired.length / role.required.length) * 70 : 70;
    const bonusScore      = role.bonus.length > 0    ? (matchedBonus.length    / role.bonus.length)    * 30 : 0;
    const matchPercent    = Math.round(requiredScore + bonusScore);
    const recommendedCourses = [];
    [...missingRequired, ...role.bonus.filter(s => !skillSet.has(s.toLowerCase())).slice(0, 3)].forEach(skill => {
      if (role.courses && role.courses[skill]) {
        recommendedCourses.push({ skill, ...role.courses[skill] });
      }
    });
    return {
      title: role.title, emoji: role.emoji, description: role.description,
      matchPercent, matchedRequired, matchedBonus, missingRequired,
      recommendedCourses,
      isMatch:        matchPercent >= 70 && missingRequired.length === 0,
      isClose:        matchPercent >= 40 && matchPercent < 70,
      isAspirational: matchPercent >= 20 && matchPercent < 40,
    };
  });
  return results.sort((a, b) => b.matchPercent - a.matchPercent);
}

// ── ROUTES ───────────────────────────────────────────────────────

app.get("/people", async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run("MATCH (u:User) RETURN u.name AS name ORDER BY name");
    res.json(result.records.map(r => r.get("name")));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database Error" });
  } finally {
    await session.close();
  }
});

app.get("/person/:name", async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User {name:$name})-[r]->(n) RETURN type(r) AS relation, n.name AS value`,
      { name: req.params.name }
    );
    const rawSkills = [], rawProjects = [];
    result.records.forEach(r => {
      if (r.get("relation") === "HAS_SKILL") rawSkills.push(r.get("value"));
      if (r.get("relation") === "WORKED_ON")  rawProjects.push(r.get("value"));
    });
    const { direct, inferred } = inferSkills([...new Set(rawSkills)]);
    res.json({ directSkills: direct, inferredSkills: inferred, projects: [...new Set(rawProjects)] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error retrieving data" });
  } finally {
    await session.close();
  }
});

app.get("/analyze/:name", async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User {name:$name})-[:HAS_SKILL]->(s) RETURN s.name AS skill`,
      { name: req.params.name }
    );
    if (result.records.length === 0) {
      return res.status(404).json({ error: `No skills found for "${req.params.name}".` });
    }
    const directSkills = [...new Set(result.records.map(r => r.get("skill")))];
    const { direct, inferred } = inferSkills(directSkills);
    const analysis = analyzeCareer([...direct, ...inferred]);
    res.json({
      name: req.params.name,
      directSkills: direct,
      inferredSkills: inferred,
      allSkills: [...direct, ...inferred],
      matchedRoles:      analysis.filter(r => r.isMatch),
      closeRoles:        analysis.filter(r => r.isClose),
      aspirationalRoles: analysis.filter(r => r.isAspirational),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed." });
  } finally {
    await session.close();
  }
});

app.post("/adduser", async (req, res) => {
  const { name, skills, projects } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: "Name is required." });
  if (!Array.isArray(skills) || skills.length === 0) return res.status(400).json({ error: "At least one skill is required." });
  const cleanName     = name.trim();
  const cleanSkills   = [...new Set(skills.map(s => s.trim()).filter(Boolean))];
  const cleanProjects = [...new Set((projects || []).map(p => p.trim()).filter(Boolean))];
  const session = driver.session();
  try {
    const check = await session.run("MATCH (u:User {name:$name}) RETURN u", { name: cleanName });
    if (check.records.length > 0) return res.status(409).json({ error: `User "${cleanName}" already exists.` });
    await session.run("CREATE (u:User {name:$name})", { name: cleanName });
    for (const skill of cleanSkills) {
      await session.run(
        `MERGE (s:Skill {name:$skill}) WITH s MATCH (u:User {name:$name}) MERGE (u)-[:HAS_SKILL]->(s)`,
        { skill, name: cleanName }
      );
    }
    for (const project of cleanProjects) {
      await session.run(
        `MERGE (p:Project {name:$project}) WITH p MATCH (u:User {name:$name}) MERGE (u)-[:WORKED_ON]->(p)`,
        { project, name: cleanName }
      );
    }
    res.json({ success: true, message: `User "${cleanName}" added successfully.` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save user." });
  } finally {
    await session.close();
  }
});

app.get("/graph", async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User)-[r]->(n) RETURN u.name AS from, type(r) AS relation, n.name AS to, labels(n) AS toLabels`
    );
    const nodeMap = {}, edges = [];
    result.records.forEach(rec => {
      const from     = rec.get("from");
      const to       = rec.get("to");
      const relation = rec.get("relation");
      const toLabels = rec.get("toLabels");
      if (!nodeMap[from]) nodeMap[from] = { id: from, label: from, color: "#3498db" };
      if (!nodeMap[to])   nodeMap[to]   = { id: to,   label: to,   color: toLabels.includes("Skill") ? "#2ecc71" : "#e67e22" };
      edges.push({ from, to, label: relation });
    });
    res.json({ nodes: Object.values(nodeMap), edges });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error loading graph" });
  } finally {
    await session.close();
  }
});

app.get("/search", async (req, res) => {
  const skill = (req.query.skill || "").trim();
  if (!skill) return res.json({ skill: "", results: [], suggestions: [], total: 0, directCount: 0, inferredCount: 0 });

  const session = driver.session();
  try {
    // Direct matches from Neo4j
    const directResult = await session.run(
      `MATCH (u:User)-[:HAS_SKILL]->(s:Skill)
       WHERE toLower(s.name) CONTAINS toLower($skill)
       RETURN u.name AS person, s.name AS matchedSkill
       ORDER BY u.name`,
      { skill }
    );
    const directPeople = directResult.records.map(r => ({
      person:       r.get("person"),
      matchedSkill: r.get("matchedSkill"),
      type:         "direct"
    }));
    const directNames = new Set(directPeople.map(p => p.person));

    // Inferred matches — check everyone else
    const allResult = await session.run(
      `MATCH (u:User)-[:HAS_SKILL]->(s:Skill)
       RETURN u.name AS person, collect(s.name) AS skills`
    );
    const inferredPeople = [];
    allResult.records.forEach(record => {
      const person = record.get("person");
      if (directNames.has(person)) return;
      const skills = record.get("skills");
      const { inferred } = inferSkills(skills);
      const match = inferred.find(s => s.toLowerCase().includes(skill.toLowerCase()));
      if (match) {
        inferredPeople.push({ person, matchedSkill: match, type: "inferred" });
      }
    });

    // Autocomplete suggestions from existing skills in DB
    const suggestResult = await session.run(
      `MATCH (s:Skill) WHERE toLower(s.name) CONTAINS toLower($skill)
       RETURN s.name AS skill ORDER BY s.name LIMIT 10`,
      { skill }
    );
    const suggestions = suggestResult.records.map(r => r.get("skill"));

    res.json({
      skill,
      results:      [...directPeople, ...inferredPeople],
      suggestions,
      total:        directPeople.length + inferredPeople.length,
      directCount:  directPeople.length,
      inferredCount: inferredPeople.length
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed." });
  } finally {
    await session.close();
  }
});

app.post("/teambuilder", async (req, res) => {
  const requiredSkills = (req.body.skills || []).map(s => s.trim()).filter(Boolean);
  if (requiredSkills.length === 0) {
    return res.status(400).json({ error: "Please provide at least one required skill." });
  }

  const session = driver.session();
  try {
    // Fetch all users and their direct skills
    const result = await session.run(
      `MATCH (u:User)-[:HAS_SKILL]->(s:Skill)
       RETURN u.name AS person, collect(s.name) AS skills`
    );

    // Build person -> { directSkills, allSkills (direct+inferred) }
    const people = [];
    result.records.forEach(record => {
      const person      = record.get("person");
      const directSkills = record.get("skills");
      const { inferred } = inferSkills(directSkills);
      const allSkills    = [...new Set([...directSkills, ...inferred])];
      people.push({ person, directSkills, inferredSkills: inferred, allSkills });
    });

    const reqSet = new Set(requiredSkills.map(s => s.toLowerCase()));

    // Score each person — how many required skills they cover
    const scoredPeople = people.map(p => {
      const covered = requiredSkills.filter(s =>
        p.allSkills.some(ps => ps.toLowerCase() === s.toLowerCase())
      );
      const missing = requiredSkills.filter(s =>
        !p.allSkills.some(ps => ps.toLowerCase() === s.toLowerCase())
      );
      const coveragePct = Math.round((covered.length / requiredSkills.length) * 100);
      return { ...p, covered, missing, coveragePct };
    }).sort((a, b) => b.coveragePct - a.coveragePct);

    // Find optimal team — greedy: keep adding people until all skills covered
    const uncovered   = new Set(requiredSkills.map(s => s.toLowerCase()));
    const optimalTeam = [];
    const remaining   = [...scoredPeople];

    while (uncovered.size > 0 && remaining.length > 0) {
      // Pick person who covers the most uncovered skills
      remaining.sort((a, b) => {
        const aCovers = a.allSkills.filter(s => uncovered.has(s.toLowerCase())).length;
        const bCovers = b.allSkills.filter(s => uncovered.has(s.toLowerCase())).length;
        return bCovers - aCovers;
      });
      const best = remaining.shift();
      const newlyCovered = best.allSkills.filter(s => uncovered.has(s.toLowerCase()));
      if (newlyCovered.length === 0) break;
      newlyCovered.forEach(s => uncovered.delete(s.toLowerCase()));
      optimalTeam.push({
        person:         best.person,
        directSkills:   best.directSkills,
        inferredSkills: best.inferredSkills,
        contributes:    newlyCovered,
        coveragePct:    best.coveragePct
      });
    }

    // Skill similarity between every pair in optimal team
    const similarities = [];
    for (let i = 0; i < optimalTeam.length; i++) {
      for (let j = i + 1; j < optimalTeam.length; j++) {
        const a      = new Set(scoredPeople.find(p => p.person === optimalTeam[i].person).allSkills.map(s => s.toLowerCase()));
        const b      = new Set(scoredPeople.find(p => p.person === optimalTeam[j].person).allSkills.map(s => s.toLowerCase()));
        const shared = [...a].filter(s => b.has(s));
        const union  = new Set([...a, ...b]);
        const pct    = Math.round((shared.length / union.size) * 100);
        similarities.push({
          personA:    optimalTeam[i].person,
          personB:    optimalTeam[j].person,
          sharedSkills: shared,
          similarity: pct
        });
      }
    }

    const stillUncovered = [...uncovered];

    res.json({
      requiredSkills,
      allPeople:      scoredPeople,
      optimalTeam,
      similarities,
      stillUncovered,
      fullyCovered:   stillUncovered.length === 0
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Team builder failed." });
  } finally {
    await session.close();
  }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));